import React from 'react';
import confetti from 'canvas-confetti';
import { HeartPulse, CheckCircle2, AlertTriangle, AlertOctagon, Sparkles } from 'lucide-react';

export const PantryHealthWidget = ({ stats }) => {
  const { total_items = 0, well_stocked = 0, running_low = 0, empty = 0, health_score = 100, rating = 'Pantry Ready' } = stats;

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (health_score / 100) * circumference;

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const handleCelebrate = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#10b981', '#34d399', '#3b82f6', '#f59e0b'],
    });
  };

  const scoreColor = getScoreColor(health_score);

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <HeartPulse size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Pantry Health</h2>
        </div>
        {health_score >= 85 && (
          <button
            onClick={handleCelebrate}
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--primary)', padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
            title="Celebrate high pantry health!"
          >
            <Sparkles size={13} />
            Celebrate
          </button>
        )}
      </div>

      {/* Circular Gauge and Rating */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '0.5rem 0' }}>
        {/* SVG Circle Gauge */}
        <div style={{ position: 'relative', width: '136px', height: '136px' }}>
          <svg width="136" height="136" viewBox="0 0 136 136" style={{ transform: 'rotate(-90deg)' }}>
            {/* Background Circle */}
            <circle
              cx="68"
              cy="68"
              r={radius}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Animated Score Progress Arc */}
            <circle
              cx="68"
              cy="68"
              r={radius}
              stroke={scoreColor}
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              style={{
                transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.4s ease',
              }}
            />
          </svg>

          {/* Centered Score Inside Ring */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: '2.1rem',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                color: scoreColor,
                lineHeight: 1,
              }}
            >
              {health_score}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              OUT OF 100
            </span>
          </div>
        </div>

        {/* Rating text */}
        <div>
          <div
            style={{
              fontSize: '1.35rem',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              color: scoreColor,
              marginBottom: '0.25rem',
            }}
          >
            {rating}
          </div>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', maxWidth: '160px', lineHeight: 1.4 }}>
            {health_score >= 80
              ? 'Your pantry is sufficiently stocked and ready.'
              : health_score >= 50
              ? 'A few essentials are running low.'
              : 'Immediate replenishment recommended.'}
          </p>
        </div>
      </div>

      {/* Breakdown Details */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.5rem',
          background: '#0d131f',
          padding: '0.85rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--status-green)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
            <CheckCircle2 size={12} /> Stocked
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>{well_stocked}</div>
        </div>

        <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-subtle)', borderRight: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--status-yellow)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
            <AlertTriangle size={12} /> Low
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>{running_low}</div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--status-red)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
            <AlertOctagon size={12} /> Empty
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>{empty}</div>
        </div>
      </div>

      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        Total tracked: <strong>{total_items} items</strong>
      </div>
    </div>
  );
};
