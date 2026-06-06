import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout.jsx';
import { useToast } from '../../components/Toast.jsx';

function SectionTitle({ title, subtitle }) {
  return (
    <div>
      <div style={{ fontWeight: 900, fontSize: 18 }}>{title}</div>
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>{subtitle}</div>
    </div>
  );
}

export default function AdminAttendancePage() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Note: backend currently only supports teacher marking attendance and students viewing my attendance.
  // For an admin page, we provide teacher-side controls as best-effort based on existing endpoints.

  const [teacherCourseId, setTeacherCourseId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [recordsText, setRecordsText] = useState('[]');

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    async function run() {
      const res = await api.get('/api/courses', { params: { limit: 100, page: 1 } }).catch(() => ({ data: { items: [] } }));
      setCourses(res.data.items || []);
    }
    run();
  }, []);

  async function loadExample() {
    setLoading(true);
    try {
      // Best-effort: there is no admin listing endpoint; show confirmation by fetching student attendance (requires specific student).
      // So here we just clear and inform.
      setItems([]);
      toast.pushToast({ title: 'Admin attendance', message: 'Use “Mark Attendance” form to create/update a session (requires teacher role).', type: 'info' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <SectionTitle title="Attendance" subtitle="Mark Attendance sessions (limited by existing REST API)" />
          <button className="btn" onClick={loadExample}>
            Refresh
          </button>
        </div>

        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ padding: 14, background: 'rgba(255,255,255,0.03)' }}>
            <div style={{ fontWeight: 800, marginBottom: 8 }}>Mark Attendance</div>
            <div className="row">
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)' }}>Course</label>
                <select className="input" value={teacherCourseId} onChange={(e) => setTeacherCourseId(e.target.value)}>
                  <option value="">Select course</option>
                  {courses.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.code} - {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)' }}>Date</label>
                <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>

            <div style={{ marginTop: 10 }}>
              <label style={{ fontSize: 13, color: 'var(--muted)' }}>Records (JSON)</label>
              <textarea
                className="input"
                style={{ minHeight: 140, resize: 'vertical', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: 12 }}
                value={recordsText}
                onChange={(e) => setRecordsText(e.target.value)}
              />
              <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 6 }}>
                Example:{' '}
                <span style={{ color: 'var(--text)' }}>
                  {'[{"studentId":"...","status":"present"}]'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
              <button
                className="btn btnPrimary"
                disabled={loading || !teacherCourseId}
                onClick={async () => {
                  try {
                    let records = [];
                    try {
                      records = JSON.parse(recordsText);
                    } catch {
                      records = [];
                    }
                    await api.post('/api/attendance/mark', {
                      courseId: teacherCourseId,
                      date,
                      records,
                    });
                    toast.pushToast({ title: 'Saved', message: 'Attendance session saved (if authorized as teacher).', type: 'success' });
                  } catch (e) {
                    toast.pushToast({ title: 'Save failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
                  }
                }}
              >
                Mark Attendance
              </button>
            </div>
          </div>

          {items.length ? (
            <div>
              <div style={{ fontWeight: 800, marginBottom: 8 }}>Sessions</div>
              <pre style={{ margin: 0, color: 'var(--muted)', fontSize: 12, overflowX: 'auto' }}>{JSON.stringify(items, null, 2)}</pre>
            </div>
          ) : (
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>
              No admin listing endpoint exists yet for attendance sessions in the current backend.
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

