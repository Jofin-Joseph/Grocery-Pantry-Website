import React from 'react';
import { Plus, Minus, Eye, Layers, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const ProductCard = ({ product }) => {
  const {
    cartItems,
    addToCart,
    updateQuantity,
    setQuickViewProduct,
    syncToPantry,
  } = useCart();

  const cartItem = cartItems.find((item) => item.id === product.id);
  const qtyInCart = cartItem ? cartItem.quantity : 0;

  const getTagClass = (tag) => {
    if (!tag) return '';
    const lower = tag.toLowerCase();
    if (lower.includes('organic') || lower.includes('farm')) return 'tag-organic';
    if (lower.includes('luxury') || lower.includes('chef') || lower.includes('dop')) return 'tag-luxury';
    if (lower.includes('bestseller')) return 'tag-bestseller';
    return '';
  };

  return (
    <div className="nb-product-card">
      {/* Product Image Container */}
      <div className="nb-card-img-container">
        <img
          src={product.image}
          alt={product.name}
          className="nb-card-img"
          loading="lazy"
        />

        {/* Promotional Badge */}
        {product.tag && (
          <span className={`nb-badge-tag ${getTagClass(product.tag)}`}>
            {product.tag}
          </span>
        )}

        {/* Dietary Indicator */}
        <div
          className={`nb-dietary-icon ${product.isVeg ? 'veg' : 'nonveg'}`}
          title={product.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        />

        {/* Quick View Button */}
        <button
          type="button"
          className="nb-quickview-btn"
          onClick={() => setQuickViewProduct(product)}
        >
          <Eye size={14} />
          <span>Quick View</span>
        </button>
      </div>

      {/* Card Content */}
      <div className="nb-card-body">
        {/* Origin & Brand */}
        <div className="nb-card-origin">
          {product.brand} • {product.origin}
        </div>

        {/* Title */}
        <h3
          className="nb-card-title"
          title={product.name}
          onClick={() => setQuickViewProduct(product)}
          style={{ cursor: 'pointer' }}
        >
          {product.name}
        </h3>

        {/* Unit */}
        <div className="nb-card-unit">{product.unit}</div>

        {/* Rating */}
        <div className="nb-card-rating">
          <Star size={13} fill="#f59e0b" stroke="#f59e0b" />
          <span>{product.rating}</span>
          <span className="nb-card-reviews">({product.reviewsCount})</span>
        </div>

        {/* Price & Action */}
        <div className="nb-card-footer">
          <div className="nb-price-wrap">
            <div className="nb-current-price">
              <span>₹{product.price}</span>
              {product.mrp && product.mrp > product.price && (
                <span className="nb-original-mrp">₹{product.mrp}</span>
              )}
            </div>
          </div>

          {qtyInCart === 0 ? (
            <button
              type="button"
              className="nb-add-btn"
              onClick={() => addToCart(product, 1)}
            >
              <Plus size={15} />
              <span>ADD</span>
            </button>
          ) : (
            <div className="nb-stepper">
              <button
                type="button"
                className="nb-stepper-btn"
                onClick={() => updateQuantity(product.id, qtyInCart - 1)}
                title="Decrease"
              >
                <Minus size={14} />
              </button>
              <span className="nb-stepper-val">{qtyInCart}</span>
              <button
                type="button"
                className="nb-stepper-btn"
                onClick={() => updateQuantity(product.id, qtyInCart + 1)}
                title="Increase"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Sync to Smart Pantry Shortcut */}
        <button
          type="button"
          className="nb-card-pantry-btn"
          onClick={() => syncToPantry(product, 2)}
          title="Track in your smart pantry inventory"
        >
          <Layers size={13} />
          <span>Sync to My Pantry</span>
        </button>
      </div>
    </div>
  );
};
