
package com.pgfinder.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pgfinder.dto.AdminUserResponse;
import com.pgfinder.dto.OwnerResponse;
import com.pgfinder.service.AdminService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // Get all users
    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {
        return adminService.getAllUsers();
    }

    // Get all owners
    @GetMapping("/owners")
    public List<AdminUserResponse> getAllOwners() {
        return adminService.getAllOwners();
    }

    // Get all pending owners
    @GetMapping("/pending-owners")
    public List<OwnerResponse> getPendingOwners() {
        return adminService.getPendingOwners();
    }

    // Approve an owner
    @PutMapping("/approve-owner/{ownerId}")
    public String approveOwner(@PathVariable Long ownerId) {
        adminService.approveOwner(ownerId);
        return "Owner approved successfully!";
    }

    // Reject an owner
    @PutMapping("/reject-owner/{ownerId}")
    public String rejectOwner(@PathVariable Long ownerId) {
        adminService.rejectOwner(ownerId);
        return "Owner rejected successfully!";
    }
}
