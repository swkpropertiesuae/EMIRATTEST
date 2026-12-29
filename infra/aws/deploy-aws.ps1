<#
.SYNOPSIS
  One-Click Enterprise AWS Deployment for Emirattest.com (UAE me-central-1)
  Requires ONLY AWS CLI (`aws login` or configured IAM profile) — zero local Docker or Terraform needed!
.EXAMPLE
  aws login
  .\infra\aws\deploy-aws.ps1 -Region me-central-1 -DomainName emirattest.com -AlertEmail ops@emirattest.com
#>
param(
  [string]$Profile = "emirattest",
  [string]$Region = "eu-north-1",
  [string]$Environment = "prod",
  [string]$DomainName = "emirattest.com",
  [string]$AcmCertificateArn = "arn:aws:acm:us-east-1:577459329767:certificate/20e24563-8f5b-4403-872c-8140d113707e",
  [string]$AlertEmail = "ops@emirattest.com",
  [string]$SentryDsn = "",
  [string]$DbInstanceClass = "db.t4g.micro",
  [string]$DbMultiAZ = "false",
  [int]$InitialEcsDesiredCount = 1,
  [int]$TargetEcsDesiredCount = 1
)

$ErrorActionPreference = "Stop"
$StackName = "emirattest-$Environment-enterprise"
$RepoRoot = (Resolve-Path "$PSScriptRoot\..\..").Path

Write-Host "1/5 Verifying AWS CLI identity (profile=$Profile, region=$Region)..." -ForegroundColor Cyan
aws sts get-caller-identity --profile $Profile --region $Region | Out-Null

Write-Host "2/5 Validating CloudFormation template..." -ForegroundColor Cyan
aws cloudformation validate-template --profile $Profile --region $Region --template-body "file://$PSScriptRoot\emirattest-aws-stack.yaml" | Out-Null

Write-Host "3/5 Deploying Enterprise CloudFormation stack ($StackName in $Region)..." -ForegroundColor Cyan
aws cloudformation deploy `
  --profile $Profile `
  --region $Region `
  --stack-name $StackName `
  --template-file "$PSScriptRoot\emirattest-aws-stack.yaml" `
  --capabilities CAPABILITY_IAM `
  --parameter-overrides `
    EnvironmentName=$Environment `
    DomainName=$DomainName `
    AcmCertificateArn=$AcmCertificateArn `
    AlertEmail=$AlertEmail `
    SentryDsn=$SentryDsn `
    DbInstanceClass=$DbInstanceClass `
    DbMultiAZ=$DbMultiAZ `
    InitialEcsDesiredCount=$InitialEcsDesiredCount `
    TargetEcsDesiredCount=$TargetEcsDesiredCount

$Outputs = aws cloudformation describe-stacks --profile $Profile --region $Region --stack-name $StackName --query "Stacks[0].Outputs" | ConvertFrom-Json
$OutMap = @{}
foreach ($o in $Outputs) { $OutMap[$o.OutputKey] = $o.OutputValue }

Write-Host "4/5 Packaging source bundle & triggering AWS CodeBuild (builds Docker -> ECR -> ECS -> S3 -> CloudFront)..." -ForegroundColor Cyan
$ZipPath = Join-Path $env:TEMP "emirattest-src.zip"
if (Test-Path $ZipPath) { Remove-Item $ZipPath -Force }
Compress-Archive -Path "$RepoRoot\package.json", "$RepoRoot\package-lock.json", "$RepoRoot\Dockerfile", "$RepoRoot\.dockerignore", "$RepoRoot\server", "$RepoRoot\web", "$RepoRoot\infra" -DestinationPath $ZipPath -Force
aws s3 cp $ZipPath "s3://$($OutMap.VaultBucketName)/codebuild-source/emirattest-src.zip" --profile $Profile --region $Region
$BuildId = aws codebuild start-build --profile $Profile --project-name $OutMap.CodeBuildProjectName --region $Region --query "build.id" --output text

Write-Host "5/5 Syncing built frontend directly to S3 for immediate CloudFront availability..." -ForegroundColor Cyan
aws s3 sync "$RepoRoot\web\dist" "s3://$($OutMap.FrontendBucketName)" --delete --exclude "index.html" --exclude "sw.js" --cache-control "public,max-age=31536000,immutable" --profile $Profile --region $Region
aws s3 cp "$RepoRoot\web\dist\index.html" "s3://$($OutMap.FrontendBucketName)/index.html" --cache-control "no-cache,no-store,must-revalidate" --profile $Profile --region $Region
aws s3 cp "$RepoRoot\web\dist\sw.js" "s3://$($OutMap.FrontendBucketName)/sw.js" --cache-control "no-cache,no-store,must-revalidate" --profile $Profile --region $Region

Write-Host ""
Write-Host "========================================================================" -ForegroundColor Green
Write-Host "EMIRATTEST.COM ENTERPRISE AWS STACK DEPLOYED ($Region)" -ForegroundColor Green
Write-Host "Live CloudFront HTTPS URL : $($OutMap.LiveCloudFrontUrl)" -ForegroundColor White
Write-Host "ALB Backend DNS           : $($OutMap.AlbDnsName)" -ForegroundColor White
Write-Host "RDS PostgreSQL 16 Endpoint: $($OutMap.RdsEndpoint)" -ForegroundColor White
Write-Host "AWS CodeBuild Job ID      : $BuildId" -ForegroundColor White
Write-Host "========================================================================" -ForegroundColor Green
