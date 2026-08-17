import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="glass-panel" style={{ padding: '1.25rem', height: '220px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="skeleton" style={{ width: '80px', height: '22px' }}></div>
        <div className="skeleton" style={{ width: '90px', height: '22px', borderRadius: '999px' }}></div>
      </div>
      <div className="skeleton" style={{ width: '60%', height: '24px', margin: '0.5rem 0' }}></div>
      <div className="skeleton" style={{ width: '100%', height: '42px', borderRadius: '12px' }}></div>
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="skeleton" style={{ width: '90px', height: '16px' }}></div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <div className="skeleton" style={{ width: '28px', height: '28px', borderRadius: '6px' }}></div>
          <div className="skeleton" style={{ width: '28px', height: '28px', borderRadius: '6px' }}></div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div className="inventory-grid">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};
