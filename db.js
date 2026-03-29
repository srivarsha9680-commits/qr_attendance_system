// Simple in-memory database (for testing without MongoDB)
const users = [];
const classes = [];
const students = [];
const attendances = [];

const db = {
    // Users
    createUser: (userData) => {
        const user = { _id: Date.now(), ...userData };
        users.push(user);
        return user;
    },
    findUserByEmail: (email) => users.find(u => u.email === email),
    findUserById: (id) => users.find(u => u._id == id),

    // Classes
    createClass: (classData) => {
        const cls = { _id: Date.now(), ...classData };
        classes.push(cls);
        return cls;
    },
    findAllClasses: () => classes,
    findClassById: (id) => classes.find(c => c._id == id),
    deleteClass: (id) => {
        const index = classes.findIndex(c => c._id == id);
        if (index > -1) {
            classes.splice(index, 1);
            return true;
        }
        return false;
    },

    // Students
    createStudent: (studentData) => {
        const student = { _id: Date.now(), ...studentData };
        students.push(student);
        return student;
    },
    findAllStudents: () => students,
    findStudentById: (id) => students.find(s => s._id == id),
    findStudentByStudentId: (studentId) => students.find(s => s.studentId === studentId),
    deleteStudent: (id) => {
        const index = students.findIndex(s => s._id == id);
        if (index > -1) {
            students.splice(index, 1);
            return true;
        }
        return false;
    },

    // Attendance
    createAttendance: (attendanceData) => {
        const record = { _id: Date.now(), ...attendanceData };
        attendances.push(record);
        return record;
    },
    findAttendanceByStudentAndDate: (studentId, date) => {
        const dateStr = new Date(date).toDateString();
        return attendances.find(a => a.studentId === studentId && new Date(a.date).toDateString() === dateStr);
    },
    findAttendanceByDate: (date) => {
        const dateStr = new Date(date).toDateString();
        return attendances.filter(a => new Date(a.date).toDateString() === dateStr);
    },
    findAllAttendance: () => attendances,

    // Debug
    printAll: () => {
        console.log("Users:", users);
        console.log("Classes:", classes);
        console.log("Students:", students);
        console.log("Attendances:", attendances);
    }
};

module.exports = db;
