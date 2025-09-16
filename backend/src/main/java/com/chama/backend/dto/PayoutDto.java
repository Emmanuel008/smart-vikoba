package com.chama.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PayoutDto {
    private Long id;
    private Long groupId;
    private String recipientAddress;
    private BigDecimal amount;
    private String transactionHash;
    private Boolean isProcessed;
    private Integer cycleNumber;
    private Integer payoutOrder;
    private LocalDateTime createdAt;
    
    // Constructors
    public PayoutDto() {}
    
    public PayoutDto(Long id, Long groupId, String recipientAddress, BigDecimal amount, 
                    String transactionHash, Boolean isProcessed, Integer cycleNumber, 
                    Integer payoutOrder, LocalDateTime createdAt) {
        this.id = id;
        this.groupId = groupId;
        this.recipientAddress = recipientAddress;
        this.amount = amount;
        this.transactionHash = transactionHash;
        this.isProcessed = isProcessed;
        this.cycleNumber = cycleNumber;
        this.payoutOrder = payoutOrder;
        this.createdAt = createdAt;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getGroupId() { return groupId; }
    public void setGroupId(Long groupId) { this.groupId = groupId; }
    
    public String getRecipientAddress() { return recipientAddress; }
    public void setRecipientAddress(String recipientAddress) { this.recipientAddress = recipientAddress; }
    
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    
    public String getTransactionHash() { return transactionHash; }
    public void setTransactionHash(String transactionHash) { this.transactionHash = transactionHash; }
    
    public Boolean getIsProcessed() { return isProcessed; }
    public void setIsProcessed(Boolean isProcessed) { this.isProcessed = isProcessed; }
    
    public Integer getCycleNumber() { return cycleNumber; }
    public void setCycleNumber(Integer cycleNumber) { this.cycleNumber = cycleNumber; }
    
    public Integer getPayoutOrder() { return payoutOrder; }
    public void setPayoutOrder(Integer payoutOrder) { this.payoutOrder = payoutOrder; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}