const mongoose = require('mongoose');

const markRecordSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    score: { type: Number, required: true },
  },
  { _id: false }
);

const markSchema = new mongoose.Schema(
  {
    examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
    records: { type: [markRecordSchema], default: [] },
  },
  { timestamps: true }
);

markSchema.index({ examId: 1 }, { unique: true });

module.exports = mongoose.model('Mark', markSchema);

