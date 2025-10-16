package com.healthcare.service;

import com.healthcare.model.MedicalReportRequest;
import com.healthcare.model.Patient;
import com.healthcare.repository.MedicalReportRequestRepository;
import com.healthcare.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MedicalReportService {
    
    @Autowired
    private MedicalReportRequestRepository reportRepository;
    
    @Autowired
    private PatientRepository patientRepository;
    
    public MedicalReportRequest requestReport(MedicalReportRequest request) {
        try {
            // Get patient name
            Optional<Patient> patient = patientRepository.findById(request.getPatientId());
            if (patient.isPresent()) {
                request.setPatientName(patient.get().getName());
            }
            
            request.setStatus("Pending");
            MedicalReportRequest savedRequest = reportRepository.save(request);
            
            // Log report request (simulating notification)
            System.out.println("📄 Medical Report Request:");
            System.out.println("Patient: " + request.getPatientName());
            System.out.println("Report Type: " + request.getReportType());
            
            return savedRequest;
        } catch (Exception e) {
            throw new RuntimeException("Failed to request report: " + e.getMessage());
        }
    }
    
    public List<MedicalReportRequest> getReportsByPatient(String patientId) {
        try {
            return reportRepository.findByPatientId(patientId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch reports: " + e.getMessage());
        }
    }
    
    public List<MedicalReportRequest> getAllReports() {
        try {
            return reportRepository.findAll();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch reports: " + e.getMessage());
        }
    }
    
    public MedicalReportRequest updateReportStatus(String id, String status, String reportUrl) {
        try {
            Optional<MedicalReportRequest> reportOpt = reportRepository.findById(id);
            if (reportOpt.isPresent()) {
                MedicalReportRequest report = reportOpt.get();
                report.setStatus(status);
                if (reportUrl != null && !reportUrl.isEmpty()) {
                    report.setReportUrl(reportUrl);
                }
                return reportRepository.save(report);
            }
            throw new RuntimeException("Report request not found");
        } catch (Exception e) {
            throw new RuntimeException("Failed to update report: " + e.getMessage());
        }
    }
}
