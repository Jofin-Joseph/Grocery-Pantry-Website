import React from 'react';
import {
  Sparkles,
  Apple,
  Milk,
  Wheat,
  Cookie,
  Globe,
  Coffee,
  Flame
} from 'lucide-react';
import { CATEGORIES } from '../../data/groceryData';

const iconMap = {
  Sparkles,
  Apple,
  Milk,
  Wheat,
  Cookie,
  Globe,
  Coffee,
  Flame,
};

export const CategoryNavBar = ({ activeCategory, onSelectCategory }) => {
  return (
    <nav className="nb-cat-navbar">
      <div className="nb-cat-nav-container">
        {CATEGORIES.map((cat) => {
          const IconComp = iconMap[cat.icon] || Sparkles;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              className={`nb-cat-tab ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <IconComp size={16} />
              <span>{cat.name}</span>
              {cat.badge && (
                <span className="nb-cat-pill-badge">{cat.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
