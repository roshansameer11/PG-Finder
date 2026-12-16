
package com.pgfinder.dto;

public class AdminDashboardResponse {

    private long totalUsers;
    private long totalOwners;
    private long totalPGs;
    private long pendingPGs;
    private long totalBookings;
    private long pendingBookings;

    public AdminDashboardResponse(
            long totalUsers,
            long totalOwners,
            long totalPGs,
            long pendingPGs,
            long totalBookings,
            long pendingBookings) {

        this.totalUsers = totalUsers;
        this.totalOwners = totalOwners;
        this.totalPGs = totalPGs;
        this.pendingPGs = pendingPGs;
        this.totalBookings = totalBookings;
        this.pendingBookings = pendingBookings;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public long getTotalOwners() {
        return totalOwners;
    }

    public long getTotalPGs() {
        return totalPGs;
    }

    public long getPendingPGs() {
        return pendingPGs;
    }

    public long getTotalBookings() {
        return totalBookings;
    }

    public long getPendingBookings() {
        return pendingBookings;
    }
}
