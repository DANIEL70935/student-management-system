import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';

function Card({ title, value }) {
  return (
    <div className="card" style={{ padding: 16, minWidth: 220, flex: 1 }}>
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>{title}</div>
      <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{value ?? '-'}</div>
    </div>
  );
}

function MiniBar({ label, value, max }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div style={{ flex: 1, minWidth: 220 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: 12 }}>
        <div>{label}</div>
        <div>{value}</div>
      </div>
      <div style={{ marginTop: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 999, height: 10, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: 'rgba(124,92,255,0.55)' }} />
      </div>
    </div>
  );
}

export default function AdminCharts() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function run() {
      const [students, teachers, courses] = await Promise.all([
        api.get('/api/students?limit=100').catch(() => ({ data: { items: [] } })),
        api.get('/api/teachers?limit=100').catch(() => ({ data: { items: [] } })),
        api.get('/api/courses?limit=100').catch(() => ({ data: { items: [] } })),
      ]);

      const s = {
        students: students.data.items.length,
        teachers: teachers.data.items.length,
        courses: courses.data.items.length,
      };
      setStats(s);
    }
    run();
  }, []);

  if (!stats) return null;

  const max = Math.max(stats.students, stats.teachers, stats.courses);

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ fontWeight: 900, fontSize: 16 }}>Dashboard</div>
      <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>System statistics (from REST listings)</div>

      <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
        <Card title="Students" value={stats.students} />
        <Card title="Teachers" value={stats.teachers} />
        <Card title="Courses" value={stats.courses} />
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
        <MiniBar label="Students" value={stats.students} max={max} />
        <MiniBar label="Teachers" value={stats.teachers} max={max} />
        <MiniBar label="Courses" value={stats.courses} max={max} />
      </div>
    </div>
  );
}

