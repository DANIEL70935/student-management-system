const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const { notFoundHandler, errorHandler } = require('./utils/errors');
const authRoutes = require('./routes/auth.routes');
const studentsRoutes = require('./routes/students.routes');
const teachersRoutes = require('./routes/teachers.routes');
const coursesRoutes = require('./routes/courses.routes');
const attendanceRoutes = require('./routes/attendance.routes');
const examsRoutes = require('./routes/exams.routes');
const marksRoutes = require('./routes/marks.routes');
const feesRoutes = require('./routes/fees.routes');
const meRoutes = require('./routes/me.routes');
const statsRoutes = require('./routes/stats.routes');


const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api', meRoutes);

// Admin CRUD
app.use('/api/students', studentsRoutes);
app.use('/api/teachers', teachersRoutes);
app.use('/api/courses', coursesRoutes);

// Teacher attendance/marks/exams
app.use('/api/attendance', attendanceRoutes);
app.use('/api/exams', examsRoutes);
app.use('/api/marks', marksRoutes);

// Fees
app.use('/api/fees', feesRoutes);

// Stats
app.use('/api', statsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI missing');

  await mongoose.connect(uri);
  console.log('MongoDB connected');

  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`API listening on :${port}`));
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});

