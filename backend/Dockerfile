# Use OpenJDK 17 as base image
FROM openjdk:17-jdk-slim

# Set working directory
WORKDIR /app

# Copy Maven files
COPY pom.xml .
COPY src ./src

# Install Maven
RUN apt-get update && apt-get install -y maven && rm -rf /var/lib/apt/lists/*

# Build the application
RUN mvn clean package -DskipTests

# Expose port
EXPOSE 8080

# Set environment variables for MongoDB Atlas
ENV SPRING_PROFILES_ACTIVE=cloud

# Run the application
CMD ["java", "-jar", "target/smart-healthcare-system-0.0.1-SNAPSHOT.jar"]