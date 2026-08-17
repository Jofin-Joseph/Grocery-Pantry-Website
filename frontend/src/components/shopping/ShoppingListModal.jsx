import React, { useState } from 'react';
import { X, ShoppingCart, Check, Copy, Printer, CheckSquare, Square, RefreshCw } from 'lucide-react';
import { usePantry } from '../../context/PantryContext';
import { formatQuantity } from '../../utils/formatters';

export const ShoppingListModal = ({ isOpen, onClose }) => {
  const { lowStockItems, increaseQuantity, addToast } = usePantry();
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);
  const [restocking, setRestocking] = useState(false);

  if (!isOpen) return null;

  const toggleCheck = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopy = () => {
    if (!lowStockItems.length) return;
    const lines = lowStockItems.map((item) => {
      const isChecked = !!checkedItems[item.id];
      const targetRestock = Math.max(1, parseFloat(item.threshold) * 2 - parseFloat(item.quantity));
      return `[${isChecked ? 'X' : ' '}] ${item.name} - Need approx +${formatQuantity(targetRestock)} ${item.unit} (Current: ${formatQuantity(item.quantity)} ${item.unit}, Threshold: ${formatQuantity(item.threshold)} ${item.unit})`;
    });

    const output = `🛒 ZWAT SMART PANTRY - GROCERY SHOPPING LIST\nGenerated: ${new Date().toLocaleString()}\n${'='.repeat(45)}\n\n${lines.join('\n')}\n\n"Know what you have before you buy what you don't need."`;
    navigator.clipboard.writeText(output);
    setCopied(true);
    addToast('Shopping list copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleRestockChecked = async () => {
    const selectedIds = Object.keys(checkedItems).filter((id) => checkedItems[id]);
    if (!selectedIds.length) {
      addToast('Check off items first to restock them', 'info');
      return;
    }

    try {
      setRestocking(true);
      for (const idStr of selectedIds) {
        const id = parseInt(idStr, 10);
        const item = lowStockItems.find((i) => i.id === id);
        if (item) {
          // Add enough to reach 2x threshold or at least 2 units
          const needed = Math.max(1, parseFloat(item.threshold) * 2 - parseFloat(item.quantity));
          await increaseQuantity(id, needed);
        }
      }
      setCheckedItems({});
      addToast('Checked items restocked successfully!', 'success');
      onClose();
    } catch (err) {
      console.error('Error restocking:', err);
      addToast('Failed to restock some items', 'error');
    } finally {
      setRestocking(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '580px' }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'var(--primary-light)',
                border: '1px solid var(--border-highlight)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
              }}
            >
              <ShoppingCart size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Pantry Shopping List</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {lowStockItems.length} item{lowStockItems.length === 1 ? '' : 's'} flagged on your Shopping Radar
              </p>
            </div>
          </div>

          <button onClick={onClose} className="btn btn-ghost btn-icon" style={{ borderRadius: '50%' }}>
            <X size={18} />
          </button>
        </div>

        {/* Action Toolbar */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={handleCopy} style={{ flex: 1 }}>
            {copied ? <Check size={14} color="var(--primary)" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy List'}</span>
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handlePrint} style={{ flex: 1 }}>
            <Printer size={14} />
            <span>Print List</span>
          </button>
        </div>

        {/* Items Checklist */}
        <div style={{ maxHeight: '380px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '0.25rem' }}>
          {lowStockItems.length === 0 ? (
            <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              🎉 All pantry items are currently well-stocked!
            </div>
          ) : (
            lowStockItems.map((item) => {
              const isChecked = !!checkedItems[item.id];
              const suggestedBuy = Math.max(1, parseFloat(item.threshold) * 2 - parseFloat(item.quantity));

              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.85rem 1rem',
                    background: isChecked ? 'rgba(16, 185, 129, 0.05)' : '#0d131f',
                    border: `1px solid ${isChecked ? 'var(--status-green-border)' : 'var(--border-subtle)'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ color: isChecked ? 'var(--primary)' : 'var(--text-muted)' }}>
                    {isChecked ? <CheckSquare size={19} /> : <Square size={19} />}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          color: isChecked ? 'var(--text-muted)' : 'var(--text-main)',
                          textDecoration: isChecked ? 'line-through' : 'none',
                        }}
                      >
                        {item.name}
                      </span>
                      <span className={`status-pill ${item.status === 'empty' ? 'red' : 'yellow'}`} style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>
                        {item.status === 'empty' ? 'Empty' : 'Low'}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      Current: <strong>{formatQuantity(item.quantity)} {item.unit}</strong> • Target: {formatQuantity(item.threshold)} {item.unit}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                      Buy +{formatQuantity(suggestedBuy)} {item.unit}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer with Bulk Restock Action */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Tip: Check items as you purchase them in store!
          </span>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button
              className="btn btn-primary"
              onClick={handleRestockChecked}
              disabled={restocking || lowStockItems.length === 0}
            >
              <RefreshCw size={15} className={restocking ? 'rotating' : ''} />
              <span>{restocking ? 'Restocking...' : 'Restock Checked'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
