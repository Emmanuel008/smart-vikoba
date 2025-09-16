package com.chama.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class GroupDto {
    private Long id;
    private String contractAddress;
    private String name;
    private String description;
    private BigDecimal contributionAmount;
    private Integer contributionIntervalDays;
    private Integer maxMembers;
    private Integer currentCycle;
    private BigDecimal totalBalance;
    private Boolean isActive;
    private String creatorAddress;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<MemberDto> members;
    private List<ContributionDto> contributions;
    private List<PayoutDto> payouts;
    
    // Constructors
    public GroupDto() {}
    
    public GroupDto(Long id, String contractAddress, String name, String description, 
                   BigDecimal contributionAmount, Integer contributionIntervalDays, 
                   Integer maxMembers, Integer currentCycle, BigDecimal totalBalance, 
                   Boolean isActive, String creatorAddress, LocalDateTime createdAt, 
                   LocalDateTime updatedAt) {
        this.id = id;
        this.contractAddress = contractAddress;
        this.name = name;
        this.description = description;
        this.contributionAmount = contributionAmount;
        this.contributionIntervalDays = contributionIntervalDays;
        this.maxMembers = maxMembers;
        this.currentCycle = currentCycle;
        this.totalBalance = totalBalance;
        this.isActive = isActive;
        this.creatorAddress = creatorAddress;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getContractAddress() { return contractAddress; }
    public void setContractAddress(String contractAddress) { this.contractAddress = contractAddress; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public BigDecimal getContributionAmount() { return contributionAmount; }
    public void setContributionAmount(BigDecimal contributionAmount) { this.contributionAmount = contributionAmount; }
    
    public Integer getContributionIntervalDays() { return contributionIntervalDays; }
    public void setContributionIntervalDays(Integer contributionIntervalDays) { this.contributionIntervalDays = contributionIntervalDays; }
    
    public Integer getMaxMembers() { return maxMembers; }
    public void setMaxMembers(Integer maxMembers) { this.maxMembers = maxMembers; }
    
    public Integer getCurrentCycle() { return currentCycle; }
    public void setCurrentCycle(Integer currentCycle) { this.currentCycle = currentCycle; }
    
    public BigDecimal getTotalBalance() { return totalBalance; }
    public void setTotalBalance(BigDecimal totalBalance) { this.totalBalance = totalBalance; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public String getCreatorAddress() { return creatorAddress; }
    public void setCreatorAddress(String creatorAddress) { this.creatorAddress = creatorAddress; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public List<MemberDto> getMembers() { return members; }
    public void setMembers(List<MemberDto> members) { this.members = members; }
    
    public List<ContributionDto> getContributions() { return contributions; }
    public void setContributions(List<ContributionDto> contributions) { this.contributions = contributions; }
    
    public List<PayoutDto> getPayouts() { return payouts; }
    public void setPayouts(List<PayoutDto> payouts) { this.payouts = payouts; }
}