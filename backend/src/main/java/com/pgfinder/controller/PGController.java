
package com.pgfinder.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.pgfinder.entity.PG;
import com.pgfinder.service.PGService;

@RestController
@RequestMapping("/api/owner/pgs")
public class PGController {

    private final PGService pgService;

    public PGController(PGService pgService) {
        this.pgService = pgService;
    }

    // Add a new PG listing
    @PostMapping
    public PG addPG(@RequestBody PG pg, Principal principal) {
        return pgService.addPG(pg, principal.getName());
    }

    // View logged-in owner's PG listings
    @GetMapping
    public List<PG> getOwnerPGs(Principal principal) {
        return pgService.getOwnerPGs(principal.getName());
    }

    // Update an existing PG listing
    @PutMapping("/{pgId}")
    public PG updatePG(
            @PathVariable Long pgId,
            @RequestBody PG pg,
            Principal principal) {

        return pgService.updatePG(
                pgId, pg, principal.getName());
    }

    // Delete an existing PG listing
    @DeleteMapping("/{pgId}")
    public ResponseEntity<String> deletePG(
            @PathVariable Long pgId,
            Principal principal) {

        pgService.deletePG(pgId, principal.getName());

        return ResponseEntity.ok(
                "PG listing deleted successfully");
    }
}
