package com.healthcare.service;

import com.healthcare.model.MedicalRecord;
import com.healthcare.repository.MedicalRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class MedicalRecordService {
    
    @Autowired
    private MedicalRecordRepository medicalRecordRepository;
    
    public Optional<MedicalRecord> getMedicalRecordByPatientId(String patientId) {
        try {
            return medicalRecordRepository.findByPatientId(patientId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch medical record: " + e.getMessage());
        }
    }
    
    public MedicalRecord createOrUpdateMedicalRecord(MedicalRecord medicalRecord) {
        try {
            return medicalRecordRepository.save(medicalRecord);
        } catch (Exception e) {
            throw new RuntimeException("Failed to save medical record: " + e.getMessage());
        }
    }
}
