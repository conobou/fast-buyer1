import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts = [], removeToast }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" id="toast-root">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type || 'info'}`}>
          {toast.type === 'success' && <CheckCircle size={20} className="text-cash" style={{ color: '#10b981' }} />}
          {toast.type === 'error' && <AlertCircle size={20} style={{ color: '#ef4444' }} />}
          {toast.type === 'info' && <Info size={20} style={{ color: '#3b82f6' }} />}
          
          <span style={{ flex: 1 }}>{toast.message}</span>
          
          <button 
            onClick={() => removeToast(toast.id)} 
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
