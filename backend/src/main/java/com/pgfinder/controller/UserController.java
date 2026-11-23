
package com.pgfinder.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pgfinder.dto.LoginRequest;
import com.pgfinder.dto.LoginResponse;
import com.pgfinder.dto.RegisterResponse;
import com.pgfinder.entity.User;
import com.pgfinder.service.UserService;
import com.pgfinder.security.JwtService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    // User Registration
    @PostMapping("/register")
    public RegisterResponse registerUser(@RequestBody User user) {

        User savedUser = userService.registerUser(user);

        return new RegisterResponse(
                "User registered successfully!",
                savedUser.getName(),
                savedUser.getEmail()
        );
    }

    // User Login
    @PostMapping("/login")
    public LoginResponse loginUser(@RequestBody LoginRequest request) {

        // Verify user credentials
        User user = userService.loginUser(
                request.getEmail(),
                request.getPassword()
        );

        // Generate JWT token after successful login
        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponse(
                "Login successful!",
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getOwnerStatus(),
                token
        );
    }
}
