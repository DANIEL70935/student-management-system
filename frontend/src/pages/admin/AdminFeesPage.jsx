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

function FeeScheduleForm({ initial, students, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    initial
      ? { studentId: initial.studentId?._id || initial.studentId || '', totalDue: initial.totalDue ?? 0, description: initial.description ?? '', dueDate: (initial.dueDate || '').slice(0, 10) }
      : { studentId: students[0]?._id || '', totalDue: 0, description: '', dueDate: new Date().toISOString().slice(0, 10) }
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          studentId: form.studentId,
          totalDue: Number(form.totalDue),
          description: form.description || undefined,
          dueDate: form.dueDate || undefined,
        });
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Student</label>
          <select className="input" value={form.studentId} onChange={(e) => setForm((s) => ({ ...s, studentId: e.target.value }))}>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.userId?.firstName} {s.userId?.lastName}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Total Due</label>
          <input className="input" type="number" value={form.totalDue} onChange={(e) => setForm((s) => ({ ...s, totalDue: e.target.value }))} />
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Due Date</label>
          <input className="input" type="date" value={form.dueDate} onChange={(e) => setForm((s) => ({ ...s, dueDate: e.target.value }))} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Description</label>
          <input className="input" value={form.description} onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btnPrimary">
          Create Schedule
        </button>
      </div>
    </form>
  );
}

function FeePaymentForm({ students, onSubmit, onCancel }) {
  const [form, setForm] = useState({ studentId: students[0]?._id || '', feeScheduleId: '', amount: 0, reference: '' });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          studentId: form.studentId,
          feeScheduleId: form.feeScheduleId,
          amount: Number(form.amount),
          reference: form.reference || undefined,
        });
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Student</label>
          <select className="input" value={form.studentId} onChange={(e) => setForm((s) => ({ ...s, studentId: e.target.value }))}>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.userId?.firstName} {s.userId?.lastName}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Amount</label>
          <input className="input" type="number" value={form.amount} onChange={(e) => setForm((s) => ({ ...s, amount: e.target.value }))} />
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Fee Schedule ID</label>
          <input className="input" value={form.feeScheduleId} onChange={(e) => setForm((s) => ({ ...s, feeScheduleId: e.target.value }))} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Reference</label>
          <input className="input" value={form.reference} onChange={(e) => setForm((s) => ({ ...s, reference: e.target.value }))} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btnPrimary">
          Record Payment
        </button>
      </div>
    </form>
  );
}

export default function AdminFeesPage() {
  const toast = useToast();
  const [students, setStudents] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('schedule');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function run() {
      const res = await api.get('/api/students', { params: { page: 1, limit: 100 } }).catch(() => ({ data: { items: [] } }));
      setStudents(res.data.items || []);
    }
    run();
  }, []);

  async function createSchedule(payload) {
    setLoading(true);
    try {
      await api.post('/api/fees/schedules', payload);
      toast.pushToast({ title: 'Schedule created', message: 'Fee schedule created successfully.', type: 'success' });
      setModalOpen(false);
    } catch (e) {
      toast.pushToast({ title: 'Failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  async function recordPayment(payload) {
    setLoading(true);
    try {
      await api.post('/api/fees/payments', payload);
      toast.pushToast({ title: 'Payment recorded', message: 'Fee payment recorded successfully.', type: 'success' });
      setModalOpen(false);
    } catch (e) {
      toast.pushToast({ title: 'Failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <SectionTitle title="Fee Management" subtitle="Create fee schedules and record payments" />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              className="btn btnPrimary"
              disabled={loading}
              onClick={() => {
                setModalMode('schedule');
                setModalOpen(true);
              }}
            >
              Add Schedule
            </button>
            <button
              className="btn"
              disabled={loading}
              onClick={() => {
                setModalMode('payment');
                setModalOpen(true);
              }}
            >
              Record Payment
            </button>
          </div>
        </div>

        <div style={{ marginTop: 14, color: 'var(--muted)', fontSize: 13 }}>
          Backend currently does not expose admin listing of schedules/payments. Use forms below to manage.
        </div>
      </div>

      <Modal
        open={modalOpen}
        title={modalMode === 'schedule' ? 'Create Fee Schedule' : 'Record Fee Payment'}
        onClose={() => setModalOpen(false)}
      >
        {modalMode === 'schedule' ? (
          <FeeScheduleForm students={students} onCancel={() => setModalOpen(false)} onSubmit={createSchedule} />
        ) : (
          <FeePaymentForm students={students} onCancel={() => setModalOpen(false)} onSubmit={recordPayment} />
        )}
      </Modal>
    </AdminLayout>
  );
}

