import React from 'react';
import { colors } from './auth/authStyles';

/**
 * Page frame for sign-up, forgot password and reset password. Same background, card and
 * heading style as the login page, so moving between them feels like one flow.
 */
const AuthPageContainer = ({ title, subtitle, icon: Icon, children }) => (
  <div style={{
    minHeight: '100vh',
    background: `url(${import.meta.env.VITE_BG_URL || '/background.jpg'}) center/cover no-repeat fixed, linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    padding: 'max(20px, env(safe-area-inset-top, 0px)) 16px max(20px, env(safe-area-inset-bottom, 0px))',
    position: 'relative'
  }}>
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', pointerEvents: 'none' }} />
    <main style={{
      position: 'relative', zIndex: 1,
      background: 'rgba(255,255,255,0.97)', borderRadius: '24px',
      padding: 'clamp(28px, 6vw, 44px) clamp(20px, 6vw, 40px)',
      width: '100%', maxWidth: '440px', boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        {Icon && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '64px', height: '64px', borderRadius: '50%', marginBottom: '16px',
            background: 'linear-gradient(135deg, #dc3545 0%, #ffc107 100%)',
            boxShadow: '0 10px 30px rgba(220,53,69,0.3)'
          }}>
            <Icon size={30} color="white" aria-hidden="true" />
          </div>
        )}
        <h1 style={{
          color: colors.text, fontSize: '1.8rem', fontWeight: 900, margin: '0 0 8px',
          textTransform: 'uppercase', letterSpacing: '-1px'
        }}>
          {title}
        </h1>
        {subtitle && <p style={{ color: colors.muted, fontSize: '0.95rem', margin: 0 }}>{subtitle}</p>}
      </div>
      {children}
    </main>
  </div>
);

export default AuthPageContainer;
