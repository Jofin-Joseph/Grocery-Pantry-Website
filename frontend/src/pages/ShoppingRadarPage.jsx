import React, { useState } from 'react';
import { usePantry } from '../context/PantryContext';
import { 
  Radar, 
  ShoppingCart, 
  Copy, 
  Check, 
  Plus, 
  RefreshCw, 
  AlertOctagon, 
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';
import { ShoppingListModal } from '../components/shopping/ShoppingListModal';
import { formatQuantity } from '../utils/formatters';
import { CATEGORY_META } from '../utils/constants';

export const ShoppingRadarPage = () => {
  const { lowStockItems, increaseQuantity, addToast } = usePantry();
  const [shoppingModalOpen, setShoppingModalOpen] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState('All'); // 'All', 'Empty', 'Low'
  const [copied, setCopied] = useState(false);

  const emptyItems = lowStockItems.filter((i) => parseFloat(i.quantity) === 0);
  const lowItems = lowStockItems.filter((i) => parseFloat(i.quantity) > 0);

  const filteredRadarItems = lowStockItems.filter((item) => {
    if (filterSeverity === 'Empty') return parseFloat(item.quantity) === 0;
    if (filterSeverity === 'Low') return parseFloat(item.quantity) > 0;
    return true;
  });

  const handleCopyList = () => {
    if (!lowStockItems.length) return;

    const listText = lowStockItems
      .map((item) => {
        const needed = Math.max(1, parseFloat(item.threshold) * 2 - parseFloat(item.quantity));
        return `• ${item.name} — Current: ${formatQuantity(item.quantity)} ${item.unit} (Threshold: ${formatQuantity(item.threshold)} ${item.unit}) => Buy +${formatQuantity(needed)} ${item.unit} [${item.status === 'empty' ? 'OUT OF STOCK' : 'LOW'}]`;
      })
      .join('\n');

    const header = `🛒 ZWAT SMART PANTRY - SHOPPING RADAR LIST\nDate: ${new Date().toLocaleDateString()}\n${'='.repeat(45)}\n\n`;
    navigator.clipboard.writeText(header + listText);
    setCopied(true);
    addToast('Shopping Radar list copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleQuickRestock = async (item) => {
    const needed = Math.max(1, parseFloat(item.threshold) * 2 - parseFloat(item.quantity));
    await increaseQuantity(item.id, needed);
    addToast(`Restocked ${item.name} with +${formatQuantity(needed)} ${item.unit}!`, 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.25rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--status-red-bg)',
                color: 'var(--status-red)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Radar size={22} />
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Shopping Radar
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Auto-detected inventory supplies that have hit or dropped below their minimum threshold.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={handleCopyList} disabled={lowStockItems.length === 0}>
            {copied ? <Check size={16} color="var(--primary)" /> : <Copy size={16} />}
            <span>{copied ? 'List Copied!' : 'Copy to Clipboard'}</span>
          </button>

          <button className="btn btn-primary" onClick={() => setShoppingModalOpen(true)} disabled={lowStockItems.length === 0}>
            <ShoppingCart size={16} />
            <span>Add All to Shopping List</span>
          </button>
        </div>
      </div>

      {/* Stats and Filter Chips */}
      <div
        className="glass-panel"
        style={{
          padding: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--status-red)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Out of Stock: <strong style={{ color: 'var(--status-red)' }}>{emptyItems.length}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--status-yellow)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Running Low: <strong style={{ color: 'var(--status-yellow)' }}>{lowItems.length}</strong>
            </span>
          </div>
        </div>

        {/* Severity Filter */}
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            onClick={() => setFilterSeverity('All')}
            className={`btn btn-sm ${filterSeverity === 'All' ? 'btn-primary' : 'btn-secondary'}`}
          >
            All Radar ({lowStockItems.length})
          </button>
          <button
            onClick={() => setFilterSeverity('Empty')}
            className={`btn btn-sm ${filterSeverity === 'Empty' ? 'btn-danger' : 'btn-secondary'}`}
          >
            🔴 Out of Stock ({emptyItems.length})
          </button>
          <button
            onClick={() => setFilterSeverity('Low')}
            className={`btn btn-sm ${filterSeverity === 'Low' ? 'btn-primary' : 'btn-secondary'}`}
          >
            🟡 Running Low ({lowItems.length})
          </button>
        </div>
      </div>

      {/* Radar Items Cards */}
      {lowStockItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon" style={{ color: 'var(--status-green)', background: 'var(--status-green-bg)' }}>
            <Radar size={32} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            Radar Clear! No Low-Stock Items
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '0.925rem' }}>
            All tracked items in your pantry are adequately stocked above their defined alert thresholds.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filteredRadarItems.map((item) => {
            const meta = CATEGORY_META[item.category] || CATEGORY_META['Other'];
            const current = parseFloat(item.quantity);
            const threshold = parseFloat(item.threshold);
            const needed = Math.max(1, threshold * 2 - current);
            const isEmpty = current === 0;

            return (
              <div
                key={item.id}
                className="glass-panel"
                style={{
                  padding: '1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  borderLeft: `4px solid ${isEmpty ? 'var(--status-red)' : 'var(--status-yellow)'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="category-badge">
                    <span>{meta.emoji}</span>
                    <span>{item.category}</span>
                  </span>

                  <span className={`status-pill ${isEmpty ? 'red' : 'yellow'}`}>
                    <span className="status-dot pulsing" />
                    {isEmpty ? 'Out of Stock' : 'Running Low'}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                    {item.name}
                  </h3>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>
                      Current: <strong style={{ color: isEmpty ? 'var(--status-red)' : 'var(--status-yellow)' }}>{formatQuantity(item.quantity)} {item.unit}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Threshold: <strong style={{ color: 'var(--text-secondary)' }}>{formatQuantity(item.threshold)} {item.unit}</strong>
                    </span>
                  </div>
                </div>

                {/* Restock Recommendation Box */}
                <div
                  style={{
                    background: '#0d131f',
                    padding: '0.75rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                    Suggested Reorder:
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--primary)' }}>
                    +{formatQuantity(needed)} {item.unit}
                  </span>
                </div>

                {/* Bottom Action */}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => increaseQuantity(item.id, 1)}
                  >
                    <Plus size={14} />
                    <span>+1 {item.unit}</span>
                  </button>

                  <button
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1.3 }}
                    onClick={() => handleQuickRestock(item)}
                  >
                    <RefreshCw size={14} />
                    <span>Restock Target</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Shopping List Modal */}
      {shoppingModalOpen && (
        <ShoppingListModal
          isOpen={shoppingModalOpen}
          onClose={() => setShoppingModalOpen(false)}
        />
      )}
    </div>
  );
};
