import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth APIs
export const login = (credentials) => {
  return api.post('/auth/login', credentials);
};

export const register = (patientData) => {
  return api.post('/patients/register', patientData);
};

// Doctor APIs
export const getAllDoctors = () => {
  return api.get('/doctors');
};

export const getDoctorById = (id) => {
  return api.get(`/doctors/${id}`);
};

// Appointment APIs
export const bookAppointment = (appointmentData) => {
  return api.post('/appointments', appointmentData);
};

export const getAppointmentsByPatient = (patientId) => {
  return api.get(`/appointments/patient/${patientId}`);
};

export const getAllAppointments = () => {
  return api.get('/appointments');
};

export const updateAppointmentStatus = (id, status) => {
  return api.put(`/appointments/${id}/status`, { status });
};

// Medical Record APIs
export const getMedicalRecord = (patientId) => {
  return api.get(`/medical-records/${patientId}`);
};

// Medical Report APIs
export const requestMedicalReport = (reportData) => {
  return api.post('/reports', reportData);
};

export const getReportsByPatient = (patientId) => {
  return api.get(`/reports/patient/${patientId}`);
};

export const getAllReports = () => {
  return api.get('/reports');
};

export const updateReportStatus = (id, status, reportUrl) => {
  return api.put(`/reports/${id}`, { status, reportUrl });
};

export default api;
