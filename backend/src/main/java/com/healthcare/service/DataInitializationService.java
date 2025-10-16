package com.healthcare.service;

import com.healthcare.model.Doctor;
import com.healthcare.model.MedicalRecord;
import com.healthcare.repository.DoctorRepository;
import com.healthcare.repository.MedicalRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.List;

@Service
public class DataInitializationService implements CommandLineRunner {
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    @Autowired
    private MedicalRecordRepository medicalRecordRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Initialize sample doctors
        if (doctorRepository.count() == 0) {
            Doctor doctor1 = new Doctor("Dr. John Smith", "Cardiology", 
                Arrays.asList("09:00", "10:00", "11:00", "14:00", "15:00"));
            Doctor doctor2 = new Doctor("Dr. Sarah Johnson", "Dermatology", 
                Arrays.asList("09:30", "10:30", "11:30", "14:30", "15:30"));
            Doctor doctor3 = new Doctor("Dr. Michael Brown", "Pediatrics", 
                Arrays.asList("08:00", "09:00", "10:00", "13:00", "14:00"));
            
            doctorRepository.saveAll(Arrays.asList(doctor1, doctor2, doctor3));
        }
        
        // Initialize sample medical records
        if (medicalRecordRepository.count() == 0) {
            MedicalRecord record1 = new MedicalRecord("patient1@example.com", 
                "Patient has a history of hypertension and diabetes. Regular checkups recommended.");
            record1.setTestResults(Arrays.asList("Blood pressure: 120/80", "Blood sugar: 95 mg/dL"));
            record1.setPrescriptions(Arrays.asList("Metformin 500mg daily", "Lisinopril 10mg daily"));
            record1.setTreatments(Arrays.asList("Diet modification", "Regular exercise"));
            
            medicalRecordRepository.save(record1);
        }
    }
}