
package com.pgfinder.dto;

public class LoginResponse {

    private String message;
    private String name;
    private String email;
    private String role;
    private String ownerStatus;
    private String token;

   public LoginResponse(String message, String name, String email,
    String role, String ownerStatus, String token) {

    this.message = message;
    this.name = name;
    this.email = email;
    this.role = role;
    this.ownerStatus = ownerStatus;
    this.token = token;
}
    public String getMessage() {
        return message;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public String getOwnerStatus() {
        return ownerStatus;
    }
    public String getToken() {
        return token;
    }
}
