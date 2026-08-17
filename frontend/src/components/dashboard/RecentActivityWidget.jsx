import React from 'react';
import { History, PlusCircle, MinusCircle, RefreshCw, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePantry } from '../../context/PantryContext';
import { formatQuantity } from '../../utils/formatters';

export const RecentActivityWidget = () => {
  const { activities } = usePantry();

  const getActionIcon = (type) => {
    switch (type) {
      case 'increase':
        return <PlusCircle size={15} color="var(--status-green)" />;
      case 'decrease':
        return <MinusCircle size={15} color="var(--status-red)" />;
      case 'created':
        return <PlusCircle size={15} color="var(--primary)" />;
      case 'deleted':
        return <Trash2 size={15} color="var(--status-red)" />;
      default:
        return <RefreshCw size={15} color="var(--text-muted)" />;
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <History size={18} color="var(--text-secondary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Recent Activity</h2>
        </div>

        <Link
          to="/activity"
          className="btn btn-ghost btn-sm"
          style={{ fontSize: '0.8rem', color: 'var(--primary)', padding: '0.3rem 0.6rem' }}
        >
          All Activity <ArrowRight size={14} />
        </Link>
      </div>

      {activities.length === 0 ? (
        <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          No inventory changes recorded yet. Adjust quantities to see history timeline!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {activities.slice(0, 5).map((log) => {
            const changeNum = parseFloat(log.change);
            const isPositive = changeNum > 0;

            return (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.65rem 0.85rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {getActionIcon(log.action_type)}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {log.item_name}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {log.relative_time}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                    {log.action_type === 'created' ? (
                      <span>Added with initial {formatQuantity(log.new_quantity)} {log.unit}</span>
                    ) : log.action_type === 'deleted' ? (
                      <span style={{ color: 'var(--status-red)' }}>Removed from pantry</span>
                    ) : (
                      <span>
                        Quantity changed from{' '}
                        <strong style={{ color: 'var(--text-muted)' }}>
                          {formatQuantity(log.previous_quantity)} {log.unit}
                        </strong>{' '}
                        →{' '}
                        <strong style={{ color: isPositive ? 'var(--status-green)' : 'var(--status-red)' }}>
                          {formatQuantity(log.new_quantity)} {log.unit}
                        </strong>
                      </span>
                    )}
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
