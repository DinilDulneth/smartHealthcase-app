# 🏗️ Smart Healthcare System - Architecture

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                           │
│                      (React.js Frontend)                         │
│                     http://localhost:3000                        │
└─────────────────────────────────────────────────────────────────┘
                              ↕ REST API (Axios)
┌─────────────────────────────────────────────────────────────────┐
│                    APPLICATION SERVER                            │
│                   (Spring Boot Backend)                          │
│                    http://localhost:8080                         │
└─────────────────────────────────────────────────────────────────┘
                              ↕ MongoDB Driver
┌─────────────────────────────────────────────────────────────────┐
│                        DATABASE                                  │
│                    (MongoDB Database)                            │
│                   mongodb://localhost:27017                      │
└─────────────────────────────────────────────────────────────────┘
```

## Frontend Architecture (React.js)

```
frontend/
│
├── src/
│   │
│   ├── pages/                    # Main application pages
│   │   ├── LoginPage.js         → Authentication (Login/Register)
│   │   ├── Dashboard.js         → Patient home page
│   │   ├── BookAppointment.js   → UC-001: Book appointment
│   │   ├── MedicalRecords.js    → UC-003: View medical records
│   │   └── RequestReport.js     → UC-004: Request reports
│   │
│   ├── components/              # Reusable components
│   │   └── Navbar.js           → Navigation bar
│   │
│   ├── api/                     # API integration layer
│   │   └── apiService.js       → Axios HTTP client & API calls
│   │
│   ├── App.js                   # Main app with routing
│   ├── index.js                 # Entry point
│   └── index.css                # Global styles
│
└── public/
    └── index.html               # HTML template
