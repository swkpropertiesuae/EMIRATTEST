variable "project" {
  description = "Project identifier prefix"
  type        = string
  default     = "emirattest"
}

variable "environment" {
  description = "Deployment environment (prod, staging)"
  type        = string
  default     = "prod"
}

variable "aws_region" {
  description = "Primary AWS region (me-central-1 = UAE Dubai for PDPL data residency)"
  type        = string
  default     = "me-central-1"
}

variable "domain_name" {
  description = "Primary apex domain name"
  type        = string
  default     = "emirattest.com"
}

variable "route53_zone_id" {
  description = "Existing Route 53 Hosted Zone ID for emirattest.com (leave empty to create a new zone)"
  type        = string
  default     = ""
}

variable "vpc_cidr" {
  description = "CIDR block for the production VPC"
  type        = string
  default     = "10.20.0.0/16"
}

variable "container_image_tag" {
  description = "Initial ECR image tag for ECS Fargate backend service"
  type        = string
  default     = "latest"
}

variable "ecs_cpu" {
  description = "Fargate task CPU units (512 = 0.5 vCPU, 1024 = 1 vCPU)"
  type        = number
  default     = 1024
}

variable "ecs_memory" {
  description = "Fargate task memory in MiB"
  type        = number
  default     = 2048
}

variable "ecs_min_tasks" {
  description = "Minimum ECS tasks across AZs for high availability"
  type        = number
  default     = 2
}

variable "ecs_max_tasks" {
  description = "Maximum ECS tasks during auto-scaling bursts"
  type        = number
  default     = 10
}

variable "db_instance_class" {
  description = "Amazon RDS PostgreSQL 16 instance class"
  type        = string
  default     = "db.t4g.medium"
}

variable "db_multi_az" {
  description = "Enable Multi-AZ standby failover for Amazon RDS"
  type        = bool
  default     = true
}

variable "alert_email" {
  description = "Operations email address subscribed to CloudWatch SNS critical alarms"
  type        = string
  default     = "ops@emirattest.com"
}

variable "sentry_dsn" {
  description = "Backend Sentry DSN (optional; leave empty to disable)"
  type        = string
  default     = ""
  sensitive   = true
}
