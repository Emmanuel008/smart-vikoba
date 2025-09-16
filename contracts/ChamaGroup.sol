// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract ChamaGroup is ReentrancyGuard, Ownable, Pausable {
    
    struct Member {
        address walletAddress;
        string name;
        string email;
        bool isActive;
        uint256 totalContributions;
        uint256 lastContributionTime;
        bool hasReceivedPayout;
        uint256 payoutOrder;
        uint256 joinedAt;
    }
    
    struct Contribution {
        address member;
        uint256 amount;
        uint256 timestamp;
        bool isProcessed;
        uint256 cycleNumber;
    }
    
    struct Payout {
        address recipient;
        uint256 amount;
        uint256 timestamp;
        bool isProcessed;
        uint256 cycleNumber;
        uint256 payoutOrder;
    }
    
    // Group details
    string public groupName;
    string public groupDescription;
    uint256 public contributionAmount;
    uint256 public contributionIntervalDays;
    uint256 public maxMembers;
    uint256 public currentCycle;
    uint256 public totalBalance;
    bool public isActive;
    
    // Member management
    mapping(address => Member) public members;
    address[] public memberAddresses;
    uint256 public memberCount;
    
    // Contributions and payouts
    Contribution[] public contributions;
    Payout[] public payouts;
    
    // Events
    event GroupCreated(string name, address creator, uint256 contributionAmount);
    event MemberJoined(address member, string name, uint256 payoutOrder);
    event ContributionMade(address member, uint256 amount, uint256 cycleNumber);
    event PayoutProcessed(address recipient, uint256 amount, uint256 cycleNumber);
    event CycleCompleted(uint256 cycleNumber, uint256 totalAmount);
    
    constructor(
        string memory _name,
        string memory _description,
        uint256 _contributionAmount,
        uint256 _contributionIntervalDays,
        uint256 _maxMembers
    ) {
        groupName = _name;
        groupDescription = _description;
        contributionAmount = _contributionAmount;
        contributionIntervalDays = _contributionIntervalDays;
        maxMembers = _maxMembers;
        currentCycle = 1;
        totalBalance = 0;
        isActive = true;
        memberCount = 0;
        
        // Add creator as first member
        _addMember(msg.sender, "Creator", "");
        
        emit GroupCreated(_name, msg.sender, _contributionAmount);
    }
    
    modifier onlyMember() {
        require(members[msg.sender].isActive, "Not a member of this group");
        _;
    }
    
    modifier groupActive() {
        require(isActive, "Group is not active");
        _;
    }
    
    function joinGroup(string memory _name, string memory _email) external groupActive {
        require(!members[msg.sender].isActive, "Already a member");
        require(memberCount < maxMembers, "Group is full");
        
        uint256 payoutOrder = memberCount + 1;
        _addMember(msg.sender, _name, _email);
        
        emit MemberJoined(msg.sender, _name, payoutOrder);
    }
    
    function makeContribution() external payable onlyMember groupActive nonReentrant {
        require(msg.value == contributionAmount, "Incorrect contribution amount");
        require(block.timestamp >= members[msg.sender].lastContributionTime + (contributionIntervalDays * 1 days), 
                "Contribution interval not met");
        
        totalBalance += msg.value;
        members[msg.sender].totalContributions += msg.value;
        members[msg.sender].lastContributionTime = block.timestamp;
        
        contributions.push(Contribution({
            member: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp,
            isProcessed: true,
            cycleNumber: currentCycle
        }));
        
        emit ContributionMade(msg.sender, msg.value, currentCycle);
    }
    
    function processPayout(address _recipient) external onlyOwner groupActive nonReentrant {
        require(members[_recipient].isActive, "Recipient is not a member");
        require(!members[_recipient].hasReceivedPayout, "Member has already received payout for this cycle");
        require(totalBalance > 0, "No funds available for payout");
        
        uint256 payoutAmount = totalBalance;
        totalBalance = 0;
        members[_recipient].hasReceivedPayout = true;
        
        payouts.push(Payout({
            recipient: _recipient,
            amount: payoutAmount,
            timestamp: block.timestamp,
            isProcessed: true,
            cycleNumber: currentCycle,
            payoutOrder: members[_recipient].payoutOrder
        }));
        
        (bool success, ) = _recipient.call{value: payoutAmount}("");
        require(success, "Payout transfer failed");
        
        emit PayoutProcessed(_recipient, payoutAmount, currentCycle);
    }
    
    function completeCycle() external onlyOwner groupActive {
        require(_allMembersContributed(), "Not all members have contributed for this cycle");
        
        currentCycle++;
        _resetMemberPayoutStatus();
        
        emit CycleCompleted(currentCycle - 1, totalBalance);
    }
    
    function _addMember(address _member, string memory _name, string memory _email) internal {
        members[_member] = Member({
            walletAddress: _member,
            name: _name,
            email: _email,
            isActive: true,
            totalContributions: 0,
            lastContributionTime: 0,
            hasReceivedPayout: false,
            payoutOrder: memberCount + 1,
            joinedAt: block.timestamp
        });
        
        memberAddresses.push(_member);
        memberCount++;
    }
    
    function _allMembersContributed() internal view returns (bool) {
        for (uint256 i = 0; i < memberAddresses.length; i++) {
            address member = memberAddresses[i];
            if (members[member].isActive && !_hasContributedThisCycle(member)) {
                return false;
            }
        }
        return true;
    }
    
    function _hasContributedThisCycle(address _member) internal view returns (bool) {
        for (uint256 i = 0; i < contributions.length; i++) {
            if (contributions[i].member == _member && 
                contributions[i].cycleNumber == currentCycle && 
                contributions[i].isProcessed) {
                return true;
            }
        }
        return false;
    }
    
    function _resetMemberPayoutStatus() internal {
        for (uint256 i = 0; i < memberAddresses.length; i++) {
            members[memberAddresses[i]].hasReceivedPayout = false;
        }
    }
    
    // View functions
    function getMember(address _member) external view returns (Member memory) {
        return members[_member];
    }
    
    function getAllMembers() external view returns (Member[] memory) {
        Member[] memory allMembers = new Member[](memberCount);
        for (uint256 i = 0; i < memberCount; i++) {
            allMembers[i] = members[memberAddresses[i]];
        }
        return allMembers;
    }
    
    function getContributions() external view returns (Contribution[] memory) {
        return contributions;
    }
    
    function getPayouts() external view returns (Payout[] memory) {
        return payouts;
    }
    
    function getGroupInfo() external view returns (
        string memory,
        string memory,
        uint256,
        uint256,
        uint256,
        uint256,
        uint256,
        bool
    ) {
        return (
            groupName,
            groupDescription,
            contributionAmount,
            contributionIntervalDays,
            maxMembers,
            currentCycle,
            totalBalance,
            isActive
        );
    }
    
    // Admin functions
    function pauseGroup() external onlyOwner {
        _pause();
    }
    
    function unpauseGroup() external onlyOwner {
        _unpause();
    }
    
    function deactivateGroup() external onlyOwner {
        isActive = false;
    }
    
    function emergencyWithdraw() external onlyOwner {
        require(!isActive, "Group is still active");
        (bool success, ) = owner().call{value: address(this).balance}("");
        require(success, "Emergency withdrawal failed");
    }
}
