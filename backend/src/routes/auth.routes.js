const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const { User, Student, Teacher } = require('../models');

const router = express.Router();

router.post('/login', async (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  });

  const result = schema.safeParse(req.body);

if (!result.success) {
  return res.status(400).json({
    error: {
      message: result.error.errors[0].message,
    },
  });
}

const { email, password } = result.data;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({
      error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
    });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({
      error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
    });
  }

  const token = jwt.sign(
    { role: user.role },
    process.env.JWT_SECRET,
    { subject: user._id.toString(), expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  const student = user.role === 'student' ? await Student.findOne({ userId: user._id }) : null;
  const teacher = user.role === 'teacher' ? await Teacher.findOne({ userId: user._id }) : null;

  return res.json({
    token,
    user: {
      id: user._id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
      student,
      teacher,
    },
  });
});

module.exports = router;

