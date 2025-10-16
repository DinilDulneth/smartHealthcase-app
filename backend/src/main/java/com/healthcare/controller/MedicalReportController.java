package com.healthcare.controller;

import com.healthcare.model.MedicalReportRequest;
import com.healthcare.service.MedicalReportService;
import com.healthcare.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class MedicalReportController {
    
    @Autowired
    private MedicalReportService reportService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping
    public ResponseEntity<?> requestReport(@Valid @RequestBody MedicalReportRequest reportRequest,
                                         HttpServletRequest request) {
        try {
            String token = request.getHeader("Authorization").substring(7);
            String patientId = jwtUtil.getEmailFromToken(token);
            
            reportRequest.setPatientId(patientId);
            MedicalReportRequest savedRequest = reportService.requestReport(reportRequest);
            return ResponseEntity.ok(savedRequest);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<?> getReportsByPatient(HttpServletRequest request) {
        try {
            String token = request.getHeader("Authorization").substring(7);
            String patientId = jwtUtil.getEmailFromToken(token);
            
            List<MedicalReportRequest> reports = reportService.getReportsByPatient(patientId);
            return ResponseEntity.ok(reports);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/pending")
    public ResponseEntity<?> getPendingReports() {
        try {
            List<MedicalReportRequest> reports = reportService.getAllPendingReports();
            return ResponseEntity.ok(reports);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PutMapping("/{reportId}/status")
    public ResponseEntity<?> updateReportStatus(@PathVariable String reportId,
                                              @RequestBody Map<String, String> statusRequest) {
        try {
            String status = statusRequest.get("status");
            String reportUrl = statusRequest.get("reportUrl");
            MedicalReportRequest report = reportService.updateReportStatus(reportId, status, reportUrl);
            return ResponseEntity.ok(report);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}