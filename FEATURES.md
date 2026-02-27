# QR Attendance System - Features & Usage Guide

## 🎯 Core Features

### 1. User Authentication
**Files**: `public/login.html`, `public/createAccount.html`, `public/forgotPassword.html`

#### Signup (Create Account)
- Create new teacher/instructor account
- Fields: Name, Email, Password
- Country code selection
- Email validation
- Password confirmation

**How to Use:**
1. Click "Create Account" link on login page
2. Fill in your details
3. Select country code
4. Enter matching passwords
5. Click Submit

#### Login
- Authenticate with email and password
- Session stored in browser localStorage
- Secure logout

**How to Use:**
1. Enter your email
2. Enter your password
3. Click Login
4. Access dashboard

#### Forgot Password
- Two-step password recovery
- Email verification
- Reset password

**How to Use:**
1. Click "Forgot Password" on login page
2. Enter registered email
3. Click Submit
4. Enter access token
5. Enter new password
6. Click Submit

---

### 2. Class Management
**Files**: `public/classList.html`, `routes/class.js`

#### View All Classes
- Displays list of all your classes
- Shows class code, instructor, student count
- Create new class button
- Edit/Delete options

**How to Use:**
1. After login, you're on the Classes page
2. See all classes in table format
3. Click class name to view details
4. Click 👁️ icon to open class
5. Click ✏️ to edit (coming soon)
6. Click 🗑️ to delete

#### Create New Class
- Add a new class with details
- Set class code for reference
- Assign instructor name

**How to Use:**
1. Click "+ New Class" button
2. Enter Class Name (e.g., "Web Development")
3. Enter Class Code (e.g., "WD101")
4. Enter Instructor Name
5. Click Create
6. New class appears in list

#### Class Details Page
**File**: `public/classDetail.html`

Shows comprehensive class information:
- Class name, code, instructor
- Total student count
- Two tabs: Students & Today's Attendance
- Quick actions: Start Scanner, Back, Logout

---

### 3. Student Management
**Files**: `public/classDetail.html`, `routes/student.js`

#### Add Students to Class
- Add individual students to a class
- Unique student ID
- Student name and email
- Roll number for reference

**How to Use:**
1. Open a class (click on class name)
2. Click "Students" tab
3. Click "+ Add Student" button
4. Enter:
   - Student ID (unique - e.g., "STU1001")
   - Student Name
   - Email address
   - Roll Number
5. Click "Add"
6. Student appears in students list

#### View Student List
- See all students in the class
- Student ID, Name, Email, Roll Number
- Delete student option

**How to Use:**
1. Open a class
2. Click "Students" tab
3. View student table
4. Click Delete to remove student

#### Delete Student
- Remove student from class
- Confirmation required
- Attendance records remain

**How to Use:**
1. In Students tab
2. Find the student
3. Click Delete button
4. Confirm deletion
5. Student removed from list

---

### 4. QR Code Generation
**Files**: `public/classDetail.html`, `public/scan.html`

#### Generate Student QR Codes
- Automatic QR code for each student
- Uses student ID for scanning
- Printable format

**How to Use:**
1. Open a class
2. Click "QR Codes" tab
3. See QR code for each student
4. Print directly or save as image
5. Give codes to students

**QR Code Format:**
- Encodes: Student's MongoDB ID
- Used for: Scanner identification
- Can be: Printed, digital display, or mobile

---

### 5. Attendance Marking with QR Scanner
**File**: `public/scan.html`

#### Start Scanner
- Real-time camera scanning
- Automatic attendance marking
- Success/error messages
- Quick TAB tab toggle

**How to Use:**
1. Open class details
2. Click "📱 Start Scanner"
3. Allow camera permissions
4. Position camera at QR code
5. Automatic scan and mark

#### Scanner Features
- **Scanner Tab**: Live camera feed, real-time marking
- **QR Codes Tab**: View all student QR codes
- **Attendance List**: See students marked today
- **Status Messages**: Success/Error feedback
- **Auto-restart**: Continues scanning after each mark

**How to Use:**
1. Click "Scanner" tab to scan
2. Click "QR Codes" tab to view codes
3. Position camera at code
4. Wait for automatic mark
5. See student in marked list
6. Stop or back when done

#### Marked Students Display
- Shows all students marked today
- Real-time updates
- Student name display
- Checkmark indicator

---

### 6. Today's Attendance View
**File**: `public/classDetail.html`

#### View Today's Attendance Records
- See all marked attendance for today
- Student name and ID
- Status (Present/Absent/Late)
- Exact timestamp

