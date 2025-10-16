package com.healthcare.service;

import com.healthcare.model.MedicalReportRequest;
import com.healthcare.repository.MedicalReportRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MedicalReportService {
    
    @Autowired
    private MedicalReportRequestRepository reportRequestRepository;
    
    public MedicalReportRequest requestReport(MedicalReportRequest reportRequest) {
        return reportRequestRepository.save(reportRequest);
    }
    
    public List<MedicalReportRequest> getReportsByPatient(String patientId) {
        return reportRequestRepository.findByPatientId(patientId);
    }
    
    public List<MedicalReportRequest> getAllPendingReports() {
        return reportRequestRepository.findByStatus("PENDING");
    }
    
    public MedicalReportRequest updateReportStatus(String reportId, String status, String reportUrl) {
        MedicalReportRequest report = reportRequestRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report request not found"));
        report.setStatus(status);
        if (reportUrl != null) {
            report.setReportUrl(reportUrl);
        }
        return reportRequestRepository.save(report);
    }
}