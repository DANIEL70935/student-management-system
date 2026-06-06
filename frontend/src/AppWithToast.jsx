import React from 'react';
import App from './App.jsx';
import { ToastProvider } from './components/Toast.jsx';

export default function AppWithToast() {
  return (
    <ToastProvider>
      <App />
    </ToastProvider>
  );
}

