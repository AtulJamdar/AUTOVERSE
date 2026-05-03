package com.autoverse.showroom.dto;

import lombok.Data;

@Data
public class CarDto {
    private String name;
    private String type;
    private Double price;
    private String description;
}