```

## Backend Architecture (Spring Boot)

```
backend/
│
├── src/main/java/com/healthcare/
│   │
│   ├── controller/              # REST API Controllers
│   │   ├── AuthController.java         → /api/auth/*
│   │   ├── PatientController.java      → /api/patients/*
│   │   ├── AppointmentController.java  → /api/appointments/*
│   │   ├── DoctorController.java       → /api/doctors/*
│   │   ├── MedicalRecordController.java → /api/medical-records/*
│   │   └── MedicalReportController.java → /api/reports/*
│   │
│   ├── service/                 # Business logic layer
│   │   ├── AuthService.java           → Authentication logic
│   │   ├── AppointmentService.java    → Appointment management
│   │   ├── DoctorService.java         → Doctor operations
│   │   ├── MedicalRecordService.java  → Medical record handling
│   │   └── MedicalReportService.java  → Report request processing
│   │
│   ├── repository/              # Data access layer (MongoDB)
│   │   ├── PatientRepository.java
│   │   ├── DoctorRepository.java
│   │   ├── AppointmentRepository.java
│   │   ├── MedicalRecordRepository.java
│   │   └── MedicalReportRequestRepository.java
│   │
│   ├── model/                   # Entity/Domain models
│   │   ├── Patient.java
│   │   ├── Doctor.java
│   │   ├── Appointment.java
│   │   ├── MedicalRecord.java
│   │   └── MedicalReportRequest.java
│   │
│   ├── config/                  # Configuration classes
│   │   ├── CorsConfig.java           → CORS configuration
│   │   └── DataInitializer.java      → Sample data initialization
│   │
│   └── HealthcareApplication.java    → Spring Boot main class
│
└── src/main/resources/
    └── application.properties   # Application configuration
```

## Request Flow Diagram

### UC-001: Book Appointment Flow

```
User                 Frontend              Backend                 Database
 │                      │                     │                      │
 │   Select Doctor      │                     │                      │
 │   Pick Date/Time     │                     │                      │
 │   Click Submit       │                     │                      │
 ├──────────────────────>│                     │                      │
 │                      │  POST /api/          │                      │
 │                      │  appointments        │                      │
 │                      ├─────────────────────>│                      │
 │                      │                      │  Save appointment    │
 │                      │                      ├─────────────────────>│
 │                      │                      │                      │
 │                      │                      │<─────────────────────┤
 │                      │                      │   Appointment saved  │
 │                      │                      │                      │
 │                      │                      │  Console: "✉️        │
 │                      │                      │  Appointment         │
 │                      │                      │  Confirmation"       │
 │                      │                      │                      │
 │                      │<─────────────────────┤                      │
 │                      │  Success response    │                      │
 │<──────────────────────┤                      │                      │
 │  Show success msg    │                      │                      │
 │  Redirect to         │                      │                      │
 │  Dashboard           │                      │                      │
```

## Database Schema

### Collections in MongoDB

```
healthcare_db
│
├── patients
│   ├── _id (ObjectId)
│   ├── name (String)
│   ├── email (String)
│   ├── password (String)
│   ├── contactNo (String)
│   ├── medicalInfo (String)
│   └── role (String)
│
├── doctors
│   ├── _id (ObjectId)
│   ├── name (String)
│   ├── specialization (String)
│   └── availableSlots (Array<String>)
│
├── appointments
│   ├── _id (ObjectId)
│   ├── patientId (String)
│   ├── doctorId (String)
│   ├── patientName (String)
│   ├── doctorName (String)
│   ├── date (String)
│   ├── time (String)
│   └── status (String) [Pending/Confirmed/Cancelled]
│
├── medical_records
│   ├── _id (ObjectId)
│   ├── patientId (String)
│   ├── history (String)
│   ├── testResults (Array<String>)
│   ├── prescriptions (Array<String>)
│   └── treatments (Array<String>)
│
└── medical_report_requests
    ├── _id (ObjectId)
    ├── patientId (String)
    ├── patientName (String)
    ├── reportType (String)
    ├── status (String) [Pending/Approved/Rejected]
    └── reportUrl (String)
```

## API Endpoints Map

```
┌─────────────────────────────────────────────────────────────┐
│                   REST API ENDPOINTS                         │
│                  http://localhost:8080/api                   │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
    ┌─────────┐         ┌──────────┐          ┌─────────┐
    │  Auth   │         │  Core    │          │ Medical │
    └─────────┘         └──────────┘          └─────────┘
        │                     │                     │
        │                     │                     │
        ├─ POST /auth/login   ├─ POST /appointments ├─ GET /medical-records/{id}
        │                     ├─ GET /appointments   ├─ POST /medical-records
        └─ POST /patients/    ├─ PUT /appointments/  ├─ POST /reports
           register           │      {id}/status     ├─ GET /reports
                              ├─ GET /doctors        ├─ GET /reports/patient/{id}
                              ├─ GET /doctors/{id}   └─ PUT /reports/{id}
                              └─ POST /doctors
```

## Component Interaction Flow

```
┌──────────────────────────────────────────────────────────────┐
│                     Frontend (React)                          │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │   Pages     │───>│ Components  │───>│ API Service │     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
│       │                   │                    │            │
│       │                   │                    │            │
│       └───────────────────┴────────────────────┘            │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │ HTTP/REST
                             ▼
┌──────────────────────────────────────────────────────────────┐
│                   Backend (Spring Boot)                       │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │ Controllers │───>│  Services   │───>│ Repositories│     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
│       │                   │                    │            │
│       │                   │                    │            │
│       └───────────────────┴────────────────────┘            │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │ MongoDB Driver
                             ▼
┌──────────────────────────────────────────────────────────────┐
│                    MongoDB Database                           │
│                    (healthcare_db)                            │
└──────────────────────────────────────────────────────────────┘
```

## Security & Session Management

```
┌──────────────────────────────────────────────┐
│              Session Flow                     │
└──────────────────────────────────────────────┘

Login/Register
      │
      ▼
Backend validates credentials
      │
      ▼
Return user object
      │
      ▼
Frontend stores in localStorage
      │
      ▼
Include user ID in subsequent API calls
      │
      ▼
Backend retrieves data for that user
```

## Technology Stack Details

### Frontend Stack
```
React.js 18.2
├── react-router-dom 6.x    → Routing
├── axios 1.5.x             → HTTP requests
└── bootstrap 5.3.x         → UI framework
```

### Backend Stack
```
Spring Boot 3.1.5
├── spring-boot-starter-web        → REST APIs
├── spring-boot-starter-data-mongodb → MongoDB integration
├── spring-boot-starter-validation  → Input validation
└── lombok                         → Reduce boilerplate
```

### Database
```
MongoDB 4.4+
└── NoSQL document database
    └── Collections: 5
        ├── patients
        ├── doctors
        ├── appointments
        ├── medical_records
        └── medical_report_requests
```

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────┐
│                     Load Balancer                        │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ▼                                   ▼
┌──────────────┐                    ┌──────────────┐
│   Frontend   │                    │   Backend    │
│   (React)    │                    │ (Spring Boot)│
│   Port 3000  │                    │  Port 8080   │
└──────────────┘                    └──────────────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │   MongoDB    │
                                    │  Port 27017  │
                                    └──────────────┘
```

## Key Design Patterns Used

1. **MVC (Model-View-Controller)**
   - Model: Entity classes
   - View: React components
   - Controller: Spring REST controllers

2. **Repository Pattern**
   - MongoDB repositories for data access

3. **Service Layer Pattern**
   - Business logic separated from controllers

4. **RESTful API Design**
   - Standard HTTP methods (GET, POST, PUT, DELETE)
   - Resource-based URLs

5. **Component-Based Architecture**
   - Reusable React components
   - Single Responsibility Principle

## Performance Considerations

- **Backend**: Async processing with Spring Boot
- **Frontend**: React's virtual DOM for efficient rendering
- **Database**: MongoDB indexing on frequently queried fields
- **API**: Stateless REST APIs for scalability

## Error Handling Strategy

```
Frontend Error Handling:
├── Network errors (axios catch)
├── Validation errors (form validation)
└── User feedback (alert messages)

Backend Error Handling:
├── Try-catch blocks in services
├── Custom exception messages
└── HTTP status codes
```

---

**Architecture Design Principles:**
- ✅ Separation of Concerns
- ✅ Layered Architecture
- ✅ Single Responsibility
- ✅ RESTful Design
- ✅ Scalability
- ✅ Maintainability

*Last Updated: 2025-10-16*
