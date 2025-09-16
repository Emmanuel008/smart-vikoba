package com.chama.backend.repository;

import com.chama.backend.entity.Payout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PayoutRepository extends JpaRepository<Payout, Long> {
    
    List<Payout> findByGroupId(Long groupId);
    
    List<Payout> findByRecipientAddress(String recipientAddress);
    
    List<Payout> findByGroupIdAndCycleNumber(Long groupId, Integer cycleNumber);
    
    List<Payout> findByGroupIdAndIsProcessedFalse(Long groupId);
    
    @Query("SELECT p FROM Payout p WHERE p.group.id = :groupId AND p.isProcessed = false ORDER BY p.payoutOrder ASC")
    List<Payout> findPendingPayoutsByGroupIdOrderByPayoutOrder(@Param("groupId") Long groupId);
}
