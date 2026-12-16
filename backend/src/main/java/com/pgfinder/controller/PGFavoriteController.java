
package com.pgfinder.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.pgfinder.dto.FavoriteResponse;
import com.pgfinder.service.PGFavoriteService;

@RestController
@RequestMapping("/api/favorites")
public class PGFavoriteController {

    private final PGFavoriteService favoriteService;

    public PGFavoriteController(PGFavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @PostMapping("/{pgId}")
    @ResponseStatus(HttpStatus.CREATED)
    public FavoriteResponse addFavorite(
            @PathVariable Long pgId,
            Principal principal) {

        return favoriteService.addFavorite(pgId, principal.getName());
    }

    @GetMapping
    public List<FavoriteResponse> getFavorites(Principal principal) {
        return favoriteService.getFavorites(principal.getName());
    }

    @DeleteMapping("/{pgId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeFavorite(
            @PathVariable Long pgId,
            Principal principal) {

        favoriteService.removeFavorite(pgId, principal.getName());
    }
}
