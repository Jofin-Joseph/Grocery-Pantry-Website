import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { inventoryApi } from '../api/inventory';
import { useAuth } from './AuthContext';

const PantryContext = createContext(null);

export const PantryProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();

  const [items, setItems] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [stats, setStats] = useState({
    total_items: 0,
    well_stocked: 0,
    running_low: 0,
    empty: 0,
    health_score: 100,
    rating: 'Pantry Ready',
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [toasts, setToasts] = useState([]);

  // Toast notifications helper
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Compute local stats from items list
  const computeLocalStats = (currentItems) => {
    const total = currentItems.length;
    let empty = 0;
    let running_low = 0;
    let well_stocked = 0;

    currentItems.forEach((item) => {
      const q = parseFloat(item.quantity);
      const t = parseFloat(item.threshold);
      if (q === 0) empty++;
      else if (q <= t) running_low++;
      else well_stocked++;
    });

    let health_score = 100;
    let rating = 'Pantry Ready';

    if (total > 0) {
      const raw = ((well_stocked * 1.0) + (running_low * 0.35)) / total * 100;
      health_score = Math.max(0, Math.min(100, Math.round(raw)));

      if (health_score >= 85) rating = 'Excellent';
      else if (health_score >= 70) rating = 'Good';
      else if (health_score >= 50) rating = 'Fair';
      else rating = 'Needs Attention';
    }

    return {
      total_items: total,
      well_stocked,
      running_low,
      empty,
      health_score,
      rating,
    };
  };

  const fetchItems = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setLoading(true);
      const data = await inventoryApi.getItems();
      setItems(data);
      setStats(computeLocalStats(data));
    } catch (err) {
      console.error('Failed to fetch items:', err);
      addToast('Failed to load inventory items', 'error');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, addToast]);

  const fetchLowStock = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await inventoryApi.getLowStock();
      setLowStockItems(data);
    } catch (err) {
      console.error('Failed to fetch low stock items:', err);
    }
  }, [isAuthenticated]);

  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await inventoryApi.getStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, [isAuthenticated]);

  const fetchActivity = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await inventoryApi.getActivity();
      setActivities(data);
    } catch (err) {
      console.error('Failed to fetch activity logs:', err);
    }
  }, [isAuthenticated]);

  const refreshAll = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const [itemsData, lowStockData, statsData, activityData] = await Promise.all([
        inventoryApi.getItems(),
        inventoryApi.getLowStock(),
        inventoryApi.getStats(),
        inventoryApi.getActivity(),
      ]);
      setItems(itemsData);
      setLowStockItems(lowStockData);
      setStats(statsData);
      setActivities(activityData);
    } catch (err) {
      console.error('Error refreshing pantry data:', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      refreshAll();
    } else {
      setItems([]);
      setLowStockItems([]);
      setActivities([]);
    }
  }, [isAuthenticated, refreshAll]);

  // Optimistic Increase
  const increaseQuantity = async (id, amount = 1) => {
    const prevItems = [...items];
    const target = items.find((i) => i.id === id);
    if (!target) return;

    const newQty = parseFloat(target.quantity) + amount;
    const updatedItems = items.map((i) => {
      if (i.id === id) {
        const threshold = parseFloat(i.threshold);
        let status = 'well_stocked';
        if (newQty === 0) status = 'empty';
        else if (newQty <= threshold) status = 'low_stock';

        return {
          ...i,
          quantity: newQty.toFixed(2),
          status,
          status_label: status === 'well_stocked' ? 'Well Stocked' : status === 'low_stock' ? 'Running Low' : 'Empty',
          status_color: status === 'well_stocked' ? 'green' : status === 'low_stock' ? 'yellow' : 'red',
        };
      }
      return i;
    });

    setItems(updatedItems);
    setStats(computeLocalStats(updatedItems));

    try {
      const updatedItem = await inventoryApi.increaseQuantity(id, amount);
      setItems((current) => current.map((i) => (i.id === id ? updatedItem : i)));
      fetchLowStock();
      fetchActivity();
      addToast(`Increased ${target.name} to ${updatedItem.quantity} ${target.unit}`, 'success');
    } catch (err) {
      setItems(prevItems);
      setStats(computeLocalStats(prevItems));
      addToast(`Failed to update ${target.name}`, 'error');
    }
  };

  // Optimistic Decrease
  const decreaseQuantity = async (id, amount = 1) => {
    const prevItems = [...items];
    const target = items.find((i) => i.id === id);
    if (!target) return;

    const curQty = parseFloat(target.quantity);
    if (curQty <= 0) return; // Cannot decrease below 0

    const newQty = Math.max(0, curQty - amount);
    const updatedItems = items.map((i) => {
      if (i.id === id) {
        const threshold = parseFloat(i.threshold);
        let status = 'well_stocked';
        if (newQty === 0) status = 'empty';
        else if (newQty <= threshold) status = 'low_stock';

        return {
          ...i,
          quantity: newQty.toFixed(2),
          status,
          status_label: status === 'well_stocked' ? 'Well Stocked' : status === 'low_stock' ? 'Running Low' : 'Empty',
          status_color: status === 'well_stocked' ? 'green' : status === 'low_stock' ? 'yellow' : 'red',
        };
      }
      return i;
    });

    setItems(updatedItems);
    setStats(computeLocalStats(updatedItems));

    try {
      const updatedItem = await inventoryApi.decreaseQuantity(id, amount);
      setItems((current) => current.map((i) => (i.id === id ? updatedItem : i)));
      fetchLowStock();
      fetchActivity();

      if (parseFloat(updatedItem.quantity) === 0) {
        addToast(`${target.name} is now empty! Added to Shopping Radar`, 'error');
      } else if (parseFloat(updatedItem.quantity) <= parseFloat(target.threshold)) {
        addToast(`${target.name} is running low (${updatedItem.quantity} ${target.unit})`, 'info');
      } else {
        addToast(`Updated ${target.name} (${updatedItem.quantity} ${target.unit})`, 'success');
      }
    } catch (err) {
      setItems(prevItems);
      setStats(computeLocalStats(prevItems));
      addToast(`Failed to decrease ${target.name}`, 'error');
    }
  };

  const addItem = async (itemData) => {
    try {
      const newItem = await inventoryApi.createItem(itemData);
      const updated = [...items, newItem];
      setItems(updated);
      setStats(computeLocalStats(updated));
      fetchLowStock();
      fetchActivity();
      addToast(`Added "${newItem.name}" to pantry`, 'success');
      return newItem;
    } catch (err) {
      console.error('Error adding item:', err);
      addToast('Failed to add item. Please check inputs.', 'error');
      throw err;
    }
  };

  const editItem = async (id, itemData) => {
    try {
      const updatedItem = await inventoryApi.updateItem(id, itemData);
      const updated = items.map((i) => (i.id === id ? updatedItem : i));
      setItems(updated);
      setStats(computeLocalStats(updated));
      fetchLowStock();
      fetchActivity();
      addToast(`Updated "${updatedItem.name}"`, 'success');
      return updatedItem;
    } catch (err) {
      console.error('Error updating item:', err);
      addToast('Failed to update item.', 'error');
      throw err;
    }
  };

  const removeItem = async (id) => {
    const target = items.find((i) => i.id === id);
    try {
      await inventoryApi.deleteItem(id);
      const updated = items.filter((i) => i.id !== id);
      setItems(updated);
      setStats(computeLocalStats(updated));
      fetchLowStock();
      fetchActivity();
      addToast(`Removed "${target?.name || 'Item'}" from pantry`, 'info');
    } catch (err) {
      console.error('Error deleting item:', err);
      addToast('Failed to delete item.', 'error');
      throw err;
    }
  };

  const seedDemoPantry = async () => {
    try {
      setLoading(true);
      const res = await inventoryApi.seedPantry();
      await refreshAll();
      addToast(res.message || 'Sample pantry loaded successfully!', 'success');
    } catch (err) {
      console.error('Error seeding demo pantry:', err);
      addToast('Failed to seed demo pantry', 'error');
    } finally {
      setLoading(false);
    }
  };

  const value = {
    items,
    lowStockItems,
    stats,
    activities,
    loading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    toasts,
    addToast,
    removeToast,
    fetchItems,
    fetchLowStock,
    fetchStats,
    fetchActivity,
    refreshAll,
    increaseQuantity,
    decreaseQuantity,
    addItem,
    editItem,
    removeItem,
    seedDemoPantry,
  };

  return <PantryContext.Provider value={value}>{children}</PantryContext.Provider>;
};

export const usePantry = () => {
  const context = useContext(PantryContext);
  if (!context) {
    throw new Error('usePantry must be used within a PantryProvider');
  }
  return context;
};
