import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { requestMedicalReport, getReportsByPatient } from '../api/apiService';

function RequestReport() {
  const navigate = useNavigate();
  const [reportType, setReportType] = useState('');
  const [reports, setReports] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const reportTypes = [
    'Blood Test Report',
    'X-Ray Report',
    'MRI Scan Report',
    'CT Scan Report',
    'Prescription History',
    'Medical Summary',
    'Vaccination Records',
    'Other'
  ];

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/');
      return;
    }

    try {
      const response = await getReportsByPatient(user.id);
      setReports(response.data);
    } catch (err) {
      console.error('Failed to load reports:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!reportType) {
      setError('Please select a report type');
      return;
    }

    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/');
      return;
    }

    setLoading(true);
    try {
      const reportData = {
        patientId: user.id,
        reportType: reportType
      };

      const response = await requestMedicalReport(reportData);
      
      if (response.data.success) {
        setSuccess('Report request submitted successfully!');
        setReportType('');
        loadReports();
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Failed to submit report request. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Pending': 'warning',
      'Approved': 'success',
      'Rejected': 'danger'
    };
    return badges[status] || 'secondary';
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-5 mb-4">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">📄 Request Medical Report</h4>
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
                  <label className="form-label">Report Type</label>
                  <select
                    className="form-select"
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    required
                  >
                    <option value="">Choose report type...</option>
                    {reportTypes.map((type, index) => (
                      <option key={index} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="d-flex gap-2">
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Submitting...' : 'Submit Request'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/dashboard')}
                  >
                    Back to Dashboard
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">My Report Requests</h5>
            </div>
            <div className="card-body">
              {reports.length === 0 ? (
                <p className="text-muted">No report requests found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Report Type</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.map((report) => (
                        <tr key={report.id}>
                          <td>{report.reportType}</td>
                          <td>
                            <span className={`badge bg-${getStatusBadge(report.status)}`}>
                              {report.status}
                            </span>
                          </td>
                          <td>
                            {report.status === 'Approved' && report.reportUrl ? (
                              <a 
                                href={report.reportUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-success"
                              >
                                Download
                              </a>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RequestReport;
