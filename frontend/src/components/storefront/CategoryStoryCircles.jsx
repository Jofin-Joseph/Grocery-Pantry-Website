import React from 'react';

const STORY_ITEMS = [
  {
    id: 'all',
    label: 'All Items',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'indian_staples',
    label: 'Dals & Rice',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'ghee_oils',
    label: 'A2 Ghee & Oils',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'spices_dryfruits',
    label: 'Spices & Kesar',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'produce',
    label: 'Fresh Produce',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'dairy',
    label: 'Paneer & Cheese',
    image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'bakery',
    label: 'Boulangerie',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'indulgence',
    label: 'Mithai & Sweets',
    image: 'https://images.unsplash.com/photo-1548741487-18d16a145e80?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'global',
    label: 'Global Pantry',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'beverages',
    label: 'Chai & Coffee',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=200&q=80',
  },
];

export const CategoryStoryCircles = ({ activeCategory, onSelectCategory }) => {
  return (
    <section className="nb-story-section">
      <div className="nb-story-grid">
        {STORY_ITEMS.map((item) => {
          const isActive = activeCategory === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className="nb-story-item"
              onClick={() => onSelectCategory(item.id)}
            >
              <div
                className="nb-story-circle"
                style={{
                  padding: isActive ? '4px' : '2px',
                  background: isActive
                    ? 'linear-gradient(135deg, #004e32 0%, #cba258 100%)'
                    : 'rgba(0, 78, 50, 0.15)',
                }}
              >
                <div className="nb-story-img-wrap">
                  <img src={item.image} alt={item.label} className="nb-story-img" />
                </div>
              </div>
              <span
                className="nb-story-label"
                style={{
                  color: isActive ? 'var(--nb-emerald)' : 'var(--nb-text-dark)',
                  fontWeight: isActive ? 800 : 600,
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
