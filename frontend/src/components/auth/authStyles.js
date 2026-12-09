// Shared look for every auth screen (login, sign-up, forgot / reset password), so the pages
// stay one design. Values match the login page.

export const colors = {
    text: '#1a1a1a',
    muted: '#5f5f5f',
    border: '#e0e0e0',
    fieldBg: '#f5f5f5',
    focus: '#ffc107',
    error: '#c82333',
    ok: '#1e7e34',
    link: '#0066cc',
};

export const labelStyle = {
    display: 'block', color: '#333', fontSize: '0.9rem', fontWeight: 600,
    marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px',
};

export const inputStyle = {
    width: '100%', padding: '14px 16px 14px 48px', background: colors.fieldBg,
    border: `2px solid ${colors.border}`, borderRadius: '12px', color: colors.text,
    fontSize: '1rem', fontFamily: 'inherit', outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease', boxSizing: 'border-box',
};

export const iconStyle = {
    position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
    color: '#999', pointerEvents: 'none',
};

export const focusStyle = { borderColor: colors.focus, boxShadow: '0 0 0 3px rgba(255, 193, 7, 0.2)' };
export const blurStyle = { borderColor: colors.border, boxShadow: 'none' };

export const primaryButtonStyle = {
    width: '100%', padding: '16px',
    background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
    border: 'none', borderRadius: '12px', color: 'white', fontSize: '1.05rem', fontWeight: 700,
    fontFamily: 'inherit', cursor: 'pointer', transition: 'opacity 0.2s ease',
    boxShadow: '0 10px 30px rgba(220, 53, 69, 0.3)', display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: '10px', textTransform: 'uppercase', letterSpacing: '1px',
};

export const linkStyle = { color: colors.link, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' };
