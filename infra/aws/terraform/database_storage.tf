# ==============================================================================
# KMS Customer-Managed Key, RDS PostgreSQL 16 Multi-AZ, EFS, S3 Vault & CloudFront CDN
# ==============================================================================
data "aws_caller_identity" "current" {}

resource "aws_kms_key" "main" {
  description             = "Emirattest UAE PDPL encryption key (RDS, S3 Vault, EFS, Secrets, Logs)"
  deletion_window_in_days = 30
  enable_key_rotation     = true
}

resource "aws_kms_alias" "main" {
  name          = "alias/${local.name_prefix}-master"
  target_key_id = aws_kms_key.main.key_id
}

# ==============================================================================
# Amazon RDS PostgreSQL 16 (Multi-AZ, KMS Encrypted, Isolated Private Subnets)
# ==============================================================================
resource "random_password" "db_password" {
  length  = 32
  special = false
}

resource "aws_db_subnet_group" "postgres" {
  name       = "${local.name_prefix}-db-subnets"
  subnet_ids = aws_subnet.private_data[*].id
}

resource "aws_db_instance" "postgres" {
  identifier                  = "${local.name_prefix}-pg16"
  engine                      = "postgres"
  engine_version              = "16.4"
  instance_class              = var.db_instance_class
  allocated_storage           = 50
  max_allocated_storage       = 500
  storage_type                = "gp3"
  storage_encrypted           = true
  kms_key_id                  = aws_kms_key.main.arn
  db_name                     = "emirattest"
  username                    = "emirattest_app"
  password                    = random_password.db_password.result
  multi_az                    = var.db_multi_az
  publicly_accessible         = false
  db_subnet_group_name        = aws_db_subnet_group.postgres.name
  vpc_security_group_ids      = [aws_security_group.rds.id]
  backup_retention_period     = 14
  backup_window               = "00:00-01:00" # 04:00-05:00 UAE GST
  maintenance_window          = "sun:01:30-sun:02:30"
  deletion_protection         = var.environment == "prod"
  skip_final_snapshot         = var.environment != "prod"
  final_snapshot_identifier   = "${local.name_prefix}-pg16-final"
  performance_insights_enabled = true
  auto_minor_version_upgrade  = true
}

# ==============================================================================
# Encrypted Amazon EFS (Persistent Shared Volume for SQLite WAL / Local Backups)
# ==============================================================================
resource "aws_efs_file_system" "app_data" {
  creation_token = "${local.name_prefix}-efs"
  encrypted      = true
  kms_key_id     = aws_kms_key.main.arn

  lifecycle_policy {
    transition_to_ia = "AFTER_30_DAYS"
  }

  tags = { Name = "${local.name_prefix}-efs" }
}

resource "aws_efs_mount_target" "app_data" {
  count           = length(local.azs)
  file_system_id  = aws_efs_file_system.app_data.id
  subnet_id       = aws_subnet.private_data[count.index].id
  security_groups = [aws_security_group.efs.id]
}

resource "aws_efs_access_point" "app_data" {
  file_system_id = aws_efs_file_system.app_data.id
  posix_user {
    gid = 1001
    uid = 1001
  }
  root_directory {
    path = "/data"
    creation_info {
      owner_gid   = 1001
      owner_uid   = 1001
      permissions = "0750"
    }
  }
}

# ==============================================================================
# Private S3 Encrypted Document & Backup Vault (UAE PDPL 730-Day Lifecycle)
# ==============================================================================
resource "aws_s3_bucket" "vault" {
  bucket = "${local.name_prefix}-vault-${data.aws_caller_identity.current.account_id}-${var.aws_region}"
}

resource "aws_s3_bucket_public_access_block" "vault" {
  bucket                  = aws_s3_bucket.vault.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_versioning" "vault" {
  bucket = aws_s3_bucket.vault.id
  versioning_configuration { status = "Enabled" }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "vault" {
  bucket = aws_s3_bucket.vault.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm     = "aws:kms"
      kms_master_key_id = aws_kms_key.main.arn
    }
  }
}

resource "aws_s3_bucket_lifecycle_configuration" "vault" {
  bucket = aws_s3_bucket.vault.id
  rule {
    id     = "uae-pdpl-retention"
    status = "Enabled"
    filter { prefix = "emirattest/uploads/" }
    transition {
      days          = 90
      storage_class = "STANDARD_IA"
    }
    expiration {
      days = 730
    }
  }
}

# ==============================================================================
# S3 Frontend Static Assets + Global CloudFront CDN (OAC + ALB API Origin)
# ==============================================================================
resource "aws_s3_bucket" "frontend" {
  bucket = "${local.name_prefix}-web-${data.aws_caller_identity.current.account_id}-${var.aws_region}"
}

