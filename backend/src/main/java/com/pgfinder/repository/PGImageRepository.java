
package com.pgfinder.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pgfinder.entity.PGImage;

public interface PGImageRepository extends JpaRepository<PGImage, Long> {

    List<PGImage> findByPgId(Long pgId);

}
