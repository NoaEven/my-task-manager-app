import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

/**
 * Error or success message for the auth pages, in the same style as the login page's error box.
 *
 * @param {string} type - 'error' or 'success'
 * @param {string} message - The message to display
 */
const STYLES = {
  error: { background: 'rgba(220,53,69,0.08)', border: '1px solid rgba(220,53,69,0.35)', color: '#b02a37', Icon: AlertCircle },
  success: { background: 'rgba(40,167,69,0.08)', border: '1px solid rgba(40,167,69,0.35)', color: '#1e7e34', Icon: CheckCircle },
};

const Alert = ({ type = 'error', message }) => {
  if (!message) return null;
  const { Icon, ...look } = STYLES[type] || STYLES.error;
  return (
    <div style={{
      ...look, display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px 16px',
      borderRadius: '12px', marginBottom: '20px', fontWeight: 600, fontSize: '0.92rem',
      whiteSpace: 'pre-wrap', wordBreak: 'break-word'
    }}>
      <Icon size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};

export default Alert;
