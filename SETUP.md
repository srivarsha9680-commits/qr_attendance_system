# QR Attendance System - Complete Setup Guide

## 📋 Prerequisites

Before you start, ensure you have:

1. **Node.js** - Download from https://nodejs.org/ (v14 or higher)
2. **MongoDB** - Download from https://www.mongodb.com/try/download/community
3. **Git** (optional) - For version control
4. **A modern web browser** - Chrome, Firefox, Safari, or Edge

## 🚀 Step-by-Step Setup

### Step 1: Install Node.js
1. Download Node.js from https://nodejs.org/
2. Run the installer and follow the prompts
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install MongoDB
1. Download MongoDB Community Edition
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. MongoDB will automatically start on localhost:27017

### Step 3: Clone/Download Project
```bash
# Navigate to your projects folder
cd C:\Users\srees\OneDrive\Projects

# The project is already here in: qr_attendance_system
cd qr_attendance_system
```

### Step 4: Install Dependencies
```bash
npm install
```

This will install:
- **express** - Web framework
- **mongoose** - MongoDB driver
- **cors** - Cross-origin support

### Step 5: Seed Demo Data
```bash
node seed.js
```

This creates:
- **Demo Teacher Account**
  - Email: `teacher@example.com`
  - Password: `password123`
- **2 Sample Classes**
  - Web Development (WD101)
  - Data Science (DS101)
- **5 Sample Students** in Web Development
- **Demo Attendance Records**

### Step 6: Start the Server
```bash
npm start
```

You should see:
```
MongoDB Connected
Server running on http://localhost:3000
```

### Step 7: Access the Application
1. Open your web browser
2. Go to http://localhost:3000
3. You'll be redirected to the login page
4. Use the demo credentials:
   - Email: `teacher@example.com`
   - Password: `password123`

## ✅ Testing the System

### Test 1: Login
1. Enter email: `teacher@example.com`
2. Enter password: `password123`
3. Click Login
4. ✓ You should see the Classes page

### Test 2: View Classes
1. You should see 2 classes: "Web Development" and "Data Science"
2. Click on "Web Development"
3. ✓ You should see the class details page

### Test 3: View Students
1. On the class detail page, click "Students" tab
2. ✓ You should see 5 students listed
3. Try adding a new student:
   - Click "+ Add Student"
   - Fill in details
   - Click Add
   - ✓ New student should appear in list

### Test 4: Generate QR Codes
1. On class detail page, click "QR Codes" tab
2. ✓ You should see QR codes for each student
3. These can be printed and given to students

### Test 5: Scan QR Code (Simulator)
1. Click "📱 Start Scanner" button
2. This opens the scanner page
3. **For testing without camera:**
   - Open browser console (F12)
   - Type student IDs manually (copy from QR codes tab)
   - Or use the test QR code generator tool

### Test 6: View Today's Attendance
1. Back on class detail page
2. Click "Today's Attendance" tab
3. ✓ You should see marked students

### Test 7: Logout
1. Click "Logout" button
2. ✓ You should be redirected to login page

## 🔧 Troubleshooting

### Problem: MongoDB Connection Failed
**Solution:**
```bash
# Check if MongoDB is running
# Windows: mongod command in another terminal
# Or: Services > MongoDB Server should be running

# Check connection string (should be):
# mongodb://127.0.0.1:27017/qr_attendance
```

### Problem: Port 3000 Already in Use
**Solution:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (if PID is 12345)
taskkill /PID 12345 /F

# Then start server again
npm start
```

### Problem: npm install Fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

### Problem: Camera Not Working in Scanner
**Solution:**
1. Allow browser camera permissions
2. Make sure no other app is using camera
3. Try a different browser
4. Check browser privacy settings

### Problem: QR Code Not Scanning
**Solution:**
1. Ensure good lighting
2. Hold QR code steady
3. Check focus
4. Try scanning demo QR codes first
5. Refresh page and try again

## 📁 File Structure After Setup

```
qr_attendance_system/
├── node_modules/           # Dependencies (created by npm install)
├── models/
│   ├── attendance.js
│   ├── class.js
│   ├── student.js
│   └── user.js
├── routes/
│   ├── attendance.js
│   ├── auth.js
│   ├── class.js
│   └── student.js
├── public/
│   ├── classList.html
│   ├── classDetail.html
│   ├── createAccount.html
│   ├── forgotPassword.html
│   ├── login.html
│   └── scan.html
├── server.js
├── package.json
├── README.md
├── SETUP.md
└── seed.js
```

## 📊 Database Collections

After running `seed.js`, your MongoDB database will have:

1. **users** - Teacher/admin accounts
2. **classes** - Course/class information
3. **students** - Student details with class references
4. **attendances** - Attendance records with timestamps

## 🔒 Security Configuration

### For Development (Current Setup)
- ✓ CORS enabled
- ✓ Express JSON parsing
- ✗ No password hashing (demo only)
- ✗ No JWT tokens (demo only)
- ✗ No HTTPS

### For Production (Recommended)
1. Install security packages:
   ```bash
   npm install bcryptjs jsonwebtoken dotenv express-validator
   ```

2. Add environment file (.env):
   ```
   MONGODB_URL=mongodb://localhost:27017/qr_attendance
   JWT_SECRET=your_secret_key_here
   NODE_ENV=production
   PORT=3000
   ```

3. Implement JWT middleware
4. Hash passwords with bcryptjs
5. Use environment variables for sensitive data
6. Deploy with HTTPS

## 📱 Mobile Testing

The scanner works on mobile devices:
1. Ensure both server is running
2. Find your computer's IP address
3. On mobile, go to: `http://YOUR_IP:3000`
4. Allow camera permissions
5. Scan QR codes

## 🎓 Learning Resources

- **Express.js**: https://expressjs.com/
- **MongoDB**: https://docs.mongodb.com/
- **Mongoose**: https://mongoosejs.com/
- **QR Code**: https://github.com/mebjas/html5-qrcode

## ⚡ Quick Command Reference

```bash
# Install dependencies
npm install

# Start MongoDB
mongod

# Seed database
node seed.js

# Start application
npm start

# Stop application
# Press Ctrl + C in terminal

# View logs
# Check browser console (F12)
```

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Ensure MongoDB is running
4. Check browser console (F12) for error details
5. Review server console output

## ✨ Next Steps

After successful setup:
1. Try adding new classes
2. Add more students
3. Test the scanner
4. Review attendance records
5. Explore the code to understand the architecture
6. Customize for your needs

---

**Version**: 1.0.0  
**Last Updated**: February 10, 2026

Good luck! 🎉
