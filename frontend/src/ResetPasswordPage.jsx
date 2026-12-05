import React from 'react';
import { Link } from 'react-router-dom';
import useResetPassword from './hooks/useResetPassword';
import AuthPageContainer from './components/AuthPageContainer';
import Alert from './components/Alert';
import ResetPasswordForm from './components/auth/ResetPasswordForm';
import { primaryButtonStyle } from './components/auth/authStyles';

const ResetPasswordPage = () => {
    const {
        formData, error, success, loading, verifying, tokenValid, username,
        passwordStrength, handleChange, handleSubmit
    } = useResetPassword();

    if (verifying) {
        return <AuthPageContainer title="Reset password" subtitle="Checking your reset link…" />;
    }

    if (!tokenValid) {
        return (
            <AuthPageContainer title="Link not valid" subtitle={error}>
                <Link to="/forgot-password" style={{ ...primaryButtonStyle, textDecoration: 'none' }}>Request a new link</Link>
            </AuthPageContainer>
        );
    }

    if (success) {
        return (
            <AuthPageContainer title="Password reset" subtitle="Your password has been changed. Taking you to login…" />
        );
    }

    return (
        <AuthPageContainer title="Reset Password" subtitle={`Hi ${username}, choose a new password`}>
            <Alert type="error" message={error} />
            <ResetPasswordForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                loading={loading}
                passwordStrength={passwordStrength}
            />
        </AuthPageContainer>
    );
};

export default ResetPasswordPage;
