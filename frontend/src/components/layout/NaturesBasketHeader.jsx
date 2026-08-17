import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Search,
  ShoppingBag,
  User,
  LogIn,
  Clock,
  ShieldCheck,
  ChevronDown,
  X,
  Leaf
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { AccountDetailsModal } from '../common/AccountDetailsModal';
import { CITIES_DELIVERY } from '../../data/groceryData';

export const NaturesBasketHeader = ({ onSearchChange, searchTerm }) => {
  const { totalItemCount, setIsCartOpen, selectedLocation, setSelectedLocation } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchTerm || '');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearchChange) onSearchChange(localSearch);
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    if (onSearchChange) onSearchChange('');
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="nb-topbar">
        <div className="nb-topbar-left">
          <div className="nb-topbar-pill">
            <Clock size={13} />
            <span>Express 2-Hr Delivery Active</span>
          </div>
          <span style={{ opacity: 0.8 }}>🌟 Free Gourmet Delivery on orders above ₹499</span>
        </div>

        <div className="nb-topbar-right">
          <Link to="/login" className="nb-topbar-link">
            <LogIn size={13} />
            <span>Login Page</span>
          </Link>
          <span style={{ opacity: 0.4 }}>|</span>
          <span className="nb-topbar-link">
            <ShieldCheck size={13} />
            <span>100% Quality Guarantee</span>
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="nb-main-header">
        <div className="nb-header-container">
          {/* Brand Logo */}
          <Link to="/" className="nb-logo">
            <div className="nb-logo-icon">
              <Leaf size={24} />
            </div>
            <div className="nb-logo-text">
              <span className="nb-logo-title">ZWAT</span>
              <span className="nb-logo-sub">The Daily Gourmet & Indian Grocery</span>
            </div>
          </Link>

          {/* Delivery Location Selector */}
          <button
            type="button"
            className="nb-location-btn"
            onClick={() => setShowLocationModal(true)}
            title="Change Delivery Location"
          >
            <MapPin size={18} color="var(--nb-emerald)" />
            <div className="nb-location-info">
              <span className="nb-location-label">Deliver To</span>
              <span className="nb-location-val">{selectedLocation.area.split(' ')[0]}, {selectedLocation.city}</span>
            </div>
            <ChevronDown size={14} color="var(--nb-emerald)" />
          </button>

          {/* Search Bar */}
          <div className="nb-search-wrap">
            <form className="nb-search-bar" onSubmit={handleSearchSubmit}>
              <Search size={18} color="#6b8073" />
              <input
                type="text"
                className="nb-search-input"
                placeholder="Search basmati, A2 ghee, saffron, paneer, atta, spices..."
                value={localSearch}
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  if (onSearchChange) onSearchChange(e.target.value);
                }}
              />
              {localSearch && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  style={{ color: '#8b9f94', marginRight: '6px' }}
                >
                  <X size={16} />
                </button>
              )}
              <button type="submit" className="nb-search-submit" title="Search">
                <Search size={16} />
              </button>
            </form>
          </div>

          {/* Header Action Buttons */}
          <div className="nb-header-actions">
            {/* Login Page Button */}
            <Link to="/login" className="nb-action-btn nb-pantry-badge-btn" title="Login Page">
              <LogIn size={17} />
              <span>Login Page</span>
            </Link>

            {/* User Account */}
            <button
              type="button"
              className="nb-action-btn"
              onClick={() => setShowAccountModal(true)}
              title="My Account Details"
            >
              <User size={18} />
              <span>{isAuthenticated && user?.username ? user.username : 'Account'}</span>
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              className="nb-cart-trigger"
              onClick={() => setIsCartOpen(true)}
              title="Open Gourmet Cart"
            >
              <ShoppingBag size={19} />
              <span>Cart</span>
              <span className="nb-cart-count-pill">{totalItemCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Account Details Modal */}
      <AccountDetailsModal
        isOpen={showAccountModal}
        onClose={() => setShowAccountModal(false)}
      />

      {/* Location Selector Modal */}
      {showLocationModal && (
        <div className="nb-modal-backdrop" onClick={() => setShowLocationModal(false)}>
          <div
            className="nb-modal-box"
            style={{ maxWidth: '520px', gridTemplateColumns: '1fr', padding: '2rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="nb-modal-close"
              onClick={() => setShowLocationModal(false)}
            >
              <X size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--nb-emerald-light)',
                  color: 'var(--nb-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MapPin size={22} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--nb-emerald-dark)' }}>
                  Select Delivery Location
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--nb-text-muted)' }}>
                  Select your neighbourhood for express 2-hour gourmet delivery
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {CITIES_DELIVERY.map((loc, idx) => {
                const isSelected =
                  selectedLocation.city === loc.city && selectedLocation.pin === loc.pin;
                return (
                  <button
                    key={idx}
                    type="button"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: isSelected
                        ? '2px solid var(--nb-emerald)'
                        : '1px solid var(--nb-border)',
                      background: isSelected ? 'var(--nb-emerald-light)' : '#ffffff',
                      textAlign: 'left',
                      transition: 'var(--tr-fast)',
                    }}
                    onClick={() => {
                      setSelectedLocation(loc);
                      setShowLocationModal(false);
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--nb-text-dark)' }}>
                        {loc.city} — {loc.pin}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--nb-text-muted)' }}>
                        {loc.area}
                      </div>
                    </div>
                    {isSelected && (
                      <span
                        style={{
                          background: 'var(--nb-emerald)',
                          color: '#ffffff',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-full)',
                        }}
                      >
                        Active
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
