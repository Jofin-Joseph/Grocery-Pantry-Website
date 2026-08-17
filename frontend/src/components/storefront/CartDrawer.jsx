import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Sparkles,
  Truck,
  Tag,
  ArrowRight,
  CheckCircle,
  Clock,
  Check
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    subtotal,
    originalTotal,
    productSavings,
    couponDiscountAmount,
    appliedDiscount,
    deliveryFee,
    isFreeDelivery,
    FREE_DELIVERY_THRESHOLD,
    grandTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    couponCode,
    setCouponCode,
    deliverySlot,
    setDeliverySlot,
    selectedLocation,
    triggerCheckoutSuccess,
    showToast,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const neededForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const handleCheckout = () => {
    triggerCheckoutSuccess();
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
    }, 1500);
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setOrderPlaced(false);
  };

  return (
    <div
      className={`nb-cart-backdrop ${isCartOpen ? 'open' : ''}`}
      onClick={handleClose}
    >
      <div className="nb-cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="nb-cart-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <ShoppingBag size={22} color="var(--nb-gold)" />
            <h2 className="nb-cart-title">Your Gourmet Cart</h2>
          </div>
          <button
            type="button"
            className="nb-cart-close"
            onClick={handleClose}
            title="Close Cart"
          >
            <X size={20} />
          </button>
        </div>

        {orderPlaced ? (
          /* Order Placed Success State */
          <div
            style={{
              padding: '3.5rem 2rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                background: 'var(--nb-emerald-light)',
                color: 'var(--nb-emerald)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CheckCircle size={44} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--nb-emerald-dark)' }}>
              Order Confirmed! 🎉
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--nb-text-muted)', lineHeight: 1.6 }}>
              Your ZWAT gourmet & grocery order is being handpicked & packed in temperature-controlled boxes for delivery to{' '}
              <strong>{selectedLocation.area}</strong>.
            </p>
            <div
              style={{
                background: 'var(--nb-gold-light)',
                padding: '0.85rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                color: 'var(--nb-gold-dark)',
                fontWeight: 700,
                border: '1px solid rgba(203, 162, 88, 0.4)',
              }}
            >
              ⚡ Estimated Delivery: Today in 45-60 mins
            </div>
            <button
              type="button"
              className="nb-checkout-btn"
              style={{ width: '100%', marginTop: '1.5rem' }}
              onClick={handleClose}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Tracker */}
            <div className="nb-free-shipping-box">
              <div className="nb-free-shipping-text">
                <Truck size={16} />
                <span>
                  {isFreeDelivery
                    ? '🎉 You have unlocked Free Gourmet Delivery!'
                    : `Add ₹${neededForFree} more for Free Express Delivery`}
                </span>
              </div>
              <div className="nb-progress-bg">
                <div
                  className="nb-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            {cartItems.length === 0 ? (
              <div className="nb-empty-cart">
                <div className="nb-empty-cart-icon">
                  <ShoppingBag size={34} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--nb-emerald-dark)' }}>
                  Your Cart is Empty
                </h3>
                <p style={{ fontSize: '0.85rem', maxWidth: '280px' }}>
                  Explore aged basmati, unpolished dals, Vedic A2 ghee, farm-fresh produce, and world cheeses.
                </p>
                <button
                  type="button"
                  className="nb-hero-cta"
                  style={{ padding: '0.65rem 1.5rem', fontSize: '0.85rem' }}
                  onClick={handleClose}
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              <>
                <div className="nb-cart-items-wrap">
                  {cartItems.map((item) => (
                    <div key={item.id} className="nb-cart-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="nb-cart-item-img"
                      />
                      <div className="nb-cart-item-info">
                        <div className="nb-cart-item-title">{item.name}</div>
                        <div className="nb-cart-item-unit">
                          {item.brand} • {item.unit}
                        </div>
                        <div className="nb-cart-item-bottom">
                          <span className="nb-cart-item-price">
                            ₹{item.price * item.quantity}
                          </span>

                          <div className="nb-stepper">
                            <button
                              type="button"
                              className="nb-stepper-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="nb-stepper-val" style={{ fontSize: '0.75rem' }}>
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="nb-stepper-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            style={{ color: '#94a3b8', padding: '4px' }}
                            title="Remove item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code Box */}
                <div className="nb-coupon-box">
                  {appliedDiscount ? (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--nb-emerald-dark)', fontWeight: 700, fontSize: '0.82rem' }}>
                        <Tag size={15} color="var(--nb-emerald)" />
                        <span>{appliedDiscount.label} applied (-₹{couponDiscountAmount})</span>
                      </div>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        style={{ color: 'var(--nb-red)', fontSize: '0.75rem', fontWeight: 700 }}
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div>
                      <form
                        className="nb-coupon-form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          applyCoupon(couponCode);
                        }}
                      >
                        <input
                          type="text"
                          className="nb-coupon-input"
                          placeholder="Promo Code (e.g. GOURMET10)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                        />
                        <button type="submit" className="nb-coupon-apply-btn">
                          Apply
                        </button>
                      </form>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.45rem' }}>
                        <button
                          type="button"
                          onClick={() => {
                            setCouponCode('GOURMET10');
                            applyCoupon('GOURMET10');
                          }}
                          style={{ fontSize: '0.7rem', color: 'var(--nb-emerald)', fontWeight: 700 }}
                        >
                          🏷️ GOURMET10 (10% off)
                        </button>
                        <span style={{ color: '#ccc' }}>•</span>
                        <button
                          type="button"
                          onClick={() => {
                            setCouponCode('FRESH20');
                            applyCoupon('FRESH20');
                          }}
                          style={{ fontSize: '0.7rem', color: 'var(--nb-emerald)', fontWeight: 700 }}
                        >
                          🏷️ FRESH20 (₹20 off)
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Delivery Slot Selection */}
                <div className="nb-slot-box">
                  <div className="nb-slot-label">Delivery Slot</div>
                  <div className="nb-slot-options">
                    <button
                      type="button"
                      className={`nb-slot-btn ${deliverySlot === 'express' ? 'active' : ''}`}
                      onClick={() => setDeliverySlot('express')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}>
                        <Clock size={13} color="var(--nb-emerald)" />
                        <span>⚡ Express 2-Hrs</span>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--nb-text-muted)' }}>
                        Delivery by {(new Date(Date.now() + 2 * 3600000)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </button>

                    <button
                      type="button"
                      className={`nb-slot-btn ${deliverySlot === 'standard' ? 'active' : ''}`}
                      onClick={() => setDeliverySlot('standard')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }}>
                        <Truck size={13} color="var(--nb-gold-dark)" />
                        <span>Morning Slot</span>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--nb-text-muted)' }}>
                        Tomorrow, 7:00 AM - 10:00 AM
                      </div>
                    </button>
                  </div>
                </div>

                {/* Bill Summary */}
                <div className="nb-cart-footer">
                  <div className="nb-bill-row">
                    <span>Item Total</span>
                    <span>₹{subtotal}</span>
                  </div>

                  {productSavings > 0 && (
                    <div className="nb-bill-row" style={{ color: 'var(--nb-emerald)' }}>
                      <span>Catalogue Savings</span>
                      <span>-₹{productSavings}</span>
                    </div>
                  )}

                  {couponDiscountAmount > 0 && (
                    <div className="nb-bill-row" style={{ color: 'var(--nb-emerald)' }}>
                      <span>Coupon Discount</span>
                      <span>-₹{couponDiscountAmount}</span>
                    </div>
                  )}

                  <div className="nb-bill-row">
                    <span>Delivery Charge</span>
                    <span>{deliveryFee === 0 ? <strong style={{ color: 'var(--nb-emerald)' }}>FREE</strong> : `₹${deliveryFee}`}</span>
                  </div>

                  <div className="nb-bill-row total">
                    <span>To Pay</span>
                    <span>₹{grandTotal}</span>
                  </div>

                  <button
                    type="button"
                    className="nb-checkout-btn"
                    onClick={handleCheckout}
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};
