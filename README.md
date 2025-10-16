# Smart Healthcare Appointment System

A full-stack healthcare appointment system built with Spring Boot backend and React.js frontend, using MongoDB as the database.

## 🏥 System Overview

This system allows patients to:
- Book medical appointments with healthcare providers
- View their medical records and history
- Request medical reports and documents
- Manage their healthcare information

Healthcare staff can verify appointments and approve report requests.

## 🛠️ Technology Stack

- **Backend**: Java Spring Boot 3.2.0
- **Frontend**: React.js 18.2.0
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **UI Framework**: Bootstrap 5
- **HTTP Client**: Axios

## 📁 Project Structure

```
smart-healthcare-system/
├── backend/
│   ├── src/main/java/com/healthcare/
│   │   ├── controller/          # REST Controllers
│   │   ├── service/            # Business Logic
│   │   ├── repository/         # Data Access Layer
│   │   ├── model/              # MongoDB Entities
│   │   ├── config/             # Configuration
│   │   └── util/               # Utility Classes
│   └── src/main/resources/
│       └── application.properties
└── frontend/
    ├── src/
    │   ├── components/         # React Components
    │   ├── pages/             # Page Components
    │   ├── context/           # React Context
    │   ├── api/               # API Services
    │   └── App.js
    └── public/
```

## 🚀 Getting Started

### Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- MongoDB 4.4 or higher
- Maven 3.6 or higher

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   mvn clean install
   ```

3. Start MongoDB service:
   ```bash
   # On Windows
   net start MongoDB
   
   # On macOS/Linux
   sudo systemctl start mongod
   ```

4. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

The backend will be available at `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:3000`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/login` - Patient/Staff login
- `POST /api/auth/register` - Register new patient

### Appointments
- `POST /api/appointments` - Book new appointment
- `GET /api/appointments` - Get appointments by patient
- `GET /api/appointments/doctors` - Get all doctors
- `PUT /api/appointments/{id}/status` - Update appointment status

### Medical Records
- `GET /api/medical-records/{patientId}` - Get medical record
- `POST /api/medical-records` - Create medical record

### Reports
- `POST /api/reports` - Request medical report
- `GET /api/reports` - Get requested reports
- `GET /api/reports/pending` - Get pending reports
- `PUT /api/reports/{id}/status` - Update report status

## 🗄️ Database Collections

### Patient
- `id`, `name`, `email`, `password`, `contactNo`, `medicalInfo`, `role`

### Doctor
- `id`, `name`, `specialization`, `availableSlots[]`, `role`

### Appointment
- `id`, `patientId`, `doctorId`, `date`, `time`, `status`

### MedicalRecord
- `id`, `patientId`, `history`, `testResults[]`, `prescriptions[]`, `treatments[]`

### MedicalReportRequest
- `id`, `patientId`, `reportType`, `status`, `reportUrl`, `requestDate`

## 🔐 Authentication & Security

- JWT-based authentication
- Password encryption using BCrypt
- CORS configuration for cross-origin requests
- Role-based access control (Patient, Doctor, Staff)

## 🎯 Use Cases Implemented

### UC-001: Book an Appointment
- Patients can select a doctor and available time slot
- System validates appointment availability
- Confirmation notification (console log)

### UC-003: View Medical Records
- Patients can view their complete medical history
- Includes test results, prescriptions, and treatments
- Secure access with patient authentication

### UC-004: Request Medical Reports
- Patients can request various types of medical reports
- Staff can approve/reject requests
- Status tracking for all requests

## 🧪 Sample Data

The system initializes with sample data:
- 3 doctors with different specializations
- Sample medical records for testing
- Available time slots for appointments

## 🔧 Configuration

### Backend Configuration (`application.properties`)
```properties
server.port=8080
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=healthcare_db
jwt.secret=mySecretKey
jwt.expiration=86400000
cors.allowed.origins=http://localhost:3000
```

### Frontend Configuration
- API base URL: `http://localhost:8080/api`
- Proxy configuration for development
- Bootstrap CDN for styling

## 🚦 Running the Complete System

1. Start MongoDB
2. Start the Spring Boot backend (`mvn spring-boot:run`)
3. Start the React frontend (`npm start`)
4. Open `http://localhost:3000` in your browser
5. Register a new patient or use existing credentials
6. Explore the healthcare appointment system features

## 📝 Features

- ✅ Patient registration and authentication
- ✅ Doctor management with specializations
- ✅ Appointment booking with time slot validation
- ✅ Medical record viewing
- ✅ Medical report request system
- ✅ Role-based access control
- ✅ Responsive UI with Bootstrap
- ✅ JWT token-based authentication
- ✅ CORS configuration
- ✅ Error handling and validation
- ✅ Session management with localStorage

## 🔮 Future Enhancements

- Email notifications for appointments
- Real-time appointment updates
- File upload for medical documents
- Advanced search and filtering
- Mobile app development
- Integration with external healthcare systems
- Advanced reporting and analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.