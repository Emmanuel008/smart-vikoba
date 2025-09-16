# 🏦 Smart Contract Chama - Decentralized Savings Groups

A complete full-stack application for managing decentralized savings groups (chamas) using smart contracts, Spring Boot backend, and React frontend.

## 🚀 Quick Start

### Option 1: Start Everything (Recommended)
```bash
# Start database, backend, and frontend
./start-all.sh
```

### Option 2: Development Mode (MySQL must be running)
```bash
# Start only backend and frontend
./start-dev.sh
```

### Option 3: Stop All Services
```bash
# Stop all running services
./stop-all.sh
```

## 📋 Prerequisites

- **Java 17+** - For Spring Boot backend
- **Maven 3.6+** - For building backend
- **Node.js 16+** - For React frontend
- **MySQL 8.0+** - For database
- **Git** - For version control

## 🛠️ Installation

### 1. Clone Repository
```bash
git clone <repository-url>
cd smartcontractchama
```

### 2. Database Setup
```bash
# Start MySQL (macOS)
brew services start mysql

# Start MySQL (Ubuntu)
sudo systemctl start mysql

# Setup database and tables
./setup-database.sh
```

### 3. Install Dependencies

**Backend:**
```bash
cd backend
mvn clean install
```

**Frontend:**
```bash
cd frontend
npm install
```

**Smart Contracts:**
```bash
cd contracts
npm install
```

## 🏗️ Architecture

```
smartcontractchama/
├── 📁 frontend/          # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── contexts/     # Wallet context
│   │   ├── services/     # API services
│   │   └── types/        # TypeScript types
│   └── package.json
├── 📁 backend/           # Spring Boot backend
│   ├── src/main/java/
│   │   ├── controller/   # REST controllers
│   │   ├── service/      # Business logic
│   │   ├── repository/   # Data access
│   │   ├── entity/       # JPA entities
│   │   └── dto/          # Data transfer objects
│   └── pom.xml
├── 📁 contracts/         # Smart contracts
│   ├── ChamaGroup.sol    # Main contract
│   ├── package.json
│   └── hardhat.config.js
├── 🚀 start-all.sh       # Start everything
├── 🚀 start-dev.sh       # Start dev mode
├── 🛑 stop-all.sh        # Stop everything
└── 📊 setup-database.sh  # Database setup
```

## 🔧 Configuration

### Database Configuration
- **Host**: localhost:3306
- **Database**: chama_db
- **Username**: root
- **Password**: Emma@2025

### Backend Configuration
- **Port**: 8080
- **API Base**: http://localhost:8080/api
- **Health Check**: http://localhost:8080/api/actuator/health

### Frontend Configuration
- **Port**: 3000
- **URL**: http://localhost:3000
- **API Integration**: Connects to backend API

## 📡 API Endpoints

### Groups
- `POST /api/groups` - Create new group
- `GET /api/groups` - List all groups
- `GET /api/groups/user/{address}` - User's groups
- `GET /api/groups/available` - Available groups
- `GET /api/groups/{id}` - Get group details
- `PUT /api/groups/{id}` - Update group
- `DELETE /api/groups/{id}` - Deactivate group

### Smart Contract Integration
- Automatic contract deployment
- Contribution processing
- Payout distribution
- Real-time balance updates

## 🔐 Smart Contract Features

### ChamaGroup.sol
- **Group Creation**: Deploy new savings groups
- **Member Management**: Join/leave groups with payout ordering
- **Contributions**: Secure contribution processing
- **Payouts**: Automated payout distribution
- **Cycle Management**: Track contribution cycles
- **Security**: ReentrancyGuard, Ownable, Pausable

### Supported Networks
- **Polygon**: Main network (Chain ID: 137)
- **Celo**: Alternative network (Chain ID: 42220)
- **Hardhat**: Local development

## 🎯 Features

### Frontend Features
- ✅ Wallet connection (MetaMask)
- ✅ Group creation and management
- ✅ Member dashboard
- ✅ Contribution tracking
- ✅ Payout management
- ✅ Real-time updates
- ✅ Responsive design

### Backend Features
- ✅ REST API with Spring Boot
- ✅ MySQL database integration
- ✅ Smart contract integration
- ✅ Member management
- ✅ Contribution tracking
- ✅ Payout processing
- ✅ CORS configuration

### Smart Contract Features
- ✅ Decentralized group logic
- ✅ Secure contribution handling
- ✅ Automated payout distribution
- ✅ Member verification
- ✅ Cycle management
- ✅ Emergency functions

## 🚦 Development

### Start Development
```bash
# Start all services
./start-all.sh

# Or start in development mode
./start-dev.sh
```

### View Logs
```bash
# Backend logs
tail -f backend.log

# Frontend logs
tail -f frontend.log
```

### Stop Services
```bash
# Stop all services
./stop-all.sh
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Smart Contract Tests
```bash
cd contracts
npx hardhat test
```

## 📦 Deployment

### Backend Deployment
```bash
cd backend
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy build/ folder to your hosting service
```

### Smart Contract Deployment
```bash
cd contracts
npx hardhat run scripts/deploy.js --network polygon
```

## 🔧 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using the port
   lsof -i :3000
   lsof -i :8080
   
   # Kill the process
   kill -9 <PID>
   ```

2. **MySQL Connection Failed**
   ```bash
   # Check if MySQL is running
   brew services list | grep mysql
   
   # Start MySQL
   brew services start mysql
   ```

3. **Build Failures**
   ```bash
   # Clean and rebuild
   mvn clean install
   npm install
   ```

4. **Database Issues**
   ```bash
   # Reset database
   ./setup-database.sh
   ```

## 📊 Monitoring

### Health Checks
- **Backend**: http://localhost:8080/api/actuator/health
- **Frontend**: http://localhost:3000

### Logs
- **Backend**: `backend.log`
- **Frontend**: `frontend.log`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the logs for error details

---

**Happy Coding! 🚀**# smart-vikoba
