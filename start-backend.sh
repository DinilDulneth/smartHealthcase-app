#!/bin/bash

echo "Starting Smart Healthcare System Backend..."
echo "=========================================="

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "MongoDB is not running. Please start MongoDB first."
    echo "On Ubuntu/Debian: sudo systemctl start mongod"
    echo "On macOS: brew services start mongodb-community"
    echo "On Windows: net start MongoDB"
    exit 1
fi

# Navigate to backend directory
cd backend

# Clean and install dependencies
echo "Installing dependencies..."
mvn clean install -DskipTests

# Start the application
echo "Starting Spring Boot application..."
mvn spring-boot:run