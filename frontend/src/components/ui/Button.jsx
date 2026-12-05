import React from 'react';
import { BORDER, FONT, VARIANTS } from './tokens';

/**
 * The app's one button.
 * - variant: primary | danger | accent | success | plain
 * - size: md | sm
 * - icon: a lucide icon component, shown before the label
 * - disabledReason: when set, the button is disabled and the reason is shown
 *   on hover and read by screen readers, so a disabled button never looks
 *   broken without saying why.
 */
const Button = ({
    variant = 'plain', size = 'md', icon: Icon, children,
    disabled, disabledReason, title, style, type = 'button', ...rest
}) => {
    const isDisabled = Boolean(disabled || disabledReason);
    const colors = VARIANTS[variant] || VARIANTS.plain;
    const pad = size === 'sm' ? '0.45rem 0.9rem' : '0.7rem 1.4rem';

    return (
        <button
            type={type}
            disabled={isDisabled}
            title={disabledReason || title}
            aria-disabled={isDisabled || undefined}
            style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                padding: pad, border: BORDER, fontFamily: FONT, fontWeight: 700,
                fontSize: size === 'sm' ? '0.8rem' : '0.95rem', textTransform: 'uppercase',
                letterSpacing: '0.5px', whiteSpace: 'nowrap',
                background: isDisabled ? '#fff' : colors.bg,
                color: isDisabled ? '#555' : colors.fg,
                borderStyle: isDisabled ? 'dashed' : 'solid',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                ...style,
            }}
            {...rest}
        >
            {Icon && <Icon size={size === 'sm' ? 14 : 16} aria-hidden="true" />}
            {children}
        </button>
    );
};

export default Button;
