import React from 'react';
import { Lock, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import PasswordStrengthIndicator from '../PasswordStrengthIndicator';
import AuthField from './AuthField';
import { colors, primaryButtonStyle, linkStyle } from './authStyles';

// The submit button stays enabled: useResetPassword checks the rules on submit and the
// checklist and match line below show what is missing as the user types.
const ResetPasswordForm = ({ formData, handleChange, handleSubmit, loading, passwordStrength }) => {
    const mismatch = formData.confirmPassword !== '' && formData.confirmPassword !== formData.password &&
        formData.confirmPassword.length >= formData.password.length;
    const match = formData.confirmPassword !== '' && formData.confirmPassword === formData.password;
    return (
        <form onSubmit={handleSubmit}>
            <AuthField
                id="reset-password" label="New password" icon={Lock} type="password" revealable name="password"
                value={formData.password} onChange={handleChange} required
                placeholder="Create a new password" autoComplete="new-password"
            >
                <PasswordStrengthIndicator passwordStrength={passwordStrength} />
            </AuthField>

            <AuthField
                id="reset-confirm" label="Confirm password" icon={Lock} type="password" revealable name="confirmPassword"
                value={formData.confirmPassword} onChange={handleChange} required
                placeholder="Type the password again" autoComplete="new-password"
                error={mismatch ? 'Passwords do not match' : undefined}
            >
                {match && (
                    <div style={{ marginTop: '8px', color: colors.ok, fontSize: '0.85rem', fontWeight: 600 }}>
                        ✓ Passwords match
                    </div>
                )}
            </AuthField>

            <button type="submit" disabled={loading} aria-busy={loading}
                style={{ ...primaryButtonStyle, marginTop: '8px', opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}>
                {loading
                    ? <><Loader size={20} style={{ animation: 'spin 1s linear infinite' }} aria-hidden="true" />Resetting…</>
                    : 'Reset password'}
            </button>

            <p style={{ textAlign: 'center', margin: '24px 0 0' }}>
                <Link to="/login" style={linkStyle}>← Back to login</Link>
            </p>
        </form>
    );
};

export default ResetPasswordForm;
