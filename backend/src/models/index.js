const User = require('./user.model');
const Student = require('./student.model');
const Teacher = require('./teacher.model');
const Course = require('./course.model');
const Attendance = require('./attendance.model');
const Exam = require('./exam.model');
const Mark = require('./mark.model');
const { FeeSchedule, FeePayment } = require('./fee.model');

module.exports = {
  User,
  Student,
  Teacher,
  Course,
  Attendance,
  Exam,
  Mark,
  FeeSchedule,
  FeePayment,
};

