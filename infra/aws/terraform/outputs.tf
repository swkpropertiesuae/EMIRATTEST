output "cloudfront_distribution_id" {
  description = "CloudFront CDN Distribution ID (used in CI/CD cache invalidation)"
  value       = aws_cloudfront_distribution.web.id
}

output "cloudfront_domain_name" {
  description = "CloudFront CDN domain name"
  value       = aws_cloudfront_distribution.web.domain_name
}

output "frontend_s3_bucket" {
  description = "S3 bucket storing static frontend web/dist assets"
  value       = aws_s3_bucket.frontend.bucket
}

output "vault_s3_bucket" {
  description = "KMS-encrypted private S3 document & backup vault bucket"
  value       = aws_s3_bucket.vault.bucket
}

output "alb_dns_name" {
  description = "Application Load Balancer DNS name"
  value       = aws_lb.main.dns_name
}

output "ecr_repository_url" {
  description = "Amazon ECR repository URL for Docker builds"
  value       = aws_ecr_repository.app.repository_url
}

output "ecs_cluster_name" {
  description = "Amazon ECS Fargate cluster name"
  value       = aws_ecs_cluster.main.name
}

output "ecs_service_name" {
  description = "Amazon ECS Fargate service name"
  value       = aws_ecs_service.app.name
}

output "rds_endpoint" {
  description = "Amazon RDS PostgreSQL 16 Multi-AZ private endpoint"
  value       = aws_db_instance.postgres.endpoint
}

output "secrets_manager_arn" {
  description = "AWS Secrets Manager ARN for production runtime secrets"
  value       = aws_secretsmanager_secret.app_runtime.arn
}
