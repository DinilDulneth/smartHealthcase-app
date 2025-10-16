# Deployment Guide

This guide covers different ways to deploy the Smart Healthcare System.

## 🚀 Deployment Options

### 1. Local Development
- **Best for**: Development and testing
- **Database**: Local MongoDB or MongoDB Atlas
- **Setup**: Follow the Quick Start guide in README.md

### 2. Docker Deployment
- **Best for**: Containerized deployment
- **Database**: MongoDB Atlas (recommended) or local MongoDB container
- **Setup**: Use docker-compose

### 3. Cloud Deployment
- **Best for**: Production environments
- **Database**: MongoDB Atlas
- **Platforms**: AWS, Google Cloud, Azure, Heroku, etc.

## 🐳 Docker Deployment

### Prerequisites
- Docker and Docker Compose installed
- MongoDB Atlas account (recommended)

### Step 1: Set up MongoDB Atlas
Follow the [MongoDB Atlas Setup Guide](./MONGODB_ATLAS_SETUP.md)

### Step 2: Configure Environment Variables
Create a `.env` file in the project root:

```bash
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_db?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here

# CORS Configuration
CORS_ORIGINS=http://localhost:3000
```

### Step 3: Deploy with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Step 4: Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080

## ☁️ Cloud Deployment

### Heroku Deployment

#### Backend Deployment

1. **Create Heroku App**:
   ```bash
   # Install Heroku CLI
   # Create new app
   heroku create your-healthcare-backend
   ```

2. **Set Environment Variables**:
   ```bash
   heroku config:set MONGODB_URI="your-mongodb-atlas-uri"
   heroku config:set JWT_SECRET="your-jwt-secret"
   heroku config:set CORS_ORIGINS="https://your-frontend-url.herokuapp.com"
   ```

3. **Deploy**:
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

#### Frontend Deployment

1. **Update API URL**:
   ```javascript
   // In frontend/src/api/api.js
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-backend.herokuapp.com/api';
   ```

2. **Deploy to Heroku**:
   ```bash
   cd frontend
   # Add Heroku buildpack for React
   heroku create your-healthcare-frontend
   heroku buildpacks:set mars/create-react-app
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

### AWS Deployment

#### Using AWS Elastic Beanstalk

1. **Backend**:
   ```bash
   cd backend
   # Create deployment package
   mvn clean package
   # Deploy to Elastic Beanstalk
   eb init
   eb create production
   eb deploy
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm run build
   # Upload build folder to S3
   # Configure CloudFront distribution
   ```

#### Using AWS ECS with Docker

1. **Build and Push Images**:
   ```bash
   # Build backend image
   docker build -t healthcare-backend ./backend
   docker tag healthcare-backend:latest your-account.dkr.ecr.region.amazonaws.com/healthcare-backend:latest
   docker push your-account.dkr.ecr.region.amazonaws.com/healthcare-backend:latest

   # Build frontend image
   docker build -t healthcare-frontend ./frontend
   docker tag healthcare-frontend:latest your-account.dkr.ecr.region.amazonaws.com/healthcare-frontend:latest
   docker push your-account.dkr.ecr.region.amazonaws.com/healthcare-frontend:latest
   ```

2. **Create ECS Task Definition and Service**

### Google Cloud Platform

#### Using Cloud Run

1. **Backend**:
   ```bash
   cd backend
   # Build and push to Container Registry
   gcloud builds submit --tag gcr.io/PROJECT-ID/healthcare-backend ./backend
   # Deploy to Cloud Run
   gcloud run deploy healthcare-backend --image gcr.io/PROJECT-ID/healthcare-backend --platform managed --region us-central1 --allow-unauthenticated
   ```

2. **Frontend**:
   ```bash
   cd frontend
   # Build and push to Container Registry
   gcloud builds submit --tag gcr.io/PROJECT-ID/healthcare-frontend ./frontend
   # Deploy to Cloud Run
   gcloud run deploy healthcare-frontend --image gcr.io/PROJECT-ID/healthcare-frontend --platform managed --region us-central1 --allow-unauthenticated
   ```

## 🔧 Environment Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secret-key` |
| `CORS_ORIGINS` | Allowed CORS origins | `http://localhost:3000,https://yourdomain.com` |

### Optional Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `JWT_EXPIRATION` | JWT token expiration time (ms) | `86400000` (24 hours) |
| `SERVER_PORT` | Backend server port | `8080` |

## 🔒 Security Considerations

### Production Security Checklist

- [ ] Use strong, unique JWT secrets
- [ ] Enable HTTPS/SSL
- [ ] Configure proper CORS origins
- [ ] Set up MongoDB Atlas IP whitelisting
- [ ] Enable MongoDB Atlas encryption
- [ ] Use environment variables for secrets
- [ ] Set up monitoring and logging
- [ ] Regular security updates
- [ ] Database backups enabled

### MongoDB Atlas Security

1. **Network Access**:
   - Whitelist only necessary IP addresses
   - Remove 0.0.0.0/0 access in production

2. **Database Users**:
   - Create specific users with minimal privileges
   - Use strong passwords
   - Enable MFA if available

3. **Encryption**:
   - Enable encryption at rest
   - Use TLS/SSL for connections

## 📊 Monitoring and Logging

### Application Monitoring

1. **Health Checks**:
   ```bash
   # Backend health
   curl http://your-backend-url/actuator/health
   
   # Database connectivity
   curl http://your-backend-url/api/health
   ```

2. **Logs**:
   - Backend: Check application logs for errors
   - Frontend: Check browser console for errors
   - Database: Monitor MongoDB Atlas logs

### Performance Monitoring

1. **MongoDB Atlas**:
   - Monitor connection count
   - Check query performance
   - Set up alerts for high usage

2. **Application**:
   - Monitor response times
   - Check memory usage
   - Set up uptime monitoring

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Failed**:
   - Check MongoDB Atlas connection string
   - Verify network access settings
   - Check if database user has proper permissions

2. **CORS Errors**:
   - Verify CORS_ORIGINS environment variable
   - Check if frontend URL is included in allowed origins

3. **JWT Token Issues**:
   - Verify JWT_SECRET is set correctly
   - Check token expiration settings
   - Ensure consistent secret across deployments

4. **Build Failures**:
   - Check Node.js and Java versions
   - Verify all dependencies are installed
   - Check for syntax errors in code

### Debug Commands

```bash
# Check environment variables
printenv | grep -E "(MONGODB|JWT|CORS)"

# Test database connection
mongo "your-mongodb-uri" --eval "db.adminCommand('ping')"

# Check application logs
docker-compose logs backend
docker-compose logs frontend

# Test API endpoints
curl -X GET http://localhost:8080/api/appointments/doctors
```

## 📈 Scaling Considerations

### Horizontal Scaling

1. **Backend**:
   - Use load balancer
   - Deploy multiple instances
   - Use stateless design (JWT tokens)

2. **Database**:
   - Use MongoDB Atlas cluster scaling
   - Consider read replicas
   - Implement connection pooling

3. **Frontend**:
   - Use CDN for static assets
   - Implement caching strategies
   - Use service workers for offline support

### Vertical Scaling

1. **Increase Resources**:
   - More CPU and memory for backend
   - Larger MongoDB Atlas cluster
   - Better network bandwidth

2. **Optimize Performance**:
   - Database query optimization
   - Implement caching (Redis)
   - Use compression for API responses

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Backend
        run: |
          cd backend
          # Build and deploy backend
          
      - name: Deploy Frontend
        run: |
          cd frontend
          # Build and deploy frontend
```

This deployment guide should help you successfully deploy the Smart Healthcare System to various environments!