
package com.pgfinder.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.pgfinder.entity.User;
import com.pgfinder.repository.UserRepository;

@Configuration
public class AdminInitializer {

    @Value("${app.admin.email:}")
    private String adminEmail;

    @Value("${app.admin.password:}")
    private String adminPassword;

    @Bean
    public CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // Skip admin creation if credentials are not configured
            if (adminEmail.isBlank() || adminPassword.isBlank()) {
                System.out.println("Admin credentials not configured.");
                return;
            }

            // Check whether admin already exists
            if (userRepository.findByEmail(adminEmail).isPresent()) {
                System.out.println("Admin account already exists.");
                return;
            }

            // Create admin account
            User admin = new User();

            admin.setName("PG Finder Admin");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("ADMIN");
            admin.setOwnerStatus(null);

            userRepository.save(admin);

            System.out.println("Admin account created successfully!");
        };
    }
}
