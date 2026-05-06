package com.autoverse.showroom.service;

import com.autoverse.showroom.dto.CarDto;
import com.autoverse.showroom.entity.Car;
import com.autoverse.showroom.repository.CarRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@Service
public class CarService {

    private final CarRepository carRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    public CarService(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public List<Car> getCarsByType(String type) {
        return carRepository.findByType(type);
    }

    public Car getCarById(Long id) {
        return carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found."));
    }

    public Car addCar(CarDto dto, MultipartFile image) throws IOException {
        String imagePath = saveImage(image);
        Car car = Car.builder()
                .name(dto.getName())
                .type(dto.getType())
                .price(dto.getPrice())
                .description(dto.getDescription())
                .imagePath(imagePath)
                .build();
        return carRepository.save(car);
    }

    public Car updateCar(Long id, CarDto dto, MultipartFile image) throws IOException {
        Car car = getCarById(id);
        car.setName(dto.getName());
        car.setType(dto.getType());
        car.setPrice(dto.getPrice());
        car.setDescription(dto.getDescription());
        if (image != null && !image.isEmpty()) {
            car.setImagePath(saveImage(image));
        }
        return carRepository.save(car);
    }

    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }

    private String saveImage(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) return null;
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath);
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        return "/uploads/" + filename;
    }
}