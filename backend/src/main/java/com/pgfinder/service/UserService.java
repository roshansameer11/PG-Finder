
package com.pgfinder.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pgfinder.entity.User;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.DuplicateResourceException;
import com.pgfinder.exception.InvalidCredentialsException;
import com.pgfinder.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // User Registration
    public User registerUser(User user) {

        // Check whether email already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new DuplicateResourceException(
                    "Email already registered!"
            );
        }

        // Get and validate role
        String role = user.getRole();

        if (role == null || role.isBlank()) {
            role = "USER";
        }

        role = role.trim().toUpperCase();

        if (!role.equals("USER") && !role.equals("OWNER")) {
            throw new BadRequestException(
                    "Invalid role! Choose USER or OWNER."
            );
        }

        user.setRole(role);

        // Set owner approval status
        if (role.equals("OWNER")) {
            user.setOwnerStatus("PENDING");
        } else {
            user.setOwnerStatus(null);
        }

        // Encode password using BCrypt
        String encodedPassword =
                passwordEncoder.encode(user.getPassword());

        user.setPassword(encodedPassword);

        // Save user in MySQL
        return userRepository.save(user);
    }

    // User Login
    public User loginUser(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new InvalidCredentialsException(
                                "Invalid email or password"
                        )
                );

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new InvalidCredentialsException(
                    "Invalid email or password"
            );
        }

        return user;
    }
}
