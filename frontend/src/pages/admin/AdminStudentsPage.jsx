import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../../lib/api';
import AdminLayout from '../../components/AdminLayout.jsx';
import Modal from '../../components/Modal.jsx';
import { useToast } from '../../components/Toast.jsx';

function Pagination({ page, limit, total, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>
        Page {page} / {totalPages}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Prev
        </button>
        <button className="btn" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

function StudentForm({ initial, onSubmit, onCancel }) {
  const isEdit = Boolean(initial?._id);
  const [form, setForm] = useState(() =>
    initial
      ? {
          firstName: initial.userId?.firstName || '',
          lastName: initial.userId?.lastName || '',
          email: initial.userId?.email || '',
          studentNumber: initial.studentNumber || '',
          department: initial.department || '',
          enrollmentYear: initial.enrollmentYear || '',
          password: '',
        }
      : { firstName: '', lastName: '', email: '', studentNumber: '', department: '', enrollmentYear: '', password: '' }
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          ...form,
          enrollmentYear: form.enrollmentYear === '' ? undefined : Number(form.enrollmentYear),
        });
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>First name</label>
          <input className="input" value={form.firstName} onChange={(e) => setForm((s) => ({ ...s, firstName: e.target.value }))} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Last name</label>
          <input className="input" value={form.lastName} onChange={(e) => setForm((s) => ({ ...s, lastName: e.target.value }))} />
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Email</label>
          <input
            className="input"
            value={form.email}
            onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
            disabled={isEdit}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Student Number</label>
          <input
            className="input"
            value={form.studentNumber}
            onChange={(e) => setForm((s) => ({ ...s, studentNumber: e.target.value }))}
          />
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Department</label>
          <input className="input" value={form.department} onChange={(e) => setForm((s) => ({ ...s, department: e.target.value }))} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Enrollment Year</label>
          <input
            className="input"
            value={form.enrollmentYear}
            onChange={(e) => setForm((s) => ({ ...s, enrollmentYear: e.target.value }))}
          />
        </div>
      </div>

      <div>
        <label style={{ fontSize: 13, color: 'var(--muted)' }}>{isEdit ? 'Password (optional)' : 'Password'}</label>
        <input
          className="input"
          type="password"
          value={form.password}
          onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
          placeholder={isEdit ? 'Leave blank to keep current (not implemented)' : 'Enter password'}
        />
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btnPrimary">
          {isEdit ? 'Save' : 'Create'}
        </button>
      </div>
    </form>
  );
}

export default function AdminStudentsPage() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  async function fetchData() {
    setLoading(true);
    try {
      const res = await api.get('/api/students', { params: { page, limit, search } });
      setItems(res.data.items);
      setTotal(res.data.total);
    } catch (e) {
      toast.pushToast({ title: 'Load failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  const subtitle = useMemo(() => `Manage students • CRUD + search + pagination`, []);

  return (
    <AdminLayout>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Students</div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>{subtitle}</div>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input
              className="input"
              style={{ width: 280 }}
              placeholder="Search by student number"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
            <button
              className="btn btnPrimary"
              onClick={() => {
                setEdit(null);
                setModalOpen(true);
              }}
            >
              Add Student
            </button>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Number</th>
                <th>Department</th>
                <th>Enrollment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} style={{ color: 'var(--muted)' }}>
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ color: 'var(--muted)' }}>
                    No results
                  </td>
                </tr>
              ) : (
                items.map((s) => (
                  <tr key={s._id}>
                    <td>
                      <div style={{ fontWeight: 800 }}>{s.userId?.firstName} {s.userId?.lastName}</div>
                      <div style={{ color: 'var(--muted)', fontSize: 12 }}>{s.userId?.email}</div>
                    </td>
                    <td>{s.studentNumber}</td>
                    <td>{s.department || '-'}</td>
                    <td>{s.enrollmentYear || '-'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          className="btn"
                          onClick={() => {
                            setEdit(s);
                            setModalOpen(true);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btnDanger"
                          onClick={async () => {
                            if (!confirm('Delete this student?')) return;
                            try {
                              await api.delete(`/api/students/${s._id}`);
                              toast.pushToast({ title: 'Deleted', message: 'Student removed', type: 'success' });
                              fetchData();
                            } catch (e) {
                              toast.pushToast({ title: 'Delete failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
                            }
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <Pagination page={page} limit={limit} total={total} onPageChange={setPage} />
        </div>
      </div>

      <Modal
        open={modalOpen}
        title={edit ? 'Edit Student' : 'Add Student'}
        onClose={() => {
          setModalOpen(false);
          setEdit(null);
        }}
        footer={null}
      >
        <StudentForm
          initial={edit}
          onCancel={() => {
            setModalOpen(false);
            setEdit(null);
          }}
          onSubmit={async (payload) => {
            try {
              if (edit) {
                await api.put(`/api/students/${edit._id}`, {
                  firstName: payload.firstName,
                  lastName: payload.lastName,
                  department: payload.department,
                  enrollmentYear: payload.enrollmentYear,
                });
                toast.pushToast({ title: 'Updated', message: 'Student updated successfully', type: 'success' });
              } else {
                await api.post('/api/students', {
                  email: payload.email,
                  password: payload.password || 'Temp123! ',
                  firstName: payload.firstName,
                  lastName: payload.lastName,
                  studentNumber: payload.studentNumber,
                  department: payload.department,
                  enrollmentYear: payload.enrollmentYear,
                });
                toast.pushToast({ title: 'Created', message: 'Student created successfully', type: 'success' });
              }
              setModalOpen(false);
              setEdit(null);
              fetchData();
            } catch (e) {
              toast.pushToast({ title: 'Save failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
            }
          }}
        />
      </Modal>
    </AdminLayout>
  );
}

