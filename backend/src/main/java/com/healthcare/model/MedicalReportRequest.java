package com.healthcare.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import javax.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Document(collection = "medical_report_requests")
public class MedicalReportRequest {
    @Id
    private String id;
    
    @NotBlank(message = "Patient ID is required")
    private String patientId;
    
    @NotBlank(message = "Report type is required")
    private String reportType;
    
    private String status = "PENDING"; // PENDING, APPROVED, REJECTED
    private String reportUrl;
    private LocalDateTime requestDate = LocalDateTime.now();
    
    // Constructors
    public MedicalReportRequest() {}
    
    public MedicalReportRequest(String patientId, String reportType) {
        this.patientId = patientId;
        this.reportType = reportType;
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    
    public String getReportType() { return reportType; }
    public void setReportType(String reportType) { this.reportType = reportType; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public String getReportUrl() { return reportUrl; }
    public void setReportUrl(String reportUrl) { this.reportUrl = reportUrl; }
    
    public LocalDateTime getRequestDate() { return requestDate; }
    public void setRequestDate(LocalDateTime requestDate) { this.requestDate = requestDate; }
}