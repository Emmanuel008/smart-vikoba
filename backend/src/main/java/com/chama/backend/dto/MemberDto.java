package com.chama.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class MemberDto {
    private Long id;
    private Long groupId;
    private String walletAddress;
    private String name;
    private String email;
    private Boolean isActive;
    private BigDecimal totalContributions;
    private LocalDateTime lastContributionTime;
    private Boolean hasReceivedPayout;
    private Integer payoutOrder;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Constructors
    public MemberDto() {}
    
    public MemberDto(Long id, Long groupId, String walletAddress, String name, String email, 
                    Boolean isActive, BigDecimal totalContributions, LocalDateTime lastContributionTime, 
                    Boolean hasReceivedPayout, Integer payoutOrder, LocalDateTime createdAt, 
                    LocalDateTime updatedAt) {
        this.id = id;
        this.groupId = groupId;
        this.walletAddress = walletAddress;
        this.name = name;
        this.email = email;
        this.isActive = isActive;
        this.totalContributions = totalContributions;
        this.lastContributionTime = lastContributionTime;
        this.hasReceivedPayout = hasReceivedPayout;
        this.payoutOrder = payoutOrder;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getGroupId() { return groupId; }
    public void setGroupId(Long groupId) { this.groupId = groupId; }
    
    public String getWalletAddress() { return walletAddress; }
    public void setWalletAddress(String walletAddress) { this.walletAddress = walletAddress; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public BigDecimal getTotalContributions() { return totalContributions; }
    public void setTotalContributions(BigDecimal totalContributions) { this.totalContributions = totalContributions; }
    
    public LocalDateTime getLastContributionTime() { return lastContributionTime; }
    public void setLastContributionTime(LocalDateTime lastContributionTime) { this.lastContributionTime = lastContributionTime; }
    
    public Boolean getHasReceivedPayout() { return hasReceivedPayout; }
    public void setHasReceivedPayout(Boolean hasReceivedPayout) { this.hasReceivedPayout = hasReceivedPayout; }
    
    public Integer getPayoutOrder() { return payoutOrder; }
    public void setPayoutOrder(Integer payoutOrder) { this.payoutOrder = payoutOrder; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}