import React from 'react';
import ProfilePanel from './ProfilePanel.jsx';

export default function StudentDashboard() {
  return (
    <div className="container" style={{ padding: 24 }}>
      <h2 style={{ marginTop: 0 }}>Student Dashboard</h2>
      <div className="row" style={{ marginTop: 14, alignItems: 'stretch', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 320px' }}>
          <ProfilePanel />
        </div>
        <div style={{ flex: '2 1 520px' }}>
          <div className="card" style={{ padding: 16, height: '100%' }}>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>Student Modules</div>
            <p style={{ margin: '10px 0 0', color: 'var(--muted)' }}>
              Attendance, grades, courses, and fees panels can be implemented on top of the REST APIs:
              <br />
              • GET <b style={{ color: 'var(--text)' }}>/api/attendance/my</b>
              <br />
              • GET <b style={{ color: 'var(--text)' }}>/api/marks/my/grades</b>
              <br />
              • GET <b style={{ color: 'var(--text)' }}>/api/fees/my</b>
            </p>
            <p style={{ margin: '10px 0 0', color: 'var(--muted)', fontSize: 13 }}>
              This template includes role-based routing and auth. Remaining CRUD pages can be added
              following the same pattern.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


