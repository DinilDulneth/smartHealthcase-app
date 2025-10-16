import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { medicalRecordAPI } from '../api/api';

const ViewRecords = () => {
  const [medicalRecord, setMedicalRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchMedicalRecord();
    }
  }, [user]);

  const fetchMedicalRecord = async () => {
    try {
      setLoading(true);
      const response = await medicalRecordAPI.getMedicalRecord(user.email);
      setMedicalRecord(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load medical records');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading medical records...</div>;
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (!medicalRecord) {
    return (
      <div className="alert alert-info" role="alert">
        No medical records found for your account.
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Medical Records</h2>
        <button
          className="btn btn-outline-primary"
          onClick={fetchMedicalRecord}
        >
          Refresh
        </button>
      </div>
      
      <div className="row">
        <div className="col-12">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">Medical History</h5>
            </div>
            <div className="card-body">
              <p className="card-text">{medicalRecord.history || 'No medical history available.'}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row">
        <div className="col-md-4">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">Test Results</h5>
            </div>
            <div className="card-body">
              {medicalRecord.testResults && medicalRecord.testResults.length > 0 ? (
                <ul className="list-group list-group-flush">
                  {medicalRecord.testResults.map((result, index) => (
                    <li key={index} className="list-group-item">
                      {result}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No test results available.</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">Prescriptions</h5>
            </div>
            <div className="card-body">
              {medicalRecord.prescriptions && medicalRecord.prescriptions.length > 0 ? (
                <ul className="list-group list-group-flush">
                  {medicalRecord.prescriptions.map((prescription, index) => (
                    <li key={index} className="list-group-item">
                      {prescription}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No prescriptions available.</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">Treatments</h5>
            </div>
            <div className="card-body">
              {medicalRecord.treatments && medicalRecord.treatments.length > 0 ? (
                <ul className="list-group list-group-flush">
                  {medicalRecord.treatments.map((treatment, index) => (
                    <li key={index} className="list-group-item">
                      {treatment}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No treatments available.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRecords;