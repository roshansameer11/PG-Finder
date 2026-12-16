
package com.pgfinder.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pgfinder.entity.PGFavorite;

public interface PGFavoriteRepository
        extends JpaRepository<PGFavorite, Long> {

    List<PGFavorite> findByUserId(Long userId);

    boolean existsByPgIdAndUserId(Long pgId, Long userId);

    void deleteByPgIdAndUserId(Long pgId, Long userId);
}
