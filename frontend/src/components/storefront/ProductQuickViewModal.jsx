import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Layers, Star, CheckCircle, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const ProductQuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, syncToPantry } = useCart();
  const [modalQty, setModalQty] = useState(1);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;

  const handleAddToCart = () => {
    addToCart(product, modalQty);
    setQuickViewProduct(null);
  };

  return (
    <div className="nb-modal-backdrop" onClick={() => setQuickViewProduct(null)}>
      <div className="nb-modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          className="nb-modal-close"
          onClick={() => setQuickViewProduct(null)}
          title="Close Modal"
        >
          <X size={18} />
        </button>

        {/* Media Column */}
        <div className="nb-modal-media">
          <img
            src={product.image}
            alt={product.name}
            className="nb-modal-img"
          />
        </div>

        {/* Details Column */}
        <div className="nb-modal-body">
          <div className="nb-modal-origin">
            {product.brand} • {product.origin}
          </div>

          <h2 className="nb-modal-title">{product.name}</h2>
          <div className="nb-modal-unit">{product.unit}</div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
            <Star size={16} fill="#f59e0b" stroke="#f59e0b" />
            <span style={{ fontWeight: 800, color: '#f59e0b' }}>{product.rating}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--nb-text-light)' }}>
              ({product.reviewsCount} customer reviews)
            </span>
          </div>

          {/* Price */}
          <div className="nb-modal-price-row">
            <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--nb-emerald-dark)' }}>
              ₹{product.price}
            </span>
            {product.mrp && product.mrp > product.price && (
              <>
                <span style={{ fontSize: '1.1rem', color: 'var(--nb-text-light)', textDecoration: 'line-through' }}>
                  ₹{product.mrp}
                </span>
                <span
                  style={{
                    background: 'var(--nb-red-light)',
                    color: 'var(--nb-red)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '0.2rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  SAVE ₹{product.mrp - product.price}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="nb-modal-desc">{product.desc}</p>

          {/* Tasting Notes */}
          {product.tastingNotes && (
            <div className="nb-modal-tasting">
              <strong>Tasting Profile:</strong> {product.tastingNotes}
            </div>
          )}

          {/* Nutrition Table */}
          {product.nutrition && (
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--nb-text-muted)', marginBottom: '0.4rem' }}>
                Nutritional Profile (per serving)
              </div>
              <div className="nb-nutrition-grid">
                {Object.entries(product.nutrition).map(([key, val]) => (
                  <div key={key} className="nb-nutrition-item">
                    <span className="nb-nutrition-val">{val}</span>
                    <span className="nb-nutrition-lbl">{key}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients */}
          {product.ingredients && (
            <div style={{ fontSize: '0.8rem', color: 'var(--nb-text-muted)', marginBottom: '1.5rem' }}>
              <strong>Ingredients:</strong> {product.ingredients}
            </div>
          )}

          {/* Delivery Promise */}
          <div style={{ display: 'flex', gap: '1.5rem', borderTop: '1px solid var(--nb-border-light)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--nb-emerald-dark)', fontWeight: 600 }}>
              <Truck size={16} />
              <span>Express 2-Hr Delivery</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--nb-emerald-dark)', fontWeight: 600 }}>
              <ShieldCheck size={16} />
              <span>100% Quality Guaranteed</span>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
            <div className="nb-stepper" style={{ padding: '0.2rem' }}>
              <button
                type="button"
                className="nb-stepper-btn"
                onClick={() => setModalQty((q) => Math.max(1, q - 1))}
              >
                <Minus size={16} />
              </button>
              <span className="nb-stepper-val" style={{ minWidth: '32px' }}>{modalQty}</span>
              <button
                type="button"
                className="nb-stepper-btn"
                onClick={() => setModalQty((q) => q + 1)}
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              className="nb-checkout-btn"
              style={{ flex: 1, margin: 0 }}
              onClick={handleAddToCart}
            >
              <ShoppingBag size={18} />
              <span>Add {modalQty} to Cart • ₹{product.price * modalQty}</span>
            </button>

            <button
              type="button"
              className="nb-action-btn nb-pantry-badge-btn"
              onClick={() => syncToPantry(product, modalQty)}
              title="Add directly to Smart Pantry"
            >
              <Layers size={18} />
              <span>Sync to Pantry</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
