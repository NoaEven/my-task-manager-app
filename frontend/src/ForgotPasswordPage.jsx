import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_BASE from './config';
import AuthPageContainer from './components/AuthPageContainer';
import Alert from './components/Alert';
import AuthField from './components/auth/AuthField';
import { primaryButtonStyle, linkStyle } from './components/auth/authStyles';
import { Mail, Loader } from 'lucide-react';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() })
      });

      // Don't assume JSON (404 pages / proxies often return HTML)
      const raw = await response.text();
      let data = {};
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        data = { error: raw || `Non-JSON response (status ${response.status})` };
      }

      if (response.ok) {
        // If in development mode and token is returned, show it
        if (data.token && data.reset_url) {
          setMessage(
            `${data.message}\n\nDevelopment Mode - Reset Link:\n${data.reset_url}\n\nToken: ${data.token}`
          );
        } else {
          setMessage(
            data.message ||
              'If that email is registered, you will receive a password reset link shortly. Please check your inbox and spam folder.'
          );
        }
      } else {
        setError(data.error || `Failed to send reset email (status ${response.status})`);
      }
    } catch (err) {
      console.error('Forgot password error:', err);
      setError(
        'Network/CORS error. Open DevTools → Console/Network and check the request details.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPageContainer title="Forgot Password" subtitle="Enter your email to receive a password reset link">
      <Alert type="error" message={error} />
      <Alert type="success" message={message} />

      <form onSubmit={handleSubmit}>
        <AuthField
          id="forgot-email" label="Email address" icon={Mail} type="email" name="email"
          value={email} onChange={(e) => setEmail(e.target.value)} required
          placeholder="you@example.com" autoComplete="email" inputMode="email"
          autoCapitalize="none" autoCorrect="off" spellCheck={false}
        />

        <button type="submit" disabled={loading} aria-busy={loading}
          style={{ ...primaryButtonStyle, marginTop: '8px', opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}>
          {loading
            ? <><Loader size={20} style={{ animation: 'spin 1s linear infinite' }} aria-hidden="true" />Sending…</>
            : 'Send reset link'}
        </button>

        <p style={{ textAlign: 'center', margin: '24px 0 0' }}>
          <Link to="/login" style={linkStyle}>← Back to login</Link>
        </p>
      </form>
    </AuthPageContainer>
  );
};

export default ForgotPasswordPage;
