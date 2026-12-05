import React from 'react';
import { Check } from 'lucide-react';
import { colors } from './auth/authStyles';

const REQUIREMENTS = [
  { key: 'hasLength', label: 'At least 8 characters' },
  { key: 'hasUppercase', label: 'One uppercase letter' },
  { key: 'hasNumber', label: 'One number' },
  { key: 'hasSymbol', label: 'One symbol (!@#…)' }
];

/**
 * Live password checklist. Each rule turns green with a filled tick as soon as it is met.
 * After a failed submit (`showMissing`), rules still missing turn red so the user sees why.
 * Rules mirror backend/auth_utils.py validate_password.
 */
const PasswordStrengthIndicator = ({ passwordStrength, showMissing = false, id }) => (
  <ul id={id} aria-label="Password requirements" style={{
    listStyle: 'none', margin: '10px 0 0', padding: 0,
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '6px 12px'
  }}>
    {REQUIREMENTS.map(({ key, label }) => {
      const met = Boolean(passwordStrength[key]);
      const color = met ? colors.ok : (showMissing ? colors.error : colors.muted);
      return (
        <li key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px', color, fontSize: '0.85rem', fontWeight: met ? 600 : 400, transition: 'color 0.15s ease' }}>
          <span aria-hidden="true" style={{
            width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            background: met ? colors.ok : 'transparent',
            border: met ? 'none' : `1.5px solid ${color}`, transition: 'background 0.15s ease'
          }}>
            {met ? <Check size={12} color="white" strokeWidth={3} /> : null}
          </span>
          <span>{label}<span style={visuallyHidden}>{met ? ' (done)' : ' (missing)'}</span></span>
        </li>
      );
    })}
  </ul>
);

const visuallyHidden = {
  position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px',
  overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0
};

export default PasswordStrengthIndicator;
