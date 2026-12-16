
package com.pgfinder.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.pgfinder.entity.PGImage;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.service.PGImageService;
import com.pgfinder.service.PGService;

@RestController
public class PGImageController {

    private final PGImageService pgImageService;
    private final PGService pgService;

    public PGImageController(
            PGImageService pgImageService,
            PGService pgService) {

        this.pgImageService = pgImageService;
        this.pgService = pgService;
    }

    // Only approved owners can upload images.
    @PostMapping(
            value = "/api/owner/pgs/{pgId}/images",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public PGImage uploadImage(
            @PathVariable Long pgId,
            @RequestParam("file") MultipartFile file,
            Principal principal) {

        var ownerPGs = pgService.getOwnerPGs(principal.getName());

        var pg = ownerPGs.stream()
                .filter(item -> item.getId().equals(pgId))
                .findFirst()
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "PG listing not found"));

        if (!pg.getOwner().getEmail().equals(principal.getName())) {
            throw new AccessDeniedException(
                    "You are not authorized to upload images for this PG");
        }

        return pgImageService.uploadImage(pgId, file);
    }

    // Public endpoint to view PG images.
    @GetMapping("/api/pgs/{pgId}/images")
    public List<PGImage> getPGImages(@PathVariable Long pgId) {

        return pgImageService.getPGImages(pgId);
    }


    // Get image records for an owner's PG.
    @GetMapping("/api/owner/pgs/{pgId}/images")
    public List<PGImage> getOwnerPGImages(
            @PathVariable Long pgId,
            Principal principal) {

        var ownerPGs = pgService.getOwnerPGs(principal.getName());

        boolean ownsPG = ownerPGs.stream()
                .anyMatch(pg -> pg.getId().equals(pgId));

        if (!ownsPG) {
            throw new AccessDeniedException(
                    "You are not authorized to access these images");
        }

        return pgImageService.getOwnerPGImages(pgId);
    }

    // Delete an image from the owner's PG.
    @DeleteMapping("/api/owner/pgs/{pgId}/images/{imageId}")
    public ResponseEntity<String> deleteImage(
            @PathVariable Long pgId,
            @PathVariable Long imageId,
            Principal principal) {

        var ownerPGs = pgService.getOwnerPGs(principal.getName());

        boolean ownsPG = ownerPGs.stream()
                .anyMatch(pg -> pg.getId().equals(pgId));

        if (!ownsPG) {
            throw new AccessDeniedException(
                    "You are not authorized to delete this image");
        }

        pgImageService.deleteImage(pgId, imageId);

        return ResponseEntity.ok("Image deleted successfully");
    }

}
