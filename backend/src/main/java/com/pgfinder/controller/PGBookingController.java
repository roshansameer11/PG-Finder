
package com.pgfinder.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.pgfinder.dto.BookingResponse;
import com.pgfinder.service.PGBookingService;

@RestController
@RequestMapping("/api")
public class PGBookingController {

    private final PGBookingService bookingService;

    public PGBookingController(PGBookingService bookingService) {
        this.bookingService = bookingService;
    }

    // User submits a PG booking
    @PostMapping("/pgs/{pgId}/bookings")
    public BookingResponse createBooking(
            @PathVariable Long pgId,
            Principal principal) {

        return bookingService.createBooking(
                pgId, principal.getName());
    }

    // User views their bookings
    @GetMapping("/users/bookings")
    public List<BookingResponse> getUserBookings(
            Principal principal) {

        return bookingService.getUserBookings(
                principal.getName());
    }

    // Owner views bookings for their PGs
    @GetMapping("/owner/bookings")
    public List<BookingResponse> getOwnerBookings(
            Principal principal) {

        return bookingService.getOwnerBookings(
                principal.getName());
    }

    // Owner approves or rejects a booking
    @PutMapping("/owner/bookings/{bookingId}")
    public BookingResponse updateBookingStatus(
            @PathVariable Long bookingId,
            @RequestParam String status,
            Principal principal) {

        return bookingService.updateBookingStatus(
                bookingId, principal.getName(), status);
    }
}
