
package com.pgfinder.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.pgfinder.entity.PG;
import com.pgfinder.entity.PGImage;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.repository.PGImageRepository;
import com.pgfinder.repository.PGRepository;

@Service
public class PGImageService {

    private final PGImageRepository pgImageRepository;
    private final PGRepository pgRepository;

    private final Path uploadPath =
            Paths.get("uploads", "pg-images").toAbsolutePath().normalize();

    public PGImageService(
            PGImageRepository pgImageRepository,
            PGRepository pgRepository) {

        this.pgImageRepository = pgImageRepository;
        this.pgRepository = pgRepository;
    }

    public PGImage uploadImage(Long pgId, MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select an image");
        }

        String contentType = file.getContentType();

        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BadRequestException("Only image files are allowed");
        }

        PG pg = pgRepository.findById(pgId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("PG listing not found"));

        try {
            Files.createDirectories(uploadPath);

            String originalName = file.getOriginalFilename() == null
                    ? "image"
                    : Paths.get(file.getOriginalFilename())
                            .getFileName().toString();

            String extension = "";
            int dotIndex = originalName.lastIndexOf(".");

            if (dotIndex >= 0) {
                extension = originalName.substring(dotIndex);
            }

            String fileName = UUID.randomUUID() + extension;

            Path destination = uploadPath.resolve(fileName).normalize();

            if (!destination.startsWith(uploadPath)) {
                throw new BadRequestException("Invalid file path");
            }

            Files.copy(file.getInputStream(), destination);

            String imageUrl = "/uploads/pg-images/" + fileName;

            PGImage pgImage = new PGImage(
                    originalName,
                    imageUrl,
                    pg
            );

            return pgImageRepository.save(pgImage);

        } catch (IOException exception) {
            throw new RuntimeException("Unable to upload image", exception);
        }
    }

    public List<PGImage> getPGImages(Long pgId) {

        pgRepository.findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Approved PG listing not found"));

        return pgImageRepository.findByPgId(pgId);
    }

    // Get images belonging to an owner's PG.
    public List<PGImage> getOwnerPGImages(Long pgId) {

        pgRepository.findById(pgId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("PG listing not found"));

        return pgImageRepository.findByPgId(pgId);
    }

    // Delete an image belonging to the specified PG.
    public void deleteImage(Long pgId, Long imageId) {

        PGImage image = pgImageRepository.findById(imageId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Image not found"));

        if (image.getPg() == null ||
                !image.getPg().getId().equals(pgId)) {
            throw new BadRequestException(
                    "This image does not belong to the specified PG");
        }

        String imageUrl = image.getImageUrl();

        if (imageUrl != null && !imageUrl.isBlank()) {
            Path fileName = Paths.get(imageUrl).getFileName();

            if (fileName != null) {
                Path imagePath = uploadPath.resolve(fileName).normalize();

                if (imagePath.startsWith(uploadPath)) {
                    try {
                        Files.deleteIfExists(imagePath);
                    } catch (IOException exception) {
                        throw new RuntimeException(
                                "Unable to delete image file", exception);
                    }
                }
            }
        }

        pgImageRepository.delete(image);
    }
}
