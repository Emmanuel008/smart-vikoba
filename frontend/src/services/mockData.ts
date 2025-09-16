import { Group, User, Member, Contribution, Payout } from '../types';

// Mock user data
export const mockUser: User = {
  address: '0x1234567890123456789012345678901234567890',
  name: 'John Doe',
  email: 'john@example.com',
  isConnected: true
};

// Mock groups data
export const mockGroups: Group[] = [
  {
    address: '0x1111111111111111111111111111111111111111',
    name: 'Family Savings',
    description: 'Monthly family savings group',
    contributionAmount: '0.1',
    contributionInterval: 30,
    maxMembers: 10,
    memberCount: 5,
    currentCycle: 3,
    balance: '0.5',
    isActive: true,
    creator: '0x1234567890123456789012345678901234567890',
    createdAt: Date.now() / 1000 - 86400 * 30 // 30 days ago
  },
  {
    address: '0x2222222222222222222222222222222222222222',
    name: 'Work Colleagues',
    description: 'Weekly savings with work colleagues',
    contributionAmount: '0.05',
    contributionInterval: 7,
    maxMembers: 8,
    memberCount: 6,
    currentCycle: 2,
    balance: '0.3',
    isActive: true,
    creator: '0x1234567890123456789012345678901234567890',
    createdAt: Date.now() / 1000 - 86400 * 14 // 14 days ago
  },
  {
    address: '0x3333333333333333333333333333333333333333',
    name: 'Community Fund',
    description: 'Community development fund',
    contributionAmount: '0.2',
    contributionInterval: 14,
    maxMembers: 15,
    memberCount: 12,
    currentCycle: 1,
    balance: '2.4',
    isActive: true,
    creator: '0x1234567890123456789012345678901234567890',
    createdAt: Date.now() / 1000 - 86400 * 7 // 7 days ago
  }
];

// Mock members data
export const mockMembers: { [groupId: string]: Member[] } = {
  '0x1111111111111111111111111111111111111111': [
    {
      walletAddress: '0x1234567890123456789012345678901234567890',
      name: 'John Doe',
      email: 'john@example.com',
      isActive: true,
      totalContributions: '0.3',
      lastContributionTime: Date.now() / 1000 - 86400 * 5,
      hasReceivedPayout: false,
      payoutOrder: 0
    },
    {
      walletAddress: '0x2345678901234567890123456789012345678901',
      name: 'Jane Smith',
      email: 'jane@example.com',
      isActive: true,
      totalContributions: '0.3',
      lastContributionTime: Date.now() / 1000 - 86400 * 3,
      hasReceivedPayout: false,
      payoutOrder: 1
    },
    {
      walletAddress: '0x3456789012345678901234567890123456789012',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      isActive: true,
      totalContributions: '0.2',
      lastContributionTime: Date.now() / 1000 - 86400 * 7,
      hasReceivedPayout: true,
      payoutOrder: 2
    }
  ],
  '0x2222222222222222222222222222222222222222': [
    {
      walletAddress: '0x1234567890123456789012345678901234567890',
      name: 'John Doe',
      email: 'john@example.com',
      isActive: true,
      totalContributions: '0.1',
      lastContributionTime: Date.now() / 1000 - 86400 * 2,
      hasReceivedPayout: false,
      payoutOrder: 0
    },
    {
      walletAddress: '0x4567890123456789012345678901234567890123',
      name: 'Alice Brown',
      email: 'alice@example.com',
      isActive: true,
      totalContributions: '0.1',
      lastContributionTime: Date.now() / 1000 - 86400 * 1,
      hasReceivedPayout: false,
      payoutOrder: 1
    }
  ]
};

// Mock contributions data
export const mockContributions: { [groupId: string]: Contribution[] } = {
  '0x1111111111111111111111111111111111111111': [
    {
      member: '0x1234567890123456789012345678901234567890',
      amount: '0.1',
      timestamp: Date.now() / 1000 - 86400 * 5,
      isProcessed: true
    },
    {
      member: '0x2345678901234567890123456789012345678901',
      amount: '0.1',
      timestamp: Date.now() / 1000 - 86400 * 3,
      isProcessed: true
    }
  ]
};

// Mock payouts data
export const mockPayouts: { [groupId: string]: Payout[] } = {
  '0x1111111111111111111111111111111111111111': [
    {
      recipient: '0x3456789012345678901234567890123456789012',
      amount: '0.5',
      timestamp: Date.now() / 1000 - 86400 * 10,
      isProcessed: true
    }
  ]
};

// Mock API responses
export const mockApiResponses = {
  getUserGroups: (userAddress: string) => {
    return mockGroups.map(group => group.address);
  },
  
  getGroupInfo: (groupAddress: string) => {
    return mockGroups.find(group => group.address === groupAddress);
  },
  
  getMembers: (groupAddress: string) => {
    return mockMembers[groupAddress] || [];
  },
  
  getContributions: (groupAddress: string) => {
    return mockContributions[groupAddress] || [];
  },
  
  getPayouts: (groupAddress: string) => {
    return mockPayouts[groupAddress] || [];
  }
};
