import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMedicalRecord } from '../api/apiService';

function MedicalRecords() {
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMedicalRecord();
  }, []);

  const loadMedicalRecord = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/');
      return;
    }

    try {
      const response = await getMedicalRecord(user.id);
      setRecord(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('No medical records found. Records will be available after your first visit.');
      } else {
        setError('Failed to load medical records');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">📋 Medical Records</h4>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : error ? (
                <div className="alert alert-info" role="alert">
                  {error}
                </div>
              ) : record ? (
                <div>
                  <div className="mb-4">
                    <h5>Medical History</h5>
                    <p className="text-muted">
                      {record.history || 'No medical history recorded yet.'}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h5>Test Results</h5>
                    {record.testResults && record.testResults.length > 0 ? (
                      <ul className="list-group">
                        {record.testResults.map((test, index) => (
                          <li key={index} className="list-group-item">
                            {test}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted">No test results available.</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <h5>Prescriptions</h5>
                    {record.prescriptions && record.prescriptions.length > 0 ? (
                      <ul className="list-group">
                        {record.prescriptions.map((prescription, index) => (
                          <li key={index} className="list-group-item">
                            {prescription}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted">No prescriptions available.</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <h5>Treatments</h5>
                    {record.treatments && record.treatments.length > 0 ? (
                      <ul className="list-group">
                        {record.treatments.map((treatment, index) => (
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
              ) : (
                <p className="text-muted">No medical records found.</p>
              )}

              <button
                className="btn btn-secondary mt-3"
                onClick={() => navigate('/dashboard')}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MedicalRecords;
