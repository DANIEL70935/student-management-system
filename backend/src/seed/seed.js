const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenvPath = require('path');

dotenv.config({ path: dotenvPath.resolve(__dirname, '..', '..', '.env') });

const { User, Student, Teacher, Course, Attendance, Exam, Mark, FeeSchedule, FeePayment } = require('../models');

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI missing');
  await mongoose.connect(uri);

  await Promise.all([
    User.deleteMany({}),
    Student.deleteMany({}),
    Teacher.deleteMany({}),
    Course.deleteMany({}),
    Attendance.deleteMany({}),
    Exam.deleteMany({}),
    Mark.deleteMany({}),
    FeeSchedule.deleteMany({}),
    FeePayment.deleteMany({}),
  ]);

  const adminPass = await bcrypt.hash('Admin123!', 10);
  const adminUser = await User.create({
    role: 'admin',
    email: 'admin@example.com',
    passwordHash: adminPass,
    firstName: 'System',
    lastName: 'Admin',
  });

  const teacher1User = await User.create({
    role: 'teacher',
    email: 'teacher1@example.com',
    passwordHash: await bcrypt.hash('Teacher123!', 10),
    firstName: 'Alice',
    lastName: 'Johnson',
  });
  const teacher1 = await Teacher.create({
    userId: teacher1User._id,
    employeeNumber: 'T-1001',
    department: 'Computer Science',
  });

  const teacher2User = await User.create({
    role: 'teacher',
    email: 'teacher2@example.com',
    passwordHash: await bcrypt.hash('Teacher123!', 10),
    firstName: 'Bob',
    lastName: 'Smith',
  });
  const teacher2 = await Teacher.create({
    userId: teacher2User._id,
    employeeNumber: 'T-1002',
    department: 'Mathematics',
  });

  const course1 = await Course.create({
    code: 'CS101',
    title: 'Intro to Programming',
    description: 'Basics of programming and problem solving.',
    creditHours: 3,
    teacherId: teacher1._id,
  });
  const course2 = await Course.create({
    code: 'MATH201',
    title: 'Discrete Mathematics',
    description: 'Logic, sets, relations, and proofs.',
    creditHours: 3,
    teacherId: teacher2._id,
  });

  const mkStudent = async (idx, email, studentNumber) => {
    const u = await User.create({
      role: 'student',
      email,
      passwordHash: await bcrypt.hash('Student123!', 10),
      firstName: `Student${idx}`,
      lastName: 'Demo',
    });
    const s = await Student.create({
      userId: u._id,
      studentNumber,
      department: 'Computer Science',
      enrollmentYear: 2025,
      courses: [course1._id, course2._id],
      feeStatus: { paidAmount: 0, dueAmount: 2000 },
    });
    return { u, s };
  };

  const st1 = await mkStudent(1, 'student1@example.com', 'S-2001');
  const st2 = await mkStudent(2, 'student2@example.com', 'S-2002');
  const st3 = await mkStudent(3, 'student3@example.com', 'S-2003');

  // Attendance for today
  const today = new Date();
  const att1 = await Attendance.create({
    courseId: course1._id,
    teacherId: teacher1._id,
    date: today,
    records: [
      { studentId: st1.s._id, status: 'present' },
      { studentId: st2.s._id, status: 'absent' },
      { studentId: st3.s._id, status: 'present' },
    ],
  });

  const att2 = await Attendance.create({
    courseId: course2._id,
    teacherId: teacher2._id,
    date: today,
    records: [
      { studentId: st1.s._id, status: 'present' },
      { studentId: st2.s._id, status: 'present' },
      { studentId: st3.s._id, status: 'absent' },
    ],
  });

  // Exams + marks
  const exam1 = await Exam.create({
    courseId: course1._id,
    teacherId: teacher1._id,
    title: 'Midterm 1',
    examDate: new Date(Date.now() - 14 * 86400000),
    maxScore: 100,
  });

  const exam2 = await Exam.create({
    courseId: course2._id,
    teacherId: teacher2._id,
    title: 'Quiz 1',
    examDate: new Date(Date.now() - 7 * 86400000),
    maxScore: 50,
  });

  await Mark.create({
    examId: exam1._id,
    teacherId: teacher1._id,
    records: [
      { studentId: st1.s._id, score: 84 },
      { studentId: st2.s._id, score: 71 },
      { studentId: st3.s._id, score: 92 },
    ],
  });

  await Mark.create({
    examId: exam2._id,
    teacherId: teacher2._id,
    records: [
      { studentId: st1.s._id, score: 41 },
      { studentId: st2.s._id, score: 33 },
      { studentId: st3.s._id, score: 28 },
    ],
  });

  // Fees schedules + payments
  const sched1 = await FeeSchedule.create({ studentId: st1.s._id, totalDue: 2000, description: 'Semester fee', dueDate: new Date(Date.now() + 90 * 86400000) });
  const sched2 = await FeeSchedule.create({ studentId: st2.s._id, totalDue: 2000, description: 'Semester fee', dueDate: new Date(Date.now() + 90 * 86400000) });
  const sched3 = await FeeSchedule.create({ studentId: st3.s._id, totalDue: 2000, description: 'Semester fee', dueDate: new Date(Date.now() + 90 * 86400000) });

  await FeePayment.create({ feeScheduleId: sched1._id, studentId: st1.s._id, amount: 800, reference: 'PAY-001' });
  await FeePayment.create({ feeScheduleId: sched2._id, studentId: st2.s._id, amount: 2000, reference: 'PAY-002' });

  console.log('Seed complete. Credentials:');
  console.log('Admin: admin@example.com / Admin123!');
  console.log('Teacher1: teacher1@example.com / Teacher123!');
  console.log('Teacher2: teacher2@example.com / Teacher123!');
  console.log('Student1: student1@example.com / Student123!');
  console.log('Student2: student2@example.com / Student123!');
  console.log('Student3: student3@example.com / Student123!');

  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});

