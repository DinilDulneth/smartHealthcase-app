import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div>
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">Welcome, {user.name}!</h1>
          <p className="lead">Manage your healthcare appointments and records</p>
        </div>
      </div>
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <div className="mb-3">
                <i className="fas fa-calendar-plus fa-3x text-primary"></i>
              </div>
              <h5 className="card-title">Book Appointment</h5>
              <p className="card-text">Schedule a new appointment with our healthcare providers</p>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/book-appointment')}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <div className="mb-3">
                <i className="fas fa-file-medical fa-3x text-success"></i>
              </div>
              <h5 className="card-title">Medical Records</h5>
              <p className="card-text">View your medical history, prescriptions, and test results</p>
              <button
                className="btn btn-success"
                onClick={() => navigate('/view-records')}
              >
                View Records
              </button>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <div className="mb-3">
                <i className="fas fa-file-download fa-3x text-info"></i>
              </div>
              <h5 className="card-title">Request Report</h5>
              <p className="card-text">Request medical reports and documents</p>
              <button
                className="btn btn-info"
                onClick={() => navigate('/request-report')}
              >
                Request Report
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <h6>Recent Appointments</h6>
                  <p className="text-muted">Check your upcoming and past appointments</p>
                </div>
                <div className="col-md-6">
                  <h6>Health Summary</h6>
                  <p className="text-muted">Overview of your health status and recent activities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;