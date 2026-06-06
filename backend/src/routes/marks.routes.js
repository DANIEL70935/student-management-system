const express = require('express');
const { z } = require('zod');
const { Mark, Teacher } = require('../models');
const { requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', requireRole(['teacher']), async (req, res) => {
  const schema = z.object({
    examId: z.string(),
    records: z.array(z.object({ studentId: z.string(), score: z.number().min(0) })).min(1),
  });
  const result = schema.safeParse(req.body);

if (!result.success) {
  return res.status(400).json({
    error: {
      message: result.error.errors[0].message,
    },
  });
}

const payload = result.data;

  const teacher = await Teacher.findOne({ userId: req.auth.userId });
  if (!teacher) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Teacher profile not found' } });

  const existing = await Mark.findOne({ examId: payload.examId });

  if (existing) {
    existing.teacherId = teacher._id;
    existing.records = payload.records;
    await existing.save();
    return res.json(existing);
  }

  const created = await Mark.create({ examId: payload.examId, teacherId: teacher._id, records: payload.records });
  res.status(201).json(created);
});

// Student: my grades
router.get('/my/grades', requireRole(['student']), async (req, res) => {
  const { Student, Exam } = require('../models');
  const student = await Student.findOne({ userId: req.auth.userId });
  if (!student) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Student profile not found' } });

  const marks = await Mark.find({}).populate('examId', 'title courseId maxScore examDate');

  const my = marks
    .map((m) => {
      const rec = m.records.find((r) => String(r.studentId) === String(student._id));
      if (!rec) return null;
      return {
        examId: m.examId._id,
        title: m.examId.title,
        examDate: m.examId.examDate,
        courseId: m.examId.courseId,
        maxScore: m.examId.maxScore,
        score: rec.score,
      };
    })
    .filter(Boolean);

  res.json({ items: my });
});

module.exports = router;

