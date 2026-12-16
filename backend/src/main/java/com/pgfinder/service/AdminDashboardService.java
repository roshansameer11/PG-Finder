
package com.pgfinder.service;

import org.springframework.stereotype.Service;

import com.pgfinder.dto.AdminDashboardResponse;
import com.pgfinder.repository.UserRepository;
import com.pgfinder.repository.PGRepository;
import com.pgfinder.repository.PGBookingRepository;

@Service
public class AdminDashboardService {

    private final UserRepository userRepository;
    private final PGRepository pgRepository;
    private final PGBookingRepository bookingRepository;

    public AdminDashboardService(
            UserRepository userRepository,
            PGRepository pgRepository,
            PGBookingRepository bookingRepository) {

        this.userRepository = userRepository;
        this.pgRepository = pgRepository;
        this.bookingRepository = bookingRepository;
    }

    public AdminDashboardResponse getDashboardStatistics() {

        long totalUsers = userRepository.countByRole("USER");

        long totalOwners = userRepository.countByRole("OWNER");

        long totalPGs = pgRepository.count();

        long pendingPGs =
                pgRepository.countByApprovalStatus("PENDING");

        long totalBookings = bookingRepository.count();

        long pendingBookings =
                bookingRepository.countByStatus("PENDING");

        return new AdminDashboardResponse(
                totalUsers,
                totalOwners,
                totalPGs,
                pendingPGs,
                totalBookings,
                pendingBookings
        );
    }
}
