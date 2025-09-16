package com.chama.backend.service;

import com.chama.backend.dto.GroupDto;
import com.chama.backend.entity.Group;
import com.chama.backend.repository.GroupRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class GroupService {
    
    private final GroupRepository groupRepository;
    private final Web3Service web3Service;
    
    public GroupService(GroupRepository groupRepository, Web3Service web3Service) {
        this.groupRepository = groupRepository;
        this.web3Service = web3Service;
    }
    
    public GroupDto createGroup(GroupDto groupDto) {
        Group group = new Group();
        group.setName(groupDto.getName());
        group.setDescription(groupDto.getDescription());
        group.setContributionAmount(groupDto.getContributionAmount());
        group.setContributionIntervalDays(groupDto.getContributionIntervalDays());
        group.setMaxMembers(groupDto.getMaxMembers());
        group.setCreatorAddress(groupDto.getCreatorAddress());
        group.setIsActive(true);
        
        // Deploy smart contract
        String contractAddress = web3Service.deployGroupContract(group);
        group.setContractAddress(contractAddress);
        
        Group savedGroup = groupRepository.save(group);
        return convertToDto(savedGroup);
    }
    
    @Transactional(readOnly = true)
    public List<GroupDto> getAllGroups() {
        return groupRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<GroupDto> getGroupsByUser(String walletAddress) {
        return groupRepository.findByCreatorOrMember(walletAddress).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<GroupDto> getAvailableGroups() {
        return groupRepository.findAvailableGroups().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public GroupDto getGroupById(Long id) {
        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Group not found"));
        return convertToDto(group);
    }
    
    @Transactional(readOnly = true)
    public GroupDto getGroupByContractAddress(String contractAddress) {
        Group group = groupRepository.findByContractAddress(contractAddress)
                .orElseThrow(() -> new RuntimeException("Group not found"));
        return convertToDto(group);
    }
    
    public GroupDto updateGroup(Long id, GroupDto groupDto) {
        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Group not found"));
        
        group.setName(groupDto.getName());
        group.setDescription(groupDto.getDescription());
        group.setContributionAmount(groupDto.getContributionAmount());
        group.setContributionIntervalDays(groupDto.getContributionIntervalDays());
        group.setMaxMembers(groupDto.getMaxMembers());
        group.setIsActive(groupDto.getIsActive());
        
        Group savedGroup = groupRepository.save(group);
        return convertToDto(savedGroup);
    }
    
    public void deleteGroup(Long id) {
        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Group not found"));
        
        group.setIsActive(false);
        groupRepository.save(group);
    }
    
    private GroupDto convertToDto(Group group) {
        GroupDto dto = new GroupDto();
        dto.setId(group.getId());
        dto.setContractAddress(group.getContractAddress());
        dto.setName(group.getName());
        dto.setDescription(group.getDescription());
        dto.setContributionAmount(group.getContributionAmount());
        dto.setContributionIntervalDays(group.getContributionIntervalDays());
        dto.setMaxMembers(group.getMaxMembers());
        dto.setCurrentCycle(group.getCurrentCycle());
        dto.setTotalBalance(group.getTotalBalance());
        dto.setIsActive(group.getIsActive());
        dto.setCreatorAddress(group.getCreatorAddress());
        dto.setCreatedAt(group.getCreatedAt());
        dto.setUpdatedAt(group.getUpdatedAt());
        return dto;
    }
}