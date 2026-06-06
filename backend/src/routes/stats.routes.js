const express = require('express');
const { requireRole } = require('../middleware/auth.middleware');
const { User, Student, Teacher, Course, Attendance, Exam } = require('../models');

const router = express.Router();

router.get('/stats', requireRole(['admin', 'teacher']), async (req, res) => {
  const [students, teachers, courses, attendanceCount, examsCount] = await Promise.all([
    Student.countDocuments({}),
    Teacher.countDocuments({}),
    Course.countDocuments({}),
    Attendance.countDocuments({}),
    Exam.countDocuments({}),
  ]);

  res.json({
    students,
    teachers,
    courses,
    attendanceCount,
    examsCount,
  });
});

module.exports = router;

