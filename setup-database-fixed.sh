#!/bin/bash

# Database setup script for Chama Backend
echo "Setting up MySQL database for Chama Backend..."

# MySQL connection details
MYSQL_USER="root"
MYSQL_PASSWORD="Emma@2025"
MYSQL_HOST="localhost"
MYSQL_PORT="3306"
DATABASE_NAME="chama_db"

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "MySQL is not running. Please start MySQL first."
    exit 1
fi

# Create SQL file
cat > /tmp/chama_setup.sql << 'EOF'
CREATE DATABASE IF NOT EXISTS chama_db;
USE chama_db;

-- Create groups table
CREATE TABLE IF NOT EXISTS `groups` (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    contract_address VARCHAR(42) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    contribution_amount DECIMAL(18,8) NOT NULL,
    contribution_interval_days INT NOT NULL,
    max_members INT NOT NULL,
    current_cycle INT NOT NULL DEFAULT 1,
    total_balance DECIMAL(18,8) NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    creator_address VARCHAR(42) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create members table
CREATE TABLE IF NOT EXISTS `members` (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    group_id BIGINT NOT NULL,
    wallet_address VARCHAR(42) NOT NULL,
    name VARCHAR(255),
    email VARCHAR(255),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    total_contributions DECIMAL(18,8) NOT NULL DEFAULT 0,
    last_contribution_time TIMESTAMP NULL,
    has_received_payout BOOLEAN NOT NULL DEFAULT FALSE,
    payout_order INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (group_id) REFERENCES `groups`(id) ON DELETE CASCADE,
    UNIQUE KEY unique_group_member (group_id, wallet_address)
);

-- Create contributions table
CREATE TABLE IF NOT EXISTS `contributions` (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    group_id BIGINT NOT NULL,
    member_address VARCHAR(42) NOT NULL,
    amount DECIMAL(18,8) NOT NULL,
    transaction_hash VARCHAR(66),
    is_processed BOOLEAN NOT NULL DEFAULT FALSE,
    cycle_number INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (group_id) REFERENCES `groups`(id) ON DELETE CASCADE
);

-- Create payouts table
CREATE TABLE IF NOT EXISTS `payouts` (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    group_id BIGINT NOT NULL,
    recipient_address VARCHAR(42) NOT NULL,
    amount DECIMAL(18,8) NOT NULL,
    transaction_hash VARCHAR(66),
    is_processed BOOLEAN NOT NULL DEFAULT FALSE,
    cycle_number INT NOT NULL,
    payout_order INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (group_id) REFERENCES `groups`(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_groups_creator ON `groups`(creator_address);
CREATE INDEX idx_groups_active ON `groups`(is_active);
CREATE INDEX idx_members_group ON `members`(group_id);
CREATE INDEX idx_members_wallet ON `members`(wallet_address);
CREATE INDEX idx_contributions_group ON `contributions`(group_id);
CREATE INDEX idx_contributions_member ON `contributions`(member_address);
CREATE INDEX idx_payouts_group ON `payouts`(group_id);
CREATE INDEX idx_payouts_recipient ON `payouts`(recipient_address);

-- Insert sample data
INSERT INTO `groups` (contract_address, name, description, contribution_amount, contribution_interval_days, max_members, creator_address) VALUES
('0x1234567890123456789012345678901234567890', 'Family Savings', 'Monthly family savings group', 0.1, 30, 10, '0x1234567890123456789012345678901234567890'),
('0x2345678901234567890123456789012345678901', 'Emergency Fund', 'Emergency fund for unexpected expenses', 0.05, 7, 20, '0x2345678901234567890123456789012345678901');

INSERT INTO `members` (group_id, wallet_address, name, email, is_active, total_contributions, payout_order) VALUES
(1, '0x1234567890123456789012345678901234567890', 'John Doe', 'john@example.com', TRUE, 0.5, 1),
(1, '0x2345678901234567890123456789012345678901', 'Jane Smith', 'jane@example.com', TRUE, 0.3, 2),
(2, '0x1234567890123456789012345678901234567890', 'John Doe', 'john@example.com', TRUE, 0.2, 1),
(2, '0x2345678901234567890123456789012345678901', 'Jane Smith', 'jane@example.com', TRUE, 0.15, 2);

SHOW TABLES;
EOF

# Execute SQL file
mysql -u$MYSQL_USER -p$MYSQL_PASSWORD -h$MYSQL_HOST -P$MYSQL_PORT < /tmp/chama_setup.sql

if [ $? -eq 0 ]; then
    echo "Database setup completed successfully!"
    echo "Database: $DATABASE_NAME"
    echo "Tables created: groups, members, contributions, payouts"
    echo "Sample data inserted"
else
    echo "Database setup failed. Please check your MySQL connection and credentials."
    exit 1
fi

# Clean up
rm -f /tmp/chama_setup.sql
