import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import API_BASE from './config';
import { checkPasswordStrength, allPasswordRequirementsMet } from './utils/passwordValidation';
import AuthPageContainer from './components/AuthPageContainer';
import Alert from './components/Alert';
import SignUpFormFields from './components/auth/SignUpFormFields';

// Same rules as backend/routes/auth.py signup.
const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const USERNAME_RE = /^[a-zA-Z0-9_]+$/;
const MISSING_LABELS = { hasLength: '8 characters', hasUppercase: 'an uppercase letter', hasNumber: 'a number', hasSymbol: 'a symbol' };
const FIELD_ORDER = [['email', 'signup-email'], ['username', 'signup-username'], ['password', 'signup-password'], ['confirmPassword', 'signup-confirm']];

const validate = (formData, passwordStrength, touched, submitted) => {
    const show = (field) => submitted || touched[field];
    const errors = {};
    const email = formData.email.trim();
    if (show('email')) {
        if (!email) errors.email = 'Enter your email address';
        else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email, like you@example.com';
    }
    const username = formData.username.trim();
    if (show('username')) {
        if (!username) errors.username = 'Choose a username';
        else if (username.length < 3) errors.username = 'Use at least 3 characters';
        else if (!USERNAME_RE.test(username)) errors.username = 'Use only letters, numbers and underscores';
    }
    if (show('password')) {
        if (!formData.password) errors.password = 'Create a password';
        else if (!allPasswordRequirementsMet(passwordStrength)) {
            const missing = Object.keys(MISSING_LABELS).filter(k => !passwordStrength[k]).map(k => MISSING_LABELS[k]);
            errors.password = `Still needs ${missing.join(', ')}`;
        }
    }
    const { password, confirmPassword } = formData;
    if (confirmPassword && confirmPassword !== password &&
        (touched.confirmPassword || submitted || confirmPassword.length >= password.length)) {
        errors.confirmPassword = 'Passwords do not match';
    } else if (submitted && !confirmPassword) {
        errors.confirmPassword = 'Type the password again';
    }
    return errors;
};

const SignUpPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', username: '', password: '', confirmPassword: '' });
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(false);

    const passwordStrength = checkPasswordStrength(formData.password);
    const errors = validate(formData, passwordStrength, touched, submitted);
    const passwordsMatch = formData.confirmPassword !== '' && formData.confirmPassword === formData.password;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setServerError('');
    };

    // Only judge a field once the user has left it, and only if they typed something;
    // tabbing through empty fields should not paint the form red.
    const handleBlur = (e) => {
        const { name, value } = e.target;
        if (value) setTouched(prev => ({ ...prev, [name]: true }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError('');
        setSubmitted(true);
        const allErrors = validate(formData, passwordStrength, {}, true);
        const firstBad = FIELD_ORDER.find(([field]) => allErrors[field]);
        if (firstBad) {
            document.getElementById(firstBad[1])?.focus();
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email.trim(), username: formData.username.trim(), password: formData.password })
            });
            const data = await response.json().catch(() => ({}));
            if (response.ok) { alert('Account created successfully! You can now log in.'); navigate('/login'); }
            else { setServerError(data.error || 'Could not create the account. Please try again.'); }
        } catch (err) {
            setServerError('Network error. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthPageContainer title="Sign up" subtitle="Create your account" icon={UserPlus}>
            <div role="alert" aria-live="assertive"><Alert type="error" message={serverError} /></div>
            <SignUpFormFields
                formData={formData} handleChange={handleChange} handleBlur={handleBlur}
                errors={errors} showMissing={submitted || Boolean(touched.password)}
                passwordStrength={passwordStrength} passwordsMatch={passwordsMatch}
                loading={loading} handleSubmit={handleSubmit}
            />
        </AuthPageContainer>
    );
};

export default SignUpPage;
