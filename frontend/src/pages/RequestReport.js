import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { reportAPI } from '../api/api';

const RequestReport = () => {
  const [reportType, setReportType] = useState('');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { user } = useAuth();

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
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await reportAPI.getReports();
      setReports(response.data);
    } catch (err) {
      setError('Failed to load reports');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await reportAPI.requestReport({ reportType });
      setSuccess('Report request submitted successfully!');
      setReportType('');
      fetchReports(); // Refresh the list
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit report request');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'PENDING': 'warning',
      'APPROVED': 'success',
      'REJECTED': 'danger'
    };
    return `badge bg-${badges[status] || 'secondary'}`;
  };

  return (
    <div>
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Request Medical Report</h4>
            </div>
            <div className="card-body">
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
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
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
                  className="btn btn-primary w-100"
                  disabled={loading || !reportType}
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Your Report Requests</h4>
            </div>
            <div className="card-body">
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
                          Requested: {new Date(report.requestDate).toLocaleDateString()}
                        </small>
                      </p>
                      {report.reportUrl && (
                        <a
                          href={report.reportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-primary"
                        >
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