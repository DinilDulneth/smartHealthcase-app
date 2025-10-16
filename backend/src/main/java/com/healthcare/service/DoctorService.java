package com.healthcare.service;

import com.healthcare.model.Doctor;
import com.healthcare.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    public List<Doctor> getAllDoctors() {
        try {
            return doctorRepository.findAll();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch doctors: " + e.getMessage());
        }
    }
    
    public Optional<Doctor> getDoctorById(String id) {
        try {
            return doctorRepository.findById(id);
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch doctor: " + e.getMessage());
        }
    }
    
    public Doctor createDoctor(Doctor doctor) {
        try {
            return doctorRepository.save(doctor);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create doctor: " + e.getMessage());
        }
    }
}
