const express = require('express');
const { User, Student, Teacher } = require('../models');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.auth.userId).select('-passwordHash');
  if (!user) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'User not found' } });

  const student = user.role === 'student' ? await Student.findOne({ userId: user._id }) : null;
  const teacher = user.role === 'teacher' ? await Teacher.findOne({ userId: user._id }) : null;

  res.json({
    id: user._id,
    email: user.email,
    role: user.role,
    firstName: user.firstName,
    lastName: user.lastName,
    student,
    teacher,
  });
});

module.exports = router;

