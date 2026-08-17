import React, { useState } from 'react';
import { usePantry } from '../context/PantryContext';
import { 
  History, 
  PlusCircle, 
  MinusCircle, 
  RefreshCw, 
  Trash2, 
  Clock, 
  Filter,
  Package
} from 'lucide-react';
import { formatQuantity } from '../utils/formatters';

export const ActivityPage = () => {
  const { activities, loading } = usePantry();
  const [filterAction, setFilterAction] = useState('All');

  const filteredActivities = activities.filter((log) => {
    if (filterAction === 'All') return true;
    return log.action_type.toLowerCase() === filterAction.toLowerCase();
  });

  const getActionBadge = (type) => {
    switch (type) {
      case 'increase':
        return { label: 'Quantity Increased', bg: 'var(--status-green-bg)', color: 'var(--status-green)', icon: PlusCircle };
      case 'decrease':
        return { label: 'Quantity Decreased', bg: 'var(--status-red-bg)', color: 'var(--status-red)', icon: MinusCircle };
      case 'created':
        return { label: 'Item Created', bg: 'rgba(56, 189, 248, 0.12)', color: 'var(--status-blue)', icon: Package };
      case 'deleted':
        return { label: 'Item Deleted', bg: 'var(--status-red-bg)', color: 'var(--status-red)', icon: Trash2 };
      default:
        return { label: 'Updated', bg: 'rgba(255, 255, 255, 0.08)', color: 'var(--text-secondary)', icon: RefreshCw };
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.25rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <History size={20} />
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Activity History
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Comprehensive audit timeline tracking all pantry inventory additions, updates, and quantity adjustments.
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {['All', 'increase', 'decrease', 'created', 'deleted'].map((act) => (
            <button
              key={act}
              onClick={() => setFilterAction(act)}
              className={`btn btn-sm ${filterAction === act ? 'btn-primary' : 'btn-secondary'}`}
              style={{ textTransform: 'capitalize', fontSize: '0.8rem' }}
            >
              {act === 'All' ? 'All Activities' : act}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Timeline List */}
      {activities.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Clock size={32} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            No Activity Recorded Yet
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '0.925rem' }}>
            When you add items or adjust quantities (+ / −) in your pantry, a chronological audit log will automatically appear here.
          </p>
        </div>
      ) : filteredActivities.length === 0 ? (
        <div className="empty-state">
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>No matching activity logs</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Try selecting a different action filter.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', position: 'relative' }}>
          {filteredActivities.map((log, index) => {
            const badge = getActionBadge(log.action_type);
            const Icon = badge.icon;
            const changeNum = parseFloat(log.change);
            const isPositive = changeNum > 0;

            return (
              <div
                key={log.id}
                className="glass-panel"
                style={{
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {/* Action Icon Badge */}
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: badge.bg,
                    color: badge.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>

                {/* Event Description */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {log.item_name}
                    </span>
                    <span
                      style={{
                        fontSize: '0.725rem',
                        fontWeight: 700,
                        padding: '0.15rem 0.5rem',
                        borderRadius: '999px',
                        background: badge.bg,
                        color: badge.color,
                      }}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {log.action_type === 'created' ? (
                      <span>
                        Added to pantry with initial stock of{' '}
                        <strong style={{ color: 'var(--text-main)' }}>
                          {formatQuantity(log.new_quantity)} {log.unit}
                        </strong>
                      </span>
                    ) : log.action_type === 'deleted' ? (
                      <span style={{ color: 'var(--status-red)' }}>
                        Removed from pantry (previously had {formatQuantity(log.previous_quantity)} {log.unit})
                      </span>
                    ) : (
                      <span>
                        Quantity adjusted from{' '}
                        <strong style={{ color: 'var(--text-muted)' }}>
                          {formatQuantity(log.previous_quantity)} {log.unit}
                        </strong>{' '}
                        →{' '}
                        <strong style={{ color: isPositive ? 'var(--status-green)' : 'var(--status-red)' }}>
                          {formatQuantity(log.new_quantity)} {log.unit}
                        </strong>{' '}
                        <span style={{ color: isPositive ? 'var(--status-green)' : 'var(--status-red)', fontWeight: 600 }}>
                          ({isPositive ? `+${formatQuantity(log.change)}` : formatQuantity(log.change)} {log.unit})
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Relative Timestamp */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={13} />
                    <span>{log.relative_time}</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255, 255, 255, 0.25)', marginTop: '0.2rem' }}>
                    {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
