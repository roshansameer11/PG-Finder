
package com.pgfinder.dto;

public class AdminUserResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String role;
    private String ownerStatus;

    public AdminUserResponse(
            Long id,
            String name,
            String email,
            String phone,
            String role,
            String ownerStatus) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.role = role;
        this.ownerStatus = ownerStatus;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getRole() {
        return role;
    }

    public String getOwnerStatus() {
        return ownerStatus;
    }
}
