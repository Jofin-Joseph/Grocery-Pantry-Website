import React from 'react';
import { PackageOpen, Sparkles, Plus } from 'lucide-react';

export const EmptyState = ({
  icon: Icon = PackageOpen,
  title = "Your pantry is empty",
  description = "Add your first item and start tracking what you have.",
  actionLabel = "Add Item",
  onAction,
  secondaryActionLabel = "Seed Sample Pantry",
  onSecondaryAction,
}) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={32} />
      </div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 700 }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
        {description}
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {onAction && (
          <button className="btn btn-primary" onClick={onAction}>
            <Plus size={16} />
            {actionLabel}
          </button>
        )}
        {onSecondaryAction && (
          <button className="btn btn-secondary" onClick={onSecondaryAction}>
            <Sparkles size={16} />
            {secondaryActionLabel}
          </button>
        )}
      </div>
    </div>
  );
};
