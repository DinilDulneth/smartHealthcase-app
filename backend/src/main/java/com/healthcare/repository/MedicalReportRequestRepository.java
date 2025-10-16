package com.healthcare.repository;

import com.healthcare.model.MedicalReportRequest;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MedicalReportRequestRepository extends MongoRepository<MedicalReportRequest, String> {
    List<MedicalReportRequest> findByPatientId(String patientId);
    List<MedicalReportRequest> findByStatus(String status);
}