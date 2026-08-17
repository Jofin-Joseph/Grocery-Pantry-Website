import React, { useState } from 'react';
import { usePantry } from '../context/PantryContext';
import { useAuth } from '../context/AuthContext';
import { 
  Package, 
  CheckCircle2, 
  AlertTriangle, 
  AlertOctagon, 
  Plus, 
  Sparkles, 
  ArrowRight,
  ShoppingCart
} from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { PantryHealthWidget } from '../components/dashboard/PantryHealthWidget';
import { ShoppingRadarWidget } from '../components/dashboard/ShoppingRadarWidget';
import { RecentActivityWidget } from '../components/dashboard/RecentActivityWidget';
import { ItemCard } from '../components/inventory/ItemCard';
import { ItemModal } from '../components/inventory/ItemModal';
import { DeleteConfirmModal } from '../components/inventory/DeleteConfirmModal';
import { ShoppingListModal } from '../components/shopping/ShoppingListModal';
import { EmptyState } from '../components/common/EmptyState';
import { SkeletonGrid } from '../components/common/SkeletonLoader';
import { getGreeting } from '../utils/formatters';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  const { user } = useAuth();
  const { 
    items, 
    stats, 
    loading, 
    increaseQuantity, 
    decreaseQuantity, 
    addItem, 
    editItem, 
    removeItem, 
    seedDemoPantry 
  } = usePantry();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [shoppingListOpen, setShoppingListOpen] = useState(false);

  const greeting = getGreeting();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Dashboard Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '-0.03em' }}>
            {greeting}, {user?.first_name || user?.username || 'Chef'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Here's what's happening in your pantry.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            className="btn btn-secondary"
            onClick={seedDemoPantry}
            title="Populate demo groceries"
          >
            <Sparkles size={16} color="var(--status-yellow)" />
            <span>Seed Sample Pantry</span>
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus size={18} />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Slogan Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '1rem 1.5rem',
          background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.1) 0%, rgba(56, 189, 248, 0.05) 100%)',
          border: '1px solid var(--border-highlight)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.25rem' }}>💡</span>
          <span style={{ fontStyle: 'italic', fontWeight: 600, color: '#e2e8f0', fontSize: '0.95rem' }}>
            "Know what you have before you buy what you don't need."
          </span>
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Zwat Pantry Intelligence
        </span>
      </div>

      {/* 4 Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Items"
          value={stats.total_items}
          icon={Package}
          color="blue"
          subtitle="Non-perishable items tracked"
        />
        <StatCard
          title="Well Stocked"
          value={stats.well_stocked}
          icon={CheckCircle2}
          color="emerald"
          subtitle="Quantity above threshold"
          badgeText="Healthy"
        />
        <StatCard
          title="Running Low"
          value={stats.running_low}
          icon={AlertTriangle}
          color="amber"
          subtitle="At or below threshold"
          badgeText={stats.running_low > 0 ? 'Radar' : undefined}
        />
        <StatCard
          title="Empty"
          value={stats.empty}
          icon={AlertOctagon}
          color="rose"
          subtitle="Needs immediate reorder"
          badgeText={stats.empty > 0 ? 'Urgent' : undefined}
        />
      </div>

      {/* 2-Column Dashboard Grid */}
      <div className="dashboard-main-grid">
        {/* Left Main Column: Shopping Radar + Featured Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Shopping Radar Overview */}
          <ShoppingRadarWidget onOpenShoppingList={() => setShoppingListOpen(true)} />

          {/* Quick Pantry Access Preview */}
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Pantry Quick Access</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Showing {Math.min(items.length, 6)} of {items.length} items
                </p>
              </div>

              <Link
                to="/inventory"
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.825rem' }}
              >
                View Full Inventory <ArrowRight size={14} />
              </Link>
            </div>

            {loading && items.length === 0 ? (
              <SkeletonGrid count={4} />
            ) : items.length === 0 ? (
              <EmptyState
                onAction={() => setAddModalOpen(true)}
                onSecondaryAction={seedDemoPantry}
              />
            ) : (
              <div className="inventory-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
                {items.slice(0, 6).map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    onEdit={(itm) => setEditingItem(itm)}
                    onDelete={(itm) => setDeletingItem(itm)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Column: Health Score + Recent Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <PantryHealthWidget stats={stats} />
          <RecentActivityWidget />
        </div>
      </div>

      {/* Modals */}
      {addModalOpen && (
        <ItemModal
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onSubmit={async (data) => {
            await addItem(data);
            setAddModalOpen(false);
          }}
        />
      )}

      {editingItem && (
        <ItemModal
          isOpen={!!editingItem}
          initialItem={editingItem}
          onClose={() => setEditingItem(null)}
          onSubmit={async (data) => {
            await editItem(editingItem.id, data);
            setEditingItem(null);
          }}
        />
      )}

      {deletingItem && (
        <DeleteConfirmModal
          isOpen={!!deletingItem}
          item={deletingItem}
          onClose={() => setDeletingItem(null)}
          onConfirm={async (id) => {
            await removeItem(id);
            setDeletingItem(null);
          }}
        />
      )}

      {shoppingListOpen && (
        <ShoppingListModal
          isOpen={shoppingListOpen}
          onClose={() => setShoppingListOpen(false)}
        />
      )}
    </div>
  );
};
