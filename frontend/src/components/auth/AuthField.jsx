import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { colors, labelStyle, inputStyle, iconStyle, focusStyle, blurStyle } from './authStyles';

/**
 * One labelled input for the auth screens: optional leading icon, optional show/hide toggle
 * for passwords, a hint line and an error line. The input always fills the card width.
 */
const AuthField = ({
    id, label, icon: Icon, type = 'text', revealable = false,
    hint, error, children, onBlur, style, ...inputProps
}) => {
    const [visible, setVisible] = useState(false);
    const [focused, setFocused] = useState(false);
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const extraId = children ? `${id}-extra` : undefined;
    const describedBy = [errorId, hintId, extraId].filter(Boolean).join(' ') || undefined;

    const borderState = error
        ? { borderColor: colors.error, boxShadow: focused ? '0 0 0 3px rgba(200, 35, 51, 0.15)' : 'none' }
        : (focused ? focusStyle : blurStyle);

    return (
        <div style={{ marginBottom: '20px' }}>
            <label htmlFor={id} style={labelStyle}>{label}</label>
            <div style={{ position: 'relative' }}>
                {Icon && <Icon size={20} style={iconStyle} aria-hidden="true" />}
                <input
                    id={id}
                    type={revealable && visible ? 'text' : type}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => { setFocused(false); onBlur?.(e); }}
                    style={{
                        ...inputStyle,
                        paddingLeft: Icon ? '48px' : '16px',
                        paddingRight: revealable ? '52px' : '16px',
                        ...borderState,
                        ...style,
                    }}
                    {...inputProps}
                />
                {revealable && (
                    <button
                        type="button"
                        onClick={() => setVisible(v => !v)}
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        aria-pressed={visible}
                        title={visible ? 'Hide password' : 'Show password'}
                        style={{
                            position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)',
                            width: '40px', height: '40px', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', background: 'none', border: 'none',
                            borderRadius: '8px', cursor: 'pointer', color: '#777', padding: 0,
                        }}
                    >
                        {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                )}
            </div>
            {error && (
                <div id={errorId} style={{
                    display: 'flex', alignItems: 'flex-start', gap: '6px', marginTop: '8px',
                    color: colors.error, fontSize: '0.85rem', fontWeight: 600,
                }}>
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '1px' }} aria-hidden="true" />
                    <span>{error}</span>
                </div>
            )}
            {hint && (
                <div id={hintId} style={{ marginTop: '6px', color: colors.muted, fontSize: '0.82rem' }}>
                    {hint}
                </div>
            )}
            {children && <div id={extraId}>{children}</div>}
        </div>
    );
};

export default AuthField;
