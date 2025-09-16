#!/bin/bash

# Start Chama Backend Application
echo "Starting Chama Backend Application..."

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

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "MySQL is not running. Please start MySQL first."
    echo "On macOS: brew services start mysql"
    echo "On Ubuntu: sudo systemctl start mysql"
    exit 1
fi

# Navigate to backend directory
cd backend

# Build the application
echo "Building Spring Boot application..."
mvn clean install -DskipTests

if [ $? -ne 0 ]; then
    echo "Build failed. Please check the errors above."
    exit 1
fi

# Start the application
echo "Starting Chama Backend on port 8080..."
echo "API will be available at: http://localhost:8080/api"
echo "Health check: http://localhost:8080/api/actuator/health"
echo ""
echo "Press Ctrl+C to stop the application"

mvn spring-boot:run
