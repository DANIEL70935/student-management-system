const express = require('express');
const { z } = require('zod');
const { Course, Teacher } = require('../models');
const { requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', requireRole(['admin']), async (req, res) => {
  const { search, page = '1', limit = '20' } = req.query;
  const p = Number(page);
  const l = Number(limit);
  const q = search
    ? { $or: [{ code: new RegExp(search, 'i') }, { title: new RegExp(search, 'i') }] }
    : {};

  const [items, total] = await Promise.all([
    Course.find(q).skip((p - 1) * l).limit(l).populate('teacherId', 'employeeNumber userId'),
    Course.countDocuments(q),
  ]);

  res.json({ items, total, page: p, limit: l });
});

router.post('/', requireRole(['admin']), async (req, res) => {
  const schema = z.object({
    code: z.string().min(1),
    title: z.string().min(1),
    description: z.string().optional(),
    creditHours: z.number().int().optional(),
    teacherId: z.string().optional(),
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

  const course = await Course.create({
    code: payload.code,
    title: payload.title,
    description: payload.description,
    creditHours: payload.creditHours,
    teacherId: payload.teacherId,
  });
  res.status(201).json(course);
});

router.get('/:id', requireRole(['admin']), async (req, res) => {
  const course = await Course.findById(req.params.id).populate('teacherId');
  if (!course) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Course not found' } });
  res.json(course);
});

router.put('/:id', requireRole(['admin']), async (req, res) => {
  const schema = z.object({
    code: z.string().min(1).optional(),
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    creditHours: z.number().int().optional(),
    teacherId: z.string().optional(),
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

  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Course not found' } });

  Object.assign(course, payload);
  await course.save();
  res.json(course);
});

router.delete('/:id', requireRole(['admin']), async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Course not found' } });
  await course.deleteOne();
  res.json({ ok: true });
});

module.exports = router;

