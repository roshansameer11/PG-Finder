
package com.pgfinder.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pgfinder.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByIdAndRole(Long id, String role);

    List<User> findByRoleAndOwnerStatus(String role, String ownerStatus);

    long countByRole(String role);

    List<User> findByRole(String role);
}
