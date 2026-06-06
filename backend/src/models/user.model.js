const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ['admin', 'teacher', 'student'],
      required: true,
    },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },

    // Basic profile fields
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },

    // Relations
    studentRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
    teacherRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);

