package com.healthcare.controller;

import com.healthcare.model.Appointment;
import com.healthcare.model.Doctor;
import com.healthcare.service.AppointmentService;
import com.healthcare.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {
    
    @Autowired
    private AppointmentService appointmentService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping
    public ResponseEntity<?> bookAppointment(@Valid @RequestBody Appointment appointment, 
                                           HttpServletRequest request) {
        try {
            String token = request.getHeader("Authorization").substring(7);
            String patientId = jwtUtil.getEmailFromToken(token);
            
            // For demo purposes, we'll use email as patientId
            // In a real app, you'd get the actual patient ID from the token
            appointment.setPatientId(patientId);
            
            Appointment savedAppointment = appointmentService.bookAppointment(appointment);
            return ResponseEntity.ok(savedAppointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<?> getAppointmentsByPatient(HttpServletRequest request) {
        try {
            String token = request.getHeader("Authorization").substring(7);
            String patientId = jwtUtil.getEmailFromToken(token);
            
            List<Appointment> appointments = appointmentService.getAppointmentsByPatient(patientId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/doctors")
    public ResponseEntity<?> getAllDoctors() {
        try {
            List<Doctor> doctors = appointmentService.getAllDoctors();
            return ResponseEntity.ok(doctors);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PutMapping("/{appointmentId}/status")
    public ResponseEntity<?> updateAppointmentStatus(@PathVariable String appointmentId,
                                                   @RequestBody Map<String, String> statusRequest) {
        try {
            String status = statusRequest.get("status");
            Appointment appointment = appointmentService.updateAppointmentStatus(appointmentId, status);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}