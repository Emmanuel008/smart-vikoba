export interface User {
  address: string;
  name: string;
  email: string;
  isConnected: boolean;
}

export interface Group {
  address: string;
  name: string;
  description: string;
  contributionAmount: string;
  contributionInterval: number;
  maxMembers: number;
  memberCount: number;
  currentCycle: number;
  balance: string;
  isActive: boolean;
  creator: string;
  createdAt: number;
}

export interface Member {
  walletAddress: string;
  name: string;
  email: string;
  isActive: boolean;
  totalContributions: string;
  lastContributionTime: number;
  hasReceivedPayout: boolean;
  payoutOrder: number;
}

export interface Contribution {
  member: string;
  amount: string;
  timestamp: number;
  isProcessed: boolean;
}

export interface Payout {
  recipient: string;
  amount: string;
  timestamp: number;
  isProcessed: boolean;
}

export interface GroupFormData {
  name: string;
  description: string;
  contributionAmount: string;
  contributionInterval: number;
  maxMembers: number;
}

export interface WalletConnection {
  isConnected: boolean;
  address: string;
  chainId: number;
  provider: any;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  status: 'pending' | 'success' | 'failed';
  type: 'contribution' | 'payout' | 'group_creation';
}

export interface NotificationSettings {
  email: boolean;
  sms: boolean;
  push: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  walletAddress: string;
  notificationSettings: NotificationSettings;
  createdAt: number;
  lastLogin: number;
}
