#!/bin/bash

# Local MongoDB Startup Script

echo "Starting Smart Healthcare System with Local MongoDB..."

# Check if MongoDB is running locally
if ! pgrep -x "mongod" > /dev/null; then
    echo "WARNING: MongoDB doesn't appear to be running locally."
    echo "Please start MongoDB before running this script."
    echo "On Ubuntu/Debian: sudo systemctl start mongod"
    echo "On macOS: brew services start mongodb-community"
    echo "On Windows: net start MongoDB"
    echo ""
    echo "Continuing anyway..."
fi

# Start the application with local profile
mvn spring-boot:run -Dspring-boot.run.profiles=local