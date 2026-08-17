import React, { useState } from 'react';
import { Leaf, Mail, MapPin, ShieldCheck, Send } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const NaturesBasketFooter = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useCart();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      showToast('Thank you for subscribing to ZWAT Gourmet & Grocery Club! 🌿 Voucher sent to your email.');
      setEmail('');
    }
  };

  return (
    <footer className="nb-footer">
      <div className="nb-footer-top">
        {/* Brand Column */}
        <div className="nb-footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'var(--nb-gold)',
                color: 'var(--nb-emerald-deep)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Leaf size={22} />
            </div>
            <span className="nb-footer-logo-title">ZWAT</span>
          </div>

          <p className="nb-footer-sub">
            India's premier daily gourmet and grocery destination for authentic farm-fresh staples, unpolished dals, Vedic A2 Bilona ghee, single-origin spices, artisanal cheeses, and international pantry ingredients.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={14} color="var(--nb-gold)" />
              <span>Email: contact@zwat.app</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={14} color="var(--nb-gold)" />
              <span>Headquarters: Mumbai, Maharashtra, India</span>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="nb-footer-col-title">Departments</h4>
          <ul className="nb-footer-links">
            <li><a href="#indian-staples" className="nb-footer-link">Indian Dals, Rice & Atta</a></li>
            <li><a href="#ghee-oils" className="nb-footer-link">A2 Ghee & Wood-Pressed Oils</a></li>
            <li><a href="#spices-dryfruits" className="nb-footer-link">Spices & Royal Dry Fruits</a></li>
            <li><a href="#produce" className="nb-footer-link">Fresh Produce & Hydroponics</a></li>
            <li><a href="#dairy" className="nb-footer-link">Artisanal Dairy & Paneer</a></li>
            <li><a href="#global" className="nb-footer-link">The Global Gourmet Pantry</a></li>
          </ul>
        </div>

        {/* Information & Services */}
        <div>
          <h4 className="nb-footer-col-title">Quick Access</h4>
          <ul className="nb-footer-links">
            <li><a href="/login" className="nb-footer-link">Login Page</a></li>
            <li><span className="nb-footer-link" style={{ cursor: 'pointer' }}>Express 2-Hr Delivery</span></li>
            <li><span className="nb-footer-link" style={{ cursor: 'pointer' }}>ZWAT Rewards Club</span></li>
            <li><span className="nb-footer-link" style={{ cursor: 'pointer' }}>Quality & Cold-Chain Policy</span></li>
            <li><span className="nb-footer-link" style={{ cursor: 'pointer' }}>Store Locator (Mumbai, Delhi, BLR)</span></li>
            <li><span className="nb-footer-link" style={{ cursor: 'pointer' }}>Corporate & Festive Hampers</span></li>
          </ul>
        </div>

        {/* Newsletter & Loyalty */}
        <div>
          <h4 className="nb-footer-col-title">ZWAT Gourmet Club</h4>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.5 }}>
            Subscribe to receive curated Indian & gourmet chef recipes, early seasonal harvest alerts, and <strong>₹100 OFF</strong> on your first order.
          </p>

          <form className="nb-newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              className="nb-newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="nb-newsletter-btn" title="Subscribe">
              <Send size={15} />
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.75rem',
                color: 'var(--nb-gold-light)',
                background: 'rgba(255,255,255,0.06)',
                padding: '0.35rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <ShieldCheck size={14} color="var(--nb-gold)" />
              <span>100% Quality & Freshness Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      <div className="nb-footer-bottom">
        <p>
          © {new Date().getFullYear()} ZWAT Limited. All Rights Reserved. The Daily Gourmet & Indian Grocery Supermarket.
        </p>
      </div>
    </footer>
  );
};
