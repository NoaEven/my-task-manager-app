import React from 'react';
import { Mail, User, Lock, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import PasswordStrengthIndicator from '../PasswordStrengthIndicator';
import AuthField from './AuthField';
import { colors, primaryButtonStyle, linkStyle } from './authStyles';

const SignUpFormFields = ({
    formData, handleChange, handleBlur, errors, showMissing, passwordStrength,
    passwordsMatch, loading, handleSubmit
}) => (
    <form onSubmit={handleSubmit} noValidate>
        <AuthField
            id="signup-email" label="Email" icon={Mail} type="email" name="email"
            value={formData.email} onChange={handleChange} onBlur={handleBlur}
            placeholder="you@example.com" autoComplete="email" inputMode="email"
            autoCapitalize="none" autoCorrect="off" spellCheck={false}
            error={errors.email}
        />

        <AuthField
            id="signup-username" label="Username" icon={User} name="username"
            value={formData.username} onChange={handleChange} onBlur={handleBlur}
            placeholder="Choose a username" autoComplete="username"
            autoCapitalize="none" autoCorrect="off" spellCheck={false}
            hint="Letters, numbers and underscores, at least 3 characters"
            error={errors.username}
        />

        <AuthField
            id="signup-password" label="Password" icon={Lock} type="password" revealable name="password"
            value={formData.password} onChange={handleChange} onBlur={handleBlur}
            placeholder="Create a password" autoComplete="new-password"
            error={errors.password}
        >
            <PasswordStrengthIndicator passwordStrength={passwordStrength} showMissing={showMissing} />
        </AuthField>

        <AuthField
            id="signup-confirm" label="Confirm password" icon={Lock} type="password" revealable name="confirmPassword"
            value={formData.confirmPassword} onChange={handleChange} onBlur={handleBlur}
            placeholder="Type the password again" autoComplete="new-password"
            error={errors.confirmPassword}
        >
            {passwordsMatch && (
                <div style={{ marginTop: '8px', color: colors.ok, fontSize: '0.85rem', fontWeight: 600 }}>
                    ✓ Passwords match
                </div>
            )}
        </AuthField>

        <button
            type="submit" disabled={loading} aria-busy={loading}
            style={{ ...primaryButtonStyle, marginTop: '8px', opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}
        >
            {loading
                ? <><Loader size={20} style={{ animation: 'spin 1s linear infinite' }} aria-hidden="true" />Creating account…</>
                : 'Create account'}
        </button>

        <p style={{ textAlign: 'center', margin: '24px 0 0', fontSize: '0.9rem', color: colors.muted }}>
            Already have an account? <Link to="/login" style={linkStyle}>Log in</Link>
        </p>
    </form>
);

export default SignUpFormFields;
