package com.autoverse.showroom.controller;

import com.autoverse.showroom.dto.BookingRequest;
import com.autoverse.showroom.entity.Booking;
import com.autoverse.showroom.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<Booking> createBooking(
            @Valid @RequestBody BookingRequest request,
            Authentication authentication) {
        String email = authentication.getName();
        Booking booking = bookingService.createBooking(request, email);
        return ResponseEntity.ok(booking);
    }
}