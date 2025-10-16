package com.healthcare.controller;

import com.healthcare.model.MedicalReportRequest;
import com.healthcare.service.MedicalReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class MedicalReportController {
    
    @Autowired
    private MedicalReportService reportService;
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> requestReport(@RequestBody MedicalReportRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            MedicalReportRequest savedRequest = reportService.requestReport(request);
            response.put("success", true);
            response.put("message", "Report request submitted successfully");
            response.put("report", savedRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalReportRequest>> getReportsByPatient(@PathVariable String patientId) {
        try {
            List<MedicalReportRequest> reports = reportService.getReportsByPatient(patientId);
            return ResponseEntity.ok(reports);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<MedicalReportRequest>> getAllReports() {
        try {
            List<MedicalReportRequest> reports = reportService.getAllReports();
            return ResponseEntity.ok(reports);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateReportStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> statusUpdate) {
        Map<String, Object> response = new HashMap<>();
        try {
            String status = statusUpdate.get("status");
            String reportUrl = statusUpdate.get("reportUrl");
            MedicalReportRequest updated = reportService.updateReportStatus(id, status, reportUrl);
            response.put("success", true);
            response.put("message", "Report status updated");
            response.put("report", updated);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}
