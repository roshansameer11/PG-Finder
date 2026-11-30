
package com.pgfinder.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.pgfinder.dto.PGResponse;
import com.pgfinder.entity.PG;
import com.pgfinder.service.PGService;

@RestController
@RequestMapping("/api/admin/pgs")
public class AdminPGController {

    private final PGService pgService;

    public AdminPGController(PGService pgService) {
        this.pgService = pgService;
    }

    // View all pending PG listings
    @GetMapping("/pending")
    public List<PG> getPendingPGs() {
        return pgService.getPendingPGs();
    }

    // View all PG listings
    @GetMapping
    public List<PGResponse> getAllPGs() {
        return pgService.getAllPGsForAdmin();
    }

    // View details of any PG listing
    @GetMapping("/{pgId}")
    public PGResponse getPGDetails(@PathVariable Long pgId) {
        return pgService.getPGDetailsForAdmin(pgId);
    }

    // Approve a PG listing
    @PutMapping("/approve/{pgId}")
    public PG approvePG(@PathVariable Long pgId) {
        return pgService.approvePG(pgId);
    }

    // Reject a PG listing
    @PutMapping("/reject/{pgId}")
    public PG rejectPG(@PathVariable Long pgId) {
        return pgService.rejectPG(pgId);
    }

    // Delete any PG listing
    @DeleteMapping("/{pgId}")
    public ResponseEntity<Void> deletePG(@PathVariable Long pgId) {
        pgService.deletePGByAdmin(pgId);
        return ResponseEntity.noContent().build();
    }
}
