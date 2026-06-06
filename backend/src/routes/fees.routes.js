const express = require('express');
const { z } = require('zod');
const { FeeSchedule, FeePayment, Student } = require('../models');
const { requireRole } = require('../middleware/auth.middleware');

const router = express.Router();

// Admin: create fee schedule
router.post('/schedules', requireRole(['admin']), async (req, res) => {
  const schema = z.object({
    studentId: z.string(),
    totalDue: z.number().min(0),
    description: z.string().optional(),
    dueDate: z.string().optional(),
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

  const created = await FeeSchedule.create({
    studentId: payload.studentId,
    totalDue: payload.totalDue,
    description: payload.description,
    dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
  });

  // Update snapshot
  const paid = 0;
  await Student.updateOne({ _id: payload.studentId }, { feeStatus: { paidAmount: paid, dueAmount: payload.totalDue } });

  res.status(201).json(created);
});

// Admin: record fee payment
router.post('/payments', requireRole(['admin']), async (req, res) => {
  const schema = z.object({
    feeScheduleId: z.string(),
    studentId: z.string(),
    amount: z.number().min(0),
    reference: z.string().optional(),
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

  const schedule = await FeeSchedule.findById(payload.feeScheduleId);
  if (!schedule) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Fee schedule not found' } });

  const payment = await FeePayment.create({
    feeScheduleId: payload.feeScheduleId,
    studentId: payload.studentId,
    amount: payload.amount,
    reference: payload.reference,
  });

  const paymentsSum = await FeePayment.aggregate([
    { $match: { studentId: payload.studentId } },
    { $group: { _id: null, sum: { $sum: '$amount' } } },
  ]);
  const paidAmount = paymentsSum[0]?.sum || 0;
  const dueAmount = Math.max(schedule.totalDue - paidAmount, 0);

  await Student.updateOne({ _id: payload.studentId }, { feeStatus: { paidAmount, dueAmount } });

  res.status(201).json(payment);
});

// Student: fee status
router.get('/my', requireRole(['student']), async (req, res) => {
  const student = await Student.findOne({ userId: req.auth.userId });
  if (!student) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Student profile not found' } });

  res.json({
    feeStatus: student.feeStatus,
  });
});

module.exports = router;

