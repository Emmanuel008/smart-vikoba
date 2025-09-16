package com.chama.backend.repository;

import com.chama.backend.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {
    
    Optional<Member> findByGroupIdAndWalletAddress(Long groupId, String walletAddress);
    
    List<Member> findByGroupId(Long groupId);
    
    List<Member> findByWalletAddress(String walletAddress);
    
    List<Member> findByGroupIdAndIsActiveTrue(Long groupId);
    
    @Query("SELECT COUNT(m) FROM Member m WHERE m.group.id = :groupId AND m.isActive = true")
    Long countActiveMembersByGroupId(@Param("groupId") Long groupId);
    
    @Query("SELECT m FROM Member m WHERE m.group.id = :groupId AND m.isActive = true ORDER BY m.payoutOrder ASC")
    List<Member> findActiveMembersByGroupIdOrderByPayoutOrder(@Param("groupId") Long groupId);
}
