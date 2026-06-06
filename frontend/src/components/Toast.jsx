import React, { createContext, useContext, useMemo, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function pushToast({ title, message, type = 'success', timeoutMs = 3500 }) {
    const id = `${Date.now()}_${Math.random().toString(16).slice(2)}`;
    setToasts((t) => [...t, { id, title, message, type }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, timeoutMs);
  }

  const api = useMemo(() => ({ pushToast }), []);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        style={{
          position: 'fixed',
          right: 16,
          bottom: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          zIndex: 50,
          width: 'min(380px, calc(100vw - 32px))',
        }}
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="card"
            style={{
              padding: 12,
              borderColor:
                t.type === 'success'
                  ? 'rgba(45,224,141,0.35)'
                  : t.type === 'error'
                    ? 'rgba(255,77,109,0.35)'
                    : 'rgba(124,92,255,0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div style={{ fontWeight: 800 }}>{t.title}</div>
              <button className="btn" style={{ padding: '6px 10px' }} onClick={() => setToasts((x) => x.filter((a) => a.id !== t.id))}>
                Close
              </button>
            </div>
            {t.message ? (
              <div style={{ marginTop: 6, color: 'var(--muted)', fontSize: 13 }}>{t.message}</div>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

