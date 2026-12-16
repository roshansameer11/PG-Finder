
package com.pgfinder.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.pgfinder.dto.BookingResponse;
import com.pgfinder.service.PGBookingService;

@RestController
@RequestMapping("/api/admin/bookings")
public class AdminBookingController {

    private final PGBookingService bookingService;

    public AdminBookingController(PGBookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Admin: Get all bookings
    @GetMapping
    public List<BookingResponse> getAllBookings() {
        return bookingService.getAllBookings();
    }

    // Admin: Get bookings by status
    @GetMapping("/status")
    public List<BookingResponse> getBookingsByStatus(
            @RequestParam String status) {

        return bookingService.getBookingsByStatus(
                status.toUpperCase());
    }

    // Admin: Get booking by ID
    @GetMapping("/{bookingId}")
    public BookingResponse getBookingById(
            @PathVariable Long bookingId) {

        return bookingService.getBookingById(bookingId);
    }
}
