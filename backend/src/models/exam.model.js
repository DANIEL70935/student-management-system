const mongoose = require('mongoose');

const examSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
    title: { type: String, required: true, trim: true },
    examDate: { type: Date, required: true },
    maxScore: { type: Number, default: 100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Exam', examSchema);

