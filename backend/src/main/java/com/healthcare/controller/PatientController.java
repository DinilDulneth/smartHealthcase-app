package com.healthcare.controller;

import com.healthcare.model.Patient;
import com.healthcare.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/patients")
public class PatientController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Patient patient) {
        Map<String, Object> response = authService.register(patient);
        return ResponseEntity.ok(response);
    }
}
