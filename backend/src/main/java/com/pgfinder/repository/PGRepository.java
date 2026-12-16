
package com.pgfinder.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pgfinder.entity.PG;

public interface PGRepository extends JpaRepository<PG, Long> {

    List<PG> findByOwnerId(Long ownerId);

    List<PG> findByApprovalStatus(String approvalStatus);

    List<PG> findByApprovalStatusAndLocationContainingIgnoreCase(
            String approvalStatus, String location);

    List<PG> findByApprovalStatusAndRentBetween(
            String approvalStatus, BigDecimal minRent, BigDecimal maxRent);

    List<PG> findByApprovalStatusAndRoomTypeIgnoreCase(
            String approvalStatus, String roomType);

    List<PG> findByApprovalStatusAndLocationContainingIgnoreCaseAndRentBetweenAndRoomTypeIgnoreCase(
            String approvalStatus, String location,
            BigDecimal minRent, BigDecimal maxRent, String roomType);

    // Find an individual PG by ID and approval status
    Optional<PG> findByIdAndApprovalStatus(Long id, String approvalStatus);

    long countByApprovalStatus(String approvalStatus);
}
