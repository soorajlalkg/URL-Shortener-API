#!/bin/bash

set -e

echo "🚀 Starting LocalStack setup..."

ENDPOINT="http://localhost:4566"

echo "📦 Creating DynamoDB table..."

aws dynamodb create-table \
  --table-name UrlTable \
  --attribute-definitions AttributeName=shortCode,AttributeType=S \
  --key-schema AttributeName=shortCode,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --endpoint-url $ENDPOINT || true

echo "🪣 Creating S3 bucket..."

aws s3 mb s3://url-shortener-qr \
  --endpoint-url $ENDPOINT || true

echo "✅ LocalStack setup completed!"
