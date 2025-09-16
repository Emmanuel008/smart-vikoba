package com.chama.backend.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "members")
@EntityListeners(AuditingEntityListener.class)
public class Member {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "group_id", nullable = false)
    private Group group;
    
    @Column(name = "wallet_address", nullable = false)
    private String walletAddress;
    
    @Column(name = "name")
    private String name;
    
    @Column(name = "email")
    private String email;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;
    
    @Column(name = "total_contributions", precision = 18, scale = 8, nullable = false)
    private BigDecimal totalContributions = BigDecimal.ZERO;
    
    @Column(name = "last_contribution_time")
    private LocalDateTime lastContributionTime;
    
    @Column(name = "has_received_payout", nullable = false)
    private Boolean hasReceivedPayout = false;
    
    @Column(name = "payout_order")
    private Integer payoutOrder;
    
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Constructors
    public Member() {}
    
    public Member(Group group, String walletAddress, String name, String email, 
                 Boolean isActive, BigDecimal totalContributions, LocalDateTime lastContributionTime, 
                 Boolean hasReceivedPayout, Integer payoutOrder) {
        this.group = group;
        this.walletAddress = walletAddress;
        this.name = name;
        this.email = email;
        this.isActive = isActive;
        this.totalContributions = totalContributions;
        this.lastContributionTime = lastContributionTime;
        this.hasReceivedPayout = hasReceivedPayout;
        this.payoutOrder = payoutOrder;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Group getGroup() { return group; }
    public void setGroup(Group group) { this.group = group; }
    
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