
package com.pgfinder.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.pgfinder.dto.ReviewRequest;
import com.pgfinder.dto.ReviewResponse;
import com.pgfinder.service.PGReviewService;

@RestController
@RequestMapping("/api/pgs")
public class PGReviewController {

    private final PGReviewService reviewService;

    public PGReviewController(PGReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/{pgId}/reviews")
    public ReviewResponse addReview(
            @PathVariable Long pgId,
            @RequestBody ReviewRequest request,
            Principal principal) {

        return reviewService.addReview(
                pgId,
                principal.getName(),
                request
        );
    }

    @GetMapping("/{pgId}/reviews")
    public List<ReviewResponse> getReviews(
            @PathVariable Long pgId) {

        return reviewService.getReviews(pgId);
    }

    @GetMapping("/{pgId}/rating")
    public double getAverageRating(
            @PathVariable Long pgId) {

        return reviewService.getAverageRating(pgId);
    }
}
