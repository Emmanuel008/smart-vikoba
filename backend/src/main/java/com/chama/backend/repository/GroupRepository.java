package com.chama.backend.repository;

import com.chama.backend.entity.Group;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GroupRepository extends JpaRepository<Group, Long> {
    
    Optional<Group> findByContractAddress(String contractAddress);
    
    List<Group> findByCreatorAddress(String creatorAddress);
    
    List<Group> findByIsActiveTrue();
    
    @Query("SELECT g FROM Group g WHERE g.creatorAddress = :address OR EXISTS (SELECT m FROM Member m WHERE m.group = g AND m.walletAddress = :address)")
    List<Group> findByCreatorOrMember(@Param("address") String address);
    
    @Query("SELECT g FROM Group g WHERE g.isActive = true AND g.maxMembers > (SELECT COUNT(m) FROM Member m WHERE m.group = g AND m.isActive = true)")
    List<Group> findAvailableGroups();
}