resource "aws_s3_bucket_public_access_block" "frontend" {
  bucket                  = aws_s3_bucket.frontend.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_acm_certificate" "cloudfront" {
  provider                  = aws.us_east_1
  domain_name               = var.domain_name
  subject_alternative_names = ["www.${var.domain_name}"]
  validation_method         = "DNS"
  lifecycle { create_before_destroy = true }
}

resource "aws_cloudfront_origin_access_control" "frontend" {
  name                              = "${local.name_prefix}-web-oac"
  description                       = "OAC for Emirattest static frontend bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_response_headers_policy" "security" {
  name = "${local.name_prefix}-security-headers"
  security_headers_config {
    strict_transport_security {
      access_control_max_age_sec = 31536000
      include_subdomains         = true
      preload                    = true
      override                   = true
    }
    content_type_options { override = true }
    frame_options {
      frame_option = "DENY"
      override     = true
    }
    referrer_policy {
      referrer_policy = "strict-origin-when-cross-origin"
      override        = true
    }
  }
}

resource "aws_cloudfront_distribution" "web" {
  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"
  price_class         = "PriceClass_200" # Includes Middle East (Dubai / UAE) Edge PoPs
  aliases             = [var.domain_name, "www.${var.domain_name}"]

  # Origin 1: Private S3 bucket serving Vite web/dist static SPA & WebP editorial assets
  origin {
    domain_name              = aws_s3_bucket.frontend.bucket_regional_domain_name
    origin_id                = "s3-frontend"
    origin_access_control_id = aws_cloudfront_origin_access_control.frontend.id
  }

  # Origin 2: Regional ALB in me-central-1 serving /api/*, /healthz, /readyz
  origin {
    domain_name = "api.${var.domain_name}"
    origin_id   = "alb-backend"
    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    target_origin_id           = "s3-frontend"
    viewer_protocol_policy     = "redirect-to-https"
    allowed_methods            = ["GET", "HEAD", "OPTIONS"]
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    response_headers_policy_id = aws_cloudfront_response_headers_policy.security.id

    forwarded_values {
      query_string = false
      cookies { forward = "none" }
    }
  }

  ordered_cache_behavior {
    path_pattern           = "/api/*"
    target_origin_id       = "alb-backend"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD"]
    min_ttl                = 0
    default_ttl            = 0
    max_ttl                = 0

    forwarded_values {
      query_string = true
      headers      = ["Authorization", "Origin", "Accept", "Content-Type", "X-Requested-With", "Idempotency-Key"]
      cookies { forward = "all" }
    }
  }

  # SPA history fallback so /services, /mobile, /os, /legal/* render index.html
  custom_error_response {
    error_code         = 403
    response_code      = 200
    response_page_path = "/index.html"
  }

  custom_error_response {
    error_code         = 404
    response_code      = 200
    response_page_path = "/index.html"
  }

  restrictions {
    geo_restriction { restriction_type = "none" }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate.cloudfront.arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }
}

resource "aws_s3_bucket_policy" "frontend_oac" {
  bucket = aws_s3_bucket.frontend.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid       = "AllowCloudFrontServicePrincipalReadOnly"
      Effect    = "Allow"
      Principal = { Service = "cloudfront.amazonaws.com" }
      Action    = "s3:GetObject"
      Resource  = "${aws_s3_bucket.frontend.arn}/*"
      Condition = {
        StringEquals = {
          "AWS:SourceArn" = aws_cloudfront_distribution.web.arn
        }
      }
    }]
  })
}

# ==============================================================================
# Route 53 DNS Records (Apex + www -> CloudFront | api -> Regional ALB)
# ==============================================================================
resource "aws_route53_zone" "primary" {
  count = var.route53_zone_id == "" ? 1 : 0
  name  = var.domain_name
}

locals {
  zone_id = var.route53_zone_id != "" ? var.route53_zone_id : aws_route53_zone.primary[0].zone_id
}

resource "aws_route53_record" "apex" {
  zone_id = local.zone_id
  name    = var.domain_name
  type    = "A"
  alias {
    name                   = aws_cloudfront_distribution.web.domain_name
    zone_id                = aws_cloudfront_distribution.web.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "www" {
  zone_id = local.zone_id
  name    = "www.${var.domain_name}"
  type    = "A"
  alias {
    name                   = aws_cloudfront_distribution.web.domain_name
    zone_id                = aws_cloudfront_distribution.web.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "api" {
  zone_id = local.zone_id
  name    = "api.${var.domain_name}"
  type    = "A"
  alias {
    name                   = aws_lb.main.dns_name
    zone_id                = aws_lb.main.zone_id
    evaluate_target_health = true
  }
}
