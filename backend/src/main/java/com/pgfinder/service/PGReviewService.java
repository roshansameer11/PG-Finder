
package com.pgfinder.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.pgfinder.dto.ReviewRequest;
import com.pgfinder.dto.ReviewResponse;
import com.pgfinder.entity.PG;
import com.pgfinder.entity.PGReview;
import com.pgfinder.entity.User;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.DuplicateResourceException;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.repository.PGRepository;
import com.pgfinder.repository.PGReviewRepository;
import com.pgfinder.repository.UserRepository;

@Service
public class PGReviewService {

    private final PGReviewRepository reviewRepository;
    private final PGRepository pgRepository;
    private final UserRepository userRepository;

    public PGReviewService(
            PGReviewRepository reviewRepository,
            PGRepository pgRepository,
            UserRepository userRepository) {

        this.reviewRepository = reviewRepository;
        this.pgRepository = pgRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ReviewResponse addReview(
            Long pgId,
            String email,
            ReviewRequest request) {

        PG pg = pgRepository
                .findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Approved PG not found"));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (!"USER".equalsIgnoreCase(user.getRole())) {
            throw new BadRequestException(
                    "Only registered users can submit reviews");
        }

        if (request.getRating() == null
                || request.getRating() < 1
                || request.getRating() > 5) {

            throw new BadRequestException(
                    "Rating must be between 1 and 5");
        }

        if (reviewRepository.existsByPgIdAndUserId(
                pgId, user.getId())) {

            throw new DuplicateResourceException(
                    "You have already reviewed this PG");
        }

        PGReview review = new PGReview();
        review.setPg(pg);
        review.setUser(user);
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        PGReview savedReview = reviewRepository.save(review);

        return convertToResponse(savedReview);
    }

    @Transactional(readOnly = true)
    public List<ReviewResponse> getReviews(Long pgId) {

        pgRepository.findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Approved PG not found"));

        return reviewRepository
                .findByPgIdOrderByCreatedAtDesc(pgId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public double getAverageRating(Long pgId) {

        pgRepository.findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Approved PG not found"));

        return reviewRepository.findByPgId(pgId)
                .stream()
                .mapToInt(PGReview::getRating)
                .average()
                .orElse(0.0);
    }

    private ReviewResponse convertToResponse(PGReview review) {

        return new ReviewResponse(
                review.getId(),
                review.getUser().getName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt()
        );
    }
}
