package com.autoverse.showroom.controller;

import com.autoverse.showroom.dto.CarDto;
import com.autoverse.showroom.entity.Car;
import com.autoverse.showroom.entity.User;
import com.autoverse.showroom.repository.UserRepository;
import com.autoverse.showroom.service.BookingService;
import com.autoverse.showroom.service.CarService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final CarService carService;
    private final UserRepository userRepository;
    private final BookingService bookingService;

    @PostMapping("/cars")
    public ResponseEntity<Car> addCar(
            @RequestPart("car") CarDto dto,
            @RequestPart(value = "image", required = false) MultipartFile image) throws IOException {
        return ResponseEntity.ok(carService.addCar(dto, image));
    }

    @PutMapping("/cars/{id}")
    public ResponseEntity<Car> updateCar(
            @PathVariable Long id,
            @RequestPart("car") CarDto dto,
            @RequestPart(value = "image", required = false) MultipartFile image) throws IOException {
        return ResponseEntity.ok(carService.updateCar(id, dto, image));
    }

    @DeleteMapping("/cars/{id}")
    public ResponseEntity<?> deleteCar(@PathVariable Long id) {
        carService.deleteCar(id);
        return ResponseEntity.ok(Map.of("message", "Car deleted successfully."));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "User deleted successfully."));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Long>> getAnalytics() {
        long totalUsers = userRepository.count();
        long totalCars = carService.getAllCars().size();
        long totalBookings = bookingService.countBookings();
        return ResponseEntity.ok(Map.of(
                "totalUsers", totalUsers,
                "totalCars", totalCars,
                "totalBookings", totalBookings
        ));
    }
}