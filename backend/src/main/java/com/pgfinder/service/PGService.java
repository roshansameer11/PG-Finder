
package com.pgfinder.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.pgfinder.dto.PGResponse;
import com.pgfinder.entity.PG;
import com.pgfinder.entity.PGImage;
import com.pgfinder.entity.User;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.repository.PGImageRepository;
import com.pgfinder.repository.PGRepository;
import com.pgfinder.repository.UserRepository;

@Service
public class PGService {

    private final PGRepository pgRepository;
    private final UserRepository userRepository;
    private final PGImageRepository pgImageRepository;

    public PGService(
            PGRepository pgRepository,
            UserRepository userRepository,
            PGImageRepository pgImageRepository) {

        this.pgRepository = pgRepository;
        this.userRepository = userRepository;
        this.pgImageRepository = pgImageRepository;
    }

    public PG addPG(PG pg, String ownerEmail) {
        User owner = getApprovedOwner(ownerEmail);
        pg.setId(null);
        pg.setOwner(owner);
        pg.setApprovalStatus("PENDING");
        return pgRepository.save(pg);
    }

    public List<PG> getOwnerPGs(String ownerEmail) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Owner not found"));

        return pgRepository.findByOwnerId(owner.getId());
    }

    public List<PG> getPendingPGs() {
        return pgRepository.findByApprovalStatus("PENDING");
    }

    // Admin: View all PG listings regardless of approval status
    public List<PGResponse> getAllPGsForAdmin() {
        List<PG> pgList = pgRepository.findAll();
        return convertToResponse(pgList);
    }

    // Admin: View details of any PG listing
    public PGResponse getPGDetailsForAdmin(Long pgId) {
        PG pg = getPGById(pgId);
        return convertToResponse(List.of(pg)).get(0);
    }

    // Admin: Delete any PG listing without owner check
    public void deletePGByAdmin(Long pgId) {
        PG pg = getPGById(pgId);
        pgRepository.delete(pg);
    }

    public PG approvePG(Long pgId) {
        PG pg = getPGById(pgId);
        pg.setApprovalStatus("APPROVED");
        return pgRepository.save(pg);
    }

    public PG rejectPG(Long pgId) {
        PG pg = getPGById(pgId);
        pg.setApprovalStatus("REJECTED");
        return pgRepository.save(pg);
    }

    public List<PGResponse> getApprovedPGs() {
        List<PG> pgList =
                pgRepository.findByApprovalStatus("APPROVED");

        return convertToResponse(pgList);
    }

    public List<PGResponse> searchPGs(
            String location,
            BigDecimal minRent,
            BigDecimal maxRent,
            String roomType) {

        List<PG> pgList;

        boolean hasLocation =
                location != null && !location.isBlank();

        boolean hasRent =
                minRent != null && maxRent != null;

        boolean hasRoomType =
                roomType != null && !roomType.isBlank();

        if (minRent != null && maxRent != null
                && minRent.compareTo(maxRent) > 0) {
            throw new BadRequestException(
                    "Minimum rent cannot be greater than maximum rent");
        }

        if (hasLocation && hasRent && hasRoomType) {
            pgList = pgRepository
                    .findByApprovalStatusAndLocationContainingIgnoreCaseAndRentBetweenAndRoomTypeIgnoreCase(
                            "APPROVED", location, minRent, maxRent, roomType);

        } else if (hasLocation) {
            pgList = pgRepository
                    .findByApprovalStatusAndLocationContainingIgnoreCase(
                            "APPROVED", location);

        } else if (hasRent) {
            pgList = pgRepository
                    .findByApprovalStatusAndRentBetween(
                            "APPROVED", minRent, maxRent);

        } else if (hasRoomType) {
            pgList = pgRepository
                    .findByApprovalStatusAndRoomTypeIgnoreCase(
                            "APPROVED", roomType);

        } else {
            pgList = pgRepository.findByApprovalStatus("APPROVED");
        }

        return convertToResponse(pgList);
    }

    public PGResponse getPGDetails(Long pgId) {

        PG pg = pgRepository
                .findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Approved PG listing not found"));

        return convertToResponse(List.of(pg)).get(0);
    }

    public PG updatePG(
            Long pgId,
            PG updatedPG,
            String ownerEmail) {

        PG existingPG = getPGById(pgId);
        checkOwnership(existingPG, ownerEmail);

        existingPG.setName(updatedPG.getName());
        existingPG.setAddress(updatedPG.getAddress());
        existingPG.setLocation(updatedPG.getLocation());
        existingPG.setRent(updatedPG.getRent());
        existingPG.setRoomType(updatedPG.getRoomType());
        existingPG.setFacilities(updatedPG.getFacilities());
        existingPG.setDescription(updatedPG.getDescription());

        existingPG.setApprovalStatus("PENDING");

        return pgRepository.save(existingPG);
    }

    public void deletePG(Long pgId, String ownerEmail) {
        PG existingPG = getPGById(pgId);
        checkOwnership(existingPG, ownerEmail);
        pgRepository.delete(existingPG);
    }

    // Convert PG entities into response DTOs, including image URLs.
    private List<PGResponse> convertToResponse(List<PG> pgList) {

        return pgList.stream()
                .map(pg -> {

                    List<String> imageUrls =
                            pgImageRepository.findByPgId(pg.getId())
                                    .stream()
                                    .map(PGImage::getImageUrl)
                                    .toList();

                    return new PGResponse(
                            pg.getId(),
                            pg.getName(),
                            pg.getAddress(),
                            pg.getLocation(),
                            pg.getRent(),
                            pg.getRoomType(),
                            pg.getFacilities(),
                            pg.getDescription(),
                            pg.getOwner().getName(),
                            imageUrls
                    );
                })
                .toList();
    }

    private PG getPGById(Long pgId) {
        return pgRepository.findById(pgId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "PG listing not found"));
    }

    private User getApprovedOwner(String ownerEmail) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Owner not found"));

        if (!"OWNER".equals(owner.getRole())
                || !"APPROVED".equals(owner.getOwnerStatus())) {
            throw new AccessDeniedException(
                    "Only approved owners can manage PG listings");
        }

        return owner;
    }

    private void checkOwnership(PG pg, String ownerEmail) {
        if (!pg.getOwner().getEmail().equals(ownerEmail)) {
            throw new AccessDeniedException(
                    "You are not authorized to manage this PG");
        }
    }
}
