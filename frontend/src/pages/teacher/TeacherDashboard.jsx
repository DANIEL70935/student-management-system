import React from 'react';

export default function TeacherDashboard() {
  return (
    <div className="container" style={{ padding: 24 }}>
      <h2 style={{ marginTop: 0 }}>Teacher Dashboard</h2>
      <div className="card" style={{ padding: 16, marginTop: 14 }}>
        <p style={{ margin: 0, color: 'var(--muted)' }}>
          Attendance marking, exam creation, and marks entry pages can be built on top of these
          endpoints:
          <br />
          • POST /api/attendance/mark
          <br />
          • POST /api/exams
          <br />
          • POST /api/marks
        </p>
      </div>
    </div>
  );
}

