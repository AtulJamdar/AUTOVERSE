package com.autoverse.showroom.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cars")
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String type; // SUV, Sedan, Hatchback

    @Column(nullable = false)
    private Double price;

    @Column
    private String imagePath;

    @Column(length = 2000)
    private String description;

    @Column
    private LocalDateTime createdAt;

    public Car() {}

    public Car(Long id, String name, String type, Double price, String imagePath, String description, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.price = price;
        this.imagePath = imagePath;
        this.description = description;
        this.createdAt = createdAt;
    }

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static CarBuilder builder() {
        return new CarBuilder();
    }

    public static class CarBuilder {
        private Long id;
        private String name;
        private String type;
        private Double price;
        private String imagePath;
        private String description;
        private LocalDateTime createdAt;

        public CarBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public CarBuilder name(String name) {
            this.name = name;
            return this;
        }

        public CarBuilder type(String type) {
            this.type = type;
            return this;
        }

        public CarBuilder price(Double price) {
            this.price = price;
            return this;
        }

        public CarBuilder imagePath(String imagePath) {
            this.imagePath = imagePath;
            return this;
        }

        public CarBuilder description(String description) {
            this.description = description;
            return this;
        }

        public CarBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public Car build() {
            return new Car(id, name, type, price, imagePath, description, createdAt);
        }
    }
}