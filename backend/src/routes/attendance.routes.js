const express = require('express');
const { z } = require('zod');
const { Attendance, Student, Teacher, Course } = require('../models');
const { requireRole, requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

// Teacher marks attendance
router.post('/mark', requireRole(['teacher']), async (req, res) => {
  const schema = z.object({
    courseId: z.string(),
    date: z.string(), // ISO or yyyy-mm-dd
    records: z.array(
      z.object({
        studentId: z.string(),
        status: z.enum(['present', 'absent']),
      })
    ).min(1),
  });

  const { courseId, date, records } = schema.safeParse()

  const teacher = await Teacher.findOne({ userId: req.auth.userId });
  if (!teacher) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Teacher profile not found' } });

  const normalizedDate = new Date(date);

  const attendance = await Attendance.findOne({ courseId, date: normalizedDate });

  if (attendance) {
    attendance.records = records;
    attendance.teacherId = teacher._id;
    await attendance.save();
    return res.json(attendance);
  }

  const created = await Attendance.create({
    courseId,
    teacherId: teacher._id,
    date: normalizedDate,
    records,
  });

  res.status(201).json(created);
});

// Student: my attendance
router.get('/my', requireRole(['student']), async (req, res) => {
  const { Student } = require('../models');
  const student = await Student.findOne({ userId: req.auth.userId });
  if (!student) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Student profile not found' } });

  const items = await Attendance.find({ 'records.studentId': student._id })
    .populate('courseId', 'code title')
    .populate('teacherId');

  res.json({ items });
});

module.exports = router;

