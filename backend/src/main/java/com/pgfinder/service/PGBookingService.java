
package com.pgfinder.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.pgfinder.dto.BookingResponse;
import com.pgfinder.entity.PG;
import com.pgfinder.entity.PGBooking;
import com.pgfinder.entity.User;
import com.pgfinder.exception.BadRequestException;
import com.pgfinder.exception.DuplicateResourceException;
import com.pgfinder.exception.ResourceNotFoundException;
import com.pgfinder.repository.PGBookingRepository;
import com.pgfinder.repository.PGRepository;
import com.pgfinder.repository.UserRepository;

@Service
public class PGBookingService {

    private final PGBookingRepository bookingRepository;
    private final PGRepository pgRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public PGBookingService(
            PGBookingRepository bookingRepository,
            PGRepository pgRepository,
            UserRepository userRepository,
            NotificationService notificationService) {

        this.bookingRepository = bookingRepository;
        this.pgRepository = pgRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    @Transactional
    public BookingResponse createBooking(Long pgId, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (!"USER".equalsIgnoreCase(user.getRole())) {
            throw new BadRequestException(
                    "Only registered users can book PGs");
        }

        PG pg = pgRepository
                .findByIdAndApprovalStatus(pgId, "APPROVED")
                .orElseThrow(() ->
                        new ResourceNotFoundException("Approved PG not found"));

        boolean pendingBooking =
                bookingRepository.existsByPgIdAndUserIdAndStatus(
                        pgId, user.getId(), "PENDING");

        boolean approvedBooking =
                bookingRepository.existsByPgIdAndUserIdAndStatus(
                        pgId, user.getId(), "APPROVED");

        if (pendingBooking || approvedBooking) {
            throw new DuplicateResourceException(
                    "You already have an active booking for this PG");
        }

        PGBooking booking = new PGBooking();
        booking.setPg(pg);
        booking.setUser(user);

        PGBooking savedBooking =
                bookingRepository.save(booking);

        // Notify PG owner about the new booking
        notificationService.createNotification(
                pg.getOwner().getId(),
                "New booking request received for " + pg.getName(),
                "BOOKING"
        );

        return convertToResponse(savedBooking);
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getUserBookings(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return bookingRepository.findByUserId(user.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getOwnerBookings(String email) {

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Owner not found"));

        if (!"OWNER".equalsIgnoreCase(owner.getRole())) {
            throw new BadRequestException(
                    "Only owners can view bookings");
        }

        return bookingRepository.findByPgOwnerId(owner.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Admin: Get all bookings
    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings() {

        return bookingRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Admin: Get bookings by status
    @Transactional(readOnly = true)
    public List<BookingResponse> getBookingsByStatus(String status) {

        if (!"PENDING".equals(status)
                && !"APPROVED".equals(status)
                && !"REJECTED".equals(status)) {

            throw new BadRequestException("Invalid booking status");
        }

        return bookingRepository.findByStatus(status)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Admin: Get individual booking details
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(Long bookingId) {

        PGBooking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Booking not found"));

        return convertToResponse(booking);
    }

    @Transactional
    public BookingResponse updateBookingStatus(
            Long bookingId,
            String email,
            String status) {

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Owner not found"));

        if (!"OWNER".equalsIgnoreCase(owner.getRole())) {
            throw new BadRequestException(
                    "Only owners can update bookings");
        }

        if (!"APPROVED".equals(status)
                && !"REJECTED".equals(status)) {
            throw new BadRequestException("Invalid booking status");
        }

        PGBooking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Booking not found"));

        if (!booking.getPg().getOwner().getId().equals(owner.getId())) {
            throw new BadRequestException("Access denied");
        }

        if (!"PENDING".equals(booking.getStatus())) {
            throw new BadRequestException(
                    "Only pending bookings can be updated");
        }

        booking.setStatus(status);

        PGBooking updatedBooking =
                bookingRepository.save(booking);

        // Notify user about booking status
        notificationService.createNotification(
                booking.getUser().getId(),
                "Your booking for " + booking.getPg().getName()
                        + " has been " + status.toLowerCase() + ".",
                "BOOKING"
        );

        return convertToResponse(updatedBooking);
    }

    private BookingResponse convertToResponse(PGBooking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getPg().getId(),
                booking.getPg().getName(),
                booking.getUser().getName(),
                booking.getUser().getEmail(),
                booking.getBookingDate(),
                booking.getStatus()
        );
    }
}
