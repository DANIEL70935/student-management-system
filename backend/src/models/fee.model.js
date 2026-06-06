const mongoose = require('mongoose');

const feeScheduleSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    totalDue: { type: Number, required: true },
    description: { type: String, trim: true },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

const feePaymentSchema = new mongoose.Schema(
  {
    feeScheduleId: { type: mongoose.Schema.Types.ObjectId, ref: 'FeeSchedule', required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    amount: { type: Number, required: true },
    paidAt: { type: Date, default: Date.now },
    reference: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = {
  FeeSchedule: mongoose.model('FeeSchedule', feeScheduleSchema),
  FeePayment: mongoose.model('FeePayment', feePaymentSchema),
};

