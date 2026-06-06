import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';

export default function ProfilePanel() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    async function run() {
      const res = await api.get('/api/auth/me');
      setProfile(res.data);
    }
    run().catch(() => {});
  }, []);

  if (!profile) return <div className="card" style={{ padding: 16 }}>Loading profile...</div>;

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>Profile</div>
      <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>
        {profile.firstName} {profile.lastName}
      </div>
      <div style={{ color: 'var(--muted)', marginTop: 6, fontSize: 14 }}>{profile.email}</div>
      {profile.student ? (
        <div style={{ color: 'var(--muted)', marginTop: 10, fontSize: 14 }}>
          Student #: <b style={{ color: 'var(--text)' }}>{profile.student.studentNumber}</b>
        </div>
      ) : null}
    </div>
  );
}

