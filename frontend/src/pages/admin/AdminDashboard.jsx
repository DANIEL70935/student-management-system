import React from 'react';
import AdminLayout from '../../components/AdminLayout.jsx';
import AdminCharts from '../../components/AdminCharts.jsx';

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <AdminCharts />

      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: 13 }}>
          Admin navigation in the sidebar includes full CRUD for Students/Teachers/Courses, plus Attendance, Exams & Results, and Fees.
        </p>
      </div>
    </AdminLayout>
  );
}


