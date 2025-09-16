#!/bin/bash

# Stop All Chama Services

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🛑 Stopping Chama Services...${NC}"

# Stop processes on specific ports
echo -e "${BLUE}Stopping services on ports 3000, 8080...${NC}"

# Kill processes on port 3000 (Frontend)
if lsof -ti:3000 >/dev/null 2>&1; then
    echo "Stopping Frontend (port 3000)..."
    lsof -ti:3000 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✅ Frontend stopped${NC}"
else
    echo "No process found on port 3000"
fi

# Kill processes on port 8080 (Backend)
if lsof -ti:8080 >/dev/null 2>&1; then
    echo "Stopping Backend (port 8080)..."
    lsof -ti:8080 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✅ Backend stopped${NC}"
else
    echo "No process found on port 8080"
fi

# Kill any remaining Java processes (Spring Boot)
echo "Stopping any remaining Spring Boot processes..."
pkill -f "spring-boot:run" 2>/dev/null || true
pkill -f "chama-backend" 2>/dev/null || true

# Kill any remaining Node processes (React)
echo "Stopping any remaining React processes..."
pkill -f "react-scripts" 2>/dev/null || true

echo -e "${GREEN}✅ All Chama services stopped${NC}"

# Optional: Stop MySQL (uncomment if needed)
# echo "Stopping MySQL..."
# brew services stop mysql
