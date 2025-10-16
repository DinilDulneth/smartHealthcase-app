package com.healthcare.controller;

import com.healthcare.model.MedicalRecord;
import com.healthcare.service.MedicalRecordService;
import com.healthcare.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/api/medical-records")
@CrossOrigin(origins = "*")
public class MedicalRecordController {
    
    @Autowired
    private MedicalRecordService medicalRecordService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @GetMapping("/{patientId}")
    public ResponseEntity<?> getMedicalRecord(@PathVariable String patientId,
                                            HttpServletRequest request) {
        try {
            String token = request.getHeader("Authorization").substring(7);
            String currentUserEmail = jwtUtil.getEmailFromToken(token);
            
            // For demo purposes, we'll allow access if the patientId matches the current user's email
            // In a real app, you'd have proper authorization logic
            if (!patientId.equals(currentUserEmail)) {
                return ResponseEntity.status(403).body(Map.of("error", "Access denied"));
            }
            
            MedicalRecord medicalRecord = medicalRecordService.getMedicalRecordByPatientId(patientId);
            return ResponseEntity.ok(medicalRecord);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping
    public ResponseEntity<?> createMedicalRecord(@RequestBody MedicalRecord medicalRecord) {
        try {
            MedicalRecord savedRecord = medicalRecordService.createMedicalRecord(medicalRecord);
            return ResponseEntity.ok(savedRecord);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}