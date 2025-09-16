package com.chama.backend.repository;

import com.chama.backend.entity.Contribution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContributionRepository extends JpaRepository<Contribution, Long> {
    
    List<Contribution> findByGroupId(Long groupId);
    
    List<Contribution> findByMemberAddress(String memberAddress);
    
    List<Contribution> findByGroupIdAndMemberAddress(Long groupId, String memberAddress);
    
    List<Contribution> findByGroupIdAndCycleNumber(Long groupId, Integer cycleNumber);
    
    @Query("SELECT SUM(c.amount) FROM Contribution c WHERE c.group.id = :groupId AND c.isProcessed = true")
    Double getTotalContributionsByGroupId(@Param("groupId") Long groupId);
    
    @Query("SELECT SUM(c.amount) FROM Contribution c WHERE c.group.id = :groupId AND c.memberAddress = :memberAddress AND c.isProcessed = true")
    Double getTotalContributionsByGroupIdAndMember(@Param("groupId") Long groupId, @Param("memberAddress") String memberAddress);
}