**How to Use:**
1. Open a class
2. Click "Today's Attendance" tab
3. See table with:
   - Student Name
   - Student ID
   - Status (usually "Present")
   - Time marked

#### Attendance Information
- Automatically loaded on page load
- Real-time updates
- Timestamp for each record
- No duplicate entries per day per student

---

### 7. Logout
**Files**: All pages with logout button

#### Logout Function
- Clear session data
- Remove authentication
- Redirect to login page

**How to Use:**
1. Click "Logout" button (top right)
2. Confirm logout if prompted
3. Redirected to login page
4. Session cleared

---

## 📱 User Workflows

### Workflow 1: Setting Up a New Class

```
Login
  ↓
Click "+ New Class"
  ↓
Fill Class Details
  ↓
Create Class
  ↓
Click Class Name
  ↓
Click "Students" Tab
  ↓
Click "+ Add Student"
  ↓
Add Multiple Students
  ↓
Click "QR Codes" Tab
  ↓
Print/Display QR Codes
  ↓
Distribute to Students
```

### Workflow 2: Daily Attendance Marking

```
Login
  ↓
Select Class
  ↓
Click "📱 Start Scanner"
  ↓
Students Present QR Codes
  ↓
Scan Each Code
  ↓
Attendance Auto-Marked
  ↓
View Marked List
  ↓
Click "Today's Attendance"
  ↓
Verify Attendance Records
  ↓
Logout
```

### Workflow 3: Managing Students

```
Login
  ↓
Select Class
  ↓
Click "Students" Tab
  ↓
Add New Students
  ↓
View Student List
  ↓
Delete If Needed
  ↓
Back to Class
```

---

## 🎓 Example Scenario

### Scenario: First Day Setup

**Time: 8:00 AM - Teacher starts**

1. Log in with credentials
2. Create class "JavaScript Basics" (Code: JS101)
3. Add 20 students:
   - STU001-STU020
   - Names: Student 1 - Student 20
4. Click "QR Codes" tab
5. Print QR codes
6. Write student name on each QR code
7. Distribute QR codes to students

**Time: 8:30 AM - Daily attendance starting**

1. Click on "JavaScript Basics" class
2. Click "📱 Start Scanner"
3. Students hold up their QR codes
4. Teacher scans each code with camera
5. See attendance marked in real-time
   - "✓ Student 1 - Attendance marked!"
   - "✓ Student 2 - Attendance marked!"
6. After all students:
   - Click "Today's Attendance" tab
   - Verify all 20 students are marked present
7. Logout for the day

---

## 💡 Tips & Best Practices

### QR Code Management
- ✓ Use high-quality printing
- ✓ Laminate QR codes for durability
- ✓ Keep codes in safe location
- ✓ Generate new codes if damaged
- ✓ Consider digital display on student phones

### Scanning Tips
- ✓ Good lighting essential
- ✓ Hold device steady
- ✓ Clean camera lens
- ✓ Code should be 15-25cm from camera
- ✓ Use landscape mode for better view
- ✓ Check device focus

### Daily Routine
- ✓ Start scanner before class
- ✓ Use consistent scanning method
- ✓ Verify marks in real-time
- ✓ Keep records organized
- ✓ Backup data regularly

### Data Management
- ✓ Create backup of database
- ✓ Export attendance weekly
- ✓ Keep student photos with QR codes
- ✓ Document any manual marks
- ✓ Review attendance trends

---

## 🔍 Troubleshooting Features

### If Scanner Doesn't Work
1. Check camera permissions in browser
2. Try different browser
3. Ensure good lighting
4. Clean camera lens
5. Restart browser and try again

### If Student Not Added
1. Refresh the page
2. Check error message in console (F12)
3. Ensure Student ID is unique
4. Try again with different ID

### If QR Code Won't Scan
1. Reprint or regenerate QR code
2. Try scanning from QR Codes tab
3. Ensure code not damaged
4. Check lighting conditions
5. Try different device

### If Attendance Doesn't Mark
1. Check student exists in class
2. Verify student added before marking
3. Check browser console for errors
4. Reload page and try again
5. Ensure not marked twice same day

---

## 📊 Data Export (Future Feature)

When implemented:
- Export daily attendance to Excel
- Generate attendance reports
- View attendance statistics
- Analyze patterns
- Bulk download records

---

## 🎯 Success Indicators

You'll know the system is working when:
- ✓ Can create classes
- ✓ Can add students
- ✓ Can generate QR codes
- ✓ Scanner opens camera
- ✓ QR codes scan successfully
- ✓ Attendance marked in real-time
- ✓ Today's attendance shows records
- ✓ Can logout successfully

---

**Version**: 1.0.0  
**Last Updated**: February 10, 2026

