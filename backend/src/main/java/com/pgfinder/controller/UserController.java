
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

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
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

        User user = userService.loginUser(
                request.getEmail(),
                request.getPassword()
        );

        return new LoginResponse(
                "Login successful!",
                user.getName(),
                user.getEmail()
        );
    }
}
