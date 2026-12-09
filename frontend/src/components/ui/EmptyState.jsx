import React from 'react';
import { BORDER, COLORS, FONT } from './tokens';

/** A centred card for "nothing here yet" screens: icon, title, text, and an action below. */
const EmptyState = ({ icon: Icon, title, text, children }) => (
    <div style={{
        maxWidth: 500, margin: '4rem auto', textAlign: 'center',
        padding: '3rem 2rem', border: BORDER, background: COLORS.paper, fontFamily: FONT,
    }}>
        {Icon && <Icon size={48} aria-hidden="true" style={{ color: COLORS.blue, marginBottom: '1rem' }} />}
        <h2 style={{ margin: '0 0 0.75rem 0', fontSize: '1.4rem' }}>{title}</h2>
        {text && (
            <p style={{ color: COLORS.muted, margin: '0 0 1.5rem 0', fontSize: '1rem', lineHeight: 1.5 }}>{text}</p>
        )}
        {children}
    </div>
);

export default EmptyState;
