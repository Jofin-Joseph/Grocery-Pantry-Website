import React from 'react';
import { CATEGORIES, CATEGORY_META } from '../../utils/constants';

export const CategoryFilter = ({ activeCategory, onSelectCategory }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      overflowX: 'auto',
      paddingBottom: '0.5rem',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
    }}>
      <button
        onClick={() => onSelectCategory('All')}
        className={`btn btn-sm ${activeCategory === 'All' ? 'btn-primary' : 'btn-secondary'}`}
        style={{ borderRadius: '999px', fontSize: '0.825rem' }}
      >
        ✨ All Categories
      </button>

      {CATEGORIES.map((cat) => {
        const meta = CATEGORY_META[cat];
        const isActive = activeCategory.toLowerCase() === cat.toLowerCase();

        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: '999px', fontSize: '0.825rem', whiteSpace: 'nowrap' }}
          >
            <span>{meta?.emoji || '📦'}</span>
            <span>{cat}</span>
          </button>
        );
      })}
    </div>
  );
};
