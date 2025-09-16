#!/bin/bash

# Quick Development Startup Script
# Starts only Backend and Frontend (assumes MySQL is already running)

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🚀 Starting Chama Development Environment${NC}"

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "❌ MySQL is not running. Please start MySQL first:"
    echo "   brew services start mysql"
    exit 1
fi

# Function to cleanup
cleanup() {
    echo -e "\n${BLUE}🛑 Stopping services...${NC}"
    jobs -p | xargs -r kill
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start Backend
echo -e "${BLUE}📦 Starting Backend...${NC}"
cd backend
mvn spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 8

# Start Frontend
echo -e "${BLUE}⚛️  Starting Frontend...${NC}"
cd ../frontend
npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!

echo -e "${GREEN}✅ Services started!${NC}"
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8080/api"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
wait
