package com.healthcare.config;

import com.healthcare.model.Doctor;
import com.healthcare.model.MedicalRecord;
import com.healthcare.repository.DoctorRepository;
import com.healthcare.repository.MedicalRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Override
    public void run(String... args) throws Exception {
        // Initialize doctors if none exist
        if (doctorRepository.count() == 0) {
            System.out.println("Initializing sample doctors...");
            
            Doctor doctor1 = new Doctor();
            doctor1.setName("Sarah Johnson");
            doctor1.setSpecialization("Cardiologist");
            doctor1.setAvailableSlots(Arrays.asList("09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"));
            
            Doctor doctor2 = new Doctor();
            doctor2.setName("Michael Chen");
            doctor2.setSpecialization("Pediatrician");
            doctor2.setAvailableSlots(Arrays.asList("08:00 AM", "09:00 AM", "10:00 AM", "01:00 PM", "02:00 PM", "03:00 PM"));
            
            Doctor doctor3 = new Doctor();
            doctor3.setName("Emily Williams");
            doctor3.setSpecialization("Dermatologist");
            doctor3.setAvailableSlots(Arrays.asList("10:00 AM", "11:00 AM", "12:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"));
            
            Doctor doctor4 = new Doctor();
            doctor4.setName("David Martinez");
            doctor4.setSpecialization("Orthopedic");
            doctor4.setAvailableSlots(Arrays.asList("09:00 AM", "10:30 AM", "11:30 AM", "02:00 PM", "03:30 PM", "04:30 PM"));
            
            Doctor doctor5 = new Doctor();
            doctor5.setName("Lisa Anderson");
            doctor5.setSpecialization("General Physician");
            doctor5.setAvailableSlots(Arrays.asList("08:30 AM", "09:30 AM", "10:30 AM", "01:30 PM", "02:30 PM", "03:30 PM"));
            
            doctorRepository.saveAll(Arrays.asList(doctor1, doctor2, doctor3, doctor4, doctor5));
            System.out.println("Sample doctors initialized successfully!");
        }
    }
}
