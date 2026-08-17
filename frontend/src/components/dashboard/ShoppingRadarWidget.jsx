import React, { useState } from 'react';
import { Radar, ArrowRight, ShoppingCart, Check, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePantry } from '../../context/PantryContext';
import { formatQuantity } from '../../utils/formatters';

export const ShoppingRadarWidget = ({ onOpenShoppingList }) => {
  const { lowStockItems, addToast } = usePantry();
  const [copied, setCopied] = useState(false);

  const handleCopyList = (e) => {
    e.preventDefault();
    if (!lowStockItems.length) return;

    const listText = lowStockItems
      .map(
        (item) =>
          `• ${item.name} — Current: ${formatQuantity(item.quantity)} ${item.unit} (Threshold: ${formatQuantity(item.threshold)} ${item.unit}) [${item.status === 'empty' ? 'EMPTY' : 'LOW'}]`
      )
      .join('\n');

    const header = `🛒 ZWAT PANTRY SHOPPING LIST (${new Date().toLocaleDateString()})\n----------------------------------------\n`;
    navigator.clipboard.writeText(header + listText);
    setCopied(true);
    addToast('Shopping list copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'var(--status-red-bg)',
              color: 'var(--status-red)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Radar size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Shopping Radar</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Auto-detected low stock & empty supplies
            </span>
          </div>
        </div>

        <Link
          to="/shopping-radar"
          className="btn btn-ghost btn-sm"
          style={{ fontSize: '0.8rem', color: 'var(--primary)', padding: '0.3rem 0.6rem' }}
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>

      {/* Items List / Empty State */}
      {lowStockItems.length === 0 ? (
        <div
          style={{
            padding: '2rem 1rem',
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 'var(--radius-md)',
            border: '1px dashed var(--border-subtle)',
          }}
        >
          <span style={{ fontSize: '1.75rem', display: 'block', marginBottom: '0.5rem' }}>🎉</span>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--status-green)' }}>
            All Stock Levels Optimal!
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            No items are currently below their threshold.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {lowStockItems.slice(0, 4).map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 0.9rem',
                background: '#0d131f',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: item.status === 'empty' ? 'var(--status-red)' : 'var(--status-yellow)',
                  }}
                />
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Threshold: {formatQuantity(item.threshold)} {item.unit}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span
                  style={{
                    fontSize: '0.825rem',
                    fontWeight: 700,
                    color: item.status === 'empty' ? 'var(--status-red)' : 'var(--status-yellow)',
                  }}
                >
                  {formatQuantity(item.quantity)} {item.unit} remaining
                </span>
              </div>
            </div>
          ))}

          {/* Quick List Action Button */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={handleCopyList}
              style={{ flex: 1, fontSize: '0.8rem' }}
            >
              {copied ? <Check size={14} color="var(--primary)" /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy List'}</span>
            </button>

            <button
              className="btn btn-primary btn-sm"
              onClick={onOpenShoppingList}
              style={{ flex: 1, fontSize: '0.8rem' }}
            >
              <ShoppingCart size={14} />
              <span>Full Shopping List</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
