# MongoDB Atlas Setup Guide

This guide will help you set up MongoDB Atlas (cloud database) for the Smart Healthcare System.

## 🌐 Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" or "Start Free"
3. Sign up with your email or use Google/GitHub authentication
4. Complete the account setup

## 🏗️ Step 2: Create a New Cluster

1. **Choose a Cloud Provider & Region**:
   - Select AWS, Google Cloud, or Azure
   - Choose a region closest to your location
   - For free tier, select the closest region to you

2. **Cluster Tier**:
   - Select "M0 Sandbox" (Free tier)
   - This gives you 512 MB storage (perfect for development)

3. **Cluster Name**:
   - Name your cluster (e.g., "healthcare-cluster")
   - Click "Create Cluster"

## 🔐 Step 3: Create Database User

1. **Go to Database Access**:
   - In the left sidebar, click "Database Access"
   - Click "Add New Database User"

2. **Authentication Method**:
   - Select "Password"
   - Create a username (e.g., "healthcare_user")
   - Generate a secure password or create your own
   - **IMPORTANT**: Save this password securely!

3. **Database User Privileges**:
   - Select "Atlas admin" (for full access)
   - Or "Read and write to any database" (more restrictive)

4. Click "Add User"

## 🌍 Step 4: Configure Network Access

1. **Go to Network Access**:
   - In the left sidebar, click "Network Access"
   - Click "Add IP Address"

2. **Add IP Address**:
   - For development: Click "Add Current IP Address"
   - For production: Add your server's IP address
   - For testing: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - **Note**: Allowing access from anywhere is less secure but convenient for development

3. Click "Confirm"

## 🔗 Step 5: Get Connection String

1. **Go to Clusters**:
   - In the left sidebar, click "Clusters"
   - Click "Connect" on your cluster

2. **Choose Connection Method**:
   - Select "Connect your application"
   - Choose "Node.js" as the driver
   - Copy the connection string

3. **Connection String Format**:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/healthcare_db?retryWrites=true&w=majority
   ```

## ⚙️ Step 6: Configure Your Application

### Option A: Using Environment Variables (Recommended)

1. **Set Environment Variables**:
   ```bash
   export MONGODB_URI="mongodb+srv://your-username:your-password@your-cluster.mongodb.net/healthcare_db?retryWrites=true&w=majority"
   export JWT_SECRET="your-super-secret-jwt-key"
   export CORS_ORIGINS="http://localhost:3000"
   ```

2. **Run the Application**:
   ```bash
   cd backend
   chmod +x start-cloud.sh
   ./start-cloud.sh
   ```

### Option B: Using Application Properties

1. **Update application-cloud.properties**:
   ```properties
   spring.data.mongodb.uri=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/healthcare_db?retryWrites=true&w=majority
   ```

2. **Run with Cloud Profile**:
   ```bash
   cd backend
   mvn spring-boot:run -Dspring-boot.run.profiles=cloud
   ```

## 🧪 Step 7: Test the Connection

1. **Start the Backend**:
   ```bash
   cd backend
   mvn spring-boot:run -Dspring-boot.run.profiles=cloud
   ```

2. **Check Logs**:
   - Look for "Connected to MongoDB Atlas" or similar success message
   - If you see connection errors, check your credentials and network access

3. **Start the Frontend**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Test the Application**:
   - Go to `http://localhost:3000`
   - Register a new user
   - The data should be stored in your MongoDB Atlas cluster

## 🔍 Step 8: Verify Data in Atlas

1. **Go to Collections**:
   - In MongoDB Atlas, click "Browse Collections"
   - You should see your `healthcare_db` database
   - Check for collections: `patients`, `doctors`, `appointments`, etc.

2. **View Sample Data**:
   - Click on any collection to see the data
   - The application automatically creates sample doctors and medical records

## 🚨 Troubleshooting

### Common Issues:

1. **Connection Timeout**:
   - Check your network access settings
   - Ensure your IP address is whitelisted
   - Try "Allow Access from Anywhere" temporarily

2. **Authentication Failed**:
   - Verify your username and password
   - Check if the user has proper database privileges
   - Ensure special characters in password are URL-encoded

3. **Database Not Found**:
   - The application will create the database automatically
   - Check if the database name in the connection string is correct

4. **SSL/TLS Issues**:
   - MongoDB Atlas requires SSL connections
   - Make sure your connection string includes `?retryWrites=true&w=majority`

### Connection String Examples:

**Correct Format**:
```
mongodb+srv://username:password@cluster0.abc123.mongodb.net/healthcare_db?retryWrites=true&w=majority
```

**With Special Characters in Password**:
```
mongodb+srv://username:pass%40word@cluster0.abc123.mongodb.net/healthcare_db?retryWrites=true&w=majority
```

## 🔒 Security Best Practices

1. **Use Strong Passwords**: Create complex passwords for database users
2. **Restrict Network Access**: Only allow specific IP addresses in production
3. **Use Environment Variables**: Never hardcode credentials in your code
4. **Regular Backups**: Enable automatic backups in Atlas
5. **Monitor Access**: Use Atlas monitoring to track database usage

## 📊 Monitoring Your Database

1. **Metrics**: View database performance metrics in Atlas
2. **Logs**: Check connection and query logs
3. **Alerts**: Set up alerts for unusual activity
4. **Backups**: Monitor backup status and restore points

## 🆓 Free Tier Limits

- **Storage**: 512 MB
- **Connections**: 100 concurrent connections
- **Bandwidth**: 1 GB per day
- **Backups**: 2 GB backup storage

These limits are sufficient for development and small applications.

## 🚀 Production Deployment

For production deployment:

1. **Upgrade Cluster**: Use M10 or higher tier
2. **Enable Encryption**: Use encryption at rest and in transit
3. **Set Up Monitoring**: Configure alerts and monitoring
4. **Regular Backups**: Enable continuous backups
5. **Security**: Implement proper access controls and auditing

## 📞 Support

- **MongoDB Atlas Documentation**: https://docs.atlas.mongodb.com/
- **Community Forum**: https://community.mongodb.com/
- **Support**: Available for paid plans

---

Your MongoDB Atlas setup is now complete! The healthcare system will automatically connect to your cloud database and store all data there.