package com.healthcare.service;

import com.healthcare.model.Appointment;
import com.healthcare.model.Doctor;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class AppointmentService {
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    public Appointment bookAppointment(Appointment appointment) {
        // Check if doctor exists
        Doctor doctor = doctorRepository.findById(appointment.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        // Check if slot is available
        List<Appointment> existingAppointments = appointmentRepository.findByDoctorId(appointment.getDoctorId());
        boolean slotAvailable = existingAppointments.stream()
                .noneMatch(apt -> apt.getDate().equals(appointment.getDate()) && 
                                 apt.getTime().equals(appointment.getTime()) && 
                                 !apt.getStatus().equals("CANCELLED"));
        
        if (!slotAvailable) {
            throw new RuntimeException("Time slot not available");
        }
        
        return appointmentRepository.save(appointment);
    }
    
    public List<Appointment> getAppointmentsByPatient(String patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }
    
    public List<Appointment> getAppointmentsByDoctor(String doctorId) {
        return appointmentRepository.findByDoctorId(doctorId);
    }
    
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }
    
    public Appointment updateAppointmentStatus(String appointmentId, String status) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }
}