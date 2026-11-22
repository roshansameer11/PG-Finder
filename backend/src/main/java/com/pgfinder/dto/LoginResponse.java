
package com.pgfinder.dto;

public class LoginResponse {

    private String message;
    private String name;
    private String email;

    public LoginResponse(String message, String name, String email) {
        this.message = message;
        this.name = name;
        this.email = email;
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
}
