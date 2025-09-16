package com.chama.backend.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "payouts")
@EntityListeners(AuditingEntityListener.class)
public class Payout {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "group_id", nullable = false)
    private Group group;
    
    @Column(name = "recipient_address", nullable = false)
    private String recipientAddress;
    
    @Column(name = "amount", precision = 18, scale = 8, nullable = false)
    private BigDecimal amount;
    
    @Column(name = "transaction_hash")
    private String transactionHash;
    
    @Column(name = "is_processed", nullable = false)
    private Boolean isProcessed = false;
    
    @Column(name = "cycle_number", nullable = false)
    private Integer cycleNumber;
    
    @Column(name = "payout_order", nullable = false)
    private Integer payoutOrder;
    
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    // Constructors
    public Payout() {}
    
    public Payout(Group group, String recipientAddress, BigDecimal amount, 
                 String transactionHash, Boolean isProcessed, Integer cycleNumber, 
                 Integer payoutOrder) {
        this.group = group;
        this.recipientAddress = recipientAddress;
        this.amount = amount;
        this.transactionHash = transactionHash;
        this.isProcessed = isProcessed;
        this.cycleNumber = cycleNumber;
        this.payoutOrder = payoutOrder;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Group getGroup() { return group; }
    public void setGroup(Group group) { this.group = group; }
    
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