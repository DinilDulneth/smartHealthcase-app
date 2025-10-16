#!/bin/bash

# MongoDB Atlas Cloud Startup Script
# Make sure to set your environment variables before running this script

echo "Starting Smart Healthcare System with MongoDB Atlas..."

# Check if MONGODB_URI is set
if [ -z "$MONGODB_URI" ]; then
    echo "ERROR: MONGODB_URI environment variable is not set!"
    echo "Please set your MongoDB Atlas connection string:"
    echo "export MONGODB_URI='mongodb+srv://username:password@cluster.mongodb.net/healthcare_db?retryWrites=true&w=majority'"
    exit 1
fi

echo "Using MongoDB Atlas connection: $MONGODB_URI"

# Start the application with cloud profile
mvn spring-boot:run -Dspring-boot.run.profiles=cloud