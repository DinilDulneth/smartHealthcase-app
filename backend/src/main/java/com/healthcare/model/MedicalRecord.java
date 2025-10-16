package com.healthcare.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import javax.validation.constraints.NotBlank;
import java.util.List;

@Document(collection = "medical_records")
public class MedicalRecord {
    @Id
    private String id;
    
    @NotBlank(message = "Patient ID is required")
    private String patientId;
    
    private String history;
    private List<String> testResults;
    private List<String> prescriptions;
    private List<String> treatments;
    
    // Constructors
    public MedicalRecord() {}
    
    public MedicalRecord(String patientId, String history) {
        this.patientId = patientId;
        this.history = history;
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    
    public String getHistory() { return history; }
    public void setHistory(String history) { this.history = history; }
    
    public List<String> getTestResults() { return testResults; }
    public void setTestResults(List<String> testResults) { this.testResults = testResults; }
    
    public List<String> getPrescriptions() { return prescriptions; }
    public void setPrescriptions(List<String> prescriptions) { this.prescriptions = prescriptions; }
    
    public List<String> getTreatments() { return treatments; }
    public void setTreatments(List<String> treatments) { this.treatments = treatments; }
}