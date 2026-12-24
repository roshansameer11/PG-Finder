
package com.pgfinder.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.pgfinder.entity.User;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.DuplicateResourceException;
import com.pgfinder.exception.InvalidCredentialsException;
import com.pgfinder.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbcTemplate;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JdbcTemplate jdbcTemplate) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jdbcTemplate = jdbcTemplate;
    }

    // User Registration
    public User registerUser(User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new DuplicateResourceException(
                    "Email already registered!"
            );
        }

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

        if (role.equals("OWNER")) {
            user.setOwnerStatus("PENDING");
        } else {
            user.setOwnerStatus(null);
        }

        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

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

    // Delete USER or OWNER Account
    @Transactional
    public void deleteAccount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new BadRequestException("Account not found!")
                );

        Long userId = user.getId();

        // Protect ADMIN accounts
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {
            throw new BadRequestException(
                    "Admin account cannot be deleted!"
            );
        }

        // Delete bookings created by this user
        jdbcTemplate.update(
                "DELETE FROM pg_bookings WHERE user_id = ?",
                userId
        );

        // Delete favorites created by this user
        jdbcTemplate.update(
                "DELETE FROM pg_favorites WHERE user_id = ?",
                userId
        );

        // Delete reviews created by this user
        jdbcTemplate.update(
                "DELETE FROM pg_reviews WHERE user_id = ?",
                userId
        );

        // Clean up all PG listings owned by this account,
        // even if an older account has a missing role value.
        String ownerPGs =
                "SELECT id FROM pg_listings WHERE owner_id = ?";

        // Delete bookings associated with owned PGs
        jdbcTemplate.update(
                "DELETE FROM pg_bookings WHERE pg_id IN (" + ownerPGs + ")",
                userId
        );

        // Delete favorites associated with owned PGs
        jdbcTemplate.update(
                "DELETE FROM pg_favorites WHERE pg_id IN (" + ownerPGs + ")",
                userId
        );

        // Delete reviews associated with owned PGs
        jdbcTemplate.update(
                "DELETE FROM pg_reviews WHERE pg_id IN (" + ownerPGs + ")",
                userId
        );

        // Delete PG image database records
        jdbcTemplate.update(
                "DELETE FROM pg_images WHERE pg_id IN (" + ownerPGs + ")",
                userId
        );

        // Delete owned PG listings
        jdbcTemplate.update(
                "DELETE FROM pg_listings WHERE owner_id = ?",
                userId
        );

        // Finally delete the account
        userRepository.delete(user);
    }
}
