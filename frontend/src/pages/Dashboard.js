import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAppointmentsByPatient } from '../api/apiService';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(userData);
    loadAppointments(userData.id);
  }, [navigate]);

  const loadAppointments = async (patientId) => {
    try {
      const response = await getAppointmentsByPatient(patientId);
      setAppointments(response.data);
    } catch (err) {
      console.error('Failed to load appointments:', err);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Pending': 'warning',
      'Confirmed': 'success',
      'Cancelled': 'danger'
    };
    return badges[status] || 'secondary';
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Dashboard</h2>

      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card bg-primary text-white h-100" 
               style={{cursor: 'pointer'}}
               onClick={() => navigate('/book-appointment')}>
            <div className="card-body text-center">
              <h1>📅</h1>
              <h5>Book Appointment</h5>
              <p className="mb-0">Schedule a new appointment with a doctor</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-success text-white h-100" 
               style={{cursor: 'pointer'}}
               onClick={() => navigate('/medical-records')}>
            <div className="card-body text-center">
              <h1>📋</h1>
              <h5>View Medical Records</h5>
              <p className="mb-0">Access your medical history and records</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-info text-white h-100" 
               style={{cursor: 'pointer'}}
               onClick={() => navigate('/request-report')}>
            <div className="card-body text-center">
              <h1>📄</h1>
              <h5>Request Report</h5>
              <p className="mb-0">Request medical reports and documents</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">My Appointments</h5>
        </div>
        <div className="card-body">
          {appointments.length === 0 ? (
            <p className="text-muted">No appointments found. Book your first appointment!</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt.id}>
                      <td>{apt.doctorName}</td>
                      <td>{apt.date}</td>
                      <td>{apt.time}</td>
                      <td>
                        <span className={`badge bg-${getStatusBadge(apt.status)}`}>
                          {apt.status}
                        </span>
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
  );
}

export default Dashboard;
