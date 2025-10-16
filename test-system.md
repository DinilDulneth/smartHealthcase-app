# System Testing Guide

## Prerequisites
1. MongoDB is running
2. Backend is running on port 8080
3. Frontend is running on port 3000

## Test Scenarios

### 1. User Registration and Login
1. Open http://localhost:3000
2. Click "Register here" on the login page
3. Fill in the registration form:
   - Name: John Doe
   - Email: john.doe@example.com
   - Password: password123
   - Confirm Password: password123
   - Contact Number: +1234567890
   - Medical Info: No known allergies
4. Click "Register"
5. Should redirect to dashboard

### 2. Book an Appointment
1. From dashboard, click "Book Appointment"
2. Select a doctor from the dropdown
3. Choose a date (today or future)
4. Select an available time slot
5. Click "Book Appointment"
6. Should show success message and redirect to dashboard

### 3. View Medical Records
1. From dashboard, click "Medical Records"
2. Should display medical history, test results, prescriptions, and treatments
3. If no records exist, should show appropriate message

### 4. Request Medical Report
1. From dashboard, click "Request Report"
2. Select a report type from dropdown
3. Click "Submit Request"
4. Should show success message and add to the reports list
5. Report status should be "PENDING"

### 5. API Testing (Optional)
You can test the API endpoints directly using curl or Postman:

#### Register a new patient:
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane.smith@example.com",
    "password": "password123",
    "contactNo": "+1234567890",
    "medicalInfo": "No known conditions"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane.smith@example.com",
    "password": "password123"
  }'
```

#### Get all doctors:
```bash
curl -X GET http://localhost:8080/api/appointments/doctors
```

## Expected Results
- All forms should validate input properly
- Authentication should work with JWT tokens
- Appointments should be booked successfully
- Medical records should be displayed
- Report requests should be submitted
- UI should be responsive and user-friendly
- Error messages should be displayed for invalid operations

## Troubleshooting
- If backend fails to start, check MongoDB is running
- If frontend fails to start, check Node.js and npm are installed
- If API calls fail, check CORS configuration
- If authentication fails, check JWT secret configuration