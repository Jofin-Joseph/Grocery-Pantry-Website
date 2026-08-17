import React, { useState } from 'react';
import { Minus, Plus, Edit3, Trash2, AlertTriangle, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { CATEGORY_META, STATUS_CONFIG } from '../../utils/constants';
import { formatQuantity } from '../../utils/formatters';

export const ItemCard = ({ item, onIncrease, onDecrease, onEdit, onDelete }) => {
  const [updating, setUpdating] = useState(false);

  const meta = CATEGORY_META[item.category] || CATEGORY_META['Other'];
  const statusInfo = STATUS_CONFIG[item.status] || STATUS_CONFIG.well_stocked;

  const currentQty = parseFloat(item.quantity);
  const thresholdVal = parseFloat(item.threshold);

  const handleIncrease = async (e) => {
    e.stopPropagation();
    try {
      setUpdating(true);
      await onIncrease(item.id, 1);
    } finally {
      setUpdating(false);
    }
  };

  const handleDecrease = async (e) => {
    e.stopPropagation();
    if (currentQty <= 0) return;
    try {
      setUpdating(true);
      await onDecrease(item.id, 1);
    } finally {
      setUpdating(false);
    }
  };

  // Compute visual health progress (ratio of quantity to 2x threshold)
  const targetBar = thresholdVal > 0 ? thresholdVal * 2 : 2;
  const rawProgress = (currentQty / targetBar) * 100;
  const progressPercent = Math.min(100, Math.max(0, rawProgress));

  return (
    <div
      className="glass-panel"
      style={{
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        position: 'relative',
        transition: 'all var(--transition-normal)',
        borderLeft: `4px solid ${
          item.status === 'well_stocked'
            ? 'var(--status-green)'
            : item.status === 'low_stock'
            ? 'var(--status-yellow)'
            : 'var(--status-red)'
        }`,
      }}
    >
      {/* Top Row: Category Pill & Status Badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="category-badge">
          <span>{meta.emoji}</span>
          <span>{item.category}</span>
        </span>

        <span className={`status-pill ${statusInfo.color}`}>
          <span className={`status-dot ${item.status !== 'well_stocked' ? 'pulsing' : ''}`} />
          {statusInfo.label}
        </span>
      </div>

      {/* Middle Row: Item Name & Threshold Info */}
      <div>
        <h3
          style={{
            fontSize: '1.15rem',
            fontWeight: 700,
            color: 'var(--text-main)',
            marginBottom: '0.2rem',
            lineHeight: 1.3,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={item.name}
        >
          {item.name}
        </h3>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span>Threshold:</span>
          <strong style={{ color: 'var(--text-secondary)' }}>
            {formatQuantity(item.threshold)} {item.unit}
          </strong>
        </div>
      </div>

      {/* Stock Capacity Progress Bar */}
      <div style={{ width: '100%' }}>
        <div style={{ width: '100%', height: '5px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '999px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              background:
                item.status === 'well_stocked'
                  ? 'var(--status-green)'
                  : item.status === 'low_stock'
                  ? 'var(--status-yellow)'
                  : 'var(--status-red)',
              borderRadius: '999px',
              transition: 'width 0.3s ease, background 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Quantity Stepper Controller */}
      <div className="quantity-stepper">
        <button
          type="button"
          className="stepper-btn"
          onClick={handleDecrease}
          disabled={currentQty <= 0 || updating}
          aria-label={`Decrease ${item.name}`}
          title="Decrease by 1"
        >
          <Minus size={16} />
        </button>

        <div className="stepper-value">
          <span style={{ fontSize: '1.25rem', color: currentQty === 0 ? 'var(--status-red)' : 'var(--text-main)' }}>
            {formatQuantity(item.quantity)}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.3rem', fontWeight: 500 }}>
            {item.unit}
          </span>
        </div>

        <button
          type="button"
          className="stepper-btn"
          onClick={handleIncrease}
          disabled={updating}
          aria-label={`Increase ${item.name}`}
          title="Increase by 1"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Bottom Row: Actions (Edit, Delete) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)' }}>
        <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
          {item.status === 'empty' ? '⚠️ Out of Stock' : item.status === 'low_stock' ? '⚡ Low on supply' : '✨ Well stocked'}
        </span>

        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            onClick={() => onEdit(item)}
            className="btn btn-ghost btn-sm"
            style={{ padding: '0.35rem', color: 'var(--text-secondary)' }}
            title="Edit Item details"
            aria-label="Edit item"
          >
            <Edit3 size={15} />
          </button>

          <button
            onClick={() => onDelete(item)}
            className="btn btn-ghost btn-sm"
            style={{ padding: '0.35rem', color: 'var(--text-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--status-red)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            title="Delete Item"
            aria-label="Delete item"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
