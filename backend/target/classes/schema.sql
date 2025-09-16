-- Create database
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
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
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
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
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
