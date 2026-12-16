
package com.pgfinder.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.pgfinder.dto.PGResponse;
import com.pgfinder.service.PGService;

@RestController
@RequestMapping("/api/pgs")
public class PublicPGController {

    private final PGService pgService;

    public PublicPGController(PGService pgService) {
        this.pgService = pgService;
    }

    // Get all approved PG listings
    @GetMapping
    public List<PGResponse> getApprovedPGs() {
        return pgService.getApprovedPGs();
    }

    // Search and filter PG listings
    @GetMapping("/search")
    public List<PGResponse> searchPGs(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) BigDecimal minRent,
            @RequestParam(required = false) BigDecimal maxRent,
            @RequestParam(required = false) String roomType) {

        return pgService.searchPGs(
                location, minRent, maxRent, roomType);
    }

    // Get individual PG details
    @GetMapping("/{pgId}")
    public PGResponse getPGDetails(@PathVariable Long pgId) {
        return pgService.getPGDetails(pgId);
    }
}
