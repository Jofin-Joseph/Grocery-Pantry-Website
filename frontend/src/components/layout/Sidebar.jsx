import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Radar, 
  History, 
  Plus, 
  Sparkles,
  ShoppingBag,
  HeartPulse
} from 'lucide-react';
import { usePantry } from '../../context/PantryContext';

export const Sidebar = ({ onOpenAddItem, onCloseMobile }) => {
  const { lowStockItems, stats, seedDemoPantry, items } = usePantry();

  const urgentCount = lowStockItems.length;

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/inventory', label: 'Inventory', icon: Package, badge: items.length },
    { to: '/shopping-radar', label: 'Shopping Radar', icon: Radar, badge: urgentCount > 0 ? urgentCount : null, badgeColor: 'red' },
    { to: '/activity', label: 'Activity Logs', icon: History },
  ];

  return (
    <aside style={{
      width: '260px',
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      flexShrink: 0,
    }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem', marginBottom: '2rem' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          boxShadow: 'var(--shadow-glow-emerald)',
        }}>
          <ShoppingBag size={20} />
        </div>
        <div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.35rem', letterSpacing: '-0.03em', color: '#fff' }}>
            Zwat<span style={{ color: 'var(--primary)' }}>.</span>
          </span>
          <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
            Smart Pantry
          </span>
        </div>
      </div>

      {/* Quick Add CTA Button */}
      <button 
        className="btn btn-primary" 
        style={{ width: '100%', marginBottom: '1.5rem', justifyContent: 'center' }}
        onClick={() => {
          onOpenAddItem();
          if (onCloseMobile) onCloseMobile();
        }}
      >
        <Plus size={18} />
        <span>Add Pantry Item</span>
      </button>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
        <div style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0.5rem 0.75rem' }}>
          Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => {
                if (onCloseMobile) onCloseMobile();
              }}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.7rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.925rem',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                background: isActive ? 'var(--primary-light)' : 'transparent',
                transition: 'all var(--transition-fast)',
              })}
            >
              <Icon size={19} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge !== null && item.badge !== undefined && (
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px',
                    background: item.badgeColor === 'red' ? 'var(--status-red-bg)' : 'rgba(255, 255, 255, 0.08)',
                    color: item.badgeColor === 'red' ? 'var(--status-red)' : 'var(--text-secondary)',
                    border: item.badgeColor === 'red' ? '1px solid var(--status-red-border)' : 'none',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Pantry Health Quick Indicator Card */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '0.9rem 1rem', 
          marginBottom: '1rem',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <HeartPulse size={14} color="var(--primary)" /> Health Score
          </span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: stats.health_score >= 70 ? 'var(--status-green)' : 'var(--status-yellow)' }}>
            {stats.health_score}%
          </span>
        </div>
        <div style={{ width: '100%', height: '6px', background: '#1e293b', borderRadius: '999px', overflow: 'hidden' }}>
          <div 
            style={{ 
              height: '100%', 
              width: `${stats.health_score}%`, 
              background: stats.health_score >= 80 ? 'var(--status-green)' : stats.health_score >= 50 ? 'var(--status-yellow)' : 'var(--status-red)',
              borderRadius: '999px',
              transition: 'width 0.4s ease'
            }}
          />
        </div>
      </div>

      {/* Quick Demo Seed */}
      <button 
        className="btn btn-ghost" 
        style={{ 
          width: '100%', 
          fontSize: '0.825rem', 
          justifyContent: 'center',
          color: 'var(--text-muted)',
          border: '1px dashed var(--border-subtle)',
          padding: '0.5rem'
        }}
        onClick={seedDemoPantry}
        title="Populate 12 sample pantry items"
      >
        <Sparkles size={14} />
        <span>Seed Demo Pantry</span>
      </button>
    </aside>
  );
};
