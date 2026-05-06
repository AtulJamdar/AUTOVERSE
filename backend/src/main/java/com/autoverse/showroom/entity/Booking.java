package com.autoverse.showroom.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "car_id", nullable = false)
    private Car car;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String phone;

    @Column(nullable = false)
    private LocalDate preferredDate;

    @Column
    private String message;

    @Column
    private LocalDateTime createdAt;

    public Booking() {}

    public Booking(Long id, User user, Car car, String name, String phone, LocalDate preferredDate, String message, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.car = car;
        this.name = name;
        this.phone = phone;
        this.preferredDate = preferredDate;
        this.message = message;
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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Car getCar() {
        return car;
    }

    public void setCar(Car car) {
        this.car = car;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public LocalDate getPreferredDate() {
        return preferredDate;
    }

    public void setPreferredDate(LocalDate preferredDate) {
        this.preferredDate = preferredDate;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static BookingBuilder builder() {
        return new BookingBuilder();
    }

    public static class BookingBuilder {
        private Long id;
        private User user;
        private Car car;
        private String name;
        private String phone;
        private LocalDate preferredDate;
        private String message;
        private LocalDateTime createdAt;

        public BookingBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public BookingBuilder user(User user) {
            this.user = user;
            return this;
        }

        public BookingBuilder car(Car car) {
            this.car = car;
            return this;
        }

        public BookingBuilder name(String name) {
            this.name = name;
            return this;
        }

        public BookingBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public BookingBuilder preferredDate(LocalDate preferredDate) {
            this.preferredDate = preferredDate;
            return this;
        }

        public BookingBuilder message(String message) {
            this.message = message;
            return this;
        }

        public BookingBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public Booking build() {
            return new Booking(id, user, car, name, phone, preferredDate, message, createdAt);
        }
    }
}