
package com.pgfinder.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pgfinder.entity.PGBooking;

public interface PGBookingRepository
        extends JpaRepository<PGBooking, Long> {

    List<PGBooking> findByUserId(Long userId);

    List<PGBooking> findByPgId(Long pgId);

    List<PGBooking> findByPgOwnerId(Long ownerId);

    List<PGBooking> findByStatus(String status);

    boolean existsByPgIdAndUserIdAndStatus(
            Long pgId,
            Long userId,
            String status
    );

    long countByStatus(String status);
}
