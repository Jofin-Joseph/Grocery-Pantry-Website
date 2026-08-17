import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Lock, User, Mail, ArrowRight, AlertCircle, Sparkles, UserPlus, LogIn, CheckCircle2 } from 'lucide-react';

export const LoginPage = () => {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active tab: 'login' | 'register'
  const initialTab = searchParams.get('tab') === 'register' ? 'register' : 'login';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Login Form States
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form States
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regFirstName, setRegFirstName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPasswordConfirm, setRegPasswordConfirm] = useState('');

  // General Status States
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'register' || tab === 'login') {
      setActiveTab(tab);
      setError('');
    }
  }, [searchParams]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setError('');
    setSuccessMsg('');
    setSearchParams({ tab });
  };

  // Handle Sign In Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginUsername.trim() || !loginPassword) {
      setError('Please enter both your username and password.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await login(loginUsername.trim(), loginPassword);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login error:', err);
      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Invalid username or password. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Register Submit
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regUsername.trim() || !regPassword) {
      setError('Please fill in your desired username and password.');
      return;
    }

    if (regPassword !== regPasswordConfirm) {
      setError('Passwords do not match. Please verify and retype.');
      return;
    }

    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await register({
        username: regUsername.trim(),
        email: regEmail.trim(),
        first_name: regFirstName.trim(),
        password: regPassword,
        password_confirm: regPasswordConfirm,
      });
      setSuccessMsg('Account created successfully! Redirecting...');
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 600);
    } catch (err) {
      console.error('Registration error:', err);
      if (err.response?.data) {
        const data = err.response.data;
        if (data.username) setError(`Username: ${data.username[0]}`);
        else if (data.password) setError(`Password: ${data.password[0]}`);
        else if (data.email) setError(`Email: ${data.email[0]}`);
        else setError('Registration failed. Please check your information.');
      } else {
        setError('Unable to register account. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Fast Demo Login
  const handleDemoLogin = async () => {
    try {
      setError('');
      setLoading(true);
      await login('demo', 'password123');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setLoginUsername('demo');
      setLoginPassword('password123');
      setError('Demo account not found yet. You can sign in or create a new account below!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        background: 'radial-gradient(ellipse at 50% 20%, rgba(16, 185, 129, 0.08) 0%, #080d16 100%)',
      }}
    >
      <div
        className="glass-panel-elevated"
        style={{
          width: '100%',
          maxWidth: '460px',
          padding: '2.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          position: 'relative',
        }}
      >
        {/* Top Brand Logo */}
        <div style={{ textAlign: 'center' }}>
          <Link
            to="/"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-glow-emerald)',
                marginBottom: '0.75rem',
              }}
            >
              <ShoppingBag size={26} />
            </div>

            <h1 style={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.25rem', color: '#ffffff' }}>
              Welcome to ZWAT<span style={{ color: 'var(--primary)' }}>.</span>
            </h1>
          </Link>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            "Know what you have before you buy what you don't need."
          </p>
        </div>

        {/* Currently Signed In Banner */}
        {isAuthenticated && user && (
          <div
            style={{
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              borderRadius: 'var(--radius-md, 8px)',
              padding: '0.75rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>
                Signed in as <span style={{ color: '#38bdf8' }}>{user.username}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.email || 'Active pantry session'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }}
                onClick={() => navigate('/inventory')}
              >
                <span>Pantry</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ color: '#ef4444', fontSize: '0.75rem', padding: '0.35rem 0.65rem' }}
                onClick={logout}
              >
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab Switcher: Sign In vs Register */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '4px',
            borderRadius: 'var(--radius-lg, 12px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <button
            type="button"
            onClick={() => switchTab('login')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.65rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'login' ? 'var(--primary, #10b981)' : 'transparent',
              color: activeTab === 'login' ? '#ffffff' : 'var(--text-muted, #94a3b8)',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <LogIn size={16} />
            <span>Sign In</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('register')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.65rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'register' ? 'var(--primary, #10b981)' : 'transparent',
              color: activeTab === 'register' ? '#ffffff' : 'var(--text-muted, #94a3b8)',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <UserPlus size={16} />
            <span>New User? Register</span>
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              background: 'var(--status-red-bg, rgba(239, 68, 68, 0.1))',
              border: '1px solid var(--status-red-border, rgba(239, 68, 68, 0.3))',
              borderRadius: 'var(--radius-md, 8px)',
              padding: '0.75rem 1rem',
              color: '#fca5a5',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <AlertCircle size={16} flexShrink={0} />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMsg && (
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 'var(--radius-md, 8px)',
              padding: '0.75rem 1rem',
              color: '#6ee7b7',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <CheckCircle2 size={16} flexShrink={0} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* TAB 1: SIGN IN FORM */}
        {activeTab === 'login' && (
          <>
            {/* Demo 1-Click Login Banner */}
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid var(--border-highlight, rgba(16, 185, 129, 0.2))',
                borderRadius: 'var(--radius-md, 8px)',
                padding: '0.85rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main, #ffffff)' }}>
                  Instant Demo Login
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted, #94a3b8)' }}>
                  One click demo credentials (demo / password123)
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleDemoLogin}
                disabled={loading}
              >
                <Sparkles size={14} />
                <span>Demo Login</span>
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="username">
                  Username
                </label>
                <div className="search-input-wrapper">
                  <User size={16} />
                  <input
                    id="username"
                    type="text"
                    className="form-input search-input"
                    placeholder="Enter username (e.g. demo)"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <div className="search-input-wrapper">
                  <Lock size={16} />
                  <input
                    id="password"
                    type="password"
                    className="form-input search-input"
                    placeholder="Enter password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.8rem', marginTop: '0.25rem' }}
                disabled={loading}
              >
                <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted, #94a3b8)' }}>
              New to ZWAT?{' '}
              <button
                type="button"
                onClick={() => switchTab('register')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary, #10b981)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                  textDecoration: 'underline',
                }}
              >
                Create an account here
              </button>
            </div>
          </>
        )}

        {/* TAB 2: REGISTER NEW USER FORM */}
        {activeTab === 'register' && (
          <>
            <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-username">
                  Username *
                </label>
                <div className="search-input-wrapper">
                  <User size={16} />
                  <input
                    id="reg-username"
                    type="text"
                    className="form-input search-input"
                    placeholder="Choose a unique username"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-firstname">
                    First Name
                  </label>
                  <input
                    id="reg-firstname"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={regFirstName}
                    onChange={(e) => setRegFirstName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">
                    Email
                  </label>
                  <div className="search-input-wrapper">
                    <Mail size={16} />
                    <input
                      id="reg-email"
                      type="email"
                      className="form-input search-input"
                      placeholder="user@zwat.app"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-password">
                  Password *
                </label>
                <div className="search-input-wrapper">
                  <Lock size={16} />
                  <input
                    id="reg-password"
                    type="password"
                    className="form-input search-input"
                    placeholder="Minimum 6 characters"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-password-confirm">
                  Confirm Password *
                </label>
                <div className="search-input-wrapper">
                  <Lock size={16} />
                  <input
                    id="reg-password-confirm"
                    type="password"
                    className="form-input search-input"
                    placeholder="Re-enter password"
                    value={regPasswordConfirm}
                    onChange={(e) => setRegPasswordConfirm(e.target.value)}
                    autoComplete="new-password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.8rem', marginTop: '0.25rem' }}
                disabled={loading}
              >
                <span>{loading ? 'Creating Account...' : 'Register & Start Shopping'}</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted, #94a3b8)' }}>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => switchTab('login')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary, #10b981)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                  textDecoration: 'underline',
                }}
              >
                Sign in with your username
              </button>
            </div>
          </>
        )}

        {/* Storefront return link */}
        <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.75rem' }}>
          <Link to="/" style={{ color: 'var(--text-muted, #94a3b8)', fontSize: '0.8rem', textDecoration: 'none' }}>
            ← Return to ZWAT Storefront
          </Link>
        </div>
      </div>
    </div>
  );
};
