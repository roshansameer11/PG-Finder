
package com.pgfinder.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/owner")
public class OwnerController {

    @GetMapping("/dashboard")
    public String ownerDashboard() {
        return "Welcome! Your owner account is approved.";
    }
}
