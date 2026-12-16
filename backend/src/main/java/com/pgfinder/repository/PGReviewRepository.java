
package com.pgfinder.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pgfinder.entity.PGReview;

public interface PGReviewRepository extends JpaRepository<PGReview, Long> {

    List<PGReview> findByPgId(Long pgId);

    Optional<PGReview> findByPgIdAndUserId(Long pgId, Long userId);

    boolean existsByPgIdAndUserId(Long pgId, Long userId);

    List<PGReview> findByPgIdOrderByCreatedAtDesc(Long pgId);

}
