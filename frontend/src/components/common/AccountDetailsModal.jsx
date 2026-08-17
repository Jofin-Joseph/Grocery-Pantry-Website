import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePantry } from '../../context/PantryContext';
import { useCart } from '../../context/CartContext';
import {
  X,
  User,
  Mail,
  Calendar,
  ShieldCheck,
  Package,
  HeartPulse,
  Radar,
  LogOut,
  ArrowRight,
  Sparkles,
  MapPin,
  LogIn
} from 'lucide-react';

export const AccountDetailsModal = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const pantry = usePantry ? usePantry() : null;
  const { selectedLocation } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };

  const handleNavigate = (path) => {
    onClose();
    navigate(path);
  };

  const stats = pantry?.stats || { total_items: 0, health_score: 100, running_low: 0 };
  const itemsCount = pantry?.items?.length || 0;

  return (
    <div className="nb-modal-backdrop" onClick={onClose} style={{ zIndex: 100 }}>
      <div
        className="nb-modal-box"
        style={{
          maxWidth: '520px',
          gridTemplateColumns: '1fr',
          padding: '2rem',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--bg-surface, #0f172a)',
          color: 'var(--text-main, #f8fafc)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          border: '1px solid var(--border-subtle, rgba(255, 255, 255, 0.1))'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="nb-modal-close"
          onClick={onClose}
          style={{ color: 'var(--text-muted, #94a3b8)', top: '16px', right: '16px' }}
        >
          <X size={20} />
        </button>

        {isAuthenticated && user ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Header: User Avatar & Main Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)',
                  flexShrink: 0
                }}
              >
                {user.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', margin: 0 }}>
                    {user.first_name ? `${user.first_name} (${user.username})` : user.username}
                  </h2>
                  <span
                    style={{
                      background: 'rgba(16, 185, 129, 0.15)',
                      color: '#10b981',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <ShieldCheck size={12} />
                    Verified Member
                  </span>
                </div>
                <div style={{ color: 'var(--text-muted, #94a3b8)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.email || 'No email provided'}
                  </span>
                </div>
              </div>
            </div>

            {/* Account Metadata Badges */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '0.75rem',
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '1rem',
                borderRadius: 'var(--radius-lg, 12px)',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Package size={13} color="#38bdf8" />
                  <span>Tracked Items</span>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.2rem' }}>
                  {itemsCount}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <HeartPulse size={13} color="#10b981" />
                  <span>Health Score</span>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#10b981', marginTop: '0.2rem' }}>
                  {stats.health_score || 100}%
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Radar size={13} color="#f59e0b" />
                  <span>Low Stock</span>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: stats.running_low > 0 ? '#f59e0b' : '#94a3b8', marginTop: '0.2rem' }}>
                  {stats.running_low || 0}
                </div>
              </div>
            </div>

            {/* Delivery Location Info */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                background: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: 'var(--radius-md, 8px)',
                fontSize: '0.85rem'
              }}
            >
              <MapPin size={18} color="#10b981" />
              <div>
                <span style={{ fontWeight: 700, color: '#ffffff' }}>Delivery Address: </span>
                <span style={{ color: '#cbd5e1' }}>{selectedLocation?.area}, {selectedLocation?.city}</span>
              </div>
            </div>

            {/* Action Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'space-between', padding: '0.75rem 1rem' }}
                onClick={() => handleNavigate('/dashboard')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={16} />
                  <span>Open Full Dashboard</span>
                </div>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'space-between', padding: '0.75rem 1rem' }}
                onClick={() => handleNavigate('/inventory')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Package size={16} />
                  <span>Manage Pantry Inventory</span>
                </div>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'space-between', padding: '0.75rem 1rem' }}
                onClick={() => handleNavigate('/shopping-radar')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Radar size={16} />
                  <span>Shopping Radar & Restock</span>
                </div>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Logout Button */}
            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                onClick={handleLogout}
              >
                <LogOut size={16} />
                <span>Log Out of ZWAT</span>
              </button>
            </div>
          </div>
        ) : (
          /* Not Logged In State */
          <div style={{ textAlign: 'center', padding: '1.5rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.1)',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <User size={30} />
            </div>

            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
                Account Not Signed In
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted, #94a3b8)', maxWidth: '320px' }}>
                Sign in to view your personalized pantry health score, sync grocery orders, and access real-time stock radar.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', maxWidth: '280px' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => handleNavigate('/login')}
              >
                <LogIn size={16} />
                <span>Sign In / Register</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={onClose}
              >
                <span>Continue Shopping</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
