# 🚀 URL Shortener API (AWS SAM + TypeScript + LocalStack)

A serverless URL shortener built using AWS SAM, TypeScript, DynamoDB, and S3 with full local development support via LocalStack.

---

## Features

- [x] Create short URLs
- [x] Redirect to original URLs
- [x] Track click analytics
- Store QR codes in S3
- [x] Fully local development (LocalStack)
- [x] Infrastructure as Code (AWS SAM)

---

## Tech Stack

- AWS Lambda (Node.js 24)
- AWS API Gateway
- DynamoDB
- S3
- SQS
- AWS SAM CLI
- TypeScript
- Docker (LocalStack)

---

## Project Structure

```text
src/
├── handlers/
│   ├── create-url.ts
│   ├── redirect.ts
│   └── analytics.ts
│
├── services/
├── repositories/
├── shared/
├── config/
├── constants/

events/
template.yaml
env.json
docker-compose.yml
```
---

## Prerequisites

Install:
```
Node.js 24+
Docker
AWS CLI v2
AWS SAM CLI
```

---

## Installation

Install packages:
```
npm --prefix src install

```

---



## Start LocalStack
```
docker compose up -d
```
LocalStack provides:
```
DynamoDB
S3
```
Endpoint:
```
http://localhost:4566
```

---

## Setup Local Resources

### Option 1: Script (Recommended)
```
npm --prefix src run local:setup
```
### Option 2: Manual Setup
Create DynamoDB Table
```
aws dynamodb create-table \
  --table-name UrlTable \
  --attribute-definitions AttributeName=shortCode,AttributeType=S \
  --key-schema AttributeName=shortCode,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --endpoint-url=http://localhost:4566
```
Create S3 Bucket
```
aws s3 mb s3://url-shortener-qr \
  --endpoint-url=http://localhost:4566
```

## Environment Variables (Local)
env.json
```
{
  "CreateUrlFunction": {
    "URL_TABLE": "UrlTable",
    "QR_BUCKET": "url-shortener-qr",
    "AWS_ENDPOINT_URL": "http://host.docker.internal:4566",
    "AWS_ACCESS_KEY_ID": "test",
    "AWS_SECRET_ACCESS_KEY": "test"
  }
}
```
## Build Project
```
sam build
```

## Run Locally
```
sam local start-api --env-vars env.json
```

API runs at:
```
http://localhost:3000
```
## API Endpoints
Create Short URL
```
POST /urls
```
Request:
```
{
  "longUrl": "https://google.com"
}
```
Redirect URL
```
GET /{shortCode}
```

Analytics
```
GET /analytics/{shortCode}
```
## Test API
```
curl -X POST http://localhost:3000/urls \
-H "Content-Type: application/json" \
-d '{
  "longUrl": "https://google.com"
}'
```

```
curl -X GET http://localhost:3000/<samplecode>
```

```
curl -X GET http://localhost:3000/analytics/<samplecode>
```

## Deploy to AWS
```
sam deploy
```
## Architecture
Local
```
Lambda → LocalStack → DynamoDB + S3
```
AWS
```
API Gateway → Lambda → DynamoDB + S3
```

## Cleanup
```
sam delete --stack-name url-shortener-api
```
