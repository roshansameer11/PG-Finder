
package com.pgfinder.dto;

import java.time.LocalDateTime;

public class BookingResponse {

    private Long id;
    private Long pgId;
    private String pgName;
    private String userName;
    private String userEmail;
    private LocalDateTime bookingDate;
    private String status;

    public BookingResponse(
            Long id,
            Long pgId,
            String pgName,
            String userName,
            String userEmail,
            LocalDateTime bookingDate,
            String status) {

        this.id = id;
        this.pgId = pgId;
        this.pgName = pgName;
        this.userName = userName;
        this.userEmail = userEmail;
        this.bookingDate = bookingDate;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public Long getPgId() {
        return pgId;
    }

    public String getPgName() {
        return pgName;
    }

    public String getUserName() {
        return userName;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public LocalDateTime getBookingDate() {
        return bookingDate;
    }

    public String getStatus() {
        return status;
    }
}
