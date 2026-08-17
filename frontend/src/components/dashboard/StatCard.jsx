import React from 'react';

export const StatCard = ({ title, value, icon: Icon, color = 'emerald', subtitle, badgeText }) => {
  const colorStyles = {
    emerald: {
      bg: 'rgba(16, 185, 129, 0.12)',
      border: 'rgba(16, 185, 129, 0.3)',
      text: '#10b981',
      glow: '0 0 20px rgba(16, 185, 129, 0.15)',
    },
    amber: {
      bg: 'rgba(245, 158, 11, 0.12)',
      border: 'rgba(245, 158, 11, 0.3)',
      text: '#f59e0b',
      glow: '0 0 20px rgba(245, 158, 11, 0.15)',
    },
    rose: {
      bg: 'rgba(239, 68, 68, 0.12)',
      border: 'rgba(239, 68, 68, 0.3)',
      text: '#ef4444',
      glow: '0 0 20px rgba(239, 68, 68, 0.15)',
    },
    blue: {
      bg: 'rgba(56, 189, 248, 0.12)',
      border: 'rgba(56, 189, 248, 0.3)',
      text: '#38bdf8',
      glow: '0 0 20px rgba(56, 189, 248, 0.15)',
    },
  };

  const theme = colorStyles[color] || colorStyles.emerald;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '1.4rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background soft glow accent */}
      <div
        style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: theme.bg,
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {title}
        </span>
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: theme.bg,
            border: `1px solid ${theme.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: theme.text,
          }}
        >
          <Icon size={18} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem' }}>
        <div
          style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            fontFamily: 'var(--font-display)',
            lineHeight: 1,
            color: 'var(--text-main)',
            letterSpacing: '-0.03em',
          }}
        >
          {value}
        </div>
        {badgeText && (
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.15rem 0.5rem',
              borderRadius: '999px',
              background: theme.bg,
              color: theme.text,
              border: `1px solid ${theme.border}`,
            }}
          >
            {badgeText}
          </span>
        )}
      </div>

      {subtitle && (
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {subtitle}
        </div>
      )}
    </div>
  );
};
