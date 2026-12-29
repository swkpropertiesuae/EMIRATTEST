terraform {
  required_version = ">= 1.8.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.70"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  # Uncomment after bootstrapping your S3 state bucket and DynamoDB lock table:
  # backend "s3" {
  #   bucket         = "emirattest-terraform-state-me-central-1"
  #   key            = "prod/terraform.tfstate"
  #   region         = "me-central-1"
  #   dynamodb_table = "emirattest-terraform-locks"
  #   encrypt        = true
  # }
}

# Primary region: UAE (Dubai — me-central-1) for UAE PDPL (Federal Decree-Law 45/2021) data residency
provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
      Compliance  = "UAE-PDPL-45-2021"
      Domain      = var.domain_name
    }
  }
}

# Required by AWS for CloudFront ACM TLS certificates and CloudFront-scoped WAFv2 WebACLs
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
      Domain      = var.domain_name
    }
  }
}
