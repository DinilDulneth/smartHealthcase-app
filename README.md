# Smart Healthcare Appointment System

A full-stack healthcare appointment system built with Spring Boot (Backend) and React.js (Frontend) using MongoDB as the database.

## 🏥 Features

- **Patient Registration & Authentication**
- **Appointment Booking** - Book appointments with available doctors
- **Medical Records Viewing** - View medical history, prescriptions, and test results
- **Medical Report Requests** - Request various types of medical reports
- **Role-based Access Control** - Different access levels for patients and staff
- **Responsive UI** - Clean and modern interface using Bootstrap

## 🛠 Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data MongoDB**
- **Spring Security with JWT**
- **Maven**

### Frontend
- **React 18**
- **React Router**
- **Axios for API calls**
- **Bootstrap 5 for UI**

### Database
- **MongoDB**

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

1. **Java 17** or higher
2. **Node.js 16** or higher
3. **MongoDB** (local or MongoDB Atlas cloud)
4. **Maven** (for backend)
5. **npm** or **yarn** (for frontend)

### Database Options:
- **Option 1**: Local MongoDB (easier for development)
- **Option 2**: MongoDB Atlas Cloud (recommended for production)

## 🚀 Quick Start

### Option A: Local MongoDB Setup

#### 1. Start Local MongoDB

Make sure MongoDB is running on your system:

```bash
# On Ubuntu/Debian
sudo systemctl start mongod

# On macOS with Homebrew
brew services start mongodb-community

# On Windows
net start MongoDB
```

#### 2. Backend Setup (Local)

```bash
cd backend
mvn spring-boot:run
# or use the startup script
chmod +x start-local.sh
./start-local.sh
```

#### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

### Option B: MongoDB Atlas Cloud Setup (Recommended)

#### 1. Set up MongoDB Atlas

Follow the detailed guide in [MONGODB_ATLAS_SETUP.md](./MONGODB_ATLAS_SETUP.md) to:
- Create a MongoDB Atlas account
- Set up a cluster
- Get your connection string

#### 2. Configure Environment Variables

```bash
export MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/healthcare_db?retryWrites=true&w=majority"
export JWT_SECRET="your-super-secret-jwt-key"
```

#### 3. Backend Setup (Cloud)

```bash
cd backend
chmod +x start-cloud.sh
./start-cloud.sh
```

#### 4. Frontend Setup

```bash
cd frontend
npm install
npm start
```

### 🎯 Access the Application

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8080`

## 🗄 Database Setup

The application will automatically create the necessary collections in MongoDB:
- `patients` - Patient information
- `doctors` - Doctor information and availability
- `appointments` - Appointment bookings
- `medical_records` - Patient medical history
- `medical_report_requests` - Report requests

Sample data will be automatically populated when the backend starts.

## 📱 Usage

### For Patients:

1. **Register/Login**: Create an account or login with existing credentials
2. **Book Appointment**: 
   - Select a doctor from available specialists
   - Choose a date and time slot
   - Confirm the booking
3. **View Medical Records**: Access your medical history, prescriptions, and test results
4. **Request Reports**: Submit requests for various medical reports

### For Staff:

- Access pending appointments and report requests
- Update appointment statuses
- Approve/reject report requests

## 🔧 API Endpoints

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

## 🧪 Testing the System

1. **Register a new patient**:
   - Go to `http://localhost:3000/register`
   - Fill in the registration form
   - You'll be automatically logged in

2. **Book an appointment**:
   - Navigate to "Book Appointment"
   - Select a doctor and available time slot
   - Confirm the booking

3. **View medical records**:
   - Go to "Medical Records" to see sample data

4. **Request a report**:
   - Navigate to "Request Report"
   - Select a report type and submit

## 🔒 Security Features

- JWT-based authentication
- Password encryption using BCrypt
- CORS configuration for frontend-backend communication
- Role-based access control

## 📁 Project Structure

```
smart-healthcare-system/
├── backend/
│   ├── src/main/java/com/healthcare/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic
│   │   ├── repository/     # Data access layer
│   │   ├── model/          # MongoDB entities
│   │   ├── config/         # Configuration classes
│   │   └── util/           # Utility classes
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context
│   │   ├── api/            # API service
│   │   └── App.js
│   └── package.json
└── README.md
```

## 🐛 Troubleshooting

### Common Issues:

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running on localhost:27017
   - Check if the database service is started

2. **Port Already in Use**:
   - Backend: Change port in `application.properties`
   - Frontend: Use `PORT=3001 npm start`

3. **CORS Issues**:
   - Check if backend CORS configuration is correct
   - Ensure frontend is running on localhost:3000

4. **JWT Token Issues**:
   - Clear browser localStorage
   - Re-login to get a new token

## 📝 Notes

- This is a demo application for educational purposes
- In production, implement proper security measures
- Add input validation and error handling as needed
- Consider adding more comprehensive logging and monitoring

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.