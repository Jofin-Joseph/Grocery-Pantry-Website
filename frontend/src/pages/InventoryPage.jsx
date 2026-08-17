import React, { useState, useMemo } from 'react';
import { usePantry } from '../context/PantryContext';
import { ItemCard } from '../components/inventory/ItemCard';
import { CategoryFilter } from '../components/inventory/CategoryFilter';
import { StatusFilter } from '../components/inventory/StatusFilter';
import { ItemModal } from '../components/inventory/ItemModal';
import { DeleteConfirmModal } from '../components/inventory/DeleteConfirmModal';
import { EmptyState } from '../components/common/EmptyState';
import { SkeletonGrid } from '../components/common/SkeletonLoader';
import { Plus, Search, Sparkles, Filter, Package } from 'lucide-react';

export const InventoryPage = () => {
  const { 
    items, 
    stats, 
    loading, 
    searchQuery, 
    setSearchQuery, 
    categoryFilter, 
    setCategoryFilter, 
    statusFilter, 
    setStatusFilter, 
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

  // Client-side instant filtering & search
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        if (!matchesName && !matchesCat) return false;
      }

      // Category filter
      if (categoryFilter !== 'All') {
        if (item.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
      }

      // Status filter
      if (statusFilter !== 'All') {
        if (item.status !== statusFilter) return false;
      }

      return true;
    });
  }, [items, searchQuery, categoryFilter, statusFilter]);

  const hasActiveFilters = searchQuery.trim() !== '' || categoryFilter !== 'All' || statusFilter !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '-0.03em' }}>
            Pantry Inventory
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage and track your non-perishable food, spices, snacks, and household essentials.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            className="btn btn-secondary"
            onClick={seedDemoPantry}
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

      {/* Filter and Search Panel */}
      <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Search Bar and Status Filter Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="search-input-wrapper" style={{ maxWidth: '400px' }}>
            <Search size={16} />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search by name (e.g. Rice, Pasta)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <StatusFilter
            activeStatus={statusFilter}
            onSelectStatus={setStatusFilter}
            counts={stats}
          />
        </div>

        {/* Category Filter Pills */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem' }}>
          <CategoryFilter
            activeCategory={categoryFilter}
            onSelectCategory={setCategoryFilter}
          />
        </div>
      </div>

      {/* Results Header with Counts & Reset */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
          Showing <strong style={{ color: 'var(--text-main)' }}>{filteredItems.length}</strong> of {items.length} items
          {hasActiveFilters && (
            <span style={{ color: 'var(--primary)', marginLeft: '0.5rem' }}>
              (Filtered)
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="btn btn-ghost btn-sm"
            style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}
          >
            Clear All Filters
          </button>
        )}
      </div>

      {/* Grid of Items */}
      {loading && items.length === 0 ? (
        <SkeletonGrid count={8} />
      ) : items.length === 0 ? (
        <EmptyState
          onAction={() => setAddModalOpen(true)}
          onSecondaryAction={seedDemoPantry}
        />
      ) : filteredItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Filter size={28} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.35rem' }}>
            No matching pantry items found
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
            Try tweaking your search term, category, or stock status filters.
          </p>
          <button className="btn btn-secondary" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="inventory-grid">
          {filteredItems.map((item) => (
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
    </div>
  );
};
