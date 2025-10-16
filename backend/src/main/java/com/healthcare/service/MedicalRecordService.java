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
    
    public MedicalRecord getMedicalRecordByPatientId(String patientId) {
        return medicalRecordRepository.findByPatientId(patientId)
                .orElseThrow(() -> new RuntimeException("Medical record not found"));
    }
    
    public MedicalRecord createMedicalRecord(MedicalRecord medicalRecord) {
        return medicalRecordRepository.save(medicalRecord);
    }
    
    public MedicalRecord updateMedicalRecord(String patientId, MedicalRecord updatedRecord) {
        Optional<MedicalRecord> existingRecord = medicalRecordRepository.findByPatientId(patientId);
        if (existingRecord.isPresent()) {
            updatedRecord.setId(existingRecord.get().getId());
            updatedRecord.setPatientId(patientId);
            return medicalRecordRepository.save(updatedRecord);
        } else {
            updatedRecord.setPatientId(patientId);
            return medicalRecordRepository.save(updatedRecord);
        }
    }
}