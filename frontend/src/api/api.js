import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const appointmentAPI = {
  bookAppointment: (appointmentData) => api.post('/appointments', appointmentData),
  getAppointments: () => api.get('/appointments'),
  getDoctors: () => api.get('/appointments/doctors'),
  updateAppointmentStatus: (appointmentId, status) => 
    api.put(`/appointments/${appointmentId}/status`, { status }),
};

export const medicalRecordAPI = {
  getMedicalRecord: (patientId) => api.get(`/medical-records/${patientId}`),
  createMedicalRecord: (recordData) => api.post('/medical-records', recordData),
};

export const reportAPI = {
  requestReport: (reportData) => api.post('/reports', reportData),
  getReports: () => api.get('/reports'),
  getPendingReports: () => api.get('/reports/pending'),
  updateReportStatus: (reportId, status, reportUrl) => 
    api.put(`/reports/${reportId}/status`, { status, reportUrl }),
};

export default api;