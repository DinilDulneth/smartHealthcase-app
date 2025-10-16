# 🏥 Smart Healthcare Appointment System

A full-stack healthcare appointment management system built with Spring Boot, React.js, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Use Cases](#use-cases)
- [Database Collections](#database-collections)

## ✨ Features

### Patient Features
- **User Authentication**: Register and login functionality
- **Book Appointments**: Schedule appointments with available doctors
- **View Medical Records**: Access complete medical history
- **Request Medical Reports**: Submit requests for various medical reports
- **Dashboard**: Centralized view of all appointments and activities

### System Features
- Role-based access control (Patient/Staff)
- Real-time appointment status tracking
- Console notifications for appointments and report requests
- Form validation and error handling
- Responsive UI with Bootstrap

## 🛠 Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.1.5**
- **Spring Data MongoDB**
- **Maven** (Build tool)
- **Lombok** (Reduce boilerplate code)

### Frontend
- **React.js 18.2**
- **React Router 6** (Navigation)
- **Axios** (HTTP client)
- **Bootstrap 5** (UI framework)

### Database
- **MongoDB** (NoSQL database)

## 📁 Project Structure

```
smart-healthcare-system/
├── backend/
│   ├── src/main/java/com/healthcare/
│   │   ├── controller/         # REST Controllers
│   │   │   ├── AuthController.java
│   │   │   ├── PatientController.java
│   │   │   ├── AppointmentController.java
│   │   │   ├── DoctorController.java
│   │   │   ├── MedicalRecordController.java
│   │   │   └── MedicalReportController.java
│   │   ├── service/           # Business Logic
│   │   │   ├── AuthService.java
│   │   │   ├── AppointmentService.java
│   │   │   ├── DoctorService.java
│   │   │   ├── MedicalRecordService.java
│   │   │   └── MedicalReportService.java
│   │   ├── repository/        # MongoDB Repositories
│   │   │   ├── PatientRepository.java
│   │   │   ├── DoctorRepository.java
│   │   │   ├── AppointmentRepository.java
│   │   │   ├── MedicalRecordRepository.java
│   │   │   └── MedicalReportRequestRepository.java
│   │   ├── model/            # Entity Models
│   │   │   ├── Patient.java
│   │   │   ├── Doctor.java
│   │   │   ├── Appointment.java
│   │   │   ├── MedicalRecord.java
│   │   │   └── MedicalReportRequest.java
│   │   ├── config/           # Configuration
│   │   │   ├── CorsConfig.java
│   │   │   └── DataInitializer.java
│   │   └── HealthcareApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── pages/            # React Pages
    │   │   ├── LoginPage.js
    │   │   ├── Dashboard.js
    │   │   ├── BookAppointment.js
    │   │   ├── MedicalRecords.js
    │   │   └── RequestReport.js
    │   ├── components/       # Reusable Components
    │   │   └── Navbar.js
    │   ├── api/             # API Service Layer
    │   │   └── apiService.js
    │   ├── App.js
    │   └── index.js
    ├── public/
    │   └── index.html
    └── package.json
```

## 📦 Prerequisites

Before running the application, ensure you have the following installed:

1. **Java Development Kit (JDK) 17 or higher**
   ```bash
   java -version
   ```

2. **Maven 3.6 or higher**
   ```bash
   mvn -version
   ```

3. **Node.js 16 or higher and npm**
   ```bash
   node -version
   npm -version
   ```

4. **MongoDB 4.4 or higher**
   - Install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Or run MongoDB using Docker:
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd smart-healthcare-system
```

### 2. Setup MongoDB

Start MongoDB service:

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
# or
brew services start mongodb-community
```

**Docker:**
```bash
docker start mongodb
```

The application will automatically create the `healthcare_db` database and initialize sample doctors.

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Build the project:

```bash
mvn clean install
```

### 4. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

## 🏃 Running the Application

### Start Backend Server

From the `backend` directory:

```bash
mvn spring-boot:run
```

The backend server will start on `http://localhost:8080`

**Console Output:**
- You'll see sample doctors being initialized
- Appointment and report request notifications will appear in the console

### Start Frontend Development Server

From the `frontend` directory:

```bash
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## 🔐 Using the Application

### First Time Setup

1. **Register a new patient account:**
   - Navigate to `http://localhost:3000`
   - Click "Don't have an account? Register"
   - Fill in the registration form
   - Click "Register"

2. **Login:**
   - Use your registered email and password
   - Click "Login"

3. **Explore Features:**
   - Book appointments with doctors
   - View medical records (will be empty initially)
   - Request medical reports

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/patients/register` - Patient registration

### Appointments
- `POST /api/appointments` - Book new appointment
- `GET /api/appointments/patient/{patientId}` - Get patient's appointments
- `GET /api/appointments` - Get all appointments
- `PUT /api/appointments/{id}/status` - Update appointment status

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/{id}` - Get doctor by ID
- `POST /api/doctors` - Create new doctor

### Medical Records
- `GET /api/medical-records/{patientId}` - Get patient's medical record
- `POST /api/medical-records` - Create/update medical record

### Medical Reports
- `POST /api/reports` - Request medical report
- `GET /api/reports/patient/{patientId}` - Get patient's report requests
- `GET /api/reports` - Get all report requests
- `PUT /api/reports/{id}` - Update report status (Staff)

## 🎯 Use Cases

### UC-001: Book an Appointment

**Flow:**
1. Patient logs in
2. Navigates to "Book Appointment"
3. Selects a doctor from the dropdown
4. Chooses a date and time slot
5. Clicks "Book Appointment"
6. System creates appointment with "Pending" status
7. Confirmation notification logged in backend console

### UC-003: View Medical Records

**Flow:**
1. Patient logs in
2. Navigates to "View Medical Records"
3. System fetches patient's medical history
4. Displays: history, test results, prescriptions, treatments

### UC-004: Request Medical Report

**Flow:**
1. Patient logs in
2. Navigates to "Request Report"
3. Selects report type from dropdown
4. Clicks "Submit Request"
5. System creates report request with "Pending" status
6. Patient can view all their report requests and status

## 🗄 Database Collections

### patients
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String,
  contactNo: String,
  medicalInfo: String,
  role: String
}
```

### doctors
```javascript
{
  _id: ObjectId,
  name: String,
  specialization: String,
  availableSlots: [String]
}
```

### appointments
```javascript
{
  _id: ObjectId,
  patientId: String,
  doctorId: String,
  patientName: String,
  doctorName: String,
  date: String,
  time: String,
  status: String  // Pending/Confirmed/Cancelled
}
```

### medical_records
```javascript
{
  _id: ObjectId,
  patientId: String,
  history: String,
  testResults: [String],
  prescriptions: [String],
  treatments: [String]
}
```

### medical_report_requests
```javascript
{
  _id: ObjectId,
  patientId: String,
  patientName: String,
  reportType: String,
  status: String,  // Pending/Approved/Rejected
  reportUrl: String
}
```

## 🧪 Testing the Application

### Sample Test Flow:

1. **Register and Login:**
   - Register with: name="John Doe", email="john@example.com", password="password123"
   - Login with the credentials

2. **Book an Appointment:**
   - Select "Dr. Sarah Johnson - Cardiologist"
   - Choose tomorrow's date
   - Select time slot "10:00 AM"
   - Submit booking

3. **Check Backend Console:**
   - You should see an appointment confirmation message

4. **Request a Report:**
   - Select "Blood Test Report"
   - Submit request
   - Check the "My Report Requests" table

## 🔧 Configuration

### Backend Configuration (`application.properties`)

```properties
server.port=8080
spring.data.mongodb.uri=mongodb://localhost:27017/healthcare_db
spring.data.mongodb.database=healthcare_db
```

### Frontend Configuration (`apiService.js`)

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongosh` or check Docker container
- Verify connection string in `application.properties`

**Port Already in Use:**
- Change port in `application.properties`: `server.port=8081`

### Frontend Issues

**Cannot Connect to Backend:**
- Verify backend is running on port 8080
- Check CORS configuration in `CorsConfig.java`

**npm start fails:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 📝 Notes

- **Security:** This is a demo application. In production:
  - Use proper password hashing (BCrypt)
  - Implement JWT authentication
  - Add input validation and sanitization
  - Use HTTPS

- **Database:** Sample doctors are automatically created on first run

- **Notifications:** Appointment and report confirmations are logged to the backend console (simulating email notifications)

## 🤝 Contributing

This is a demo project for educational purposes. Feel free to extend it with:
- Staff dashboard for managing appointments
- Email integration
- Payment processing
- Advanced search and filtering
- File upload for medical documents

## 📄 License

This project is created for educational purposes.

---

**Developed with ❤️ using Spring Boot and React**
