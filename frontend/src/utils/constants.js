export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const CATEGORIES = [
  'Grains',
  'Snacks',
  'Beverages',
  'Spices',
  'Canned Food',
  'Household',
  'Other'
];

export const CATEGORY_META = {
  Grains: { label: 'Grains & Pasta', icon: 'Wheat', emoji: '🌾', color: '#f59e0b' },
  Snacks: { label: 'Snacks & Sweets', icon: 'Cookie', emoji: '🍪', color: '#ec4899' },
  Beverages: { label: 'Beverages', icon: 'Coffee', emoji: '☕', color: '#06b6d4' },
  Spices: { label: 'Spices & Condiments', icon: 'Flame', emoji: '🌶️', color: '#ef4444' },
  'Canned Food': { label: 'Canned Food', icon: 'Package', emoji: '🥫', color: '#8b5cf6' },
  Household: { label: 'Household Essentials', icon: 'Sparkles', emoji: '🧼', color: '#10b981' },
  Other: { label: 'Other Groceries', icon: 'ShoppingBag', emoji: '📦', color: '#64748b' },
};

export const UNITS = [
  { value: 'kg', label: 'Kilograms (kg)' },
  { value: 'g', label: 'Grams (g)' },
  { value: 'litre', label: 'Litres (litre)' },
  { value: 'ml', label: 'Millilitres (ml)' },
  { value: 'packets', label: 'Packets (packets)' },
  { value: 'pieces', label: 'Pieces (pieces)' },
  { value: 'boxes', label: 'Boxes (boxes)' },
  { value: 'bottles', label: 'Bottles (bottles)' },
];

export const STATUS_CONFIG = {
  well_stocked: {
    label: 'Well Stocked',
    color: 'green',
    icon: 'CheckCircle2',
    description: 'Quantity is comfortably above the threshold.',
  },
  low_stock: {
    label: 'Running Low',
    color: 'yellow',
    icon: 'AlertTriangle',
    description: 'Quantity has reached or dropped below threshold.',
  },
  empty: {
    label: 'Empty',
    color: 'red',
    icon: 'AlertOctagon',
    description: 'Out of stock. Needs immediate replenishment.',
  },
};
