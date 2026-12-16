
package com.pgfinder.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.pgfinder.dto.FavoriteResponse;
import com.pgfinder.entity.PG;
import com.pgfinder.entity.PGFavorite;
import com.pgfinder.entity.User;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.DuplicateResourceException;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.repository.PGFavoriteRepository;
import com.pgfinder.repository.PGRepository;
import com.pgfinder.repository.UserRepository;

@Service
public class PGFavoriteService {

    private final PGFavoriteRepository favoriteRepository;
    private final PGRepository pgRepository;
    private final UserRepository userRepository;

    public PGFavoriteService(
            PGFavoriteRepository favoriteRepository,
            PGRepository pgRepository,
            UserRepository userRepository) {
        this.favoriteRepository = favoriteRepository;
        this.pgRepository = pgRepository;
        this.userRepository = userRepository;
    }

    public FavoriteResponse addFavorite(Long pgId, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (!"USER".equalsIgnoreCase(user.getRole())) {
            throw new BadRequestException("Only users can add favorites");
        }

        PG pg = pgRepository.findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Approved PG not found"));

        if (favoriteRepository.existsByPgIdAndUserId(pgId, user.getId())) {
            throw new DuplicateResourceException("PG is already in favorites");
        }

        PGFavorite favorite = new PGFavorite();
        favorite.setPg(pg);
        favorite.setUser(user);

        return convertToResponse(favoriteRepository.save(favorite));
    }

    public List<FavoriteResponse> getFavorites(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (!"USER".equalsIgnoreCase(user.getRole())) {
            throw new BadRequestException("Only users can view favorites");
        }

        return favoriteRepository.findByUserId(user.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional
    public void removeFavorite(Long pgId, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (!"USER".equalsIgnoreCase(user.getRole())) {
            throw new BadRequestException("Only users can remove favorites");
        }

        if (!favoriteRepository.existsByPgIdAndUserId(pgId, user.getId())) {
            throw new ResourceNotFoundException("Favorite not found");
        }

        favoriteRepository.deleteByPgIdAndUserId(pgId, user.getId());
    }

    private FavoriteResponse convertToResponse(PGFavorite favorite) {

        PG pg = favorite.getPg();

        return new FavoriteResponse(
                favorite.getId(),
                pg.getId(),
                pg.getName(),
                pg.getLocation(),
                pg.getRent(),
                pg.getRoomType(),
                favorite.getAddedAt()
        );
    }
}
