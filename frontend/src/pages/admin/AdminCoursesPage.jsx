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

function CourseForm({ initial, onSubmit, onCancel, teachers }) {
  const isEdit = Boolean(initial?._id);
  const [form, setForm] = useState(() =>
    initial
      ? {
          code: initial.code || '',
          title: initial.title || '',
          description: initial.description || '',
          creditHours: initial.creditHours ?? 3,
          teacherId: initial.teacherId?._id || initial.teacherId || '',
        }
      : { code: '', title: '', description: '', creditHours: 3, teacherId: '' }
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          ...form,
          creditHours: Number(form.creditHours),
          teacherId: form.teacherId ? String(form.teacherId) : undefined,
        });
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Course Code</label>
          <input className="input" value={form.code} onChange={(e) => setForm((s) => ({ ...s, code: e.target.value }))} disabled={isEdit} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Title</label>
          <input className="input" value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} />
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Credit Hours</label>
          <input
            className="input"
            type="number"
            value={form.creditHours}
            onChange={(e) => setForm((s) => ({ ...s, creditHours: e.target.value }))}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)' }}>Teacher</label>
          <select className="input" value={form.teacherId} onChange={(e) => setForm((s) => ({ ...s, teacherId: e.target.value }))}>
            <option value="">Unassigned</option>
            {teachers.map((t) => (
              <option key={t._id} value={t._id}>
                {t.userId?.firstName} {t.userId?.lastName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label style={{ fontSize: 13, color: 'var(--muted)' }}>Description</label>
        <textarea
          className="input"
          style={{ minHeight: 90, resize: 'vertical' }}
          value={form.description}
          onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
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

export default function AdminCoursesPage() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');

  const [teachers, setTeachers] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  async function fetchTeachers() {
    // Best-effort: list first page teachers for dropdown
    const res = await api.get('/api/teachers', { params: { limit: 100, page: 1 } }).catch(() => ({ data: { items: [] } }));
    setTeachers(res.data.items || []);
  }

  async function fetchData() {
    setLoading(true);
    try {
      const res = await api.get('/api/courses', { params: { page, limit, search } });
      setItems(res.data.items);
      setTotal(res.data.total);
    } catch (e) {
      toast.pushToast({ title: 'Load failed', message: e?.response?.data?.error?.message || e.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTeachers();
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  return (
    <AdminLayout>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Courses</div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>Manage course catalog</div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input
              className="input"
              style={{ width: 280 }}
              placeholder="Search by code or title"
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
              Add Course
            </button>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Title</th>
                <th>Teacher</th>
                <th>Credit</th>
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
                items.map((c) => (
                  <tr key={c._id}>
                    <td style={{ fontWeight: 800 }}>{c.code}</td>
                    <td>{c.title}</td>
                    <td>
                      {c.teacherId?.userId ? (
                        <span style={{ color: 'var(--muted)', fontSize: 12 }}>
                          {c.teacherId.userId.firstName} {c.teacherId.userId.lastName}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--muted)' }}>-</span>
                      )}
                    </td>
                    <td>{c.creditHours}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          className="btn"
                          onClick={() => {
                            setEdit(c);
                            setModalOpen(true);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btnDanger"
                          onClick={async () => {
                            if (!confirm('Delete this course?')) return;
                            try {
                              await api.delete(`/api/courses/${c._id}`);
                              toast.pushToast({ title: 'Deleted', message: 'Course removed', type: 'success' });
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
        title={edit ? 'Edit Course' : 'Add Course'}
        onClose={() => {
          setModalOpen(false);
          setEdit(null);
        }}
        footer={null}
      >
        <CourseForm
          initial={edit}
          teachers={teachers}
          onCancel={() => {
            setModalOpen(false);
            setEdit(null);
          }}
          onSubmit={async (payload) => {
            try {
              if (edit) {
                await api.put(`/api/courses/${edit._id}`, payload);
                toast.pushToast({ title: 'Updated', message: 'Course updated successfully', type: 'success' });
              } else {
                await api.post('/api/courses', payload);
                toast.pushToast({ title: 'Created', message: 'Course created successfully', type: 'success' });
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

