
package com.pgfinder.dto;

import java.math.BigDecimal;
import java.util.List;

public class PGResponse {

    private Long id;
    private String name;
    private String address;
    private String location;
    private BigDecimal rent;
    private String roomType;
    private String facilities;
    private String description;
    private String ownerName;
    private List<String> imageUrls;

    public PGResponse(Long id, String name, String address,
                      String location, BigDecimal rent,
                      String roomType, String facilities,
                      String description, String ownerName,
                      List<String> imageUrls) {

        this.id = id;
        this.name = name;
        this.address = address;
        this.location = location;
        this.rent = rent;
        this.roomType = roomType;
        this.facilities = facilities;
        this.description = description;
        this.ownerName = ownerName;
        this.imageUrls = imageUrls;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getAddress() {
        return address;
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

    public String getFacilities() {
        return facilities;
    }

    public String getDescription() {
        return description;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public List<String> getImageUrls() {
        return imageUrls;
    }
}
