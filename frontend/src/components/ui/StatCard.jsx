import React from 'react';
import { BORDER, FONT, VARIANTS } from './tokens';

/**
 * A big number with a label. tone picks the colour set from VARIANTS (plain, accent,
 * danger, success…). Use danger only for numbers that need action, never for a zero.
 */
const StatCard = ({ value, label, tone = 'plain' }) => {
    const { bg, fg } = VARIANTS[tone] || VARIANTS.plain;
    return (
        <div style={{ border: BORDER, padding: '28px 32px', background: bg, color: fg, fontFamily: FONT }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1.1 }}>{value}</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginTop: 8 }}>
                {label}
            </div>
        </div>
    );
};

export default StatCard;
