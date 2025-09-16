import { ethers, Provider, Signer, parseEther, formatEther } from 'ethers';
import { Group, Member, Contribution, Payout, GroupFormData } from '../types';

// Contract ABIs (simplified - in production, these would be imported from compiled contracts)
const CHAMA_FACTORY_ABI = [
  "function createGroup(string memory _groupName, string memory _groupDescription, uint256 _contributionAmount, uint256 _contributionInterval, uint256 _maxMembers) external returns (address)",
  "function getUserGroups(address _user) external view returns (address[])",
  "function getAllGroups() external view returns (address[])",
  "function getGroupInfo(address _groupAddress) external view returns (tuple(address groupAddress, string groupName, address creator, uint256 createdAt, bool isActive))",
  "function joinGroup(address _groupAddress) external",
  "function getTotalGroups() external view returns (uint256)",
  "event GroupCreated(address indexed groupAddress, address indexed creator, string groupName, uint256 contributionAmount, uint256 contributionInterval, uint256 maxMembers)"
];

const CHAMA_ABI = [
  "function addMember(address _memberAddress, string memory _name, string memory _email) external",
  "function contribute() external payable",
  "function processPayoutManually() external",
  "function getMemberInfo(address _member) external view returns (tuple(address walletAddress, string name, string email, bool isActive, uint256 totalContributions, uint256 lastContributionTime, bool hasReceivedPayout, uint256 payoutOrder))",
  "function getContributionInfo(uint256 _cycle, address _member) external view returns (tuple(address member, uint256 amount, uint256 timestamp, bool isProcessed))",
  "function getPayoutInfo(uint256 _cycle) external view returns (tuple(address recipient, uint256 amount, uint256 timestamp, bool isProcessed))",
  "function getGroupInfo() external view returns (string memory, string memory, uint256, uint256, uint256, uint256, uint256, uint256)",
  "function getActiveMembers() external view returns (address[])",
  "event MemberAdded(address indexed member, string name, string email)",
  "event ContributionReceived(address indexed member, uint256 amount, uint256 cycle)",
  "event PayoutProcessed(address indexed recipient, uint256 amount, uint256 cycle)"
];

// Contract addresses (these would be set based on deployment)
const CHAMA_FACTORY_ADDRESS = process.env.REACT_APP_CHAMA_FACTORY_ADDRESS || '0x5FbDB2315678afecb367f032d93F642f64180aa3';

export class ContractService {
  private provider: Provider;
  private signer: Signer | null = null;
  private chamaFactory: ethers.Contract | null = null;

  constructor(provider: Provider, signer?: Signer) {
    this.provider = provider;
    this.signer = signer || null;
    this.initializeContracts();
  }

  private initializeContracts() {
    if (this.signer) {
      this.chamaFactory = new ethers.Contract(
        CHAMA_FACTORY_ADDRESS,
        CHAMA_FACTORY_ABI,
        this.signer
      );
    }
  }

  setSigner(signer: ethers.Signer) {
    this.signer = signer;
    this.initializeContracts();
  }

  // Group Factory Methods
  async createGroup(groupData: GroupFormData): Promise<string> {
    if (!this.chamaFactory || !this.signer) {
      throw new Error('Wallet not connected');
    }

    const tx = await this.chamaFactory.createGroup(
      groupData.name,
      groupData.description,
      parseEther(groupData.contributionAmount),
      groupData.contributionInterval,
      groupData.maxMembers
    );

    const receipt = await tx.wait();
    const event = receipt.events?.find((e: any) => e.event === 'GroupCreated');
    
    if (!event) {
      throw new Error('Group creation event not found');
    }

    return event.args.groupAddress;
  }

  async getUserGroups(userAddress: string): Promise<string[]> {
    if (!this.chamaFactory) {
      throw new Error('Contract not initialized');
    }

    return await this.chamaFactory.getUserGroups(userAddress);
  }

  async getAllGroups(): Promise<string[]> {
    if (!this.chamaFactory) {
      throw new Error('Contract not initialized');
    }

    return await this.chamaFactory.getAllGroups();
  }

