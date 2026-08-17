import React, { useState, useEffect } from 'react';
import { X, Plus, Save, AlertCircle } from 'lucide-react';
import { CATEGORIES, UNITS } from '../../utils/constants';

export const ItemModal = ({ isOpen, onClose, onSubmit, initialItem = null }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('kg');
  const [threshold, setThreshold] = useState('1');
  const [category, setCategory] = useState('Grains');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = !!initialItem;

  useEffect(() => {
    if (initialItem) {
      setName(initialItem.name || '');
      setQuantity(parseFloat(initialItem.quantity || '0').toString());
      setUnit(initialItem.unit || 'kg');
      setThreshold(parseFloat(initialItem.threshold || '1').toString());
      setCategory(initialItem.category || 'Grains');
    } else {
      setName('');
      setQuantity('1');
      setUnit('kg');
      setThreshold('1');
      setCategory('Grains');
    }
    setErrors({});
  }, [initialItem, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Item name is required.';
    }
    const qNum = parseFloat(quantity);
    if (isNaN(qNum) || qNum < 0) {
      newErrors.quantity = 'Quantity must be 0 or greater.';
    }
    const tNum = parseFloat(threshold);
    if (isNaN(tNum) || tNum < 0) {
      newErrors.threshold = 'Threshold must be 0 or greater.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      await onSubmit({
        name: name.trim(),
        quantity: parseFloat(quantity).toFixed(2),
        unit,
        threshold: parseFloat(threshold).toFixed(2),
        category,
      });
      onClose();
    } catch (err) {
      console.error('Modal submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
              {isEdit ? 'Edit Pantry Item' : 'Add Pantry Item'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isEdit ? 'Update stock quantity, threshold, or category.' : 'Track a new grocery or pantry item.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="btn btn-ghost btn-icon"
            style={{ borderRadius: '50%' }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="item-name">
              Item Name *
            </label>
            <input
              id="item-name"
              type="text"
              className="form-input"
              placeholder="e.g. Basmati Rice, Olive Oil, Penne Pasta..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
            {errors.name && (
              <span style={{ fontSize: '0.775rem', color: 'var(--status-red)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                <AlertCircle size={13} /> {errors.name}
              </span>
            )}
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label" htmlFor="item-category">
              Category *
            </label>
            <select
              id="item-category"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity & Unit Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="item-quantity">
                Initial Quantity *
              </label>
              <input
                id="item-quantity"
                type="number"
                step="any"
                min="0"
                className="form-input"
                placeholder="e.g. 5"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              {errors.quantity && (
                <span style={{ fontSize: '0.775rem', color: 'var(--status-red)', marginTop: '0.25rem' }}>
                  {errors.quantity}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="item-unit">
                Unit of Measurement *
              </label>
              <select
                id="item-unit"
                className="form-select"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                {UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Threshold */}
          <div className="form-group">
            <label className="form-label" htmlFor="item-threshold">
              Low-Stock Alert Threshold ({unit}) *
            </label>
            <input
              id="item-threshold"
              type="number"
              step="any"
              min="0"
              className="form-input"
              placeholder="e.g. 2"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              When quantity reaches or drops below this value, it will appear on your Shopping Radar.
            </span>
            {errors.threshold && (
              <span style={{ fontSize: '0.775rem', color: 'var(--status-red)', marginTop: '0.25rem' }}>
                {errors.threshold}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {isEdit ? <Save size={16} /> : <Plus size={16} />}
              <span>{submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Item'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
