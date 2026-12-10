
package com.pgfinder.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pgfinder.dto.AdminUserResponse;
import com.pgfinder.dto.OwnerResponse;
import com.pgfinder.entity.User;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.repository.UserRepository;

@Service
public class AdminService {

    private final UserRepository userRepository;

    public AdminService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get all pending owners
    public List<OwnerResponse> getPendingOwners() {

        List<User> owners =
                userRepository.findByRoleAndOwnerStatus(
                        "OWNER", "PENDING");

        return owners.stream()
                .map(owner -> new OwnerResponse(
                        owner.getId(),
                        owner.getName(),
                        owner.getEmail(),
                        owner.getPhone(),
                        owner.getOwnerStatus()
                ))
                .toList();
    }

    // Get all registered users
    public List<AdminUserResponse> getAllUsers() {

        return userRepository.findByRole("USER")
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all registered owners
    public List<AdminUserResponse> getAllOwners() {

        return userRepository.findByRole("OWNER")
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Convert User entity to safe response
    private AdminUserResponse convertToResponse(User user) {

        return new AdminUserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getOwnerStatus()
        );
    }

    // Approve an owner
    public User approveOwner(Long ownerId) {

        User owner = userRepository.findByIdAndRole(ownerId, "OWNER")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Owner not found"));

        owner.setOwnerStatus("APPROVED");

        return userRepository.save(owner);
    }

    // Reject an owner
    public User rejectOwner(Long ownerId) {

        User owner = userRepository.findByIdAndRole(ownerId, "OWNER")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Owner not found"));

        owner.setOwnerStatus("REJECTED");

        return userRepository.save(owner);
    }
}
