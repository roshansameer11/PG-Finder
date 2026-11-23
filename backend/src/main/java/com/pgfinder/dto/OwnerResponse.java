
package com.pgfinder.dto;

public class OwnerResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String ownerStatus;

    public OwnerResponse(Long id, String name, String email,
                         String phone, String ownerStatus) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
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

    public String getOwnerStatus() {
        return ownerStatus;
    }
}
