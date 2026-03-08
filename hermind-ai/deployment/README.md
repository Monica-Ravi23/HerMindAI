# HerMindAI Deployment

## AWS Deployment Overview

- **Backend**: Run FastAPI in Docker on EC2.
- **Database**: Use AWS RDS for PostgreSQL (or keep PostgreSQL in Docker for staging).
- **Storage**: Use S3 for media and model artifacts if needed.
- **Frontend**: Build Expo app and deploy to EAS or App Store / Play Store.

## Backend on EC2

1. Launch an EC2 instance (e.g. t3.small) with Amazon Linux 2.
2. Install Docker and Docker Compose.
3. Clone the repo and copy `backend/` and `docker-compose.yml` (adjust to use RDS URL).
4. Set environment variables (e.g. in `.env`):
   - `DATABASE_URL` = RDS endpoint
   - `JWT_SECRET` = strong random secret
5. Run:
   ```bash
   docker-compose up -d
   ```
6. Point a load balancer or nginx to port 8000 and set CORS if needed.

## RDS PostgreSQL

1. Create an RDS PostgreSQL 15 instance in the same VPC as EC2.
2. Set security group to allow EC2 on port 5432.
3. Use the RDS endpoint as `DATABASE_URL` in the backend.

## S3

- Create a bucket for assets (e.g. `hermind-ai-assets`).
- Configure backend to use AWS credentials for uploads if you add file upload later.

## Frontend

- Set `EXPO_PUBLIC_API_URL` to your backend URL (e.g. `https://api.hermindai.com`).
- Build: `eas build` (Expo Application Services) or `expo build` for standalone.
