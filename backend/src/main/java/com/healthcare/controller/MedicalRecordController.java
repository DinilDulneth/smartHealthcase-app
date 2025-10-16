package com.healthcare.controller;

import com.healthcare.model.MedicalRecord;
import com.healthcare.service.MedicalRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {
    
    @Autowired
    private MedicalRecordService medicalRecordService;
    
    @GetMapping("/{patientId}")
    public ResponseEntity<MedicalRecord> getMedicalRecord(@PathVariable String patientId) {
        try {
            Optional<MedicalRecord> record = medicalRecordService.getMedicalRecordByPatientId(patientId);
            return record.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping
    public ResponseEntity<MedicalRecord> createOrUpdateMedicalRecord(@RequestBody MedicalRecord medicalRecord) {
        try {
            MedicalRecord saved = medicalRecordService.createOrUpdateMedicalRecord(medicalRecord);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
