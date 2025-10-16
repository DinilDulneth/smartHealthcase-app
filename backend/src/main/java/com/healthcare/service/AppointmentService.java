package com.healthcare.service;

import com.healthcare.model.Appointment;
import com.healthcare.model.Patient;
import com.healthcare.model.Doctor;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.PatientRepository;
import com.healthcare.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AppointmentService {
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    public Appointment bookAppointment(Appointment appointment) {
        try {
            // Get patient and doctor names
            Optional<Patient> patient = patientRepository.findById(appointment.getPatientId());
            Optional<Doctor> doctor = doctorRepository.findById(appointment.getDoctorId());
            
            if (patient.isPresent()) {
                appointment.setPatientName(patient.get().getName());
            }
            if (doctor.isPresent()) {
                appointment.setDoctorName(doctor.get().getName());
            }
            
            appointment.setStatus("Pending");
            Appointment savedAppointment = appointmentRepository.save(appointment);
            
            // Log appointment confirmation (simulating email notification)
            System.out.println("✉️ Appointment Confirmation:");
            System.out.println("Patient: " + appointment.getPatientName());
            System.out.println("Doctor: " + appointment.getDoctorName());
            System.out.println("Date: " + appointment.getDate());
            System.out.println("Time: " + appointment.getTime());
            
            return savedAppointment;
        } catch (Exception e) {
            throw new RuntimeException("Failed to book appointment: " + e.getMessage());
        }
    }
    
    public List<Appointment> getAppointmentsByPatient(String patientId) {
        try {
            return appointmentRepository.findByPatientId(patientId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch appointments: " + e.getMessage());
        }
    }
    
    public List<Appointment> getAllAppointments() {
        try {
            return appointmentRepository.findAll();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch appointments: " + e.getMessage());
        }
    }
    
    public Appointment updateAppointmentStatus(String id, String status) {
        try {
            Optional<Appointment> appointmentOpt = appointmentRepository.findById(id);
            if (appointmentOpt.isPresent()) {
                Appointment appointment = appointmentOpt.get();
                appointment.setStatus(status);
                return appointmentRepository.save(appointment);
            }
            throw new RuntimeException("Appointment not found");
        } catch (Exception e) {
            throw new RuntimeException("Failed to update appointment: " + e.getMessage());
        }
    }
}
