import React from 'react';

export const StatusFilter = ({ activeStatus, onSelectStatus, counts = {} }) => {
  const options = [
    { value: 'All', label: 'All Items', count: counts.total_items },
    { value: 'well_stocked', label: 'Well Stocked', color: 'green', count: counts.well_stocked },
    { value: 'low_stock', label: 'Running Low', color: 'yellow', count: counts.running_low },
    { value: 'empty', label: 'Empty', color: 'red', count: counts.empty },
  ];

  return (
    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
      {options.map((opt) => {
        const isActive = activeStatus.toLowerCase() === opt.value.toLowerCase();
        return (
          <button
            key={opt.value}
            onClick={() => onSelectStatus(opt.value)}
            className="btn btn-sm"
            style={{
              borderRadius: 'var(--radius-md)',
              background: isActive ? 'var(--bg-surface-hover)' : 'var(--bg-surface)',
              border: isActive ? '1px solid var(--primary)' : '1px solid var(--border-subtle)',
              color: isActive ? 'var(--text-main)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.825rem',
              fontWeight: 600,
            }}
          >
            {opt.color && (
              <span 
                style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  background: opt.color === 'green' ? 'var(--status-green)' : opt.color === 'yellow' ? 'var(--status-yellow)' : 'var(--status-red)' 
                }} 
              />
            )}
            <span>{opt.label}</span>
            {opt.count !== undefined && (
              <span
                style={{
                  fontSize: '0.725rem',
                  padding: '0.1rem 0.4rem',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'var(--text-muted)',
                }}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
