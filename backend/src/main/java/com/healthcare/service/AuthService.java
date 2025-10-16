package com.healthcare.service;

import com.healthcare.model.Patient;
import com.healthcare.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {
    
    @Autowired
    private PatientRepository patientRepository;
    
    public Map<String, Object> login(String email, String password) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Optional<Patient> patientOpt = patientRepository.findByEmail(email);
            
            if (patientOpt.isPresent()) {
                Patient patient = patientOpt.get();
                if (patient.getPassword().equals(password)) {
                    response.put("success", true);
                    response.put("message", "Login successful");
                    response.put("user", patient);
                } else {
                    response.put("success", false);
                    response.put("message", "Invalid password");
                }
            } else {
                response.put("success", false);
                response.put("message", "User not found");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Database error: " + e.getMessage());
        }
        
        return response;
    }
    
    public Map<String, Object> register(Patient patient) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (patientRepository.existsByEmail(patient.getEmail())) {
                response.put("success", false);
                response.put("message", "Email already registered");
                return response;
            }
            
            Patient savedPatient = patientRepository.save(patient);
            response.put("success", true);
            response.put("message", "Registration successful");
            response.put("user", savedPatient);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Registration failed: " + e.getMessage());
        }
        
        return response;
    }
}
