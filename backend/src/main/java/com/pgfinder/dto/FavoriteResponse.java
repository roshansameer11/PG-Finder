
package com.pgfinder.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class FavoriteResponse {

    private Long id;
    private Long pgId;
    private String pgName;
    private String location;
    private BigDecimal rent;
    private String roomType;
    private LocalDateTime addedAt;

    public FavoriteResponse(
            Long id,
            Long pgId,
            String pgName,
            String location,
            BigDecimal rent,
            String roomType,
            LocalDateTime addedAt) {

        this.id = id;
        this.pgId = pgId;
        this.pgName = pgName;
        this.location = location;
        this.rent = rent;
        this.roomType = roomType;
        this.addedAt = addedAt;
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

    public String getLocation() {
        return location;
    }

    public BigDecimal getRent() {
        return rent;
    }

    public String getRoomType() {
        return roomType;
    }

    public LocalDateTime getAddedAt() {
        return addedAt;
    }
}
