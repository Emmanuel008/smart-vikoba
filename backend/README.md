# Chama Backend - Smart Contract Savings Groups

A Spring Boot backend application for managing decentralized savings groups (chamas) with smart contract integration.

## Features

- **Group Management**: Create, join, and manage savings groups
- **Member Management**: Add/remove members with payout ordering
- **Contribution Tracking**: Record and track member contributions
- **Payout Processing**: Automated payout distribution based on smart contracts
- **Smart Contract Integration**: Web3j integration for Ethereum/Polygon
- **MySQL Database**: Persistent storage for all group data
- **REST API**: Complete REST API for frontend integration

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher
- Node.js (for smart contract compilation)

## Database Setup

1. **Install MySQL** and ensure it's running
2. **Create Database**:
   ```sql
   CREATE DATABASE chama_db;
   ```
3. **Update Configuration** in `application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/chama_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
       username: root
       password: Emma@2025
   ```

## Smart Contract Setup

1. **Install Dependencies**:
   ```bash
   npm install -g @openzeppelin/contracts
   npm install -g hardhat
   ```

2. **Compile Contracts**:
   ```bash
   cd contracts
   npx hardhat compile
   ```

3. **Deploy Contracts** (update Web3Service with actual deployment logic)

## Running the Application

1. **Clone and Navigate**:
   ```bash
   cd backend
   ```

2. **Build the Application**:
   ```bash
   mvn clean install
   ```

3. **Run the Application**:
   ```bash
   mvn spring-boot:run
   ```

The API will be available at `http://localhost:8080/api`

## API Endpoints

### Groups
- `POST /api/groups` - Create a new group
- `GET /api/groups` - Get all groups
- `GET /api/groups/user/{walletAddress}` - Get user's groups
- `GET /api/groups/available` - Get available groups to join
- `GET /api/groups/{id}` - Get group by ID
- `PUT /api/groups/{id}` - Update group
- `DELETE /api/groups/{id}` - Deactivate group

### Smart Contract Integration
- Automatic contract deployment when creating groups
- Contribution processing through smart contracts
- Payout distribution via smart contracts
- Real-time balance updates

## Configuration

### Database
- **Host**: localhost:3306
- **Database**: chama_db
- **Username**: root
- **Password**: Emma@2025

### Web3
- **RPC URL**: https://polygon-rpc.com
- **Network ID**: 137 (Polygon)
- **Gas Price**: 20 Gwei
- **Gas Limit**: 3,000,000

## Development

### Project Structure
```
src/main/java/com/chama/backend/
├── controller/          # REST controllers
├── service/            # Business logic
├── repository/         # Data access layer
├── entity/            # JPA entities
├── dto/               # Data transfer objects
├── config/            # Configuration classes
└── exception/         # Custom exceptions
```

### Key Components

1. **GroupService**: Manages group operations and smart contract integration
2. **Web3Service**: Handles blockchain interactions
3. **GroupRepository**: Database operations for groups
4. **ChamaGroup.sol**: Smart contract for group logic

## Security

- CORS enabled for frontend integration
- Input validation on all endpoints
- Transaction verification for blockchain operations
- Secure credential management (update for production)

## Monitoring

- Actuator endpoints enabled
- Health checks available at `/api/actuator/health`
- Metrics at `/api/actuator/metrics`

## Production Deployment

1. Update database credentials
2. Configure production Web3 RPC endpoints
3. Set up proper private key management
4. Enable HTTPS
5. Configure logging levels
6. Set up monitoring and alerting

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure MySQL is running and credentials are correct
2. **Web3 Connection**: Check RPC URL and network connectivity
3. **Port Conflicts**: Default port is 8080, change if needed
4. **Memory Issues**: Increase JVM heap size for large datasets

### Logs

Check application logs for detailed error information:
```bash
tail -f logs/application.log
```
