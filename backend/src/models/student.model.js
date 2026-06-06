const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    studentNumber: { type: String, required: true, unique: true, trim: true },
    department: { type: String, trim: true },
    enrollmentYear: { type: Number },

    // Course enrollment
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],

    // Fees snapshot
    feeStatus: {
      paidAmount: { type: Number, default: 0 },
      dueAmount: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);

