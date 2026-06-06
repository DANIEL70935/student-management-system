import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';

export default function AttendancePanel() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    async function run() {
      const res = await api.get('/api/attendance/my');
      setItems(res.data.items || []);
    }
    run().catch(() => {});
  }, []);

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>Attendance</div>
      <div style={{ marginTop: 10, overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ color: 'var(--muted)' }}>
                  No attendance records.
                </td>
              </tr>
            ) : null}
            {items.map((it) => {
              const date = it.date ? new Date(it.date).toLocaleDateString() : '-';

              // Find current student's status inside records.
              // Backend returns Attendance docs including records; studentId is stored as ObjectId.
              const rec = (it.records || []).find((r) => r.studentId && String(r.studentId) === String(it.studentId));
              const status = rec?.status || (it.records?.[0]?.status ?? '-');

              return (
                <tr key={String(it._id)}>
                  <td>{date}</td>
                  <td>{it.courseId?.title || '-'}</td>
                  <td>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

