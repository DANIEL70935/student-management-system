const express = require('express');
const { z } = require('zod');
const { Exam, Teacher } = require('../models');
const { requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', requireRole(['admin', 'teacher']), async (req, res) => {
  const schema = z.object({
    courseId: z.string(),
    title: z.string().min(1),
    examDate: z.string(),
    maxScore: z.number().int().min(1).optional(),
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

  let teacherId = null;

if (req.auth.role === 'teacher') {
  const teacher = await Teacher.findOne({ userId: req.auth.userId });

  if (!teacher) {
    return res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Teacher profile not found',
      },
    });
  }

  teacherId = teacher._id;
}

const exam = await Exam.create({
  courseId: payload.courseId,
  teacherId,
    title: payload.title,
    examDate: new Date(payload.examDate),
    maxScore: payload.maxScore,
  });

  res.status(201).json(exam);
});

module.exports = router;

