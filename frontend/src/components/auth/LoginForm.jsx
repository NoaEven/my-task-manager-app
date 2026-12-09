import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff } from 'lucide-react';
import { inputStyle, iconStyle, focusStyle, blurStyle } from './authStyles';

const LoginForm = ({ username, password, onUsernameChange, onPasswordChange }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#333', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Username
                </label>
                <div style={{ position: 'relative' }}>
                    <User size={20} style={iconStyle} />
                    <input
                        type="text" value={username} onChange={(e) => onUsernameChange(e.target.value)}
                        required placeholder="Enter username" style={inputStyle}
                        autoCapitalize="none" autoCorrect="off" spellCheck={false}
                        onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                        onBlur={(e) => Object.assign(e.target.style, blurStyle)}
                    />
                </div>
            </div>

            <div style={{ marginBottom: '30px' }}>
                <label style={{ display: 'block', color: '#333', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Password
                </label>
                <div style={{ position: 'relative' }}>
                    <Lock size={20} style={iconStyle} />
                    <input
                        type={showPassword ? 'text' : 'password'} value={password}
                        onChange={(e) => onPasswordChange(e.target.value)} required
                        placeholder="Enter password"
                        style={{ ...inputStyle, padding: '14px 48px 14px 48px' }}
                        onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                        onBlur={(e) => Object.assign(e.target.style, blurStyle)}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                        style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: '5px', color: '#999' }}>
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
            </div>
        </>
    );
};

export default LoginForm;
