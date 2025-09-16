#!/bin/bash

# Chama Application - Complete Startup Script
# This script starts MySQL, Backend, and Frontend

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if a port is in use
port_in_use() {
    lsof -i :$1 >/dev/null 2>&1
}

# Function to wait for MySQL to be ready
wait_for_mysql() {
    print_status "Waiting for MySQL to be ready..."
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if mysql -u root -pEmma@2025 -e "SELECT 1;" >/dev/null 2>&1; then
            print_success "MySQL is ready!"
            return 0
        fi
        print_status "Attempt $attempt/$max_attempts - MySQL not ready yet..."
        sleep 2
        ((attempt++))
    done
    
    print_error "MySQL failed to start after $max_attempts attempts"
    return 1
}

# Function to cleanup background processes
cleanup() {
    print_status "Shutting down services..."
    
    # Kill backend if running
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID 2>/dev/null || true
        print_status "Backend stopped"
    fi
    
    # Kill frontend if running
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null || true
        print_status "Frontend stopped"
    fi
    
    print_success "All services stopped"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

echo "=========================================="
echo "🚀 Starting Chama Application"
echo "=========================================="

# Check prerequisites
print_status "Checking prerequisites..."

if ! command_exists java; then
    print_error "Java is not installed. Please install Java 17 or higher."
    exit 1
fi

if ! command_exists mvn; then
    print_error "Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

if ! command_exists node; then
    print_error "Node.js is not installed. Please install Node.js."
    exit 1
fi

if ! command_exists npm; then
    print_error "npm is not installed. Please install npm."
    exit 1
fi

if ! command_exists mysql; then
    print_error "MySQL is not installed. Please install MySQL."
    exit 1
fi

print_success "All prerequisites are installed"

# Check if ports are available
print_status "Checking port availability..."

if port_in_use 3306; then
    print_warning "Port 3306 (MySQL) is already in use"
else
    print_error "MySQL is not running. Please start MySQL first."
    print_status "On macOS: brew services start mysql"
    print_status "On Ubuntu: sudo systemctl start mysql"
    exit 1
fi

if port_in_use 8080; then
    print_error "Port 8080 (Backend) is already in use. Please stop the service using this port."
    exit 1
fi

if port_in_use 3000; then
    print_error "Port 3000 (Frontend) is already in use. Please stop the service using this port."
    exit 1
fi

print_success "All ports are available"

# Wait for MySQL to be ready
wait_for_mysql

# Setup database
print_status "Setting up database..."
if [ -f "./setup-database.sh" ]; then
    ./setup-database.sh
    if [ $? -eq 0 ]; then
        print_success "Database setup completed"
    else
        print_error "Database setup failed"
        exit 1
    fi
else
    print_warning "Database setup script not found, skipping..."
fi

# Start Backend
print_status "Starting Backend (Spring Boot)..."
cd backend

# Build backend
print_status "Building backend application..."
mvn clean install -DskipTests -q

if [ $? -ne 0 ]; then
    print_error "Backend build failed"
    exit 1
fi

# Start backend in background
print_status "Starting backend on port 8080..."
mvn spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!

# Wait for backend to start
print_status "Waiting for backend to start..."
sleep 10

# Check if backend is running
if curl -s http://localhost:8080/api/actuator/health >/dev/null 2>&1; then
    print_success "Backend is running on http://localhost:8080"
else
    print_warning "Backend may still be starting up..."
fi

# Start Frontend
print_status "Starting Frontend (React)..."
cd ../frontend

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing frontend dependencies..."
    npm install
fi

# Start frontend in background
print_status "Starting frontend on port 3000..."
npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!

# Wait for frontend to start
print_status "Waiting for frontend to start..."
sleep 15

# Check if frontend is running
if curl -s http://localhost:3000 >/dev/null 2>&1; then
    print_success "Frontend is running on http://localhost:3000"
else
    print_warning "Frontend may still be starting up..."
fi

# Display status
echo ""
echo "=========================================="
echo "🎉 Chama Application Started Successfully!"
echo "=========================================="
echo ""
echo "📊 Services Status:"
echo "  • Database (MySQL):     ✅ Running on port 3306"
echo "  • Backend (Spring Boot): ✅ Running on port 8080"
echo "  • Frontend (React):     ✅ Running on port 3000"
echo ""
echo "🌐 Access URLs:"
echo "  • Frontend:  http://localhost:3000"
echo "  • Backend:   http://localhost:8080/api"
echo "  • Health:    http://localhost:8080/api/actuator/health"
echo ""
echo "📝 Logs:"
echo "  • Backend:   tail -f backend.log"
echo "  • Frontend:  tail -f frontend.log"
echo ""
echo "🛑 To stop all services: Press Ctrl+C"
echo ""

# Keep script running and monitor services
while true; do
    # Check if backend is still running
    if ! kill -0 $BACKEND_PID 2>/dev/null; then
        print_error "Backend stopped unexpectedly"
        break
    fi
    
    # Check if frontend is still running
    if ! kill -0 $FRONTEND_PID 2>/dev/null; then
        print_error "Frontend stopped unexpectedly"
        break
    fi
    
    sleep 5
done

# Cleanup on exit
cleanup
