import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout.jsx';
import Modal from '../../components/Modal.jsx';
import { useToast } from '../../components/Toast.jsx';

function SectionTitle({ title, subtitle }) {
  return (
    <div>
      <div style={{ fontWeight: 900, fontSize: 18 }}>{title}</div>
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>{subtitle}</div>
    </div>
  );
}

function ExamForm({ initial, courses, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    initial
      ? {
          courseId: initial.courseId || initial.course?._id || '',
          title: initial.title || '',
          examDate: (initial.examDate || '').slice(0, 10),
          maxScore: initial.maxScore ?? 100,
          recordMode: false,
        }
      : { courseId: '', title: '', examDate: new Date().toISOString().slice(0, 10), maxScore: 100 }
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          courseId: form.courseId,
          title: form.title,
          examDate: form.examDate,
          maxScore: Number(form.maxScore),
        });
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Course</label>
          <select className="input" value={form.courseId} onChange={(e) => setForm((s) => ({ ...s, courseId: e.target.value }))}>
            <option value="">Select course</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.code} - {c.title}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Max Score</label>
          <input className="input" type="number" value={form.maxScore} onChange={(e) => setForm((s) => ({ ...s, maxScore: e.target.value }))} />
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Title</label>
          <input className="input" value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Exam Date</label>
          <input className="input" type="date" value={form.examDate} onChange={(e) => setForm((s) => ({ ...s, examDate: e.target.value }))} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btnPrimary">
          Create Exam
        </button>
      </div>
    </form>
  );
}

export default function AdminExamsPage() {
  const toast = useToast();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function run() {
      const res = await api.get('/api/courses', { params: { limit: 100, page: 1 } }).catch(() => ({ data: { items: [] } }));
      setCourses(res.data.items || []);
    }
    run();
  }, []);

  async function handleCreateExam(payload) {
    // Admin page is best-effort: backend supports exam creation for teachers only.
    setLoading(true);
    try {
      await api.post('/api/exams', payload);
      toast.pushToast({ title: 'Exam created', message: 'If authorized as teacher, exam has been created.', type: 'success' });
      setModalOpen(false);
    } catch (e) {
      toast.pushToast({ title: 'Create failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <SectionTitle title="Exams & Results" subtitle="Create exams and record marks (best-effort via existing endpoints)" />
          <button
            className="btn btnPrimary"
            onClick={() => setModalOpen(true)}
            disabled={loading}
          >
            Create Exam
          </button>
        </div>

        <div style={{ marginTop: 14, color: 'var(--muted)', fontSize: 13 }}>
          Current backend does not include an admin-friendly listing of exams/marks. This UI provides creation as a best-effort.
        </div>
      </div>

      <Modal open={modalOpen} title="Create Exam" onClose={() => setModalOpen(false)}>
        <ExamForm courses={courses} onCancel={() => setModalOpen(false)} onSubmit={handleCreateExam} />
      </Modal>
    </AdminLayout>
  );
}

