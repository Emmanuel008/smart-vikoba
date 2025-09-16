package com.chama.backend.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "groups")
@EntityListeners(AuditingEntityListener.class)
public class Group {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "contract_address", unique = true, nullable = false)
    private String contractAddress;
    
    @Column(name = "name", nullable = false)
    private String name;
    
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "contribution_amount", precision = 18, scale = 8, nullable = false)
    private BigDecimal contributionAmount;
    
    @Column(name = "contribution_interval_days", nullable = false)
    private Integer contributionIntervalDays;
    
    @Column(name = "max_members", nullable = false)
    private Integer maxMembers;
    
    @Column(name = "current_cycle", nullable = false)
    private Integer currentCycle = 1;
    
    @Column(name = "total_balance", precision = 18, scale = 8, nullable = false)
    private BigDecimal totalBalance = BigDecimal.ZERO;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;
    
    @Column(name = "creator_address", nullable = false)
    private String creatorAddress;
    
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @OneToMany(mappedBy = "group", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Member> members;
    
    @OneToMany(mappedBy = "group", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Contribution> contributions;
    
    @OneToMany(mappedBy = "group", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Payout> payouts;
    
    // Constructors
    public Group() {}
    
    public Group(String contractAddress, String name, String description, BigDecimal contributionAmount, 
                 Integer contributionIntervalDays, Integer maxMembers, String creatorAddress) {
        this.contractAddress = contractAddress;
        this.name = name;
        this.description = description;
        this.contributionAmount = contributionAmount;
        this.contributionIntervalDays = contributionIntervalDays;
        this.maxMembers = maxMembers;
        this.creatorAddress = creatorAddress;
        this.currentCycle = 1;
        this.totalBalance = BigDecimal.ZERO;
        this.isActive = true;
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
    
    public List<Member> getMembers() { return members; }
    public void setMembers(List<Member> members) { this.members = members; }
    
    public List<Contribution> getContributions() { return contributions; }
    public void setContributions(List<Contribution> contributions) { this.contributions = contributions; }
    
    public List<Payout> getPayouts() { return payouts; }
    public void setPayouts(List<Payout> payouts) { this.payouts = payouts; }
}