package com.chama.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ContributionDto {
    private Long id;
    private Long groupId;
    private String memberAddress;
    private BigDecimal amount;
    private String transactionHash;
    private Boolean isProcessed;
    private Integer cycleNumber;
    private LocalDateTime createdAt;
    
    // Constructors
    public ContributionDto() {}
    
    public ContributionDto(Long id, Long groupId, String memberAddress, BigDecimal amount, 
                          String transactionHash, Boolean isProcessed, Integer cycleNumber, 
                          LocalDateTime createdAt) {
        this.id = id;
        this.groupId = groupId;
        this.memberAddress = memberAddress;
        this.amount = amount;
        this.transactionHash = transactionHash;
        this.isProcessed = isProcessed;
        this.cycleNumber = cycleNumber;
        this.createdAt = createdAt;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getGroupId() { return groupId; }
    public void setGroupId(Long groupId) { this.groupId = groupId; }
    
    public String getMemberAddress() { return memberAddress; }
    public void setMemberAddress(String memberAddress) { this.memberAddress = memberAddress; }
    
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    
    public String getTransactionHash() { return transactionHash; }
    public void setTransactionHash(String transactionHash) { this.transactionHash = transactionHash; }
    
    public Boolean getIsProcessed() { return isProcessed; }
    public void setIsProcessed(Boolean isProcessed) { this.isProcessed = isProcessed; }
    
    public Integer getCycleNumber() { return cycleNumber; }
    public void setCycleNumber(Integer cycleNumber) { this.cycleNumber = cycleNumber; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}