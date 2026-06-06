import React, { useEffect, useState } from 'react';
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

function TeacherForm({ initial, onSubmit, onCancel }) {
  const isEdit = Boolean(initial?._id);
  const [form, setForm] = useState(() =>
    initial
      ? {
          firstName: initial.userId?.firstName || '',
          lastName: initial.userId?.lastName || '',
          email: initial.userId?.email || '',
          employeeNumber: initial.employeeNumber || '',
          department: initial.department || '',
          password: '',
        }
      : { firstName: '', lastName: '', email: '', employeeNumber: '', department: '', password: '' }
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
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
          <input className="input" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} disabled={isEdit} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Employee Number</label>
          <input className="input" value={form.employeeNumber} onChange={(e) => setForm((s) => ({ ...s, employeeNumber: e.target.value }))} />
        </div>
      </div>

      <div>
        <label style={{ fontSize: 13, color: 'var(--muted)' }}>Department</label>
        <input className="input" value={form.department} onChange={(e) => setForm((s) => ({ ...s, department: e.target.value }))} />
      </div>

      <div>
        <label style={{ fontSize: 13, color: 'var(--muted)' }}>{isEdit ? 'Password (not editable)' : 'Password'}</label>
        <input className="input" type="password" value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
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

export default function AdminTeachersPage() {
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
      const res = await api.get('/api/teachers', { params: { page, limit, search } });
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

  return (
    <AdminLayout>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Teachers</div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>Manage teacher accounts</div>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input
              className="input"
              style={{ width: 280 }}
              placeholder="Search by employee number"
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
              Add Teacher
            </button>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Teacher</th>
                <th>Employee #</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} style={{ color: 'var(--muted)' }}>
                    Loading...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ color: 'var(--muted)' }}>
                    No results
                  </td>
                </tr>
              ) : (
                items.map((t) => (
                  <tr key={t._id}>
                    <td>
                      <div style={{ fontWeight: 800 }}>{t.userId?.firstName} {t.userId?.lastName}</div>
                      <div style={{ color: 'var(--muted)', fontSize: 12 }}>{t.userId?.email}</div>
                    </td>
                    <td>{t.employeeNumber}</td>
                    <td>{t.department || '-'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          className="btn"
                          onClick={() => {
                            setEdit(t);
                            setModalOpen(true);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btnDanger"
                          onClick={async () => {
                            if (!confirm('Delete this teacher?')) return;
                            try {
                              await api.delete(`/api/teachers/${t._id}`);
                              toast.pushToast({ title: 'Deleted', message: 'Teacher removed', type: 'success' });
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
        title={edit ? 'Edit Teacher' : 'Add Teacher'}
        onClose={() => {
          setModalOpen(false);
          setEdit(null);
        }}
        footer={null}
      >
        <TeacherForm
          initial={edit}
          onCancel={() => {
            setModalOpen(false);
            setEdit(null);
          }}
          onSubmit={async (payload) => {
            try {
              if (edit) {
                await api.put(`/api/teachers/${edit._id}`, {
                  firstName: payload.firstName,
                  lastName: payload.lastName,
                  department: payload.department,
                  employeeNumber: payload.employeeNumber,
                });
                toast.pushToast({ title: 'Updated', message: 'Teacher updated successfully', type: 'success' });
              } else {
                await api.post('/api/teachers', {
                  email: payload.email,
                  password: payload.password || 'Temp123!',
                  firstName: payload.firstName,
                  lastName: payload.lastName,
                  employeeNumber: payload.employeeNumber,
                  department: payload.department,
                });
                toast.pushToast({ title: 'Created', message: 'Teacher created successfully', type: 'success' });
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

