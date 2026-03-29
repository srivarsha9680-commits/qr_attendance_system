#!/usr/bin/env node

const mongoose = require('mongoose');
const User = require('./models/user');
const Class = require('./models/class');
const Student = require('./models/student');
const Attendance = require('./models/attendance');

const MONGODB_URL = 'mongodb+srv://srivarsha9680_db_user:78RuAHp7oQ0Yvxtx@cluster0.lucwa7g.mongodb.net/qr_attendance';

async function seedDatabase() {
    try {
        await mongoose.connect(MONGODB_URL);
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Class.deleteMany({});
        await Student.deleteMany({});
        await Attendance.deleteMany({});
        console.log('Cleared existing data');

        // Create a demo teacher
        const teacher = await User.create({
            name: 'Mr. John Teacher',
            email: 'teacher@example.com',
            password: 'password123',
            role: 'teacher'
        });
        console.log('Created teacher:', teacher.email);

        // Create demo classes
        const class1 = await Class.create({
            name: 'Web Development',
            code: 'WD101',
            instructor: 'Mr. John Teacher',
            students: []
        });
        console.log('Created class:', class1.name);

        const class2 = await Class.create({
            name: 'Data Science',
            code: 'DS101',
            instructor: 'Mr. John Teacher',
            students: []
        });
        console.log('Created class:', class2.name);

        // Create demo students for class 1
        const students = [];
        for (let i = 1; i <= 5; i++) {
            const student = await Student.create({
                studentId: `STU${1000 + i}`,
                name: `Student ${i}`,
                email: `student${i}@example.com`,
                classId: class1._id,
                rollNumber: `ROLL${100 + i}`
            });
            students.push(student);
            console.log('Created student:', student.studentId);
        }

        // Create some demo attendance records
        const today = new Date();
        for (let i = 0; i < 3; i++) {
            const attendance = await Attendance.create({
                studentId: students[i]._id,
                classId: class1._id,
                status: 'Present',
                date: today
            });
            console.log('Marked attendance for:', students[i].name);
        }

        console.log('\n✅ Database seeded successfully!');
        console.log('\nTest Credentials:');
        console.log('Email: teacher@example.com');
        console.log('Password: password123');
        console.log('\nClasses Created:');
        console.log('1. Web Development (WD101)');
        console.log('2. Data Science (DS101)');
        console.log('\n5 Students added to Web Development class');

        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
}

seedDatabase();
