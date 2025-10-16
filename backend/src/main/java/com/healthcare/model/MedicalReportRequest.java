package com.healthcare.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "medical_report_requests")
public class MedicalReportRequest {
    @Id
    private String id;
    private String patientId;
    private String reportType;
    private String status = "Pending"; // Pending/Approved/Rejected
    private String reportUrl;
    private String patientName;
}
