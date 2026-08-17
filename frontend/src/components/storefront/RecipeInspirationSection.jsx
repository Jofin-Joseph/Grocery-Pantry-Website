import React from 'react';
import { ChefHat, Clock, Users, Sparkles, ShoppingBag, Check } from 'lucide-react';
import { RECIPE_INSPIRATIONS, GROCERY_PRODUCTS } from '../../data/groceryData';
import { useCart } from '../../context/CartContext';

export const RecipeInspirationSection = () => {
  const { addToCart, showToast } = useCart();

  const handleAddBundle = (recipe) => {
    recipe.ingredientsList.forEach((ing) => {
      const match = GROCERY_PRODUCTS.find((p) => p.id === ing.productId);
      if (match) {
        addToCart(match, 1);
      }
    });
    showToast(`Added all ingredients for "${recipe.title}" to cart! 🍝`);
  };

  return (
    <section className="nb-section-wrap">
      <div className="nb-section-head">
        <div className="nb-section-title-wrap">
          <span className="nb-section-kicker">GOURMET MASTERCLASS</span>
          <h2 className="nb-section-title">Cook Like a Master Chef at Home</h2>
          <p className="nb-section-desc">
            Curated Michelin-inspired recipes with pre-bundled artisan ingredients delivered in 2 hours
          </p>
        </div>
      </div>

      <div className="nb-recipe-grid">
        {RECIPE_INSPIRATIONS.map((recipe) => (
          <div key={recipe.id} className="nb-recipe-card">
            <div className="nb-recipe-img-wrap">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="nb-recipe-img"
                loading="lazy"
              />
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: 'rgba(0, 56, 36, 0.9)',
                  backdropFilter: 'blur(6px)',
                  color: 'var(--nb-gold)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <ChefHat size={14} />
                <span>{recipe.cuisine}</span>
              </div>
            </div>

            <div className="nb-recipe-body">
              <span className="nb-recipe-cuisine">{recipe.cuisine}</span>
              <h3 className="nb-recipe-title">{recipe.title}</h3>
              <p className="nb-recipe-desc">{recipe.desc}</p>

              <div className="nb-recipe-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} color="var(--nb-emerald)" />
                  <span>{recipe.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Users size={14} color="var(--nb-emerald)" />
                  <span>{recipe.servings}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Sparkles size={14} color="var(--nb-gold-dark)" />
                  <span>{recipe.difficulty}</span>
                </div>
              </div>

              <div className="nb-recipe-ingredients">
                <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--nb-text-muted)' }}>
                  Fresh Ingredients Included:
                </div>
                {recipe.ingredientsList.map((ing, idx) => (
                  <div key={idx} className="nb-recipe-ing-item">
                    <Check size={12} color="var(--nb-emerald)" />
                    <span>
                      <strong>{ing.name}</strong> ({ing.qty})
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="nb-recipe-bundle-btn"
                onClick={() => handleAddBundle(recipe)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShoppingBag size={16} />
                  <span>Buy Recipe Bundle</span>
                </div>
                <div style={{ fontSize: '0.85rem' }}>
                  <span>₹{recipe.bundlePrice}</span>
                  <span style={{ fontSize: '0.7rem', opacity: 0.8, marginLeft: '4px' }}>
                    (Save ₹{recipe.bundleSaving})
                  </span>
                </div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
