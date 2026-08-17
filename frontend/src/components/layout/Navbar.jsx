import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { usePantry } from '../../context/PantryContext';
import { 
  Menu, 
  Search, 
  Radar, 
  LogOut, 
  User as UserIcon, 
  ChevronDown, 
  Plus, 
  Sparkles,
  ShoppingBag,
  ShieldCheck
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AccountDetailsModal } from '../common/AccountDetailsModal';

export const Navbar = ({ onToggleMobile, onOpenAddItem }) => {
  const { user, logout } = useAuth();
  const { lowStockItems, searchQuery, setSearchQuery, seedDemoPantry } = usePantry();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <header style={{
        height: '70px',
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}>
        {/* Left: Mobile menu toggle + Global Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1, maxWidth: '480px' }}>
          <button
            onClick={onToggleMobile}
            className="btn btn-ghost btn-icon"
            style={{ display: 'none' }}
            id="mobile-nav-toggle"
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>

          <div className="search-input-wrapper" style={{ width: '100%' }}>
            <Search size={16} />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search pantry items (e.g. Rice, Sugar, Pasta)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ fontSize: '0.9rem', padding: '0.55rem 1rem 0.55rem 2.6rem' }}
            />
          </div>
        </div>

        {/* Right: Actions, Shopping Radar Alert, User Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Storefront Quick Link */}
          <Link
            to="/"
            className="btn btn-ghost btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            title="Go to ZWAT Storefront"
          >
            <ShoppingBag size={16} color="var(--primary)" />
            <span>Storefront</span>
          </Link>

          {/* Shopping Radar Quick Link */}
          <Link
            to="/shopping-radar"
            className="btn btn-secondary btn-sm"
            style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            title="View Shopping Radar"
          >
            <Radar size={16} color="var(--primary)" />
            <span style={{ display: 'none', mdDisplay: 'inline' }}>Radar</span>
            {lowStockItems.length > 0 && (
              <span
                style={{
                  background: 'var(--status-red)',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.4rem',
                  borderRadius: '999px',
                }}
              >
                {lowStockItems.length}
              </span>
            )}
          </Link>

          {/* User Profile Dropdown */}
          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="btn btn-ghost"
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                {user?.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div style={{ textAlign: 'left', display: 'none', mdDisplay: 'block' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.2 }}>
                  {user?.username || 'User'}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {user?.email || 'Logged in'}
                </div>
              </div>
              <ChevronDown size={14} color="var(--text-muted)" />
            </button>

            {/* Dropdown Menu */}
            {userDropdownOpen && (
              <div
                className="glass-panel-elevated"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '230px',
                  padding: '0.5rem',
                  zIndex: 50,
                  animation: 'slideUp 0.15s ease-out',
                }}
              >
                <div style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '0.4rem' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    {user?.username}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user?.email || 'pantry-manager@zwat.app'}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    setAccountModalOpen(true);
                  }}
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.85rem', padding: '0.5rem 0.75rem', color: 'var(--primary)' }}
                >
                  <UserIcon size={16} color="var(--primary)" />
                  Account Details
                </button>

                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    onOpenAddItem();
                  }}
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
                >
                  <Plus size={16} color="var(--primary)" />
                  Add Item
                </button>

                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    seedDemoPantry();
                  }}
                  className="btn btn-ghost"
                  style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
                >
                  <Sparkles size={16} color="var(--status-yellow)" />
                  Seed Sample Pantry
                </button>

                <div style={{ borderTop: '1px solid var(--border-subtle)', margin: '0.4rem 0' }} />

                <button
                  onClick={handleLogout}
                  className="btn btn-ghost"
                  style={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    fontSize: '0.85rem',
                    padding: '0.5rem 0.75rem',
                    color: 'var(--status-red)',
                  }}
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Account Details Modal */}
      <AccountDetailsModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
      />
    </>
  );
};
