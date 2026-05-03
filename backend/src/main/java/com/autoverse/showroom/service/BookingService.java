package com.autoverse.showroom.service;

import com.autoverse.showroom.dto.BookingRequest;
import com.autoverse.showroom.entity.*;
import com.autoverse.showroom.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final CarRepository carRepository;

    public Booking createBooking(BookingRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found."));
        Car car = carRepository.findById(request.getCarId())
                .orElseThrow(() -> new RuntimeException("Car not found."));

        Booking booking = Booking.builder()
                .user(user)
                .car(car)
                .name(request.getName())
                .phone(request.getPhone())
                .preferredDate(request.getPreferredDate())
                .message(request.getMessage())
                .build();
        return bookingRepository.save(booking);
    }

    public long countBookings() {
        return bookingRepository.count();
    }
}