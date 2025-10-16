import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { medicalRecordAPI } from '../api/api';

const ViewRecords = () => {
  const [medicalRecord, setMedicalRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchMedicalRecord();
    }
  }, [user]);

  const fetchMedicalRecord = async () => {
    try {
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

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Medical Records</h2>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/dashboard')}
        >
          Back to Dashboard
        </button>
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {medicalRecord ? (
        <div className="row">
          <div className="col-12">
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Medical History</h5>
              </div>
              <div className="card-body">
                <p>{medicalRecord.history || 'No medical history available'}</p>
              </div>
            </div>
            
            {medicalRecord.testResults && medicalRecord.testResults.length > 0 && (
              <div className="card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Test Results</h5>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    {medicalRecord.testResults.map((result, index) => (
                      <li key={index} className="list-group-item">
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            
            {medicalRecord.prescriptions && medicalRecord.prescriptions.length > 0 && (
              <div className="card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Prescriptions</h5>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    {medicalRecord.prescriptions.map((prescription, index) => (
                      <li key={index} className="list-group-item">
                        {prescription}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            
            {medicalRecord.treatments && medicalRecord.treatments.length > 0 && (
              <div className="card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Treatments</h5>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    {medicalRecord.treatments.map((treatment, index) => (
                      <li key={index} className="list-group-item">
                        {treatment}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="alert alert-info" role="alert">
          No medical records found for this patient.
        </div>
      )}
    </div>
  );
};

export default ViewRecords;