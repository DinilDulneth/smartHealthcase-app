import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { reportAPI } from '../api/api';

const RequestReport = () => {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    reportType: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const reportTypes = [
    'Blood Test Report',
    'X-Ray Report',
    'MRI Scan Report',
    'CT Scan Report',
    'ECG Report',
    'General Health Report',
    'Discharge Summary',
    'Prescription Copy'
  ];

  useEffect(() => {
    if (user) {
      fetchReports();
    }
  }, [user]);

  const fetchReports = async () => {
    try {
      const response = await reportAPI.getReports();
      setReports(response.data);
    } catch (err) {
      setError('Failed to load reports');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await reportAPI.requestReport(formData);
      setSuccess('Report request submitted successfully!');
      setFormData({ reportType: '' });
      fetchReports(); // Refresh the list
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit report request');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'PENDING': 'bg-warning',
      'APPROVED': 'bg-success',
      'REJECTED': 'bg-danger'
    };
    return `badge ${statusClasses[status] || 'bg-secondary'}`;
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Request Medical Report</h2>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/dashboard')}
        >
          Back to Dashboard
        </button>
      </div>
      
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Request New Report</h5>
              
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="reportType" className="form-label">Report Type</label>
                  <select
                    className="form-select"
                    id="reportType"
                    name="reportType"
                    value={formData.reportType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select report type...</option>
                    {reportTypes.map(type => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Your Report Requests</h5>
              
              {reports.length === 0 ? (
                <p className="text-muted">No report requests found.</p>
              ) : (
                <div className="list-group">
                  {reports.map(report => (
                    <div key={report.id} className="list-group-item">
                      <div className="d-flex w-100 justify-content-between">
                        <h6 className="mb-1">{report.reportType}</h6>
                        <span className={getStatusBadge(report.status)}>
                          {report.status}
                        </span>
                      </div>
                      <p className="mb-1">
                        <small className="text-muted">
                          Requested on: {new Date(report.requestDate).toLocaleDateString()}
                        </small>
                      </p>
                      {report.reportUrl && (
                        <a href={report.reportUrl} className="btn btn-sm btn-outline-primary">
                          Download Report
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestReport;