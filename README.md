# QR Code Attendance Management System

A complete web-based attendance management system using QR codes. Teachers can create classes, add students, generate QR codes, and mark attendance by scanning student codes.

## 🚀 Features

### ✅ Implemented
- **User Authentication** - Signup, login, password reset (simple implementation)
- **Class Management** - Create, view, update, and delete classes
- **Student Management** - Add students to classes, view student lists
- **QR Code Generation** - Automatic QR code generation for each student
- **Attendance Scanning** - Real-time scanning of student QR codes
- **Attendance Tracking** - Track attendance per class with timestamps
- **Today's Attendance View** - See who has been marked present today
- **Session Management** - Basic login/logout functionality
- **Responsive UI** - Clean, modern interface

## 📋 Project Structure

```
qr_attendance_system/
├── models/
│   ├── user.js          # Teacher/Admin user schema
│   ├── class.js         # Class/Course schema
│   ├── student.js       # Student schema
│   └── attendance.js    # Attendance record schema
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── class.js         # Class management routes
│   ├── student.js       # Student management routes
│   └── attendance.js    # Attendance marking routes
├── public/
│   ├── login.html       # Login page
│   ├── createAccount.html # Signup page
│   ├── forgotPassword.html # Password reset page
│   ├── classList.html   # List all classes
│   ├── classDetail.html # Class details & student management
│   └── scan.html        # QR code scanner
├── server.js            # Express server setup
├── package.json         # Dependencies
├── seed.js              # Database seeding script
└── README.md           # This file
```

## 🔧 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- Modern web browser with camera access

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### 3. Seed Demo Data (Optional)
```bash
node seed.js
```

This creates:
- Demo teacher account (email: teacher@example.com, password: password123)
- 2 sample classes
- 5 sample students
- Some demo attendance records

### 4. Start the Server
```bash
npm start
# or
node server.js
```

The application will run on **http://localhost:3000**

## 📱 Using the System

### 1. Login/Signup
- Go to http://localhost:3000
- Create a new teacher account or use demo credentials:
  - Email: `teacher@example.com`
  - Password: `password123`

### 2. Create a Class
- Click "+ New Class" button
- Fill in:
  - Class Name: e.g., "Web Development"
  - Class Code: e.g., "WD101"
  - Instructor Name
- Click Create

### 3. Add Students to Class
- Click on a class name to open class details
- Click "+ Add Student" button
- Fill in student information:
  - Student ID (unique identifier)
  - Student Name
  - Email
  - Roll Number
- Click Add

### 4. Generate QR Codes
- Open a class details page
- Click "QR Codes" tab
- View QR codes for all students in the class
- Print the codes and give to students

### 5. Mark Attendance using Scanner
- Open class details page
- Click "📱 Start Scanner" button
- Give students their QR codes
- Point camera at QR code
- Attendance is marked automatically
- View marked students in attendance list

### 6. View Today's Attendance
- Open class details page
- Click "Today's Attendance" tab
- See list of all students marked present with timestamps

### 7. Logout
- Click "Logout" button in top right corner
- You'll be redirected to login page

## 🛠️ API Endpoints

### Authentication Routes (`/auth`)
```
POST /auth/signup
- Body: { name, email, password, role }
- Returns: { message, userId }

POST /auth/login
- Body: { email, password }
- Returns: { message, userId, role }

POST /auth/forgot-password
- Body: { email }
- Returns: { message }
```

### Class Routes (`/class`)
```
GET /class
- Returns: Array of all classes

POST /class
- Body: { name, code, instructor }
- Returns: { message, classId }

GET /class/:id
- Returns: Class details by ID

DELETE /class/:id
- Returns: { message }
```

### Student Routes (`/student`)
```
GET /student
- Returns: Array of all students

GET /student/class/:classId
- Returns: Students in specified class

POST /student
- Body: { studentId, name, email, classId, rollNumber }
- Returns: { message, student }

PUT /student/:id
- Body: { any fields to update }
- Returns: { message, student }

DELETE /student/:id
- Returns: { message }
```

### Attendance Routes (`/attendance`)
```
POST /attendance/mark
- Body: { studentId, classId, status }
- Returns: { message, student, status }

GET /attendance/class/:classId
- Query: ?date=YYYY-MM-DD (optional)
- Returns: Array of attendance records

GET /attendance/student/:studentId
- Returns: Student's attendance history
```

## 🔐 Security Notes

⚠️ **Important**: This is a demonstration project. For production use:

1. **Hash Passwords**
   ```javascript
   const bcrypt = require('bcrypt');
   const hashedPassword = await bcrypt.hash(password, 10);
   ```

2. **Implement JWT Tokens**
   ```javascript
   const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
   ```

3. **Add Middleware for Authentication**
   ```javascript
   const authMiddleware = (req, res, next) => {
     const token = req.headers.authorization?.split(' ')[1];
     if (!token) return res.status(401).json({ message: 'Unauthorized' });
     jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
       if (err) return res.status(403).json({ message: 'Forbidden' });
       req.user = user;
       next();
     });
   };
   ```

4. **Use Environment Variables**
   ```javascript
   require('dotenv').config();
   mongoose.connect(process.env.MONGODB_URL);
   ```

5. **Add Input Validation**
   ```javascript
   const { body, validationResult } = require('express-validator');
   ```

6. **Enable HTTPS in Production**

## 📊 Workflow Diagram

```
User Login
    ↓
View Classes
    ↓
Select Class → View Students → Add New Students
    ↓
Start Scanner
    ↓
Scan Student QR Code
    ↓
Mark Attendance
    ↓
View Today's Attendance
    ↓
Logout
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `server.js`
- Default: `mongodb://127.0.0.1:27017/qr_attendance`

### Camera Not Working
- Allow browser camera permissions
- Use HTTPS (required for production)
- Check browser compatibility

### QR Code Not Scanning
- Ensure good lighting
- Hold QR code steady
- Check camera focus
- Try refreshing the page

### Students Not Appearing
- Ensure students are added to the class first
- Refresh the page
- Check browser console for errors

## 📈 Future Enhancements

- [ ] Mobile app (React Native/Flutter)
- [ ] Email notifications
- [ ] Bulk attendance import/export
- [ ] Attendance reports with statistics
- [ ] Multi-language support
- [ ] Biometric authentication
- [ ] Real-time attendance dashboard
- [ ] Advanced analytics
- [ ] Integration with learning management systems
- [ ] Role-based access control

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "mongoose": "^7.0.0",
  "cors": "^2.8.5",
  "html5-qrcode": "latest",
  "qrcodejs": "^1.0.0"
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available for educational purposes.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check browser console for error messages
4. Ensure all prerequisites are installed correctly

## ⚡ Quick Start Commands

```bash
# Install dependencies
npm install

# Start MongoDB
mongod

# Seed database with demo data
node seed.js

# Start server
npm start

# In browser
# Navigate to http://localhost:3000
```

---

**Version**: 1.0.0  
**Last Updated**: February 10, 2026


