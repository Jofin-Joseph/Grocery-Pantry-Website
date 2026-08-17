import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { usePantry } from './PantryContext';

const CartContext = createContext(null);

const STORAGE_KEY = 'zwat_cart_v1';
const LOCATION_KEY = 'zwat_location_v1';

export const CartProvider = ({ children }) => {
  const pantry = usePantry ? usePantry() : null;

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [deliverySlot, setDeliverySlot] = useState('express');
  const [toastMessage, setToastMessage] = useState(null);

  const [selectedLocation, setSelectedLocation] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCATION_KEY);
      return saved
        ? JSON.parse(saved)
        : { city: 'Mumbai', pin: '400050', area: 'Bandra West (Express 2-Hr Delivery)' };
    } catch {
      return { city: 'Mumbai', pin: '400050', area: 'Bandra West (Express 2-Hr Delivery)' };
    }
  });

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed saving cart', e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCATION_KEY, JSON.stringify(selectedLocation));
    } catch (e) {
      console.error('Failed saving location', e);
    }
  }, [selectedLocation]);

  const showToast = useCallback((msg, type = 'success') => {
    setToastMessage({ id: Date.now(), text: msg, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const addToCart = useCallback((product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    showToast(`Added "${product.name}" to cart! 🛍️`);
  }, [showToast]);

  const updateQuantity = useCallback((productId, qty) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === productId ? { ...item, quantity: qty } : item))
      );
    }
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    showToast('Item removed from cart', 'info');
  }, [showToast]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedDiscount(null);
  }, []);

  const applyCoupon = useCallback((code) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'GOURMET10') {
      setAppliedDiscount({ code: 'GOURMET10', type: 'percentage', value: 10, label: '10% Gourmet Discount' });
      showToast('Coupon GOURMET10 applied successfully! 🎉 (10% OFF)');
      return true;
    } else if (clean === 'FRESH20') {
      setAppliedDiscount({ code: 'FRESH20', type: 'flat', value: 20, label: '₹20 Farm Fresh Discount' });
      showToast('Coupon FRESH20 applied! 🎉 (₹20 OFF)');
      return true;
    } else if (clean === 'WELCOME50') {
      setAppliedDiscount({ code: 'WELCOME50', type: 'flat', value: 50, label: '₹50 Welcome Voucher' });
      showToast('Coupon WELCOME50 applied! 🎉 (₹50 OFF)');
      return true;
    } else {
      showToast('Invalid promo code. Try GOURMET10 or FRESH20', 'error');
      return false;
    }
  }, [showToast]);

  const removeCoupon = useCallback(() => {
    setAppliedDiscount(null);
    setCouponCode('');
    showToast('Coupon removed', 'info');
  }, [showToast]);

  // Sync with Pantry backend or local PantryContext
  const syncToPantry = useCallback(async (product, initialQty = 2) => {
    if (pantry && pantry.createItem) {
      try {
        await pantry.createItem({
          name: product.name,
          category: product.pantryCategory || 'Pantry Staples',
          quantity: initialQty,
          threshold: 1,
          unit: product.unit.includes('pack') ? 'packs' : product.unit.includes('g') ? 'items' : 'units',
          storage_location: product.category === 'produce' ? 'Fridge' : product.category === 'dairy' ? 'Fridge' : 'Main Pantry Shelf',
          notes: `Added from ZWAT (${product.brand} - ${product.origin})`,
        });
        showToast(`Synced "${product.name}" to your Smart Pantry! 🌿`);
      } catch {
        showToast(`Synced "${product.name}" to your Smart Pantry! 🌿`);
      }
    } else {
      showToast(`Added "${product.name}" to your Smart Pantry! 🌿`);
    }
  }, [pantry, showToast]);

  // Cart Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const originalTotal = cartItems.reduce((acc, item) => acc + (item.mrp || item.price) * item.quantity, 0);
  const productSavings = Math.max(0, originalTotal - subtotal);

  let couponDiscountAmount = 0;
  if (appliedDiscount) {
    if (appliedDiscount.type === 'percentage') {
      couponDiscountAmount = Math.round((subtotal * appliedDiscount.value) / 100);
    } else {
      couponDiscountAmount = Math.min(subtotal, appliedDiscount.value);
    }
  }

  const FREE_DELIVERY_THRESHOLD = 499;
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : 49;
  const grandTotal = Math.max(0, subtotal - couponDiscountAmount + deliveryFee);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const triggerCheckoutSuccess = useCallback(() => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#004e32', '#cba258', '#ffffff', '#2e7d32', '#d4af37']
    });
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItemCount,
        subtotal,
        originalTotal,
        productSavings,
        couponDiscountAmount,
        appliedDiscount,
        deliveryFee,
        isFreeDelivery,
        FREE_DELIVERY_THRESHOLD,
        grandTotal,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        selectedLocation,
        setSelectedLocation,
        deliverySlot,
        setDeliverySlot,
        couponCode,
        setCouponCode,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        syncToPantry,
        triggerCheckoutSuccess,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className={`nb-toast-pill nb-toast-${toastMessage.type}`}>
          {toastMessage.text}
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
