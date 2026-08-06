import React from 'react';
import { useToast } from '../context/ToastContext';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} className="toast-icon-success" style={{ color: '#10B981' }} />;
      case 'error':
        return <AlertCircle size={20} className="toast-icon-error" style={{ color: '#EF4444' }} />;
      case 'warning':
        return <AlertTriangle size={20} className="toast-icon-warning" style={{ color: '#F59E0B' }} />;
      default:
        return <Info size={20} className="toast-icon-info" style={{ color: '#3B82F6' }} />;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      maxWidth: '380px',
      width: '100%'
    }}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="glass-panel"
          style={{
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            background: 'rgba(15, 23, 42, 0.85)',
            borderLeft: `4px solid ${
              toast.type === 'success' ? '#10B981' :
              toast.type === 'error' ? '#EF4444' :
              toast.type === 'warning' ? '#F59E0B' : '#3B82F6'
            }`,
            boxShadow: '0 12px 36px rgba(0,0,0,0.4)',
            animation: 'fadeIn 0.3s ease forwards'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {getIcon(toast.type)}
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toast.message}</span>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94A3B8',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px'
            }}
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