  async getGroupInfo(groupAddress: string): Promise<Group> {
    if (!this.chamaFactory) {
      throw new Error('Contract not initialized');
    }

    const factoryInfo = await this.chamaFactory.getGroupInfo(groupAddress);
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    const groupDetails = await groupContract.getGroupInfo();

    return {
      address: groupAddress,
      name: groupDetails[0],
      description: groupDetails[1],
      contributionAmount: formatEther(groupDetails[2]),
      contributionInterval: groupDetails[3].toNumber(),
      maxMembers: groupDetails[4].toNumber(),
      memberCount: groupDetails[5].toNumber(),
      currentCycle: groupDetails[6].toNumber(),
      balance: formatEther(groupDetails[7]),
      isActive: factoryInfo.isActive,
      creator: factoryInfo.creator,
      createdAt: factoryInfo.createdAt.toNumber()
    };
  }

  async joinGroup(groupAddress: string): Promise<void> {
    if (!this.chamaFactory || !this.signer) {
      throw new Error('Wallet not connected');
    }

    const tx = await this.chamaFactory.joinGroup(groupAddress);
    await tx.wait();
  }

  // Group Contract Methods
  async addMember(groupAddress: string, memberAddress: string, name: string, email: string): Promise<void> {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }

    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.signer);
    const tx = await groupContract.addMember(memberAddress, name, email);
    await tx.wait();
  }

  async contribute(groupAddress: string, amount: string): Promise<string> {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }

    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.signer);
    const tx = await groupContract.contribute({
      value: parseEther(amount)
    });

    const receipt = await tx.wait();
    return receipt.transactionHash;
  }

  async processPayoutManually(groupAddress: string): Promise<string> {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }

    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.signer);
    const tx = await groupContract.processPayoutManually();
    const receipt = await tx.wait();
    return receipt.transactionHash;
  }

  async getMemberInfo(groupAddress: string, memberAddress: string): Promise<Member> {
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    const memberInfo = await groupContract.getMemberInfo(memberAddress);

    return {
      walletAddress: memberInfo.walletAddress,
      name: memberInfo.name,
      email: memberInfo.email,
      isActive: memberInfo.isActive,
      totalContributions: formatEther(memberInfo.totalContributions),
      lastContributionTime: memberInfo.lastContributionTime.toNumber(),
      hasReceivedPayout: memberInfo.hasReceivedPayout,
      payoutOrder: memberInfo.payoutOrder.toNumber()
    };
  }

  async getContributionInfo(groupAddress: string, cycle: number, memberAddress: string): Promise<Contribution> {
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    const contributionInfo = await groupContract.getContributionInfo(cycle, memberAddress);

    return {
      member: contributionInfo.member,
      amount: formatEther(contributionInfo.amount),
      timestamp: contributionInfo.timestamp.toNumber(),
      isProcessed: contributionInfo.isProcessed
    };
  }

  async getPayoutInfo(groupAddress: string, cycle: number): Promise<Payout> {
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    const payoutInfo = await groupContract.getPayoutInfo(cycle);

    return {
      recipient: payoutInfo.recipient,
      amount: formatEther(payoutInfo.amount),
      timestamp: payoutInfo.timestamp.toNumber(),
      isProcessed: payoutInfo.isProcessed
    };
  }

  async getActiveMembers(groupAddress: string): Promise<string[]> {
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    return await groupContract.getActiveMembers();
  }

  // Event listeners
  async listenToGroupEvents(groupAddress: string, callback: (event: any) => void) {
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    
    // Listen for contribution events
    groupContract.on('ContributionReceived', callback);
    groupContract.on('PayoutProcessed', callback);
    groupContract.on('MemberAdded', callback);
  }

  async stopListeningToGroupEvents(groupAddress: string) {
    const groupContract = new ethers.Contract(groupAddress, CHAMA_ABI, this.provider);
    groupContract.removeAllListeners();
  }
}

// Singleton instance
let contractServiceInstance: ContractService | null = null;

export const getContractService = (provider?: Provider, signer?: Signer): ContractService => {
  if (!contractServiceInstance && provider) {
    contractServiceInstance = new ContractService(provider, signer);
  } else if (contractServiceInstance && signer) {
    contractServiceInstance.setSigner(signer);
  }
  
  if (!contractServiceInstance) {
    throw new Error('Contract service not initialized');
  }
  
  return contractServiceInstance;
};
