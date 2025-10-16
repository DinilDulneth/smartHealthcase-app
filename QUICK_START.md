# 🚀 Quick Start Guide

## Prerequisites Check

```bash
# Check Java version (need 17+)
java -version

# Check Maven
mvn -version

# Check Node.js (need 16+)
node -version

# Check npm
npm -version

# Check MongoDB is running
mongosh
# or
docker ps | grep mongo
```

## Step 1: Start MongoDB

Choose one option:

**Option A: Local MongoDB**
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
# or
brew services start mongodb-community
```

**Option B: Docker MongoDB**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Step 2: Start Backend

Open a terminal and run:

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Expected Output:**
```
Initializing sample doctors...
Sample doctors initialized successfully!
...
Started HealthcareApplication in X seconds
```

Backend runs on: `http://localhost:8080`

## Step 3: Start Frontend

Open a **NEW terminal** and run:

```bash
cd frontend
npm install
npm start
```

Frontend opens automatically at: `http://localhost:3000`

## Step 4: Test the Application

### Create Account
1. Click "Don't have an account? Register"
2. Fill in:
   - Name: John Doe
   - Email: john@test.com
   - Password: password123
   - Contact: 1234567890
3. Click "Register"

### Login
1. Email: john@test.com
2. Password: password123
3. Click "Login"

### Book Appointment
1. Click "Book Appointment" card
2. Select "Dr. Sarah Johnson - Cardiologist"
3. Pick tomorrow's date
4. Select "10:00 AM" time slot
5. Click "Book Appointment"
6. Check backend terminal - you'll see a confirmation message!

### View Dashboard
- Go back to Dashboard
- See your booked appointment in the table

### Request Report
1. Click "Request Report" card
2. Select "Blood Test Report"
3. Click "Submit Request"
4. See your request in the table with "Pending" status

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend server started successfully on port 8080
- [ ] Sample doctors initialized
- [ ] Frontend running on port 3000
- [ ] Can register a new patient
- [ ] Can login successfully
- [ ] Can view dashboard
- [ ] Can see list of doctors
- [ ] Can book an appointment
- [ ] Can see appointment in dashboard
- [ ] Can request a medical report
- [ ] Backend console shows notifications

## 🐛 Common Issues

### Backend won't start
- **Error:** "Cannot connect to MongoDB"
  - **Fix:** Start MongoDB service

- **Error:** "Port 8080 already in use"
  - **Fix:** Stop other services on port 8080 or change port in `application.properties`

### Frontend won't start
- **Error:** "npm not found"
  - **Fix:** Install Node.js from nodejs.org

- **Error:** Dependencies not found
  - **Fix:** Delete `node_modules` and run `npm install` again

### Can't connect frontend to backend
- **Error:** Network error in browser console
  - **Fix:** Ensure backend is running on port 8080
  - Check browser console for CORS errors

## 📌 Sample Data

After backend starts, these doctors are available:
- Dr. Sarah Johnson - Cardiologist
- Dr. Michael Chen - Pediatrician
- Dr. Emily Williams - Dermatologist
- Dr. David Martinez - Orthopedic
- Dr. Lisa Anderson - General Physician

## 🎯 Next Steps

Try these features:
1. Book multiple appointments
2. Request different report types
3. View medical records (will be empty until records are added)
4. Check backend console for notifications

## 📞 Need Help?

Check the full README.md for:
- Complete API documentation
- Detailed architecture explanation
- Troubleshooting guide
- Configuration options

---

**Happy Testing! 🏥**
