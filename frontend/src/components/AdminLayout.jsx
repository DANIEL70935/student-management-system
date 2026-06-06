import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { setAuthToken } from '../lib/api';

function Sidebar({ onNav }) {
  const navClass = ({ isActive }) =>
    isActive
      ? 'bg-white/10 border-white/20 text-white'
      : 'text-[rgba(231,238,252,0.85)] hover:bg-white/5';

  return (
    <aside
      style={{
        width: 260,
        padding: 16,
        position: 'sticky',
        top: 16,
        alignSelf: 'flex-start',
      }}
    >
      <div className="card" style={{ padding: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 16 }}>SMS Admin</div>
            <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 2 }}>Manage the system</div>
          </div>
          <Link to="/" className="btn" style={{ padding: '8px 10px' }}>
            Home
          </Link>
        </div>

        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <NavLink
            to="/admin/students"
            className="btn"
            style={({ isActive }) => ({
              display: 'block',
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(124,92,255,0.22)' : 'rgba(255,255,255,0.06)',
              borderColor: isActive ? 'rgba(124,92,255,0.55)' : 'rgba(255,255,255,0.12)',
            })}
            onClick={onNav}
          >
            Students
          </NavLink>

          <NavLink
            to="/admin/teachers"
            className="btn"
            style={({ isActive }) => ({
              display: 'block',
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(124,92,255,0.22)' : 'rgba(255,255,255,0.06)',
              borderColor: isActive ? 'rgba(124,92,255,0.55)' : 'rgba(255,255,255,0.12)',
            })}
            onClick={onNav}
          >
            Teachers
          </NavLink>

          <NavLink
            to="/admin/courses"
            className="btn"
            style={({ isActive }) => ({
              display: 'block',
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(124,92,255,0.22)' : 'rgba(255,255,255,0.06)',
              borderColor: isActive ? 'rgba(124,92,255,0.55)' : 'rgba(255,255,255,0.12)',
            })}
            onClick={onNav}
          >
            Courses
          </NavLink>

          <NavLink
            to="/admin/attendance"
            className="btn"
            style={({ isActive }) => ({
              display: 'block',
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(124,92,255,0.22)' : 'rgba(255,255,255,0.06)',
              borderColor: isActive ? 'rgba(124,92,255,0.55)' : 'rgba(255,255,255,0.12)',
            })}
            onClick={onNav}
          >
            Attendance
          </NavLink>

          <NavLink
            to="/admin/exams"

            style={({ isActive }) => ({
              display: 'block',
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(124,92,255,0.22)' : 'rgba(255,255,255,0.06)',
              borderColor: isActive ? 'rgba(124,92,255,0.55)' : 'rgba(255,255,255,0.12)',
            })}
            onClick={onNav}
          >
            Exams & Results
          </NavLink>

          <NavLink
            to="/admin/fees"
            className="btn"
            style={({ isActive }) => ({
              display: 'block',
              textAlign: 'left',
              padding: '10px 12px',
              borderRadius: 12,
              background: isActive ? 'rgba(124,92,255,0.22)' : 'rgba(255,255,255,0.06)',
              borderColor: isActive ? 'rgba(124,92,255,0.55)' : 'rgba(255,255,255,0.12)',
            })}
            onClick={onNav}
          >
            Fees
          </NavLink>
        </div>
      </div>
    </aside>
  );
}

export default function AdminLayout({ children }) {
  const { setToken, setRole } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="container" style={{ paddingTop: 18, paddingBottom: 40 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <Sidebar />
        <main style={{ flex: 1 }}>
          <div className="card" style={{ padding: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 18 }}>Admin Console</div>
                <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 2 }}>CRUD + dashboards with JWT RBAC</div>
              </div>
            <button
  className="btn"
  onClick={() => {
    localStorage.removeItem('token');
    setAuthToken(null);
    setToken(null);
    setRole(null);
    navigate('/login');
  }}
>
  Logout
</button>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

