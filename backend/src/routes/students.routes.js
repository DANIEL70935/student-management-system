const express = require('express');
const { z } = require('zod');
const { Student, User } = require('../models');
const { requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

// Admin CRUD
router.get('/', requireRole(['admin']), async (req, res) => {
  const { search, page = '1', limit = '20' } = req.query;
  const p = Number(page);
  const l = Number(limit);
  const q = search ? { studentNumber: new RegExp(search, 'i') } : {};

  const [items, total] = await Promise.all([
    Student.find(q)
      .skip((p - 1) * l)
      .limit(l)
      .populate('userId', 'email firstName lastName role'),
    Student.countDocuments(q),
  ]);

  res.json({ items, total, page: p, limit: l });
});

router.post('/', requireRole(['admin']), async (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    studentNumber: z.string().min(1),
    department: z.string().optional(),
    enrollmentYear: z.number().int().optional(),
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

  const bcrypt = require('bcryptjs');
  const passwordHash = await bcrypt.hash(payload.password, 10);

  const user = await User.create({
    role: 'student',
    email: payload.email,
    passwordHash,
    firstName: payload.firstName,
    lastName: payload.lastName,
  });

  const student = await Student.create({
    userId: user._id,
    studentNumber: payload.studentNumber,
    department: payload.department,
    enrollmentYear: payload.enrollmentYear,
  });

  res.status(201).json({ user, student });
});

router.get('/:id', requireRole(['admin']), async (req, res) => {
  const item = await Student.findById(req.params.id).populate('userId', 'email firstName lastName role');
  if (!item) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Student not found' } });
  res.json(item);
});

router.put('/:id', requireRole(['admin']), async (req, res) => {
  const schema = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    department: z.string().optional(),
    enrollmentYear: z.number().int().optional(),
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
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Student not found' } });

  await Student.updateOne({ _id: student._id }, payload);
  await User.updateOne({ _id: student.userId }, { firstName: payload.firstName, lastName: payload.lastName });

  const updated = await Student.findById(req.params.id).populate('userId', 'email firstName lastName role');
  res.json(updated);
});

router.delete('/:id', requireRole(['admin']), async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Student not found' } });

  await User.deleteOne({ _id: student.userId });
  await Student.deleteOne({ _id: student._id });
  res.json({ ok: true });
});

module.exports = router;

