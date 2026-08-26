import { useState } from 'react';

// ─── Inline Styles (replaces need for extra CSS) ────────────────────────────
const S = {
  // Layout
  appContainer: {
    display: 'flex', height: '100vh', fontFamily: "'Segoe UI', sans-serif",
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    color: '#e0e0e0',
  },
  sidebar: {
    width: '230px', minWidth: '230px', background: 'rgba(255,255,255,0.05)',
    borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex',
    flexDirection: 'column', padding: '0', backdropFilter: 'blur(10px)',
  },
  brand: {
    padding: '1.5rem', fontSize: '1.3rem', fontWeight: 700,
    borderBottom: '1px solid rgba(255,255,255,0.1)', letterSpacing: '0.5px',
    color: '#fff',
  },
  navLinks: { listStyle: 'none', margin: 0, padding: '0.5rem 0', flex: 1 },
  navItem: (active) => ({
    padding: '0.75rem 1.5rem', cursor: 'pointer', fontSize: '0.9rem',
    borderLeft: active ? '3px solid #a78bfa' : '3px solid transparent',
    background: active ? 'rgba(167,139,250,0.15)' : 'transparent',
    color: active ? '#a78bfa' : '#b0b0c0',
    transition: 'all 0.2s', userSelect: 'none',
  }),
  logoutBtn: {
    margin: '1rem', padding: '0.6rem', cursor: 'pointer', borderRadius: '8px',
    background: 'rgba(239,68,68,0.15)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)',
    fontSize: '0.85rem', fontWeight: 600,
  },
  mainContent: { flex: 1, overflowY: 'auto', padding: '2rem' },

  // Glass panel
  glassPanel: {
    background: 'rgba(255,255,255,0.05)', borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.1)', padding: '2rem',
    backdropFilter: 'blur(10px)', marginBottom: '1.5rem',
  },
  headerTitle: { fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: '0.25rem' },
  subTitle: { color: '#8b8ba0', fontSize: '0.9rem', marginBottom: '1.5rem' },

  // Stats
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', margin: '1.5rem 0' },
  statCard: {
    background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '1.25rem',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  statTitle: { fontSize: '0.8rem', color: '#8b8ba0', textTransform: 'uppercase', letterSpacing: '0.5px' },
  statValue: { fontSize: '2rem', fontWeight: 700, color: '#fff', marginTop: '0.25rem' },

  // Forms
  formPage: {
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    height: '100vh', background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
  },
  formCard: {
    background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)',
    borderRadius: '20px', border: '1px solid rgba(255,255,255,0.12)',
    padding: '2.5rem', width: '100%', maxWidth: '420px',
  },
  formTitle: { fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: '0.25rem' },
  formSub: { color: '#8b8ba0', fontSize: '0.875rem', marginBottom: '1.75rem' },
  formGroup: { marginBottom: '1rem' },
  label: { display: 'block', fontSize: '0.8rem', color: '#a0a0b8', marginBottom: '0.4rem', fontWeight: 500 },
  input: {
    width: '100%', padding: '0.7rem 1rem', borderRadius: '10px', boxSizing: 'border-box',
    border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.07)',
    color: '#fff', fontSize: '0.95rem', outline: 'none',
  },
  btn: {
    width: '100%', padding: '0.75rem', borderRadius: '10px', border: 'none',
    background: 'linear-gradient(135deg, #7c3aed, #a78bfa)', color: '#fff',
    fontSize: '1rem', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem',
  },
  linkRow: { textAlign: 'center', marginTop: '1.25rem', color: '#8b8ba0', fontSize: '0.875rem' },
  link: { color: '#a78bfa', cursor: 'pointer', textDecoration: 'underline', background: 'none', border: 'none', fontSize: '0.875rem' },
  errorMsg: { background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', color: '#f87171', padding: '0.6rem 1rem', fontSize: '0.85rem', marginBottom: '1rem' },
  successMsg: { background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '8px', color: '#4ade80', padding: '0.6rem 1rem', fontSize: '0.85rem', marginBottom: '1rem' },

  // Table
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '1rem' },
  th: { textAlign: 'left', padding: '0.75rem', fontSize: '0.8rem', color: '#8b8ba0', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.1)' },
  td: { padding: '0.85rem 0.75rem', fontSize: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#d0d0e0' },
  badge: (color) => ({
    display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: '999px',
    fontSize: '0.75rem', fontWeight: 600,
    background: color === 'green' ? 'rgba(34,197,94,0.2)' : color === 'red' ? 'rgba(239,68,68,0.2)' : 'rgba(250,204,21,0.2)',
    color: color === 'green' ? '#4ade80' : color === 'red' ? '#f87171' : '#fbbf24',
  }),

  // Action buttons
  actionBtn: (color) => ({
    padding: '0.4rem 0.9rem', borderRadius: '6px', border: 'none', cursor: 'pointer',
    fontSize: '0.8rem', fontWeight: 600, marginRight: '0.4rem',
    background: color === 'primary' ? 'rgba(124,58,237,0.3)' : color === 'danger' ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.1)',
    color: color === 'primary' ? '#a78bfa' : color === 'danger' ? '#f87171' : '#e0e0e0',
  }),
  addBtn: {
    padding: '0.6rem 1.25rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
    background: 'linear-gradient(135deg, #7c3aed, #a78bfa)', color: '#fff',
    fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem',
  },
};

// ─── API helper ─────────────────────────────────────────────────────────────
const API = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

async function apiFetch(path, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(API + path, opts);
  const data = await res.json();
  return { ok: res.ok, data };
}

// ─── MINIMALIST AUTH STYLES ──────────────────────────────────────────────────
const A = {
  page: {
    minHeight: '100vh', display: 'flex', fontFamily: "'Inter', 'Segoe UI', sans-serif",
    background: '#f8f9fa',
  },
  // Left panel - branding
  left: {
    width: '45%', background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
    padding: '3rem', position: 'relative', overflow: 'hidden',
  },
  leftMobile: {
    display: 'none',
  },
  hotelIcon: {
    fontSize: '4rem', marginBottom: '1.5rem',
  },
  brandName: {
    fontSize: '2.5rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', marginBottom: '0.5rem',
  },
  brandTagline: {
    color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', textAlign: 'center', lineHeight: 1.6,
    maxWidth: '280px',
  },
  featureList: {
    marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem',
  },
  featureItem: {
    display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem',
  },
  featureDot: {
    width: '6px', height: '6px', borderRadius: '50%', background: '#a78bfa', flexShrink: 0,
  },
  // Right panel - form
  right: {
    flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
    alignItems: 'center', padding: '2rem',
  },
  formBox: {
    width: '100%', maxWidth: '420px',
  },
  // Role selector
  roleSelector: {
    display: 'flex', gap: '0', marginBottom: '2rem',
    background: '#f0f0f0', borderRadius: '10px', padding: '4px',
  },
  roleBtn: (active) => ({
    flex: 1, padding: '0.6rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
    fontSize: '0.875rem', fontWeight: 600, transition: 'all 0.2s',
    background: active ? '#fff' : 'transparent',
    color: active ? '#1a1a2e' : '#888',
    boxShadow: active ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
  }),
  formTitle: {
    fontSize: '1.75rem', fontWeight: 800, color: '#1a1a2e', marginBottom: '0.4rem',
    letterSpacing: '-0.5px',
  },
  formSub: {
    color: '#888', fontSize: '0.875rem', marginBottom: '1.75rem',
  },
  fieldGroup: {
    marginBottom: '1.1rem',
  },
  fieldLabel: {
    display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#444',
    marginBottom: '0.4rem', letterSpacing: '0.3px',
  },
  fieldInput: {
    width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', boxSizing: 'border-box',
    border: '1.5px solid #e5e7eb', background: '#fff', color: '#1a1a2e',
    fontSize: '0.95rem', outline: 'none', transition: 'border 0.2s',
    fontFamily: 'inherit',
  },
  submitBtn: (color) => ({
    width: '100%', padding: '0.85rem', borderRadius: '10px', border: 'none',
    background: color === 'admin'
      ? 'linear-gradient(135deg, #1a1a2e, #0f3460)'
      : 'linear-gradient(135deg, #7c3aed, #a78bfa)',
    color: '#fff', fontSize: '1rem', fontWeight: 700, cursor: 'pointer',
    marginTop: '0.5rem', letterSpacing: '0.3px', transition: 'opacity 0.2s',
  }),
  divider: {
    display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.25rem 0',
  },
  dividerLine: {
    flex: 1, height: '1px', background: '#e5e7eb',
  },
  dividerText: {
    color: '#aaa', fontSize: '0.75rem', fontWeight: 500,
  },
  switchLink: {
    textAlign: 'center', color: '#888', fontSize: '0.875rem', marginTop: '1.25rem',
  },
  switchBtn: {
    background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700,
    fontSize: '0.875rem', padding: 0,
  },
  errorBox: {
    background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px',
    color: '#dc2626', padding: '0.65rem 0.9rem', fontSize: '0.85rem', marginBottom: '1rem',
  },
  successBox: {
    background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px',
    color: '#16a34a', padding: '0.65rem 0.9rem', fontSize: '0.85rem', marginBottom: '1rem',
  },
  forgotLink: {
    background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem',
    color: '#7c3aed', fontWeight: 600, padding: 0, float: 'right', marginTop: '-0.1rem',
  },
  adminBadge: {
    display: 'inline-block', background: '#1a1a2e', color: '#fff',
    fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.5rem',
    borderRadius: '4px', marginLeft: '0.5rem', letterSpacing: '0.5px',
  },
};

// ─── LANDING PAGE (Role Selector) ────────────────────────────────────────────
function LandingPage({ goToAdminLogin, goToCustomerLogin, goToRegister }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🏨</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1a1a2e', margin: 0, letterSpacing: '-1px' }}>RoomVista</h1>
        <p style={{ color: '#888', marginTop: '0.5rem', fontSize: '1rem' }}>Hotel & Restaurant Management System</p>
      </div>

      {/* Role Cards */}
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
        {/* Admin Card */}
        <div onClick={goToAdminLogin} style={{
          background: '#1a1a2e', borderRadius: '20px', padding: '2.5rem 2rem',
          width: '220px', textAlign: 'center', cursor: 'pointer',
          boxShadow: '0 10px 40px rgba(26,26,46,0.2)', transition: 'transform 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👨‍💼</div>
          <h3 style={{ color: '#fff', fontWeight: 700, margin: '0 0 0.5rem', fontSize: '1.2rem' }}>Admin</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', margin: 0 }}>Manage hotel operations, staff, reports</p>
          <div style={{ marginTop: '1.5rem', background: '#a78bfa', borderRadius: '8px', padding: '0.5rem', color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>
            Sign In →
          </div>
        </div>

        {/* Customer Card */}
        <div onClick={goToCustomerLogin} style={{
          background: '#fff', borderRadius: '20px', padding: '2.5rem 2rem',
          width: '220px', textAlign: 'center', cursor: 'pointer',
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)', border: '1.5px solid #e5e7eb', transition: 'transform 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👤</div>
          <h3 style={{ color: '#1a1a2e', fontWeight: 700, margin: '0 0 0.5rem', fontSize: '1.2rem' }}>Customer</h3>
          <p style={{ color: '#888', fontSize: '0.8rem', margin: 0 }}>Book rooms, order food, view your bookings</p>
          <div style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg,#7c3aed,#a78bfa)', borderRadius: '8px', padding: '0.5rem', color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>
            Sign In →
          </div>
        </div>
      </div>

      <p style={{ color: '#888', fontSize: '0.875rem' }}>
        New here?{' '}
        <button onClick={goToRegister} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7c3aed', fontWeight: 700, fontSize: '0.875rem' }}>
          Create an account
        </button>
      </p>
    </div>
  );
}

// ─── FORGOT PASSWORD PAGE ─────────────────────────────────────────────────────
function ForgotPasswordPage({ goBack }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg]     = useState('');
  const [sent, setSent]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Check if email exists
    try {
      const { ok } = await apiFetch('/auth/forgot-password', 'POST', { email });
      setSent(true);
      setMsg('If this email is registered, you will receive reset instructions. Please check your email.');
    } catch {
      setSent(true);
      setMsg('If this email is registered, you will receive reset instructions. Please check your email.');
    }
  };

  return (
    <div style={{ ...A.page, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ ...A.formBox, maxWidth: '400px' }}>
        <button onClick={goBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7c3aed', fontWeight: 600, fontSize: '0.875rem', padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          ← Back to Login
        </button>
        <h2 style={A.formTitle}>Forgot Password?</h2>
        <p style={A.formSub}>Enter your email and we'll send you reset instructions.</p>

        {sent ? (
          <div style={A.successBox}>{msg}</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={A.fieldGroup}>
              <label style={A.fieldLabel}>Email Address</label>
              <input style={A.fieldInput} type="email" placeholder="your@email.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <button style={A.submitBtn('customer')} type="submit">Send Reset Instructions</button>
          </form>
        )}

        <div style={{ marginTop: '1.5rem', background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '8px', padding: '0.75rem 1rem', fontSize: '0.8rem', color: '#92400e' }}>
          💡 <strong>Tip:</strong> Since this is a demo system, you can check your password directly in the database, or contact the admin to reset it manually.
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN LOGIN PAGE ─────────────────────────────────────────────────────────
function AdminLoginPage({ onLogin, goToLanding, goToForgot }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { ok, data } = await apiFetch('/auth/login', 'POST', { email, password });
      if (ok) {
        if (data.role !== 'ADMIN') {
          setError('Access denied. This portal is for Admins only. Please use the Customer login.');
        } else {
          onLogin(data);
        }
      } else {
        setError(data.message || 'Invalid email or password');
      }
    } catch {
      setError('Cannot connect to server. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={A.page}>
      {/* Left Branding Panel */}
      <div style={{ ...A.left, display: 'flex' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05, backgroundImage: 'radial-gradient(circle at 20% 80%, #a78bfa 0%, transparent 50%), radial-gradient(circle at 80% 20%, #60a5fa 0%, transparent 50%)' }} />
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={A.hotelIcon}>🏨</div>
          <div style={A.brandName}>RoomVista</div>
          <div style={A.brandTagline}>Complete Hotel & Restaurant Management System</div>
          <div style={A.featureList}>
            {['Manage Rooms & Reservations', 'Restaurant & Orders', 'Staff Management', 'Billing & Reports', 'Events & Inventory'].map(f => (
              <div key={f} style={A.featureItem}><div style={A.featureDot} />{f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div style={A.right}>
        <div style={A.formBox}>
          <button onClick={goToLanding} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '0.8rem', padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            ← Back
          </button>

          <div style={{ display: 'inline-flex', alignItems: 'center', background: '#1a1a2e', borderRadius: '8px', padding: '0.3rem 0.75rem', marginBottom: '1.5rem' }}>
            <span style={{ color: '#a78bfa', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.5px' }}>👨‍💼 ADMIN PORTAL</span>
          </div>

          <h2 style={A.formTitle}>Welcome back</h2>
          <p style={A.formSub}>Sign in to manage RoomVista operations</p>

          {error && <div style={A.errorBox}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={A.fieldGroup}>
              <label style={A.fieldLabel}>EMAIL ADDRESS</label>
              <input style={A.fieldInput} type="email" placeholder="admin@roomvista.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div style={A.fieldGroup}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label style={{ ...A.fieldLabel, margin: 0 }}>PASSWORD</label>
                <button type="button" style={A.forgotLink} onClick={goToForgot}>Forgot password?</button>
              </div>
              <div style={{ position: 'relative' }}>
                <input style={{ ...A.fieldInput, paddingRight: '3rem' }} type={showPass ? 'text' : 'password'}
                  placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '0.85rem' }}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
            <button style={A.submitBtn('admin')} type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In as Admin'}
            </button>
          </form>

          <div style={{ ...A.switchLink, marginTop: '1.5rem' }}>
            Not an admin?{' '}
            <button style={{ ...A.switchBtn, color: '#7c3aed' }} onClick={goToLanding}>
              Go back to portal selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CUSTOMER LOGIN PAGE ──────────────────────────────────────────────────────
function CustomerLoginPage({ onLogin, goToLanding, goToRegister, goToForgot }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { ok, data } = await apiFetch('/auth/login', 'POST', { email, password });
      if (ok) { onLogin(data); }
      else { setError(data.message || 'Invalid email or password'); }
    } catch {
      setError('Cannot connect to server. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={A.page}>
      {/* Left Branding Panel */}
      <div style={{ ...A.left, display: 'flex', background: 'linear-gradient(145deg, #4c1d95 0%, #7c3aed 50%, #a78bfa 100%)' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 30% 70%, #fff 0%, transparent 60%)' }} />
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={A.hotelIcon}>🛎️</div>
          <div style={A.brandName}>Welcome</div>
          <div style={A.brandTagline}>Sign in to access your bookings, orders, and hotel services</div>
          <div style={A.featureList}>
            {['Book Hotel Rooms', 'Restaurant Orders', 'Track Reservations', 'Submit Feedback', 'Loyalty Points Rewards'].map(f => (
              <div key={f} style={A.featureItem}><div style={{ ...A.featureDot, background: '#fff' }} />{f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div style={A.right}>
        <div style={A.formBox}>
          <button onClick={goToLanding} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '0.8rem', padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            ← Back
          </button>

          <div style={{ display: 'inline-flex', alignItems: 'center', background: 'linear-gradient(135deg,#7c3aed,#a78bfa)', borderRadius: '8px', padding: '0.3rem 0.75rem', marginBottom: '1.5rem' }}>
            <span style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.5px' }}>👤 CUSTOMER PORTAL</span>
          </div>

          <h2 style={A.formTitle}>Sign in</h2>
          <p style={A.formSub}>Access your bookings and hotel services</p>

          {error && <div style={A.errorBox}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={A.fieldGroup}>
              <label style={A.fieldLabel}>EMAIL ADDRESS</label>
              <input style={A.fieldInput} type="email" placeholder="your@email.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div style={A.fieldGroup}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label style={{ ...A.fieldLabel, margin: 0 }}>PASSWORD</label>
                <button type="button" style={A.forgotLink} onClick={goToForgot}>Forgot password?</button>
              </div>
              <div style={{ position: 'relative' }}>
                <input style={{ ...A.fieldInput, paddingRight: '3rem' }} type={showPass ? 'text' : 'password'}
                  placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '0.85rem' }}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
            <button style={A.submitBtn('customer')} type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={A.divider}>
            <div style={A.dividerLine} /><span style={A.dividerText}>or</span><div style={A.dividerLine} />
          </div>

          <div style={A.switchLink}>
            Don't have an account?{' '}
            <button style={{ ...A.switchBtn, color: '#7c3aed' }} onClick={goToRegister}>
              Create one free
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE ────────────────────────────────────────────────────────────
function RegisterPage({ onLogin, goToLogin }) {
  const [form,    setForm]    = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    setLoading(true);
    try {
      const { ok, data } = await apiFetch('/auth/register', 'POST', {
        name: form.name, email: form.email, password: form.password
      });
      if (ok) {
        setSuccess('Account created! Signing you in...');
        setTimeout(async () => {
          const loginRes = await apiFetch('/auth/login', 'POST', { email: form.email, password: form.password });
          if (loginRes.ok) onLogin(loginRes.data);
          else goToLogin();
        }, 1000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch {
      setError('Cannot connect to server. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={A.page}>
      {/* Left Panel */}
      <div style={{ ...A.left, display: 'flex', background: 'linear-gradient(145deg, #1a1a2e 0%, #7c3aed 100%)' }}>
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={A.hotelIcon}>🏨</div>
          <div style={A.brandName}>RoomVista</div>
          <div style={A.brandTagline}>Join thousands of guests who trust RoomVista for their hotel experience</div>
          <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { icon: '⚡', text: 'Instant room booking' },
              { icon: '🍽️', text: 'Restaurant orders' },
              { icon: '⭐', text: 'Loyalty rewards program' },
              { icon: '📱', text: 'Works on all devices' },
            ].map(f => (
              <div key={f.text} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                <span style={{ fontSize: '1.25rem' }}>{f.icon}</span>{f.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div style={A.right}>
        <div style={A.formBox}>
          <button onClick={goToLogin} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '0.8rem', padding: 0, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            ← Back to login
          </button>

          <h2 style={A.formTitle}>Create account</h2>
          <p style={A.formSub}>Join RoomVista — it's free</p>

          {error   && <div style={A.errorBox}>{error}</div>}
          {success && <div style={A.successBox}>{success}</div>}

          <form onSubmit={handleSubmit}>
            <div style={A.fieldGroup}>
              <label style={A.fieldLabel}>FULL NAME</label>
              <input style={A.fieldInput} name="name" placeholder="John Smith"
                value={form.name} onChange={handleChange} required />
            </div>
            <div style={A.fieldGroup}>
              <label style={A.fieldLabel}>EMAIL ADDRESS</label>
              <input style={A.fieldInput} name="email" type="email" placeholder="john@email.com"
                value={form.email} onChange={handleChange} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div style={A.fieldGroup}>
                <label style={A.fieldLabel}>PASSWORD</label>
                <input style={A.fieldInput} name="password" type={showPass ? 'text' : 'password'}
                  placeholder="Min 6 chars" value={form.password} onChange={handleChange} required />
              </div>
              <div style={A.fieldGroup}>
                <label style={A.fieldLabel}>CONFIRM</label>
                <input style={A.fieldInput} name="confirmPassword" type={showPass ? 'text' : 'password'}
                  placeholder="Repeat" value={form.confirmPassword} onChange={handleChange} required />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', marginTop: '-0.25rem' }}>
              <input type="checkbox" id="showpw" onChange={e => setShowPass(e.target.checked)} style={{ cursor: 'pointer' }} />
              <label htmlFor="showpw" style={{ fontSize: '0.8rem', color: '#888', cursor: 'pointer' }}>Show password</label>
            </div>
            <button style={A.submitBtn('customer')} type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div style={A.switchLink}>
            Already have an account?{' '}
            <button style={{ ...A.switchBtn, color: '#7c3aed' }} onClick={goToLogin}>Sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD TAB ───────────────────────────────────────────────────────────
function DashboardTab({ user }) {
  const [roomStats, setRoomStats]   = useState({ total: '-', available: '-', occupied: '-', maintenance: '-' });
  const [resStats,  setResStats]    = useState({ total: '-', booked: '-', checked_in: '-', cancelled: '-' });
  const [recentRes, setRecentRes]   = useState([]);

  useState(() => {
    apiFetch('/rooms/stats').then(({ ok, data }) => { if (ok) setRoomStats(data); }).catch(() => {});
    apiFetch('/reservations/stats').then(({ ok, data }) => { if (ok) setResStats(data); }).catch(() => {});
    apiFetch('/reservations').then(({ ok, data }) => { if (ok) setRecentRes(data.slice(-5).reverse()); }).catch(() => {});
  }, []);

  const statusColor = (s) => s === 'booked' ? '#60a5fa' : s === 'checked_in' ? '#4ade80' : s === 'checked_out' ? '#8b8ba0' : '#f87171';

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>Welcome back, {user?.name || 'Admin'} 👋</h1>
        <p style={S.subTitle}>Here's what's happening at RoomVista today</p>

        {/* Room Stats */}
        <p style={{ color: '#a78bfa', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>🛏️ Rooms</p>
        <div style={S.statsGrid}>
          {[
            { title: 'Total Rooms',     value: roomStats.total,       color: '#60a5fa' },
            { title: 'Available',       value: roomStats.available,   color: '#4ade80' },
            { title: 'Occupied',        value: roomStats.occupied,    color: '#f87171' },
            { title: 'Maintenance',     value: roomStats.maintenance, color: '#fbbf24' },
          ].map(s => (
            <div key={s.title} style={S.statCard}>
              <div style={S.statTitle}>{s.title}</div>
              <div style={{ ...S.statValue, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Reservation Stats */}
        <p style={{ color: '#a78bfa', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', margin: '1rem 0 0.5rem' }}>📅 Reservations</p>
        <div style={S.statsGrid}>
          {[
            { title: 'Total Reservations', value: resStats.total,      color: '#e0e0e0' },
            { title: 'Booked',             value: resStats.booked,     color: '#60a5fa' },
            { title: 'Checked In',         value: resStats.checked_in, color: '#4ade80' },
            { title: 'Cancelled',          value: resStats.cancelled,  color: '#f87171' },
          ].map(s => (
            <div key={s.title} style={S.statCard}>
              <div style={S.statTitle}>{s.title}</div>
              <div style={{ ...S.statValue, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reservations */}
      {recentRes.length > 0 && (
        <div style={S.glassPanel}>
          <h2 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>🕐 Recent Reservations</h2>
          <table style={S.table}>
            <thead>
              <tr>{['Guest', 'Room', 'Check-In', 'Check-Out', 'Total', 'Status'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {recentRes.map(r => (
                <tr key={r.id}>
                  <td style={S.td}>{r.customer?.name || '—'}</td>
                  <td style={S.td}>#{r.room?.roomNumber || '—'}</td>
                  <td style={S.td}>{r.checkInDate}</td>
                  <td style={S.td}>{r.checkOutDate}</td>
                  <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{r.totalPrice}</td>
                  <td style={S.td}><span style={{ color: statusColor(r.status), fontWeight: 600, fontSize: '0.8rem' }}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── ROOMS TAB (Phase 5 — Full Implementation) ───────────────────────────────
function RoomsTab() {
  const emptyForm = { roomNumber: '', roomType: 'Single', pricePerNight: '', capacity: '', status: 'available', amenities: '' };
  const [rooms, setRooms] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editRoom, setEditRoom] = useState(null); // null = add mode, room obj = edit mode
  const [form, setForm] = useState(emptyForm);
  const [filterStatus, setFilterStatus] = useState('all');
  const [msg, setMsg] = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: 'success' }), 3000);
  };

  const loadRooms = async () => {
    setLoading(true);
    try {
      const { ok, data } = await apiFetch('/rooms');
      if (ok) { setRooms(data); setFiltered(data); }
      else showMsg('Failed to load rooms', 'error');
    } catch { showMsg('Cannot reach backend — is it running on port 8080?', 'error'); }
    setLoading(false);
  };

  // Filter rooms whenever filterStatus or rooms change
  const applyFilter = (status, allRooms) => {
    setFilterStatus(status);
    setFiltered(status === 'all' ? allRooms : allRooms.filter(r => r.status === status));
  };

  const openAddForm = () => {
    setEditRoom(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (room) => {
    setEditRoom(room);
    setForm({
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      pricePerNight: room.pricePerNight,
      capacity: room.capacity,
      status: room.status,
      amenities: room.amenities || '',
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, pricePerNight: parseFloat(form.pricePerNight), capacity: parseInt(form.capacity) };
    try {
      let ok, data;
      if (editRoom) {
        ({ ok, data } = await apiFetch(`/rooms/${editRoom.id}`, 'PUT', payload));
      } else {
        ({ ok, data } = await apiFetch('/rooms', 'POST', payload));
      }
      if (ok) {
        showMsg(editRoom ? `Room ${form.roomNumber} updated!` : `Room ${form.roomNumber} added!`);
        setShowForm(false);
        setEditRoom(null);
        loadRooms();
      } else {
        showMsg(data?.message || 'Operation failed', 'error');
      }
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleDelete = async (room) => {
    if (!window.confirm(`Delete Room ${room.roomNumber}? This cannot be undone.`)) return;
    try {
      const { ok } = await apiFetch(`/rooms/${room.id}`, 'DELETE');
      if (ok) { showMsg(`Room ${room.roomNumber} deleted`); loadRooms(); }
      else showMsg('Delete failed — room may be linked to a reservation', 'error');
    } catch { showMsg('Delete failed', 'error'); }
  };

  const handleStatusChange = async (room, newStatus) => {
    try {
      const { ok } = await apiFetch(`/rooms/${room.id}/status`, 'PATCH', { status: newStatus });
      if (ok) {
        showMsg(`Room ${room.roomNumber} → ${newStatus}`);
        loadRooms();
      }
    } catch { showMsg('Status update failed', 'error'); }
  };

  const statusColor = (s) => s === 'available' ? 'green' : s === 'occupied' ? 'red' : 'yellow';
  const statusIcon  = (s) => s === 'available' ? '🟢' : s === 'occupied' ? '🔴' : '🟡';

  // Mini stat bar
  const counts = {
    all: rooms.length,
    available: rooms.filter(r => r.status === 'available').length,
    occupied: rooms.filter(r => r.status === 'occupied').length,
    maintenance: rooms.filter(r => r.status === 'maintenance').length,
  };

  return (
    <div>
      {/* Header + stats */}
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>🛏️ Room Management</h1>
        <p style={S.subTitle}>Add, edit, and track all hotel rooms</p>

        {/* Quick stats */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          {[
            { key: 'all', label: 'All Rooms', color: '#60a5fa' },
            { key: 'available', label: 'Available', color: '#4ade80' },
            { key: 'occupied', label: 'Occupied', color: '#f87171' },
            { key: 'maintenance', label: 'Maintenance', color: '#fbbf24' },
          ].map(f => (
            <div key={f.key}
              onClick={() => applyFilter(f.key, rooms)}
              style={{
                padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer',
                background: filterStatus === f.key ? `${f.color}22` : 'rgba(255,255,255,0.05)',
                border: `1px solid ${filterStatus === f.key ? f.color : 'rgba(255,255,255,0.1)'}`,
                color: f.color, fontSize: '0.85rem', fontWeight: 600,
              }}>
              {counts[f.key]} {f.label}
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={openAddForm}>+ Add New Room</button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={loadRooms}>🔄 Refresh</button>
          {showForm && <button style={{ ...S.addBtn, background: 'rgba(239,68,68,0.2)', color: '#f87171' }} onClick={() => setShowForm(false)}>✕ Cancel</button>}
        </div>
      </div>

      {/* Notification */}
      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}

      {/* Add / Edit Form */}
      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(167,139,250,0.3)' }}>
          <h3 style={{ color: '#a78bfa', marginBottom: '1rem' }}>
            {editRoom ? `✏️ Edit Room ${editRoom.roomNumber}` : '➕ Add New Room'}
          </h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={S.label}>Room Number *</label>
              <input style={S.input} name="roomNumber" placeholder="101" value={form.roomNumber}
                onChange={e => setForm({ ...form, roomNumber: e.target.value })} required />
            </div>
            <div>
              <label style={S.label}>Room Type *</label>
              <select style={S.input} value={form.roomType} onChange={e => setForm({ ...form, roomType: e.target.value })}>
                {['Single', 'Double', 'Suite', 'Deluxe', 'Family'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={S.label}>Price per Night (₹) *</label>
              <input style={S.input} type="number" min="1" placeholder="2500" value={form.pricePerNight}
                onChange={e => setForm({ ...form, pricePerNight: e.target.value })} required />
            </div>
            <div>
              <label style={S.label}>Capacity (persons) *</label>
              <input style={S.input} type="number" min="1" max="10" placeholder="2" value={form.capacity}
                onChange={e => setForm({ ...form, capacity: e.target.value })} required />
            </div>
            <div>
              <label style={S.label}>Status</label>
              <select style={S.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                {['available', 'occupied', 'maintenance'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={S.label}>Amenities</label>
              <input style={S.input} placeholder="WiFi, AC, TV" value={form.amenities}
                onChange={e => setForm({ ...form, amenities: e.target.value })} />
            </div>
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">
                {editRoom ? '💾 Save Changes' : '✅ Add Room'}
              </button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }}
                onClick={() => { setShowForm(false); setEditRoom(null); }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Rooms Table */}
      <div style={S.glassPanel}>
        {loading ? (
          <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading rooms...</p>
        ) : rooms.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#6b6b80' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛏️</div>
            <p>No rooms yet. Click <strong style={{ color: '#a78bfa' }}>Add New Room</strong> to get started.</p>
          </div>
        ) : (
          <>
            <p style={{ color: '#6b6b80', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
              Showing {filtered.length} of {rooms.length} rooms
            </p>
            <table style={S.table}>
              <thead>
                <tr>
                  {['Room No.', 'Type', 'Price/Night', 'Capacity', 'Amenities', 'Status', 'Actions'].map(h =>
                    <th key={h} style={S.th}>{h}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id} style={{ transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ ...S.td, fontWeight: 700, color: '#fff' }}>#{r.roomNumber}</td>
                    <td style={S.td}>{r.roomType}</td>
                    <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{r.pricePerNight}</td>
                    <td style={S.td}>👥 {r.capacity}</td>
                    <td style={{ ...S.td, color: '#8b8ba0', fontSize: '0.8rem' }}>{r.amenities || '—'}</td>
                    <td style={S.td}>
                      {/* Clickable status dropdown */}
                      <select
                        value={r.status}
                        onChange={e => handleStatusChange(r, e.target.value)}
                        style={{
                          background: r.status === 'available' ? 'rgba(34,197,94,0.15)' : r.status === 'occupied' ? 'rgba(239,68,68,0.15)' : 'rgba(250,204,21,0.15)',
                          color: r.status === 'available' ? '#4ade80' : r.status === 'occupied' ? '#f87171' : '#fbbf24',
                          border: 'none', borderRadius: '6px', padding: '0.25rem 0.5rem',
                          fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                        }}>
                        <option value="available">🟢 Available</option>
                        <option value="occupied">🔴 Occupied</option>
                        <option value="maintenance">🟡 Maintenance</option>
                      </select>
                    </td>
                    <td style={S.td}>
                      <button style={S.actionBtn('primary')} onClick={() => openEditForm(r)}>✏️ Edit</button>
                      <button style={S.actionBtn('danger')} onClick={() => handleDelete(r)}>🗑️ Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

// ─── RESERVATIONS TAB (Phase 6 — Full Implementation) ────────────────────────
function ReservationsTab() {
  const emptyForm = { customerId: '', roomId: '', checkInDate: '', checkOutDate: '', specialRequests: '' };
  const [reservations, setReservations] = useState([]);
  const [filtered,     setFiltered]     = useState([]);
  const [loading,      setLoading]      = useState(false);
  const [showForm,     setShowForm]     = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [form,         setForm]         = useState(emptyForm);
  const [pricePreview, setPricePreview] = useState(null); // auto-calculated preview
  const [msg,          setMsg]          = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: 'success' }), 4000);
  };

  const load = async () => {
    setLoading(true);
    try {
      const { ok, data } = await apiFetch('/reservations');
      if (ok) { setReservations(data); applyFilter(filterStatus, data); }
      else showMsg('Failed to load reservations', 'error');
    } catch { showMsg('Cannot reach backend — is it running on port 8080?', 'error'); }
    setLoading(false);
  };

  const applyFilter = (status, all) => {
    setFilterStatus(status);
    setFiltered(status === 'all' ? all : all.filter(r => r.status === status));
  };

  // Auto-calculate price preview when room + dates are filled
  const calcPreview = async (roomId, checkIn, checkOut) => {
    if (!roomId || !checkIn || !checkOut || checkOut <= checkIn) { setPricePreview(null); return; }
    try {
      const { ok, data } = await apiFetch(`/rooms/${roomId}`);
      if (ok) {
        const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
        if (nights > 0) setPricePreview({ nights, total: nights * parseFloat(data.pricePerNight), roomNum: data.roomNumber });
        else setPricePreview(null);
      }
    } catch { setPricePreview(null); }
  };

  const handleFormChange = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    calcPreview(updated.roomId, updated.checkInDate, updated.checkOutDate);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const { ok, data } = await apiFetch('/reservations', 'POST', form);
      if (ok) {
        showMsg(`✅ Reservation created! Room ${data.room?.roomNumber} booked for ${data.checkInDate} → ${data.checkOutDate}`);
        setShowForm(false);
        setForm(emptyForm);
        setPricePreview(null);
        load();
      } else {
        showMsg(data?.message || 'Failed to create reservation', 'error');
      }
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleAction = async (id, action) => {
    const labels = { checkin: 'Check In', checkout: 'Check Out', cancel: 'Cancel' };
    if (!window.confirm(`${labels[action]} this reservation?`)) return;
    try {
      const { ok, data } = await apiFetch(`/reservations/${id}/${action}`, 'PATCH');
      if (ok) { showMsg(`${labels[action]} successful!`); load(); }
      else showMsg(data?.message || `${labels[action]} failed`, 'error');
    } catch { showMsg('Action failed', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this reservation? This cannot be undone.')) return;
    try {
      const { ok } = await apiFetch(`/reservations/${id}`, 'DELETE');
      if (ok) { showMsg('Reservation deleted'); load(); }
      else showMsg('Delete failed', 'error');
    } catch { showMsg('Delete failed', 'error'); }
  };

  const statusStyle = (s) => ({
    color: s === 'booked' ? '#60a5fa' : s === 'checked_in' ? '#4ade80' : s === 'checked_out' ? '#8b8ba0' : '#f87171',
    fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.5px',
  });

  const counts = {
    all: reservations.length,
    booked: reservations.filter(r => r.status === 'booked').length,
    checked_in: reservations.filter(r => r.status === 'checked_in').length,
    checked_out: reservations.filter(r => r.status === 'checked_out').length,
    cancelled: reservations.filter(r => r.status === 'cancelled').length,
  };

  return (
    <div>
      {/* Header */}
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>📅 Reservations</h1>
        <p style={S.subTitle}>Book rooms, manage check-ins and check-outs</p>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          {[
            { key: 'all',         label: 'All',         color: '#e0e0e0' },
            { key: 'booked',      label: 'Booked',      color: '#60a5fa' },
            { key: 'checked_in',  label: 'Checked In',  color: '#4ade80' },
            { key: 'checked_out', label: 'Checked Out', color: '#8b8ba0' },
            { key: 'cancelled',   label: 'Cancelled',   color: '#f87171' },
          ].map(f => (
            <div key={f.key} onClick={() => applyFilter(f.key, reservations)}
              style={{
                padding: '0.4rem 0.9rem', borderRadius: '999px', cursor: 'pointer',
                background: filterStatus === f.key ? `${f.color}22` : 'rgba(255,255,255,0.05)',
                border: `1px solid ${filterStatus === f.key ? f.color : 'rgba(255,255,255,0.1)'}`,
                color: f.color, fontSize: '0.8rem', fontWeight: 600,
              }}>
              {counts[f.key]} {f.label}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => { setShowForm(!showForm); setPricePreview(null); }}>
            {showForm ? '✕ Cancel' : '+ New Reservation'}
          </button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>
      </div>

      {/* Notification */}
      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}

      {/* Booking Form */}
      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(96,165,250,0.3)' }}>
          <h3 style={{ color: '#60a5fa', marginBottom: '1rem' }}>➕ New Reservation</h3>
          <form onSubmit={handleCreate}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div>
                <label style={S.label}>Customer ID *</label>
                <input style={S.input} type="number" min="1" placeholder="e.g. 1"
                  value={form.customerId} onChange={e => handleFormChange('customerId', e.target.value)} required />
                <p style={{ color: '#6b6b80', fontSize: '0.75rem', marginTop: '0.25rem' }}>Check Customers tab for IDs</p>
              </div>
              <div>
                <label style={S.label}>Room ID *</label>
                <input style={S.input} type="number" min="1" placeholder="e.g. 1"
                  value={form.roomId} onChange={e => handleFormChange('roomId', e.target.value)} required />
                <p style={{ color: '#6b6b80', fontSize: '0.75rem', marginTop: '0.25rem' }}>Check Rooms tab for IDs</p>
              </div>
              <div>
                <label style={S.label}>Special Requests</label>
                <input style={S.input} placeholder="e.g. extra pillows, late check-in"
                  value={form.specialRequests} onChange={e => handleFormChange('specialRequests', e.target.value)} />
              </div>
              <div>
                <label style={S.label}>Check-In Date *</label>
                <input style={S.input} type="date" min={new Date().toISOString().split('T')[0]}
                  value={form.checkInDate} onChange={e => handleFormChange('checkInDate', e.target.value)} required />
              </div>
              <div>
                <label style={S.label}>Check-Out Date *</label>
                <input style={S.input} type="date" min={form.checkInDate || new Date().toISOString().split('T')[0]}
                  value={form.checkOutDate} onChange={e => handleFormChange('checkOutDate', e.target.value)} required />
              </div>

              {/* Price preview box */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {pricePreview ? (
                  <div style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', borderRadius: '10px', padding: '0.75rem 1rem', width: '100%' }}>
                    <p style={{ color: '#6b8b70', fontSize: '0.75rem', margin: 0 }}>Room {pricePreview.roomNum} · {pricePreview.nights} night{pricePreview.nights > 1 ? 's' : ''}</p>
                    <p style={{ color: '#4ade80', fontSize: '1.4rem', fontWeight: 700, margin: '0.1rem 0 0' }}>₹{pricePreview.total.toLocaleString()}</p>
                    <p style={{ color: '#6b8b70', fontSize: '0.7rem', margin: 0 }}>Auto-calculated total</p>
                  </div>
                ) : (
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '10px', padding: '0.75rem 1rem', width: '100%', color: '#6b6b80', fontSize: '0.8rem' }}>
                    💡 Fill Room ID + dates to see price
                  </div>
                )}
              </div>
            </div>
            <button style={{ ...S.addBtn, margin: 0 }} type="submit">✅ Confirm Booking</button>
          </form>
        </div>
      )}

      {/* Reservations Table */}
      <div style={S.glassPanel}>
        {loading ? (
          <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading reservations...</p>
        ) : reservations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#6b6b80' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
            <p>No reservations yet. Click <strong style={{ color: '#60a5fa' }}>New Reservation</strong> to book a room.</p>
            <button style={{ ...S.addBtn, marginTop: '1rem' }} onClick={load}>🔄 Load from backend</button>
          </div>
        ) : (
          <>
            <p style={{ color: '#6b6b80', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
              Showing {filtered.length} of {reservations.length} reservations
            </p>
            <table style={S.table}>
              <thead>
                <tr>{['ID', 'Guest', 'Room', 'Check-In', 'Check-Out', 'Nights', 'Total', 'Status', 'Actions'].map(h =>
                  <th key={h} style={S.th}>{h}</th>
                )}</tr>
              </thead>
              <tbody>
                {filtered.map(r => {
                  const nights = r.checkInDate && r.checkOutDate
                    ? Math.round((new Date(r.checkOutDate) - new Date(r.checkInDate)) / 86400000)
                    : '—';
                  return (
                    <tr key={r.id}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ ...S.td, color: '#6b6b80' }}>#{r.id}</td>
                      <td style={{ ...S.td, fontWeight: 600, color: '#fff' }}>{r.customer?.name || '—'}</td>
                      <td style={S.td}>
                        <span style={{ background: 'rgba(167,139,250,0.15)', color: '#a78bfa', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>
                          #{r.room?.roomNumber || '—'}
                        </span>
                      </td>
                      <td style={S.td}>{r.checkInDate}</td>
                      <td style={S.td}>{r.checkOutDate}</td>
                      <td style={{ ...S.td, color: '#8b8ba0' }}>{nights}n</td>
                      <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{r.totalPrice?.toLocaleString()}</td>
                      <td style={S.td}><span style={statusStyle(r.status)}>{r.status?.replace('_', ' ')}</span></td>
                      <td style={S.td}>
                        {r.status === 'booked'      && <button style={S.actionBtn('primary')} onClick={() => handleAction(r.id, 'checkin')}>✅ Check In</button>}
                        {r.status === 'checked_in'  && <button style={S.actionBtn('primary')} onClick={() => handleAction(r.id, 'checkout')}>🏁 Check Out</button>}
                        {(r.status === 'booked' || r.status === 'checked_in') &&
                          <button style={S.actionBtn('danger')} onClick={() => handleAction(r.id, 'cancel')}>✕ Cancel</button>}
                        {(r.status === 'checked_out' || r.status === 'cancelled') &&
                          <button style={S.actionBtn()} onClick={() => handleDelete(r.id)}>🗑️</button>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

// ─── RESTAURANT TAB (Phase 7 — Full Implementation) ──────────────────────────
function RestaurantTab() {
  const [subTab, setSubTab]       = useState('orders');   // orders | menu | tables
  const [orders, setOrders]       = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [tables, setTables]       = useState([]);
  const [loading, setLoading]     = useState(false);
  const [msg, setMsg]             = useState({ text: '', type: 'success' });

  // ── Order form state ──
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderForm, setOrderForm] = useState({ customerId: '', orderType: 'dine_in', tableId: '', reservationId: '', notes: '' });
  const [cart, setCart] = useState([]); // [{ foodItem, quantity }]

  // ── Menu form state ──
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [editFood, setEditFood]         = useState(null);
  const [menuForm, setMenuForm]         = useState({ name: '', description: '', price: '', category: 'Main Course', type: 'veg', available: true });

  // ── Table form state ──
  const [showTableForm, setShowTableForm] = useState(false);
  const [tableForm, setTableForm]         = useState({ tableNumber: '', seatingCapacity: '', location: 'Indoor', status: 'available' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const loadOrders = async () => { setLoading(true); try { const { ok, data } = await apiFetch('/orders'); if (ok) setOrders(data); } catch { showMsg('Cannot load orders', 'error'); } setLoading(false); };
  const loadMenu   = async () => { setLoading(true); try { const { ok, data } = await apiFetch('/food-items'); if (ok) setMenuItems(data); } catch { showMsg('Cannot load menu', 'error'); } setLoading(false); };
  const loadTables = async () => { setLoading(true); try { const { ok, data } = await apiFetch('/tables'); if (ok) setTables(data); } catch { showMsg('Cannot load tables', 'error'); } setLoading(false); };

  const switchSubTab = (tab) => { setSubTab(tab); if (tab === 'orders') loadOrders(); if (tab === 'menu') loadMenu(); if (tab === 'tables') loadTables(); };

  // Cart helpers
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.foodItem.id === item.id);
      if (existing) return prev.map(c => c.foodItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { foodItem: item, quantity: 1 }];
    });
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.foodItem.id !== id));
  const cartTotal = cart.reduce((sum, c) => sum + parseFloat(c.foodItem.price) * c.quantity, 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) { showMsg('Add at least one item to the cart', 'error'); return; }
    const payload = {
      ...orderForm,
      customerId: parseInt(orderForm.customerId),
      tableId: orderForm.orderType === 'dine_in' ? parseInt(orderForm.tableId) : undefined,
      reservationId: orderForm.orderType === 'room_service' ? parseInt(orderForm.reservationId) : undefined,
      items: cart.map(c => ({ foodItemId: c.foodItem.id, quantity: c.quantity })),
    };
    try {
      const { ok, data } = await apiFetch('/orders', 'POST', payload);
      if (ok) { showMsg('✅ Order placed successfully!'); setShowOrderForm(false); setCart([]); setOrderForm({ customerId: '', orderType: 'dine_in', tableId: '', reservationId: '', notes: '' }); loadOrders(); }
      else showMsg(data?.message || 'Order failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleOrderStatus = async (id, status) => {
    try {
      const { ok, data } = await apiFetch(`/orders/${id}/status`, 'PATCH', { status });
      if (ok) { showMsg(`Order → ${status}`); loadOrders(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Failed', 'error'); }
  };

  const handleSaveFood = async (e) => {
    e.preventDefault();
    const payload = { ...menuForm, price: parseFloat(menuForm.price) };
    try {
      const { ok, data } = editFood
        ? await apiFetch(`/food-items/${editFood.id}`, 'PUT', payload)
        : await apiFetch('/food-items', 'POST', payload);
      if (ok) { showMsg(editFood ? 'Item updated!' : 'Item added!'); setShowMenuForm(false); setEditFood(null); loadMenu(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleToggleFood = async (id) => {
    try { const { ok } = await apiFetch(`/food-items/${id}/toggle`, 'PATCH'); if (ok) loadMenu(); } catch { showMsg('Failed', 'error'); }
  };

  const handleDeleteFood = async (id) => {
    if (!window.confirm('Delete this food item?')) return;
    try { await apiFetch(`/food-items/${id}`, 'DELETE'); loadMenu(); } catch { showMsg('Failed', 'error'); }
  };

  const handleSaveTable = async (e) => {
    e.preventDefault();
    const payload = { ...tableForm, seatingCapacity: parseInt(tableForm.seatingCapacity) };
    try {
      const { ok, data } = await apiFetch('/tables', 'POST', payload);
      if (ok) { showMsg('Table added!'); setShowTableForm(false); loadTables(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleTableStatus = async (id, status) => {
    try { await apiFetch(`/tables/${id}/status`, 'PATCH', { status }); loadTables(); } catch { showMsg('Failed', 'error'); }
  };

  const orderStatusColor = (s) => ({ pending: '#fbbf24', preparing: '#60a5fa', ready: '#a78bfa', served: '#4ade80', cancelled: '#f87171' })[s] || '#e0e0e0';
  const CATEGORIES = ['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Snacks'];

  const subTabs = [
    { id: 'orders', label: '🧾 Orders' },
    { id: 'menu',   label: '🍽️ Menu / Food Items' },
    { id: 'tables', label: '🪑 Tables' },
  ];

  return (
    <div>
      {/* Header */}
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>🍽️ Restaurant Management</h1>
        <p style={S.subTitle}>Manage food orders, menu items, and dining tables</p>
        {/* Sub-tab switcher */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {subTabs.map(t => (
            <button key={t.id} onClick={() => switchSubTab(t.id)} style={{
              padding: '0.5rem 1.25rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: subTab === t.id ? 'linear-gradient(135deg,#7c3aed,#a78bfa)' : 'rgba(255,255,255,0.07)',
              color: subTab === t.id ? '#fff' : '#8b8ba0', fontWeight: 600, fontSize: '0.875rem',
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}

      {/* ── ORDERS SUB-TAB ── */}
      {subTab === 'orders' && (
        <div>
          <div style={S.glassPanel}>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
              <button style={S.addBtn} onClick={() => { setShowOrderForm(!showOrderForm); if (!menuItems.length) loadMenu(); if (!tables.length) loadTables(); }}>
                {showOrderForm ? '✕ Cancel' : '+ Place New Order'}
              </button>
              <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={loadOrders}>🔄 Refresh</button>
            </div>

            {/* Order Form */}
            {showOrderForm && (
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.25rem', border: '1px solid rgba(167,139,250,0.2)' }}>
                <h3 style={{ color: '#a78bfa', marginBottom: '1rem' }}>➕ New Order</h3>
                <form onSubmit={handlePlaceOrder}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div>
                      <label style={S.label}>Customer ID *</label>
                      <input style={S.input} type="number" min="1" placeholder="1" value={orderForm.customerId} onChange={e => setOrderForm({ ...orderForm, customerId: e.target.value })} required />
                    </div>
                    <div>
                      <label style={S.label}>Order Type *</label>
                      <select style={S.input} value={orderForm.orderType} onChange={e => setOrderForm({ ...orderForm, orderType: e.target.value })}>
                        <option value="dine_in">Dine-In</option>
                        <option value="room_service">Room Service</option>
                      </select>
                    </div>
                    {orderForm.orderType === 'dine_in' ? (
                      <div>
                        <label style={S.label}>Table ID *</label>
                        <select style={S.input} value={orderForm.tableId} onChange={e => setOrderForm({ ...orderForm, tableId: e.target.value })} required>
                          <option value="">-- Select Table --</option>
                          {tables.filter(t => t.status === 'available').map(t => (
                            <option key={t.id} value={t.id}>Table {t.tableNumber} (seats {t.seatingCapacity})</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label style={S.label}>Reservation ID *</label>
                        <input style={S.input} type="number" min="1" placeholder="e.g. 1" value={orderForm.reservationId} onChange={e => setOrderForm({ ...orderForm, reservationId: e.target.value })} required />
                      </div>
                    )}
                    <div style={{ gridColumn: 'span 3' }}>
                      <label style={S.label}>Special Instructions</label>
                      <input style={S.input} placeholder="e.g. no spicy, extra sauce" value={orderForm.notes} onChange={e => setOrderForm({ ...orderForm, notes: e.target.value })} />
                    </div>
                  </div>

                  {/* Menu picker */}
                  <p style={{ color: '#a78bfa', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.5rem' }}>🍽️ Select Items</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.5rem', marginBottom: '1rem', maxHeight: '220px', overflowY: 'auto' }}>
                    {menuItems.filter(m => m.available).map(item => (
                      <div key={item.id} onClick={() => addToCart(item)} style={{
                        background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '0.6rem 0.75rem',
                        cursor: 'pointer', border: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(167,139,250,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                        <div>
                          <p style={{ margin: 0, color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</p>
                          <p style={{ margin: 0, color: item.type === 'veg' ? '#4ade80' : '#f87171', fontSize: '0.7rem' }}>{item.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'} · {item.category}</p>
                        </div>
                        <span style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.85rem' }}>₹{item.price}</span>
                      </div>
                    ))}
                    {menuItems.filter(m => m.available).length === 0 && (
                      <p style={{ color: '#6b6b80', fontSize: '0.85rem' }}>No available items. Add items in the Menu tab first.</p>
                    )}
                  </div>

                  {/* Cart */}
                  {cart.length > 0 && (
                    <div style={{ background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.15)', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1rem' }}>
                      <p style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.5rem' }}>🛒 Cart ({cart.length} item{cart.length > 1 ? 's' : ''})</p>
                      {cart.map(c => (
                        <div key={c.foodItem.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                          <span style={{ color: '#d0d0e0', fontSize: '0.85rem' }}>{c.foodItem.name} × {c.quantity}</span>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <span style={{ color: '#4ade80', fontSize: '0.85rem' }}>₹{(parseFloat(c.foodItem.price) * c.quantity).toFixed(2)}</span>
                            <button type="button" onClick={() => removeFromCart(c.foodItem.id)} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.9rem' }}>✕</button>
                          </div>
                        </div>
                      ))}
                      <div style={{ borderTop: '1px solid rgba(74,222,128,0.2)', marginTop: '0.5rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#8b8ba0', fontSize: '0.85rem' }}>Total</span>
                        <span style={{ color: '#4ade80', fontWeight: 700 }}>₹{cartTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  )}

                  <button style={{ ...S.addBtn, margin: 0 }} type="submit">✅ Place Order</button>
                </form>
              </div>
            )}

            {/* Orders Table */}
            {loading ? <p style={{ color: '#8b8ba0' }}>Loading...</p> : orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}>
                <p style={{ fontSize: '2rem' }}>🧾</p>
                <p>No orders yet. Click "Refresh" or place a new order.</p>
              </div>
            ) : (
              <table style={S.table}>
                <thead>
                  <tr>{['ID', 'Customer', 'Type', 'Table/Room', 'Items', 'Total', 'Status', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ ...S.td, color: '#6b6b80' }}>#{o.id}</td>
                      <td style={{ ...S.td, color: '#fff', fontWeight: 600 }}>{o.customer?.name || '—'}</td>
                      <td style={S.td}><span style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: 600 }}>{o.orderType?.replace('_', ' ').toUpperCase()}</span></td>
                      <td style={S.td}>{o.table ? `Table ${o.table.tableNumber}` : o.reservation ? `Res #${o.reservation.id}` : '—'}</td>
                      <td style={S.td}>{o.items?.length || 0} item{o.items?.length !== 1 ? 's' : ''}</td>
                      <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{o.totalAmount}</td>
                      <td style={S.td}><span style={{ color: orderStatusColor(o.status), fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>{o.status}</span></td>
                      <td style={S.td}>
                        {o.status === 'pending'   && <button style={S.actionBtn('primary')} onClick={() => handleOrderStatus(o.id, 'preparing')}>👨‍🍳 Prepare</button>}
                        {o.status === 'preparing' && <button style={S.actionBtn('primary')} onClick={() => handleOrderStatus(o.id, 'ready')}>✅ Ready</button>}
                        {o.status === 'ready'     && <button style={S.actionBtn('primary')} onClick={() => handleOrderStatus(o.id, 'served')}>🏁 Served</button>}
                        {(o.status === 'pending' || o.status === 'preparing') &&
                          <button style={S.actionBtn('danger')} onClick={() => handleOrderStatus(o.id, 'cancelled')}>✕</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* ── MENU SUB-TAB ── */}
      {subTab === 'menu' && (
        <div>
          <div style={S.glassPanel}>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
              <button style={S.addBtn} onClick={() => { setShowMenuForm(!showMenuForm); setEditFood(null); setMenuForm({ name: '', description: '', price: '', category: 'Main Course', type: 'veg', available: true }); }}>
                {showMenuForm && !editFood ? '✕ Cancel' : '+ Add Food Item'}
              </button>
              <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={loadMenu}>🔄 Refresh</button>
            </div>

            {showMenuForm && (
              <form onSubmit={handleSaveFood} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem', border: '1px solid rgba(167,139,250,0.2)' }}>
                <div>
                  <label style={S.label}>Item Name *</label>
                  <input style={S.input} placeholder="Paneer Butter Masala" value={menuForm.name} onChange={e => setMenuForm({ ...menuForm, name: e.target.value })} required />
                </div>
                <div>
                  <label style={S.label}>Price (₹) *</label>
                  <input style={S.input} type="number" min="1" step="0.01" placeholder="250" value={menuForm.price} onChange={e => setMenuForm({ ...menuForm, price: e.target.value })} required />
                </div>
                <div>
                  <label style={S.label}>Category *</label>
                  <select style={S.input} value={menuForm.category} onChange={e => setMenuForm({ ...menuForm, category: e.target.value })}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={S.label}>Type *</label>
                  <select style={S.input} value={menuForm.type} onChange={e => setMenuForm({ ...menuForm, type: e.target.value })}>
                    <option value="veg">🟢 Veg</option>
                    <option value="non_veg">🔴 Non-Veg</option>
                  </select>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={S.label}>Description</label>
                  <input style={S.input} placeholder="Short description" value={menuForm.description} onChange={e => setMenuForm({ ...menuForm, description: e.target.value })} />
                </div>
                <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
                  <button style={{ ...S.addBtn, margin: 0 }} type="submit">{editFood ? '💾 Save Changes' : '✅ Add Item'}</button>
                  <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowMenuForm(false)}>Cancel</button>
                </div>
              </form>
            )}

            {loading ? <p style={{ color: '#8b8ba0' }}>Loading...</p> : menuItems.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#6b6b80', padding: '2rem' }}>No food items. Add some above!</p>
            ) : (
              <table style={S.table}>
                <thead>
                  <tr>{['Name', 'Category', 'Type', 'Price', 'Status', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {menuItems.map(item => (
                    <tr key={item.id}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ ...S.td, fontWeight: 600, color: '#fff' }}>{item.name}</td>
                      <td style={S.td}>{item.category}</td>
                      <td style={S.td}><span style={{ color: item.type === 'veg' ? '#4ade80' : '#f87171', fontSize: '0.8rem', fontWeight: 600 }}>{item.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span></td>
                      <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{item.price}</td>
                      <td style={S.td}>
                        <span onClick={() => handleToggleFood(item.id)} style={{
                          cursor: 'pointer', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600,
                          background: item.available ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.15)',
                          color: item.available ? '#4ade80' : '#f87171',
                        }}>{item.available ? '✅ Available' : '❌ Unavailable'}</span>
                      </td>
                      <td style={S.td}>
                        <button style={S.actionBtn('primary')} onClick={() => { setEditFood(item); setMenuForm({ name: item.name, description: item.description || '', price: item.price, category: item.category, type: item.type, available: item.available }); setShowMenuForm(true); }}>✏️ Edit</button>
                        <button style={S.actionBtn('danger')} onClick={() => handleDeleteFood(item.id)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* ── TABLES SUB-TAB ── */}
      {subTab === 'tables' && (
        <div>
          <div style={S.glassPanel}>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
              <button style={S.addBtn} onClick={() => setShowTableForm(!showTableForm)}>
                {showTableForm ? '✕ Cancel' : '+ Add Table'}
              </button>
              <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={loadTables}>🔄 Refresh</button>
            </div>

            {showTableForm && (
              <form onSubmit={handleSaveTable} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.75rem', border: '1px solid rgba(167,139,250,0.2)' }}>
                <div>
                  <label style={S.label}>Table Number *</label>
                  <input style={S.input} placeholder="T1" value={tableForm.tableNumber} onChange={e => setTableForm({ ...tableForm, tableNumber: e.target.value })} required />
                </div>
                <div>
                  <label style={S.label}>Seating Capacity *</label>
                  <input style={S.input} type="number" min="1" placeholder="4" value={tableForm.seatingCapacity} onChange={e => setTableForm({ ...tableForm, seatingCapacity: e.target.value })} required />
                </div>
                <div>
                  <label style={S.label}>Location</label>
                  <select style={S.input} value={tableForm.location} onChange={e => setTableForm({ ...tableForm, location: e.target.value })}>
                    {['Indoor', 'Outdoor', 'Private', 'Bar', 'Terrace'].map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button style={{ ...S.addBtn, width: '100%', margin: 0 }} type="submit">✅ Add Table</button>
                </div>
              </form>
            )}

            {/* Table Grid View */}
            {loading ? <p style={{ color: '#8b8ba0' }}>Loading...</p> : tables.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#6b6b80', padding: '2rem' }}>No tables yet. Add some above!</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
                {tables.map(t => {
                  const bg = t.status === 'available' ? 'rgba(74,222,128,0.08)' : t.status === 'occupied' ? 'rgba(239,68,68,0.08)' : 'rgba(250,204,21,0.08)';
                  const border = t.status === 'available' ? 'rgba(74,222,128,0.25)' : t.status === 'occupied' ? 'rgba(239,68,68,0.25)' : 'rgba(250,204,21,0.25)';
                  const color = t.status === 'available' ? '#4ade80' : t.status === 'occupied' ? '#f87171' : '#fbbf24';
                  return (
                    <div key={t.id} style={{ background: bg, border: `1px solid ${border}`, borderRadius: '12px', padding: '1rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>🪑</div>
                      <p style={{ color: '#fff', fontWeight: 700, margin: '0 0 0.15rem' }}>Table {t.tableNumber}</p>
                      <p style={{ color: '#8b8ba0', fontSize: '0.75rem', margin: '0 0 0.15rem' }}>👥 {t.seatingCapacity} seats · {t.location}</p>
                      <p style={{ color, fontWeight: 600, fontSize: '0.78rem', margin: '0 0 0.75rem', textTransform: 'uppercase' }}>{t.status}</p>
                      <select value={t.status} onChange={e => handleTableStatus(t.id, e.target.value)}
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#e0e0e0', borderRadius: '6px', padding: '0.3rem 0.5rem', fontSize: '0.75rem', width: '100%', cursor: 'pointer' }}>
                        <option value="available">Available</option>
                        <option value="occupied">Occupied</option>
                        <option value="reserved">Reserved</option>
                      </select>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── BILLING TAB (Phase 8 — Full Implementation) ─────────────────────────────
function BillingTab() {
  const emptyForm = { customerId: '', reservationId: '', orderId: '', discount: '0', notes: '' };
  const [bills,       setBills]       = useState([]);
  const [filtered,    setFiltered]    = useState([]);
  const [stats,       setStats]       = useState({});
  const [loading,     setLoading]     = useState(false);
  const [showForm,    setShowForm]    = useState(false);
  const [filterStatus,setFilterStatus]= useState('all');
  const [form,        setForm]        = useState(emptyForm);
  const [payModal,    setPayModal]    = useState(null); // bill being paid
  const [payMethod,   setPayMethod]   = useState('cash');
  const [msg,         setMsg]         = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 4000); };

  const loadBills = async () => {
    setLoading(true);
    try {
      const [billsRes, statsRes] = await Promise.all([apiFetch('/bills'), apiFetch('/bills/stats')]);
      if (billsRes.ok) { setBills(billsRes.data); applyFilter(filterStatus, billsRes.data); }
      if (statsRes.ok) setStats(statsRes.data);
    } catch { showMsg('Cannot reach backend', 'error'); }
    setLoading(false);
  };

  const applyFilter = (status, all) => {
    setFilterStatus(status);
    setFiltered(status === 'all' ? all : all.filter(b => b.status === status));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        customerId:    parseInt(form.customerId),
        reservationId: form.reservationId ? parseInt(form.reservationId) : null,
        orderId:       form.orderId       ? parseInt(form.orderId)       : null,
        discount:      parseFloat(form.discount) || 0,
        notes:         form.notes,
      };
      const { ok, data } = await apiFetch('/bills/generate', 'POST', payload);
      if (ok) { showMsg(`✅ Bill #${data.id} generated! Total: ₹${data.totalAmount}`); setShowForm(false); setForm(emptyForm); loadBills(); }
      else showMsg(data?.message || 'Failed to generate bill', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handlePay = async () => {
    if (!payModal) return;
    try {
      const { ok, data } = await apiFetch(`/bills/${payModal.id}/pay`, 'POST', { paymentMethod: payMethod });
      if (ok) { showMsg(data.message || 'Payment successful!'); setPayModal(null); loadBills(); }
      else showMsg(data?.message || 'Payment failed', 'error');
    } catch { showMsg('Payment failed', 'error'); }
  };

  const handleRefund = async (id) => {
    if (!window.confirm('Process refund for this bill? Loyalty points will be reversed.')) return;
    try {
      const { ok, data } = await apiFetch(`/bills/${id}/refund`, 'POST');
      if (ok) { showMsg('Refund processed successfully'); loadBills(); }
      else showMsg(data?.message || 'Refund failed', 'error');
    } catch { showMsg('Refund failed', 'error'); }
  };

  const statusColor = (s) => s === 'paid' ? '#4ade80' : s === 'refunded' ? '#fbbf24' : '#f87171';
  const methodIcon  = (m) => ({ cash: '💵', credit_card: '💳', debit_card: '🏦', upi: '📱', online: '🌐' })[m] || '💳';

  const counts = {
    all:      bills.length,
    unpaid:   bills.filter(b => b.status === 'unpaid').length,
    paid:     bills.filter(b => b.status === 'paid').length,
    refunded: bills.filter(b => b.status === 'refunded').length,
  };

  return (
    <div>
      {/* Revenue stats */}
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>💳 Billing & Payments</h1>
        <p style={S.subTitle}>Generate bills, process payments, and track revenue</p>

        <div style={S.statsGrid}>
          {[
            { label: 'Total Revenue',     value: `₹${Number(stats.totalRevenue || 0).toLocaleString()}`,     color: '#4ade80' },
            { label: 'Revenue This Month',value: `₹${Number(stats.revenueThisMonth || 0).toLocaleString()}`, color: '#a78bfa' },
            { label: 'Unpaid Bills',      value: stats.unpaidBills   || 0,                                   color: '#f87171' },
            { label: 'Paid Bills',        value: stats.paidBills     || 0,                                   color: '#60a5fa' },
          ].map(s => (
            <div key={s.label} style={S.statCard}>
              <div style={S.statTitle}>{s.label}</div>
              <div style={{ ...S.statValue, color: s.color, fontSize: '1.5rem' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '1rem 0' }}>
          {[
            { key: 'all',      label: 'All',      color: '#e0e0e0' },
            { key: 'unpaid',   label: 'Unpaid',   color: '#f87171' },
            { key: 'paid',     label: 'Paid',     color: '#4ade80' },
            { key: 'refunded', label: 'Refunded', color: '#fbbf24' },
          ].map(f => (
            <div key={f.key} onClick={() => applyFilter(f.key, bills)} style={{
              padding: '0.4rem 0.9rem', borderRadius: '999px', cursor: 'pointer',
              background: filterStatus === f.key ? `${f.color}22` : 'rgba(255,255,255,0.05)',
              border: `1px solid ${filterStatus === f.key ? f.color : 'rgba(255,255,255,0.1)'}`,
              color: f.color, fontSize: '0.8rem', fontWeight: 600,
            }}>{counts[f.key]} {f.label}</div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '🧾 Generate Bill'}
          </button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={loadBills}>🔄 Refresh</button>
        </div>
      </div>

      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}

      {/* Payment Modal */}
      {payModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1e1b3a', borderRadius: '16px', padding: '2rem', width: '380px', border: '1px solid rgba(167,139,250,0.3)' }}>
            <h3 style={{ color: '#fff', marginBottom: '0.5rem' }}>💳 Process Payment</h3>
            <p style={{ color: '#8b8ba0', fontSize: '0.875rem', marginBottom: '1.25rem' }}>Bill #{payModal.id} · <span style={{ color: '#4ade80', fontWeight: 700 }}>₹{payModal.totalAmount}</span></p>

            {/* Breakdown */}
            <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '0.85rem', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              {[
                ['Subtotal',  `₹${payModal.subtotal}`],
                ['Discount',  `-₹${payModal.discount}`],
                ['GST (18%)', `₹${payModal.taxAmount}`],
                ['Total',     `₹${payModal.totalAmount}`],
              ].map(([label, val], i) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', borderTop: i === 3 ? '1px solid rgba(255,255,255,0.1)' : 'none', fontWeight: i === 3 ? 700 : 400, color: i === 3 ? '#4ade80' : '#b0b0c0' }}>
                  <span>{label}</span><span>{val}</span>
                </div>
              ))}
            </div>

            <label style={S.label}>Payment Method</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem' }}>
              {[
                { val: 'cash',        label: '💵 Cash' },
                { val: 'upi',         label: '📱 UPI' },
                { val: 'credit_card', label: '💳 Credit Card' },
                { val: 'debit_card',  label: '🏦 Debit Card' },
                { val: 'online',      label: '🌐 Online' },
              ].map(m => (
                <div key={m.val} onClick={() => setPayMethod(m.val)} style={{
                  padding: '0.6rem', borderRadius: '8px', cursor: 'pointer', textAlign: 'center',
                  fontSize: '0.85rem', fontWeight: 600,
                  background: payMethod === m.val ? 'rgba(167,139,250,0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${payMethod === m.val ? '#a78bfa' : 'rgba(255,255,255,0.1)'}`,
                  color: payMethod === m.val ? '#a78bfa' : '#8b8ba0',
                }}>{m.label}</div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0, flex: 1 }} onClick={handlePay}>✅ Confirm Payment</button>
              <button style={{ ...S.addBtn, margin: 0, flex: 1, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setPayModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Bill Form */}
      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(96,165,250,0.3)' }}>
          <h3 style={{ color: '#60a5fa', marginBottom: '1rem' }}>🧾 Generate New Bill</h3>
          <p style={{ color: '#6b6b80', fontSize: '0.8rem', marginBottom: '1rem' }}>
            💡 Tip: A bill can cover a room reservation, a restaurant order, or both at once. GST (18%) is auto-applied. Customers with 100+ loyalty points get an extra 5% discount.
          </p>
          <form onSubmit={handleGenerate} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem' }}>
            <div>
              <label style={S.label}>Customer ID *</label>
              <input style={S.input} type="number" min="1" placeholder="1" value={form.customerId}
                onChange={e => setForm({ ...form, customerId: e.target.value })} required />
            </div>
            <div>
              <label style={S.label}>Reservation ID <span style={{ color: '#6b6b80' }}>(optional)</span></label>
              <input style={S.input} type="number" min="1" placeholder="Leave blank if order only"
                value={form.reservationId} onChange={e => setForm({ ...form, reservationId: e.target.value })} />
            </div>
            <div>
              <label style={S.label}>Order ID <span style={{ color: '#6b6b80' }}>(optional)</span></label>
              <input style={S.input} type="number" min="1" placeholder="Leave blank if reservation only"
                value={form.orderId} onChange={e => setForm({ ...form, orderId: e.target.value })} />
            </div>
            <div>
              <label style={S.label}>Manual Discount (₹)</label>
              <input style={S.input} type="number" min="0" step="0.01" placeholder="0"
                value={form.discount} onChange={e => setForm({ ...form, discount: e.target.value })} />
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <label style={S.label}>Notes</label>
              <input style={S.input} placeholder="e.g. Corporate booking, complimentary upgrade"
                value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">🧾 Generate Bill</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Bills Table */}
      <div style={S.glassPanel}>
        {loading ? (
          <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading bills...</p>
        ) : bills.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#6b6b80' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧾</div>
            <p>No bills yet. Click <strong style={{ color: '#60a5fa' }}>Generate Bill</strong> to create one.</p>
            <button style={{ ...S.addBtn, marginTop: '1rem' }} onClick={loadBills}>🔄 Load from backend</button>
          </div>
        ) : (
          <>
            <p style={{ color: '#6b6b80', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
              Showing {filtered.length} of {bills.length} bills
            </p>
            <table style={S.table}>
              <thead>
                <tr>{['Bill #', 'Customer', 'Reservation', 'Order', 'Subtotal', 'Tax', 'Discount', 'Total', 'Method', 'Status', 'Actions'].map(h =>
                  <th key={h} style={S.th}>{h}</th>
                )}</tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b.id}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ ...S.td, color: '#6b6b80' }}>#{b.id}</td>
                    <td style={{ ...S.td, color: '#fff', fontWeight: 600 }}>{b.customer?.name || '—'}</td>
                    <td style={S.td}>{b.reservation ? `Res #${b.reservation.id}` : '—'}</td>
                    <td style={S.td}>{b.order ? `Ord #${b.order.id}` : '—'}</td>
                    <td style={S.td}>₹{b.subtotal}</td>
                    <td style={{ ...S.td, color: '#fbbf24' }}>₹{b.taxAmount}</td>
                    <td style={{ ...S.td, color: '#4ade80' }}>-₹{b.discount}</td>
                    <td style={{ ...S.td, color: '#4ade80', fontWeight: 700 }}>₹{b.totalAmount}</td>
                    <td style={S.td}>{b.paymentMethod ? `${methodIcon(b.paymentMethod)} ${b.paymentMethod.replace('_', ' ')}` : '—'}</td>
                    <td style={S.td}>
                      <span style={{ color: statusColor(b.status), fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>
                        {b.status}
                      </span>
                    </td>
                    <td style={S.td}>
                      {b.status === 'unpaid'  && <button style={S.actionBtn('primary')} onClick={() => { setPayModal(b); setPayMethod('cash'); }}>💳 Pay</button>}
                      {b.status === 'paid'    && <button style={S.actionBtn('danger')}  onClick={() => handleRefund(b.id)}>↩️ Refund</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

// ─── CUSTOMERS TAB (Phase 9 — Upgraded) ──────────────────────────────────────
function CustomersTab() {
  const emptyForm = { name: '', email: '', phone: '', address: '' };
  const [customers, setCustomers] = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [editCust,  setEditCust]  = useState(null);
  const [form,      setForm]      = useState(emptyForm);
  const [search,    setSearch]    = useState('');
  const [msg,       setMsg]       = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const load = async () => {
    setLoading(true);
    try {
      const { ok, data } = await apiFetch(`/customers${search ? `?search=${search}` : ''}`);
      if (ok) setCustomers(data);
    } catch { showMsg('Cannot load customers', 'error'); }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { ok, data } = editCust
        ? await apiFetch(`/customers/${editCust.id}`, 'PUT', form)
        : await apiFetch('/customers', 'POST', form);
      if (ok) { showMsg(editCust ? 'Customer updated!' : 'Customer added!'); setShowForm(false); setEditCust(null); setForm(emptyForm); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try { await apiFetch(`/customers/${id}`, 'DELETE'); showMsg('Customer deleted'); load(); }
    catch { showMsg('Delete failed', 'error'); }
  };

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>👥 Customers</h1>
        <p style={S.subTitle}>Manage customer profiles and loyalty points</p>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <input style={{ ...S.input, flex: 1, maxWidth: '260px' }} placeholder="🔍 Search by name..." value={search}
            onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && load()} />
          <button style={S.addBtn} onClick={() => { setShowForm(!showForm); setEditCust(null); setForm(emptyForm); }}>
            {showForm && !editCust ? '✕ Cancel' : '+ Add Customer'}
          </button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem', display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '0.75rem', border: '1px solid rgba(167,139,250,0.2)' }}>
            <div><label style={S.label}>Full Name *</label><input style={S.input} placeholder="John Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
            <div><label style={S.label}>Email *</label><input style={S.input} type="email" placeholder="john@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required disabled={!!editCust} /></div>
            <div><label style={S.label}>Phone *</label><input style={S.input} placeholder="+91 9876543210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required /></div>
            <div><label style={S.label}>Address</label><input style={S.input} placeholder="City, State" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 2', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">{editCust ? '💾 Save' : '✅ Add Customer'}</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => { setShowForm(false); setEditCust(null); }}>Cancel</button>
            </div>
          </form>
        )}
      </div>
      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}
      <div style={S.glassPanel}>
        {loading ? <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading...</p>
          : customers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}>
              <p style={{ fontSize: '2rem' }}>👥</p><p>No customers yet. Click "Refresh" or add one above.</p>
            </div>
          ) : (
            <table style={S.table}>
              <thead><tr>{['ID', 'Name', 'Email', 'Phone', 'Address', 'Loyalty Points', 'Joined', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {customers.map(c => (
                  <tr key={c.id} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ ...S.td, color: '#6b6b80' }}>#{c.id}</td>
                    <td style={{ ...S.td, fontWeight: 600, color: '#fff' }}>{c.name}</td>
                    <td style={S.td}>{c.email}</td>
                    <td style={S.td}>{c.phone}</td>
                    <td style={{ ...S.td, color: '#8b8ba0' }}>{c.address || '—'}</td>
                    <td style={S.td}>
                      <span style={{ color: c.loyaltyPoints >= 100 ? '#fbbf24' : '#8b8ba0', fontWeight: 600 }}>
                        {c.loyaltyPoints >= 100 ? '⭐' : '🔵'} {c.loyaltyPoints || 0} pts
                      </span>
                    </td>
                    <td style={{ ...S.td, color: '#6b6b80', fontSize: '0.8rem' }}>{c.registrationDate}</td>
                    <td style={S.td}>
                      <button style={S.actionBtn('primary')} onClick={() => { setEditCust(c); setForm({ name: c.name, email: c.email, phone: c.phone, address: c.address || '' }); setShowForm(true); }}>✏️ Edit</button>
                      <button style={S.actionBtn('danger')} onClick={() => handleDelete(c.id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </div>
  );
}

// ─── STAFF TAB ────────────────────────────────────────────────────────────────
function StaffTab() {
  const emptyForm = { name: '', email: '', phone: '', position: 'Receptionist', department: 'Front Desk', salary: '', status: 'active' };
  const POSITIONS   = ['Manager', 'Receptionist', 'Housekeeping', 'Waiter', 'Chef', 'Security', 'Event Coordinator'];
  const DEPARTMENTS = ['Front Desk', 'Restaurant', 'Housekeeping', 'Kitchen', 'Events', 'Security'];
  const [staff,     setStaff]     = useState([]);
  const [stats,     setStats]     = useState({});
  const [loading,   setLoading]   = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [editStaff, setEditStaff] = useState(null);
  const [form,      setForm]      = useState(emptyForm);
  const [filter,    setFilter]    = useState('all');
  const [msg,       setMsg]       = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const load = async () => {
    setLoading(true);
    try {
      const [sRes, stRes] = await Promise.all([apiFetch('/staff'), apiFetch('/staff/stats')]);
      if (sRes.ok)  setStaff(sRes.data);
      if (stRes.ok) setStats(stRes.data);
    } catch { showMsg('Cannot load staff', 'error'); }
    setLoading(false);
  };

  const filtered = filter === 'all' ? staff : staff.filter(s => s.status === filter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, salary: parseFloat(form.salary) };
    try {
      const { ok, data } = editStaff
        ? await apiFetch(`/staff/${editStaff.id}`, 'PUT', payload)
        : await apiFetch('/staff', 'POST', payload);
      if (ok) { showMsg(editStaff ? 'Staff updated!' : 'Staff member added!'); setShowForm(false); setEditStaff(null); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleStatusChange = async (id, status) => {
    try { await apiFetch(`/staff/${id}/status`, 'PATCH', { status }); load(); }
    catch { showMsg('Failed', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this staff member?')) return;
    try { await apiFetch(`/staff/${id}`, 'DELETE'); showMsg('Staff member removed'); load(); }
    catch { showMsg('Delete failed', 'error'); }
  };

  const statusColor = (s) => s === 'active' ? '#4ade80' : s === 'on_leave' ? '#fbbf24' : '#f87171';

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>👨‍💼 Staff Management</h1>
        <p style={S.subTitle}>Track hotel staff, roles, and departments</p>
        <div style={S.statsGrid}>
          {[
            { label: 'Total Staff',  value: stats.total    || 0, color: '#e0e0e0' },
            { label: 'Active',       value: stats.active   || 0, color: '#4ade80' },
            { label: 'On Leave',     value: stats.on_leave || 0, color: '#fbbf24' },
            { label: 'Inactive',     value: stats.inactive || 0, color: '#f87171' },
          ].map(s => <div key={s.label} style={S.statCard}><div style={S.statTitle}>{s.label}</div><div style={{ ...S.statValue, color: s.color }}>{s.value}</div></div>)}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0', flexWrap: 'wrap' }}>
          {['all', 'active', 'on_leave', 'inactive'].map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ padding: '0.35rem 0.85rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              background: filter === f ? 'rgba(167,139,250,0.2)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${filter === f ? '#a78bfa' : 'rgba(255,255,255,0.1)'}`,
              color: filter === f ? '#a78bfa' : '#8b8ba0' }}>{f.replace('_', ' ')}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => { setShowForm(!showForm); setEditStaff(null); setForm(emptyForm); }}>{showForm && !editStaff ? '✕ Cancel' : '+ Add Staff'}</button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>
      </div>
      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}
      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(167,139,250,0.3)' }}>
          <h3 style={{ color: '#a78bfa', marginBottom: '1rem' }}>{editStaff ? `✏️ Edit ${editStaff.name}` : '➕ Add Staff Member'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem' }}>
            {[['name','Full Name','John Smith'],['email','Email','john@roomvista.com'],['phone','Phone','+91 9876543210']].map(([f,l,p]) => (
              <div key={f}><label style={S.label}>{l} *</label><input style={S.input} placeholder={p} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} required disabled={!!editStaff && f === 'email'} /></div>
            ))}
            <div><label style={S.label}>Position *</label><select style={S.input} value={form.position} onChange={e => setForm({ ...form, position: e.target.value })}>{POSITIONS.map(p => <option key={p}>{p}</option>)}</select></div>
            <div><label style={S.label}>Department *</label><select style={S.input} value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>{DEPARTMENTS.map(d => <option key={d}>{d}</option>)}</select></div>
            <div><label style={S.label}>Monthly Salary (₹) *</label><input style={S.input} type="number" min="1" placeholder="25000" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} required /></div>
            {editStaff && <div><label style={S.label}>Status</label><select style={S.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="active">Active</option><option value="on_leave">On Leave</option><option value="inactive">Inactive</option></select></div>}
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">{editStaff ? '💾 Save' : '✅ Add'}</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
      <div style={S.glassPanel}>
        {loading ? <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading...</p>
          : staff.length === 0 ? <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}><p style={{ fontSize: '2rem' }}>👨‍💼</p><p>No staff yet. Click "Refresh" or add one.</p></div>
          : (
            <table style={S.table}>
              <thead><tr>{['ID', 'Name', 'Position', 'Department', 'Salary', 'Hire Date', 'Status', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ ...S.td, color: '#6b6b80' }}>#{s.id}</td>
                    <td style={{ ...S.td, fontWeight: 600, color: '#fff' }}>{s.name}</td>
                    <td style={S.td}>{s.position}</td>
                    <td style={{ ...S.td, color: '#a78bfa' }}>{s.department}</td>
                    <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{Number(s.salary).toLocaleString()}</td>
                    <td style={{ ...S.td, color: '#6b6b80', fontSize: '0.8rem' }}>{s.hireDate}</td>
                    <td style={S.td}>
                      <select value={s.status} onChange={e => handleStatusChange(s.id, e.target.value)}
                        style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: statusColor(s.status), borderRadius: '6px', padding: '0.25rem 0.5rem', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                        <option value="active">Active</option><option value="on_leave">On Leave</option><option value="inactive">Inactive</option>
                      </select>
                    </td>
                    <td style={S.td}>
                      <button style={S.actionBtn('primary')} onClick={() => { setEditStaff(s); setForm({ name: s.name, email: s.email, phone: s.phone, position: s.position, department: s.department, salary: s.salary, status: s.status }); setShowForm(true); }}>✏️ Edit</button>
                      <button style={S.actionBtn('danger')} onClick={() => handleDelete(s.id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </div>
  );
}

// ─── FEEDBACK TAB ─────────────────────────────────────────────────────────────
function FeedbackTab() {
  const CATEGORIES = ['Room', 'Restaurant', 'Staff', 'Cleanliness', 'Overall'];
  const [feedbacks,   setFeedbacks]   = useState([]);
  const [stats,       setStats]       = useState({});
  const [loading,     setLoading]     = useState(false);
  const [showForm,    setShowForm]    = useState(false);
  const [form,        setForm]        = useState({ customerId: '', rating: 5, category: 'Overall', comments: '' });
  const [replyModal,  setReplyModal]  = useState(null);
  const [replyText,   setReplyText]   = useState('');
  const [filter,      setFilter]      = useState('all');
  const [msg,         setMsg]         = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const load = async () => {
    setLoading(true);
    try {
      const [fRes, sRes] = await Promise.all([apiFetch('/feedback'), apiFetch('/feedback/stats')]);
      if (fRes.ok) setFeedbacks(fRes.data);
      if (sRes.ok) setStats(sRes.data);
    } catch { showMsg('Cannot load feedback', 'error'); }
    setLoading(false);
  };

  const filtered = filter === 'all' ? feedbacks : feedbacks.filter(f => f.status === filter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { ok, data } = await apiFetch('/feedback', 'POST', { ...form, rating: parseInt(form.rating), customerId: parseInt(form.customerId) });
      if (ok) { showMsg('✅ Feedback submitted!'); setShowForm(false); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    try {
      const { ok } = await apiFetch(`/feedback/${replyModal.id}/respond`, 'PATCH', { response: replyText });
      if (ok) { showMsg('Response sent!'); setReplyModal(null); setReplyText(''); load(); }
    } catch { showMsg('Failed', 'error'); }
  };

  const handleStatus = async (id, status) => {
    try { await apiFetch(`/feedback/${id}/status`, 'PATCH', { status }); load(); }
    catch { showMsg('Failed', 'error'); }
  };

  const stars = (n) => '⭐'.repeat(n) + '☆'.repeat(5 - n);
  const statusColor = (s) => s === 'resolved' ? '#4ade80' : s === 'reviewed' ? '#fbbf24' : '#f87171';

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>💬 Customer Feedback</h1>
        <p style={S.subTitle}>Collect and respond to customer reviews</p>

        {/* Rating analytics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
          {[
            { label: 'Overall Avg',    value: `${stats.averageRating || 0} ⭐`, color: '#fbbf24' },
            { label: '🛏️ Rooms',       value: `${stats.avgRoom || 0} ⭐`,        color: '#60a5fa' },
            { label: '🍽️ Restaurant',  value: `${stats.avgRestaurant || 0} ⭐`,   color: '#a78bfa' },
            { label: '👨‍💼 Staff',       value: `${stats.avgStaff || 0} ⭐`,       color: '#4ade80' },
          ].map(s => <div key={s.label} style={S.statCard}><div style={S.statTitle}>{s.label}</div><div style={{ ...S.statValue, color: s.color, fontSize: '1.3rem' }}>{s.value}</div></div>)}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', margin: '0 0 1rem', flexWrap: 'wrap' }}>
          {['all', 'pending', 'reviewed', 'resolved'].map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ padding: '0.35rem 0.85rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              background: filter === f ? 'rgba(251,191,36,0.2)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${filter === f ? '#fbbf24' : 'rgba(255,255,255,0.1)'}`,
              color: filter === f ? '#fbbf24' : '#8b8ba0' }}>{f}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => setShowForm(!showForm)}>{showForm ? '✕ Cancel' : '+ Submit Feedback'}</button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>
      </div>

      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}

      {/* Reply Modal */}
      {replyModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1e1b3a', borderRadius: '16px', padding: '2rem', width: '420px', border: '1px solid rgba(251,191,36,0.3)' }}>
            <h3 style={{ color: '#fbbf24', marginBottom: '0.5rem' }}>💬 Respond to Feedback</h3>
            <p style={{ color: '#8b8ba0', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{replyModal.customer?.name} · {stars(replyModal.rating)}</p>
            <p style={{ color: '#d0d0e0', fontSize: '0.875rem', background: 'rgba(255,255,255,0.04)', borderRadius: '8px', padding: '0.75rem', marginBottom: '1rem' }}>{replyModal.comments}</p>
            <label style={S.label}>Your Response</label>
            <textarea value={replyText} onChange={e => setReplyText(e.target.value)} rows={4}
              style={{ ...S.input, resize: 'vertical', width: '100%', boxSizing: 'border-box', fontFamily: 'inherit' }}
              placeholder="Thank you for your feedback..." />
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <button style={{ ...S.addBtn, margin: 0, flex: 1 }} onClick={handleReply}>✅ Send Response</button>
              <button style={{ ...S.addBtn, margin: 0, flex: 1, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setReplyModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(251,191,36,0.3)' }}>
          <h3 style={{ color: '#fbbf24', marginBottom: '1rem' }}>➕ Submit Feedback</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem' }}>
            <div><label style={S.label}>Customer ID *</label><input style={S.input} type="number" min="1" placeholder="1" value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })} required /></div>
            <div><label style={S.label}>Category *</label><select style={S.input} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
            <div>
              <label style={S.label}>Rating *</label>
              <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.5rem' }}>
                {[1,2,3,4,5].map(n => <span key={n} onClick={() => setForm({ ...form, rating: n })} style={{ fontSize: '1.5rem', cursor: 'pointer', opacity: n <= form.rating ? 1 : 0.3 }}>⭐</span>)}
              </div>
            </div>
            <div style={{ gridColumn: 'span 3' }}><label style={S.label}>Comments</label><input style={S.input} placeholder="Tell us about your experience..." value={form.comments} onChange={e => setForm({ ...form, comments: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">✅ Submit</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div style={S.glassPanel}>
        {loading ? <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading...</p>
          : feedbacks.length === 0 ? <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}><p style={{ fontSize: '2rem' }}>💬</p><p>No feedback yet. Click "Refresh" or submit one.</p></div>
          : filtered.map(f => (
            <div key={f.id} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1rem', marginBottom: '0.75rem', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{f.customer?.name}</span>
                  <span style={{ color: '#8b8ba0', fontSize: '0.8rem', marginLeft: '0.75rem' }}>{f.category} · {f.feedbackDate}</span>
                  <div style={{ marginTop: '0.25rem', fontSize: '1rem' }}>{stars(f.rating)}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span style={{ color: statusColor(f.status), fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>{f.status}</span>
                  {f.status !== 'resolved' && <button style={S.actionBtn('primary')} onClick={() => { setReplyModal(f); setReplyText(''); }}>💬 Reply</button>}
                  {f.status === 'pending' && <button style={{ ...S.actionBtn(), fontSize: '0.75rem' }} onClick={() => handleStatus(f.id, 'reviewed')}>👁 Mark Reviewed</button>}
                </div>
              </div>
              {f.comments && <p style={{ color: '#d0d0e0', fontSize: '0.875rem', marginTop: '0.5rem', marginBottom: f.managementResponse ? '0.5rem' : 0 }}>{f.comments}</p>}
              {f.managementResponse && (
                <div style={{ background: 'rgba(167,139,250,0.08)', borderLeft: '3px solid #a78bfa', borderRadius: '6px', padding: '0.6rem 0.75rem', marginTop: '0.5rem' }}>
                  <p style={{ color: '#8b6fc0', fontSize: '0.75rem', margin: '0 0 0.2rem', fontWeight: 700 }}>🏨 Management Response</p>
                  <p style={{ color: '#c0b0e0', fontSize: '0.85rem', margin: 0 }}>{f.managementResponse}</p>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}

// ─── EVENTS TAB ───────────────────────────────────────────────────────────────
function EventsTab() {
  const EVENT_TYPES = ['Wedding', 'Conference', 'Birthday', 'Corporate', 'Anniversary', 'Other'];
  const LOCATIONS   = ['Banquet Hall A', 'Banquet Hall B', 'Conference Room', 'Outdoor Garden', 'Rooftop', 'Pool Side'];
  const emptyForm   = { customerId: '', staffId: '', eventName: '', eventDate: '', startTime: '10:00', endTime: '18:00', location: 'Banquet Hall A', eventType: 'Conference', guestCount: '', eventPrice: '', services: '', notes: '' };

  const [events,    setEvents]    = useState([]);
  const [stats,     setStats]     = useState({});
  const [loading,   setLoading]   = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [form,      setForm]      = useState(emptyForm);
  const [filter,    setFilter]    = useState('all');
  const [msg,       setMsg]       = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const load = async () => {
    setLoading(true);
    try {
      const [eRes, sRes] = await Promise.all([apiFetch('/events'), apiFetch('/events/stats')]);
      if (eRes.ok) setEvents(eRes.data);
      if (sRes.ok) setStats(sRes.data);
    } catch { showMsg('Cannot load events', 'error'); }
    setLoading(false);
  };

  const filtered = filter === 'all' ? events : events.filter(e => e.status === filter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { ok, data } = await apiFetch('/events', 'POST', {
        ...form,
        customerId: parseInt(form.customerId),
        staffId:    form.staffId ? parseInt(form.staffId) : null,
        guestCount: parseInt(form.guestCount),
        eventPrice: parseFloat(form.eventPrice),
      });
      if (ok) { showMsg('✅ Event booked!'); setShowForm(false); setForm(emptyForm); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleStatus = async (id, status) => {
    try { await apiFetch(`/events/${id}/status`, 'PATCH', { status }); load(); }
    catch { showMsg('Failed', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try { await apiFetch(`/events/${id}`, 'DELETE'); showMsg('Event deleted'); load(); }
    catch { showMsg('Delete failed', 'error'); }
  };

  const statusColor = (s) => ({ planned: '#60a5fa', confirmed: '#4ade80', ongoing: '#a78bfa', completed: '#8b8ba0', cancelled: '#f87171' })[s] || '#e0e0e0';
  const typeEmoji   = (t) => ({ Wedding: '💍', Conference: '🎤', Birthday: '🎂', Corporate: '🏢', Anniversary: '🌹', Other: '🎉' })[t] || '🎉';

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>🎉 Event Management</h1>
        <p style={S.subTitle}>Book and manage hotel events — weddings, conferences, parties</p>
        <div style={S.statsGrid}>
          {[
            { label: 'Total Events', value: stats.total     || 0, color: '#e0e0e0' },
            { label: 'Planned',      value: stats.planned   || 0, color: '#60a5fa' },
            { label: 'Confirmed',    value: stats.confirmed || 0, color: '#4ade80' },
            { label: 'Completed',    value: stats.completed || 0, color: '#8b8ba0' },
          ].map(s => <div key={s.label} style={S.statCard}><div style={S.statTitle}>{s.label}</div><div style={{ ...S.statValue, color: s.color }}>{s.value}</div></div>)}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0', flexWrap: 'wrap' }}>
          {['all', 'planned', 'confirmed', 'ongoing', 'completed', 'cancelled'].map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ padding: '0.35rem 0.85rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              background: filter === f ? 'rgba(96,165,250,0.2)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${filter === f ? '#60a5fa' : 'rgba(255,255,255,0.1)'}`,
              color: filter === f ? '#60a5fa' : '#8b8ba0' }}>{f}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => setShowForm(!showForm)}>{showForm ? '✕ Cancel' : '+ Book Event'}</button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>
      </div>

      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}

      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(96,165,250,0.3)' }}>
          <h3 style={{ color: '#60a5fa', marginBottom: '1rem' }}>➕ Book New Event</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem' }}>
            <div><label style={S.label}>Event Name *</label><input style={S.input} placeholder="Annual Conference 2026" value={form.eventName} onChange={e => setForm({ ...form, eventName: e.target.value })} required /></div>
            <div><label style={S.label}>Customer ID *</label><input style={S.input} type="number" min="1" placeholder="1" value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })} required /></div>
            <div><label style={S.label}>Staff ID <span style={{ color: '#6b6b80' }}>(coordinator)</span></label><input style={S.input} type="number" min="1" placeholder="optional" value={form.staffId} onChange={e => setForm({ ...form, staffId: e.target.value })} /></div>
            <div><label style={S.label}>Event Type *</label><select style={S.input} value={form.eventType} onChange={e => setForm({ ...form, eventType: e.target.value })}>{EVENT_TYPES.map(t => <option key={t}>{t}</option>)}</select></div>
            <div><label style={S.label}>Location *</label><select style={S.input} value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}>{LOCATIONS.map(l => <option key={l}>{l}</option>)}</select></div>
            <div><label style={S.label}>Event Date *</label><input style={S.input} type="date" value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} required /></div>
            <div><label style={S.label}>Start Time *</label><input style={S.input} type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} required /></div>
            <div><label style={S.label}>End Time *</label><input style={S.input} type="time" value={form.endTime} onChange={e => setForm({ ...form, endTime: e.target.value })} required /></div>
            <div><label style={S.label}>Guest Count *</label><input style={S.input} type="number" min="1" placeholder="100" value={form.guestCount} onChange={e => setForm({ ...form, guestCount: e.target.value })} required /></div>
            <div><label style={S.label}>Event Price (₹) *</label><input style={S.input} type="number" min="1" placeholder="50000" value={form.eventPrice} onChange={e => setForm({ ...form, eventPrice: e.target.value })} required /></div>
            <div><label style={S.label}>Services</label><input style={S.input} placeholder="Catering, Decoration, AV" value={form.services} onChange={e => setForm({ ...form, services: e.target.value })} /></div>
            <div><label style={S.label}>Notes</label><input style={S.input} placeholder="Special requirements..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">✅ Book Event</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div style={S.glassPanel}>
        {loading ? <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading...</p>
          : events.length === 0 ? <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}><p style={{ fontSize: '2rem' }}>🎉</p><p>No events yet. Click "Refresh" or book one above.</p></div>
          : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {filtered.map(ev => (
                <div key={ev.id} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1rem 1.25rem', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '1.25rem' }}>{typeEmoji(ev.eventType)}</span>
                      <span style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>{ev.eventName}</span>
                      <span style={{ color: statusColor(ev.status), fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginLeft: '0.25rem' }}>{ev.status}</span>
                    </div>
                    <p style={{ color: '#8b8ba0', fontSize: '0.8rem', margin: '0 0 0.2rem' }}>📅 {ev.eventDate} · {ev.startTime} – {ev.endTime} · 📍 {ev.location}</p>
                    <p style={{ color: '#8b8ba0', fontSize: '0.8rem', margin: '0 0 0.2rem' }}>👤 {ev.customer?.name} · 👥 {ev.guestCount} guests · 💰 <span style={{ color: '#4ade80', fontWeight: 600 }}>₹{Number(ev.eventPrice).toLocaleString()}</span></p>
                    {ev.services && <p style={{ color: '#6b6b80', fontSize: '0.75rem', margin: 0 }}>🛎️ {ev.services}</p>}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'flex-end' }}>
                    <select value={ev.status} onChange={e => handleStatus(ev.id, e.target.value)}
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: statusColor(ev.status), borderRadius: '6px', padding: '0.3rem 0.6rem', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                      {['planned','confirmed','ongoing','completed','cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <button style={S.actionBtn('danger')} onClick={() => handleDelete(ev.id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}

// ─── SERVICE REQUESTS TAB ────────────────────────────────────────────────────
function ServiceRequestsTab() {
  const SERVICE_TYPES = ['Room Cleaning', 'Laundry', 'Extra Towels', 'Extra Pillows', 'Food Delivery', 'Maintenance', 'Wake-up Call', 'Taxi Booking', 'Luggage Assistance'];
  const emptyForm = { customerId: '', staffId: '', reservationId: '', serviceType: 'Room Cleaning', notes: '' };
  const [requests,  setRequests]  = useState([]);
  const [stats,     setStats]     = useState({});
  const [loading,   setLoading]   = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [form,      setForm]      = useState(emptyForm);
  const [filter,    setFilter]    = useState('all');
  const [msg,       setMsg]       = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const load = async () => {
    setLoading(true);
    try {
      const [rRes, sRes] = await Promise.all([apiFetch('/service-requests'), apiFetch('/service-requests/stats')]);
      if (rRes.ok) setRequests(rRes.data);
      if (sRes.ok) setStats(sRes.data);
    } catch { showMsg('Cannot load service requests', 'error'); }
    setLoading(false);
  };

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { ok, data } = await apiFetch('/service-requests', 'POST', {
        ...form, customerId: parseInt(form.customerId),
        staffId: form.staffId ? parseInt(form.staffId) : null,
        reservationId: form.reservationId ? parseInt(form.reservationId) : null,
      });
      if (ok) { showMsg('✅ Service request created!'); setShowForm(false); setForm(emptyForm); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleStatus = async (id, status) => {
    try { await apiFetch(`/service-requests/${id}/status`, 'PATCH', { status }); load(); }
    catch { showMsg('Failed', 'error'); }
  };

  const statusColor = (s) => ({ pending: '#fbbf24', in_progress: '#60a5fa', completed: '#4ade80', cancelled: '#f87171' })[s] || '#e0e0e0';
  const statusIcon  = (s) => ({ pending: '⏳', in_progress: '🔄', completed: '✅', cancelled: '❌' })[s] || '•';

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>🛎️ Service Requests</h1>
        <p style={S.subTitle}>Manage guest requests — cleaning, laundry, maintenance and more</p>
        <div style={S.statsGrid}>
          {[
            { label: 'Total',       value: stats.total       || 0, color: '#e0e0e0' },
            { label: 'Pending',     value: stats.pending     || 0, color: '#fbbf24' },
            { label: 'In Progress', value: stats.in_progress || 0, color: '#60a5fa' },
            { label: 'Completed',   value: stats.completed   || 0, color: '#4ade80' },
          ].map(s => <div key={s.label} style={S.statCard}><div style={S.statTitle}>{s.label}</div><div style={{ ...S.statValue, color: s.color }}>{s.value}</div></div>)}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0', flexWrap: 'wrap' }}>
          {['all', 'pending', 'in_progress', 'completed', 'cancelled'].map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ padding: '0.35rem 0.85rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              background: filter === f ? 'rgba(251,191,36,0.2)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${filter === f ? '#fbbf24' : 'rgba(255,255,255,0.1)'}`,
              color: filter === f ? '#fbbf24' : '#8b8ba0' }}>{f.replace('_', ' ')}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => setShowForm(!showForm)}>{showForm ? '✕ Cancel' : '+ New Request'}</button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>
      </div>
      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}
      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(251,191,36,0.3)' }}>
          <h3 style={{ color: '#fbbf24', marginBottom: '1rem' }}>➕ New Service Request</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem' }}>
            <div><label style={S.label}>Customer ID *</label><input style={S.input} type="number" min="1" placeholder="1" value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })} required /></div>
            <div><label style={S.label}>Service Type *</label><select style={S.input} value={form.serviceType} onChange={e => setForm({ ...form, serviceType: e.target.value })}>{SERVICE_TYPES.map(t => <option key={t}>{t}</option>)}</select></div>
            <div><label style={S.label}>Reservation ID <span style={{ color: '#6b6b80' }}>(opt)</span></label><input style={S.input} type="number" min="1" placeholder="optional" value={form.reservationId} onChange={e => setForm({ ...form, reservationId: e.target.value })} /></div>
            <div><label style={S.label}>Assign Staff ID <span style={{ color: '#6b6b80' }}>(opt)</span></label><input style={S.input} type="number" min="1" placeholder="optional" value={form.staffId} onChange={e => setForm({ ...form, staffId: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 2' }}><label style={S.label}>Notes</label><input style={S.input} placeholder="Extra details about the request" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">✅ Submit Request</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
      <div style={S.glassPanel}>
        {loading ? <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading...</p>
          : requests.length === 0 ? <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}><p style={{ fontSize: '2rem' }}>🛎️</p><p>No requests yet. Click "Refresh" or submit one.</p></div>
          : (
            <table style={S.table}>
              <thead><tr>{['ID','Customer','Service','Reservation','Staff','Requested At','Status','Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id} onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.03)'} onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <td style={{ ...S.td, color: '#6b6b80' }}>#{r.id}</td>
                    <td style={{ ...S.td, fontWeight: 600, color: '#fff' }}>{r.customer?.name || '—'}</td>
                    <td style={S.td}>{r.serviceType}</td>
                    <td style={S.td}>{r.reservation ? `#${r.reservation.id}` : '—'}</td>
                    <td style={{ ...S.td, color: '#a78bfa' }}>{r.assignedStaff?.name || <span style={{ color: '#6b6b80' }}>Unassigned</span>}</td>
                    <td style={{ ...S.td, color: '#6b6b80', fontSize: '0.8rem' }}>{r.requestedAt?.replace('T', ' ').slice(0, 16)}</td>
                    <td style={S.td}><span style={{ color: statusColor(r.status), fontWeight: 700, fontSize: '0.78rem' }}>{statusIcon(r.status)} {r.status?.replace('_', ' ')}</span></td>
                    <td style={S.td}>
                      {r.status === 'pending'     && <button style={S.actionBtn('primary')} onClick={() => handleStatus(r.id, 'in_progress')}>🔄 Start</button>}
                      {r.status === 'in_progress' && <button style={S.actionBtn('primary')} onClick={() => handleStatus(r.id, 'completed')}>✅ Done</button>}
                      {(r.status === 'pending' || r.status === 'in_progress') && <button style={S.actionBtn('danger')} onClick={() => handleStatus(r.id, 'cancelled')}>✕</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </div>
  );
}

// ─── INVENTORY TAB ────────────────────────────────────────────────────────────
function InventoryTab() {
  const CATEGORIES = ['Food', 'Beverage', 'Housekeeping', 'Toiletries', 'Linen', 'Maintenance'];
  const UNITS      = ['kg', 'litre', 'pieces', 'boxes', 'packets', 'rolls'];
  const emptyForm  = { itemName: '', category: 'Food', quantity: '', minThreshold: '', unit: 'pieces', unitPrice: '', supplier: '', notes: '' };
  const [items,     setItems]     = useState([]);
  const [stats,     setStats]     = useState({});
  const [loading,   setLoading]   = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [editItem,  setEditItem]  = useState(null);
  const [form,      setForm]      = useState(emptyForm);
  const [restock,   setRestock]   = useState(null); // item being restocked
  const [restockQty,setRestockQty]= useState('');
  const [filter,    setFilter]    = useState('all');
  const [msg,       setMsg]       = useState({ text: '', type: 'success' });

  const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 3500); };

  const load = async () => {
    setLoading(true);
    try {
      const [iRes, sRes] = await Promise.all([apiFetch('/inventory'), apiFetch('/inventory/stats')]);
      if (iRes.ok) setItems(iRes.data);
      if (sRes.ok) setStats(sRes.data);
    } catch { showMsg('Cannot load inventory', 'error'); }
    setLoading(false);
  };

  const filtered = filter === 'all' ? items
    : filter === 'low'  ? items.filter(i => i.quantity < i.minThreshold)
    : items.filter(i => i.category === filter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, quantity: parseInt(form.quantity), minThreshold: parseInt(form.minThreshold), unitPrice: parseFloat(form.unitPrice) };
    try {
      const { ok, data } = editItem
        ? await apiFetch(`/inventory/${editItem.id}`, 'PUT', payload)
        : await apiFetch('/inventory', 'POST', payload);
      if (ok) { showMsg(editItem ? 'Item updated!' : 'Item added!'); setShowForm(false); setEditItem(null); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Backend not reachable', 'error'); }
  };

  const handleRestock = async () => {
    if (!restockQty || restockQty <= 0) return;
    try {
      const { ok, data } = await apiFetch(`/inventory/${restock.id}/restock`, 'PATCH', { quantity: parseInt(restockQty) });
      if (ok) { showMsg(`✅ ${restock.itemName} restocked +${restockQty} ${restock.unit}`); setRestock(null); setRestockQty(''); load(); }
      else showMsg(data?.message || 'Failed', 'error');
    } catch { showMsg('Restock failed', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try { await apiFetch(`/inventory/${id}`, 'DELETE'); showMsg('Item deleted'); load(); }
    catch { showMsg('Delete failed', 'error'); }
  };

  const isLow = (item) => item.quantity < item.minThreshold;

  return (
    <div>
      {/* Restock Modal */}
      {restock && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1e1b3a', borderRadius: '16px', padding: '2rem', width: '340px', border: '1px solid rgba(74,222,128,0.3)' }}>
            <h3 style={{ color: '#4ade80', marginBottom: '0.5rem' }}>📦 Restock Item</h3>
            <p style={{ color: '#8b8ba0', marginBottom: '1rem' }}>{restock.itemName} · Current: <strong style={{ color: isLow(restock) ? '#f87171' : '#4ade80' }}>{restock.quantity} {restock.unit}</strong></p>
            <label style={S.label}>Add Quantity ({restock.unit})</label>
            <input style={{ ...S.input, marginBottom: '1rem' }} type="number" min="1" placeholder="50" value={restockQty} onChange={e => setRestockQty(e.target.value)} />
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0, flex: 1 }} onClick={handleRestock}>✅ Restock</button>
              <button style={{ ...S.addBtn, margin: 0, flex: 1, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setRestock(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>📦 Inventory Management</h1>
        <p style={S.subTitle}>Track stock levels, get low-stock alerts, and restock items</p>
        <div style={S.statsGrid}>
          {[
            { label: 'Total Items',  value: stats.totalItems    || 0,                                color: '#e0e0e0' },
            { label: '⚠️ Low Stock', value: stats.lowStockCount || 0,                                color: '#f87171' },
            { label: 'Total Value',  value: `₹${Number(stats.totalValue || 0).toLocaleString()}`,    color: '#4ade80' },
          ].map(s => <div key={s.label} style={S.statCard}><div style={S.statTitle}>{s.label}</div><div style={{ ...S.statValue, color: s.color, fontSize: '1.5rem' }}>{s.value}</div></div>)}
        </div>
        {stats.lowStockCount > 0 && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1rem' }}>
            <p style={{ color: '#f87171', fontWeight: 600, margin: 0 }}>⚠️ {stats.lowStockCount} item{stats.lowStockCount > 1 ? 's are' : ' is'} below minimum threshold — restock needed!</p>
          </div>
        )}
        <div style={{ display: 'flex', gap: '0.5rem', margin: '0 0 1rem', flexWrap: 'wrap' }}>
          {['all', 'low', ...CATEGORIES].map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ padding: '0.35rem 0.85rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              background: filter === f ? (f === 'low' ? 'rgba(239,68,68,0.2)' : 'rgba(167,139,250,0.2)') : 'rgba(255,255,255,0.05)',
              border: `1px solid ${filter === f ? (f === 'low' ? '#f87171' : '#a78bfa') : 'rgba(255,255,255,0.1)'}`,
              color: filter === f ? (f === 'low' ? '#f87171' : '#a78bfa') : '#8b8ba0' }}>{f === 'low' ? '⚠️ Low Stock' : f}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={() => { setShowForm(!showForm); setEditItem(null); setForm(emptyForm); }}>{showForm && !editItem ? '✕ Cancel' : '+ Add Item'}</button>
          <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>
        </div>
      </div>
      {msg.text && <div style={msg.type === 'error' ? S.errorMsg : S.successMsg}>{msg.text}</div>}
      {showForm && (
        <div style={{ ...S.glassPanel, borderColor: 'rgba(167,139,250,0.3)' }}>
          <h3 style={{ color: '#a78bfa', marginBottom: '1rem' }}>{editItem ? `✏️ Edit ${editItem.itemName}` : '➕ Add Inventory Item'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem' }}>
            <div><label style={S.label}>Item Name *</label><input style={S.input} placeholder="Rice" value={form.itemName} onChange={e => setForm({ ...form, itemName: e.target.value })} required /></div>
            <div><label style={S.label}>Category *</label><select style={S.input} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
            <div><label style={S.label}>Unit *</label><select style={S.input} value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}>{UNITS.map(u => <option key={u}>{u}</option>)}</select></div>
            <div><label style={S.label}>Quantity *</label><input style={S.input} type="number" min="0" placeholder="100" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} required /></div>
            <div><label style={S.label}>Min Threshold *</label><input style={S.input} type="number" min="0" placeholder="20" value={form.minThreshold} onChange={e => setForm({ ...form, minThreshold: e.target.value })} required /></div>
            <div><label style={S.label}>Unit Price (₹) *</label><input style={S.input} type="number" min="0" step="0.01" placeholder="50" value={form.unitPrice} onChange={e => setForm({ ...form, unitPrice: e.target.value })} required /></div>
            <div><label style={S.label}>Supplier</label><input style={S.input} placeholder="Supplier name" value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 2' }}><label style={S.label}>Notes</label><input style={S.input} placeholder="Storage instructions etc." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
            <div style={{ gridColumn: 'span 3', display: 'flex', gap: '0.75rem' }}>
              <button style={{ ...S.addBtn, margin: 0 }} type="submit">{editItem ? '💾 Save' : '✅ Add'}</button>
              <button type="button" style={{ ...S.addBtn, margin: 0, background: 'rgba(255,255,255,0.08)', color: '#b0b0c0' }} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
      <div style={S.glassPanel}>
        {loading ? <p style={{ color: '#8b8ba0', textAlign: 'center', padding: '2rem' }}>⏳ Loading...</p>
          : items.length === 0 ? <div style={{ textAlign: 'center', padding: '2rem', color: '#6b6b80' }}><p style={{ fontSize: '2rem' }}>📦</p><p>No inventory items. Click "Refresh" or add one.</p></div>
          : (
            <table style={S.table}>
              <thead><tr>{['Item', 'Category', 'Quantity', 'Min Stock', 'Unit Price', 'Total Value', 'Last Restocked', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id} onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.03)'} onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <td style={{ ...S.td, fontWeight: 600, color: '#fff' }}>{item.itemName}</td>
                    <td style={{ ...S.td, color: '#a78bfa' }}>{item.category}</td>
                    <td style={S.td}>
                      <span style={{ color: isLow(item) ? '#f87171' : '#4ade80', fontWeight: 700 }}>
                        {isLow(item) ? '⚠️ ' : ''}{item.quantity} {item.unit}
                      </span>
                    </td>
                    <td style={{ ...S.td, color: '#8b8ba0' }}>{item.minThreshold} {item.unit}</td>
                    <td style={S.td}>₹{item.unitPrice}</td>
                    <td style={{ ...S.td, color: '#4ade80', fontWeight: 600 }}>₹{(item.unitPrice * item.quantity).toLocaleString()}</td>
                    <td style={{ ...S.td, color: '#6b6b80', fontSize: '0.8rem' }}>{item.lastRestocked?.replace('T', ' ').slice(0, 10)}</td>
                    <td style={S.td}>
                      <button style={S.actionBtn('primary')} onClick={() => { setRestock(item); setRestockQty(''); }}>📦 Restock</button>
                      <button style={S.actionBtn()} onClick={() => { setEditItem(item); setForm({ itemName: item.itemName, category: item.category, quantity: item.quantity, minThreshold: item.minThreshold, unit: item.unit, unitPrice: item.unitPrice, supplier: item.supplier || '', notes: item.notes || '' }); setShowForm(true); }}>✏️</button>
                      <button style={S.actionBtn('danger')} onClick={() => handleDelete(item.id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </div>
  );
}

// ─── REPORTS TAB ──────────────────────────────────────────────────────────────
function ReportsTab() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg,     setMsg]     = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const { ok, data } = await apiFetch('/reports/summary');
      if (ok) setSummary(data);
      else setMsg('Could not load report data');
    } catch { setMsg('Backend not reachable'); }
    setLoading(false);
  };

  // Simple inline bar chart
  const Bar = ({ label, value, max, color }) => {
    const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
    return (
      <div style={{ marginBottom: '0.6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#b0b0c0', marginBottom: '0.2rem' }}>
          <span>{label}</span><span style={{ color, fontWeight: 700 }}>{value}</span>
        </div>
        <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.07)' }}>
          <div style={{ height: '100%', width: `${pct}%`, borderRadius: '999px', background: color, transition: 'width 0.6s ease' }} />
        </div>
      </div>
    );
  };

  const Section = ({ title, children }) => (
    <div style={{ ...S.glassPanel, padding: '1.25rem' }}>
      <h3 style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '1rem' }}>{title}</h3>
      {children}
    </div>
  );

  const KV = ({ label, value, color = '#e0e0e0' }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.875rem' }}>
      <span style={{ color: '#8b8ba0' }}>{label}</span>
      <span style={{ color, fontWeight: 600 }}>{value}</span>
    </div>
  );

  return (
    <div>
      <div style={S.glassPanel}>
        <h1 style={S.headerTitle}>📈 Reports & Analytics</h1>
        <p style={S.subTitle}>Complete overview of hotel operations</p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={S.addBtn} onClick={load}>📊 Generate Report</button>
          {summary && <button style={{ ...S.addBtn, background: 'rgba(255,255,255,0.1)' }} onClick={load}>🔄 Refresh</button>}
        </div>
      </div>
      {msg && <div style={S.errorMsg}>{msg}</div>}
      {loading && <div style={S.glassPanel}><p style={{ color: '#8b8ba0', textAlign: 'center', padding: '1rem' }}>⏳ Generating report...</p></div>}

      {summary && !loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1rem' }}>

          {/* Revenue */}
          <Section title="💰 Revenue">
            <KV label="Total Revenue (All Time)"  value={`₹${Number(summary.billing?.totalRevenue || 0).toLocaleString()}`}      color="#4ade80" />
            <KV label="Revenue This Month"         value={`₹${Number(summary.billing?.revenueThisMonth || 0).toLocaleString()}`}  color="#4ade80" />
            <KV label="Paid Bills"                 value={summary.billing?.paidBills   || 0} color="#4ade80" />
            <KV label="Unpaid Bills"               value={summary.billing?.unpaidBills  || 0} color="#f87171" />
          </Section>

          {/* Rooms */}
          <Section title="🛏️ Room Occupancy">
            <Bar label="Available"   value={summary.rooms?.available   || 0} max={summary.rooms?.total || 1} color="#4ade80" />
            <Bar label="Occupied"    value={summary.rooms?.occupied    || 0} max={summary.rooms?.total || 1} color="#f87171" />
            <Bar label="Maintenance" value={summary.rooms?.maintenance || 0} max={summary.rooms?.total || 1} color="#fbbf24" />
            <KV label="Total Rooms"  value={summary.rooms?.total || 0} />
            <KV label="Occupancy Rate" value={summary.rooms?.total > 0 ? `${Math.round((summary.rooms.occupied / summary.rooms.total) * 100)}%` : '0%'} color="#a78bfa" />
          </Section>

          {/* Reservations */}
          <Section title="📅 Reservations">
            <Bar label="Booked"       value={summary.reservations?.booked    || 0} max={summary.reservations?.total || 1} color="#60a5fa" />
            <Bar label="Checked In"   value={summary.reservations?.active    || 0} max={summary.reservations?.total || 1} color="#4ade80" />
            <Bar label="Cancelled"    value={summary.reservations?.cancelled || 0} max={summary.reservations?.total || 1} color="#f87171" />
            <KV label="Total Reservations" value={summary.reservations?.total || 0} />
          </Section>

          {/* Restaurant */}
          <Section title="🍽️ Restaurant">
            <KV label="Total Orders"   value={summary.restaurant?.totalOrders   || 0} />
            <KV label="Pending Orders" value={summary.restaurant?.pendingOrders || 0} color="#fbbf24" />
          </Section>

          {/* Customers */}
          <Section title="👥 Customers">
            <KV label="Total Customers"  value={summary.customers?.total          || 0} />
            <KV label="Loyalty Members"  value={summary.customers?.loyaltyMembers || 0} color="#fbbf24" />
            <KV label="Loyalty Rate"     value={summary.customers?.total > 0 ? `${Math.round((summary.customers.loyaltyMembers / summary.customers.total) * 100)}%` : '0%'} color="#a78bfa" />
          </Section>

          {/* Feedback */}
          <Section title="💬 Customer Satisfaction">
            <div style={{ textAlign: 'center', padding: '0.5rem 0 1rem' }}>
              <div style={{ fontSize: '3rem', fontWeight: 700, color: '#fbbf24' }}>{summary.feedback?.averageRating || '—'}</div>
              <div style={{ color: '#8b8ba0', fontSize: '0.85rem' }}>Average Rating / 5 ⭐</div>
            </div>
            <KV label="Total Reviews"    value={summary.feedback?.total   || 0} />
            <KV label="Pending Reviews"  value={summary.feedback?.pending || 0} color="#fbbf24" />
          </Section>

          {/* Staff */}
          <Section title="👨‍💼 Staff">
            <KV label="Total Staff"   value={summary.staff?.total  || 0} />
            <KV label="Active Staff"  value={summary.staff?.active || 0} color="#4ade80" />
          </Section>

          {/* Events + Inventory + Service */}
          <Section title="🎉 Events · 📦 Inventory · 🛎️ Services">
            <KV label="Upcoming Events"       value={summary.events?.upcoming       || 0} color="#60a5fa" />
            <KV label="Total Events"          value={summary.events?.total          || 0} />
            <KV label="Low Stock Items ⚠️"    value={summary.inventory?.lowStockCount || 0} color="#f87171" />
            <KV label="Total Inventory Items" value={summary.inventory?.totalItems   || 0} />
            <KV label="Pending Service Reqs"  value={summary.serviceRequests?.pending || 0} color="#fbbf24" />
            <KV label="Total Service Reqs"    value={summary.serviceRequests?.total   || 0} />
          </Section>

        </div>
      )}

      {!summary && !loading && (
        <div style={{ ...S.glassPanel, textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '3rem' }}>📈</p>
          <p style={{ color: '#6b6b80' }}>Click <strong style={{ color: '#a78bfa' }}>Generate Report</strong> to see the full analytics dashboard.</p>
        </div>
      )}
    </div>
  );
}

// ─── CUSTOMER DASHBOARD ───────────────────────────────────────────────────────
function CustomerApp({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');

  // Periwinkle & Lavender color scheme
  const C = {
    periwinkle: '#CCCCFF',
    lavender:   '#E6E6FA',
    dark:       '#3d3580',
    medium:     '#6b5ce7',
    light:      '#f5f3ff',
    white:      '#ffffff',
    text:       '#2d2556',
    muted:      '#8b85b0',
  };

  const page = {
    minHeight: '100vh',
    background: C.white,
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: C.text,
  };

  const navStyle = {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'rgba(255,255,255,0.95)',
    backdropFilter: 'blur(12px)',
    borderBottom: `1px solid ${C.lavender}`,
    padding: '0 2rem',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    height: '64px',
  };

  const navLinks = [
    { id: 'home',         label: 'Home' },
    { id: 'rooms',        label: 'Book Rooms' },
    { id: 'reservations', label: 'My Bookings' },
    { id: 'restaurant',   label: 'Restaurant' },
    { id: 'feedback',     label: 'Feedback' },
    { id: 'loyalty',      label: '⭐ Loyalty' },
  ];

  const navLinkStyle = (active) => ({
    padding: '0.4rem 0.85rem', borderRadius: '8px', cursor: 'pointer',
    fontSize: '0.875rem', fontWeight: active ? 700 : 500,
    background: active ? C.periwinkle : 'transparent',
    color: active ? C.dark : C.muted,
    border: 'none', transition: 'all 0.2s',
  });

  const heroBtn = (primary) => ({
    padding: '0.85rem 2rem', borderRadius: '50px', border: primary ? 'none' : `2px solid ${C.periwinkle}`,
    background: primary ? `linear-gradient(135deg, ${C.dark}, ${C.medium})` : 'transparent',
    color: primary ? '#fff' : C.dark, fontWeight: 700, fontSize: '0.95rem',
    cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'inherit',
  });

  const card = {
    background: C.white, borderRadius: '16px', padding: '1.75rem',
    border: `1px solid ${C.lavender}`, transition: 'all 0.2s',
    boxShadow: '0 2px 12px rgba(107,92,231,0.06)',
  };

  // ── HOME PAGE ──
  const HomePage = () => {
    const [rooms, setRooms]   = useState([]);
    const [stats, setStats]   = useState({});

    useState(() => {
      apiFetch('/rooms?status=available').then(({ ok, data }) => { if (ok) setRooms(data.slice(0, 3)); });
      apiFetch('/rooms/stats').then(({ ok, data }) => { if (ok) setStats(data); });
    }, []);

    return (
      <div>
        {/* Hero Section */}
        <div style={{
          background: `linear-gradient(135deg, ${C.dark} 0%, ${C.medium} 60%, ${C.periwinkle} 100%)`,
          padding: '5rem 2rem 4rem', textAlign: 'center', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
          <div style={{ position: 'absolute', bottom: '-30%', right: '-10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
            <p style={{ color: C.periwinkle, fontWeight: 600, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>Welcome to RoomVista</p>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-1px' }}>
              Your perfect stay<br />starts here
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>
              Book rooms, enjoy fine dining, and experience world-class hospitality at RoomVista Hotel.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button style={heroBtn(true)} onClick={() => setActiveTab('rooms')}>Book a Room</button>
              <button style={heroBtn(false)} onClick={() => setActiveTab('restaurant')}>View Menu</button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div style={{ background: C.lavender, padding: '1.5rem 2rem' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Available Rooms', value: stats.available || 0 },
              { label: 'Total Rooms',     value: stats.total     || 0 },
              { label: 'Happy Guests',    value: '500+'             },
              { label: 'Years of Service', value: '10+'             },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: C.dark }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: C.muted, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto' }}>
          <p style={{ color: C.medium, fontWeight: 600, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: '0.75rem' }}>Our Services</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: C.text, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.5px' }}>Everything you need</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '🛏️', title: 'Book Hotel Rooms', desc: 'Choose from Single, Double, Suite or Deluxe rooms at great prices.', tab: 'rooms' },
              { icon: '🍽️', title: 'Restaurant Orders', desc: 'Dine-in or room service with our extensive menu of veg and non-veg dishes.', tab: 'restaurant' },
              { icon: '📅', title: 'Track Reservations', desc: 'View and manage all your bookings, check-ins, and check-outs easily.', tab: 'reservations' },
              { icon: '💬', title: 'Submit Feedback', desc: 'Share your experience and help us improve our services for you.', tab: 'feedback' },
              { icon: '⭐', title: 'Loyalty Rewards', desc: 'Earn points on every stay and get exclusive discounts on future bookings.', tab: 'loyalty' },
            ].map(s => (
              <div key={s.title} style={{ ...card, cursor: 'pointer', textAlign: 'center' }}
                onClick={() => setActiveTab(s.tab)}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 32px rgba(107,92,231,0.15)`; e.currentTarget.style.borderColor = C.periwinkle; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(107,92,231,0.06)'; e.currentTarget.style.borderColor = C.lavender; }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, color: C.text, marginBottom: '0.5rem', fontSize: '1rem' }}>{s.title}</h3>
                <p style={{ color: C.muted, fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                <div style={{ marginTop: '1rem', color: C.medium, fontWeight: 600, fontSize: '0.8rem' }}>Explore →</div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Rooms Preview */}
        {rooms.length > 0 && (
          <div style={{ background: C.light, padding: '4rem 2rem' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
              <p style={{ color: C.medium, fontWeight: 600, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Available Now</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: C.text, marginBottom: '2rem', letterSpacing: '-0.5px' }}>Our Rooms</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
                {rooms.map(r => (
                  <div key={r.id} style={{ ...card, background: C.white }}>
                    <div style={{ background: `linear-gradient(135deg, ${C.periwinkle}, ${C.lavender})`, borderRadius: '10px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                      <span style={{ fontSize: '3rem' }}>🛏️</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <div>
                        <h3 style={{ fontWeight: 700, color: C.text, margin: 0, fontSize: '1rem' }}>Room {r.roomNumber}</h3>
                        <p style={{ color: C.muted, fontSize: '0.8rem', margin: '0.2rem 0 0' }}>{r.roomType} · {r.capacity} guests</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 800, color: C.dark, fontSize: '1.1rem' }}>₹{r.pricePerNight}</div>
                        <div style={{ fontSize: '0.7rem', color: C.muted }}>per night</div>
                      </div>
                    </div>
                    {r.amenities && <p style={{ color: C.muted, fontSize: '0.8rem', margin: '0.5rem 0 1rem' }}>{r.amenities}</p>}
                    <button onClick={() => setActiveTab('reservations')} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: 'none', background: `linear-gradient(135deg, ${C.dark}, ${C.medium})`, color: '#fff', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'inherit' }}>
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <button onClick={() => setActiveTab('rooms')} style={{ ...heroBtn(false), border: `2px solid ${C.medium}`, color: C.medium }}>
                  View All Rooms →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ background: C.dark, color: 'rgba(255,255,255,0.7)', padding: '2.5rem 2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>🏨 RoomVista</div>
          <p style={{ fontSize: '0.875rem', margin: '0 0 1rem' }}>Hotel & Restaurant Management System</p>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>© 2026 RoomVista. All rights reserved.</p>
        </div>
      </div>
    );
  };

  // ── CUSTOMER RESERVATION TAB ──
  const CustomerReservationTab = () => {
    const [reservations, setReservations] = useState([]);
    const [rooms,        setRooms]        = useState([]);
    const [loading,      setLoading]      = useState(false);
    const [showForm,     setShowForm]     = useState(false);
    const [form,         setForm]         = useState({ roomId: '', checkInDate: '', checkOutDate: '', specialRequests: '' });
    const [pricePreview, setPricePreview] = useState(null);
    const [msg,          setMsg]          = useState({ text: '', type: 'success' });

    const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 4000); };

    const load = async () => {
      setLoading(true);
      try {
        const [rRes, roomRes] = await Promise.all([apiFetch('/reservations'), apiFetch('/rooms?status=available')]);
        if (rRes.ok)   setReservations(rRes.data.filter(r => r.customer?.name === user?.name));
        if (roomRes.ok) setRooms(roomRes.data);
      } catch { showMsg('Cannot load data', 'error'); }
      setLoading(false);
    };

    const calcPreview = async (roomId, checkIn, checkOut) => {
      if (!roomId || !checkIn || !checkOut || checkOut <= checkIn) { setPricePreview(null); return; }
      try {
        const { ok, data } = await apiFetch(`/rooms/${roomId}`);
        if (ok) {
          const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
          if (nights > 0) setPricePreview({ nights, total: nights * parseFloat(data.pricePerNight), roomNum: data.roomNumber, type: data.roomType });
        }
      } catch {}
    };

    const handleBook = async (e) => {
      e.preventDefault();
      try {
        const { ok, data } = await apiFetch('/reservations', 'POST', {
          customerId: user?.userId, roomId: parseInt(form.roomId),
          checkInDate: form.checkInDate, checkOutDate: form.checkOutDate,
          specialRequests: form.specialRequests,
        });
        if (ok) { showMsg('✅ Room booked successfully!'); setShowForm(false); setPricePreview(null); load(); }
        else showMsg(data?.message || 'Booking failed', 'error');
      } catch { showMsg('Cannot connect', 'error'); }
    };

    const statusColor = (s) => ({ booked: C.medium, checked_in: '#22c55e', checked_out: C.muted, cancelled: '#ef4444' })[s] || C.muted;

    const inputStyle = { width: '100%', padding: '0.7rem 1rem', borderRadius: '10px', border: `1.5px solid ${C.lavender}`, color: C.text, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: C.white };
    const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 700, color: C.muted, marginBottom: '0.35rem', letterSpacing: '0.5px', textTransform: 'uppercase' };

    return (
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: C.text, marginBottom: '0.4rem' }}>My Reservations</h1>
        <p style={{ color: C.muted, marginBottom: '1.5rem' }}>Manage your room bookings</p>

        {msg.text && <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', marginBottom: '1rem', background: msg.type === 'error' ? '#fef2f2' : '#f0fdf4', color: msg.type === 'error' ? '#dc2626' : '#16a34a', border: `1px solid ${msg.type === 'error' ? '#fecaca' : '#bbf7d0'}` }}>{msg.text}</div>}

        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button onClick={() => { setShowForm(!showForm); load(); }} style={{ padding: '0.7rem 1.5rem', borderRadius: '10px', border: 'none', background: `linear-gradient(135deg, ${C.dark}, ${C.medium})`, color: '#fff', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
            {showForm ? '✕ Cancel' : '+ Book New Room'}
          </button>
          <button onClick={load} style={{ padding: '0.7rem 1.25rem', borderRadius: '10px', border: `1.5px solid ${C.lavender}`, background: C.white, color: C.muted, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>🔄 Refresh</button>
        </div>

        {showForm && (
          <div style={{ ...card, marginBottom: '1.5rem', borderColor: C.periwinkle }}>
            <h3 style={{ fontWeight: 700, color: C.text, marginBottom: '1.25rem' }}>Book a Room</h3>
            <form onSubmit={handleBook} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem' }}>
              <div>
                <label style={labelStyle}>Select Room *</label>
                <select style={inputStyle} value={form.roomId} onChange={e => { setForm({ ...form, roomId: e.target.value }); calcPreview(e.target.value, form.checkInDate, form.checkOutDate); }} required>
                  <option value="">-- Choose a room --</option>
                  {rooms.map(r => <option key={r.id} value={r.id}>Room {r.roomNumber} — {r.roomType} — ₹{r.pricePerNight}/night</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Special Requests</label>
                <input style={inputStyle} placeholder="e.g. high floor, extra pillows" value={form.specialRequests} onChange={e => setForm({ ...form, specialRequests: e.target.value })} />
              </div>
              <div>
                <label style={labelStyle}>Check-In Date *</label>
                <input style={inputStyle} type="date" min={new Date().toISOString().split('T')[0]} value={form.checkInDate} onChange={e => { setForm({ ...form, checkInDate: e.target.value }); calcPreview(form.roomId, e.target.value, form.checkOutDate); }} required />
              </div>
              <div>
                <label style={labelStyle}>Check-Out Date *</label>
                <input style={inputStyle} type="date" min={form.checkInDate} value={form.checkOutDate} onChange={e => { setForm({ ...form, checkOutDate: e.target.value }); calcPreview(form.roomId, form.checkInDate, e.target.value); }} required />
              </div>
              {pricePreview && (
                <div style={{ gridColumn: 'span 2', background: C.light, borderRadius: '10px', padding: '1rem', border: `1px solid ${C.periwinkle}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: C.text }}>Room {pricePreview.roomNum} · {pricePreview.type}</div>
                    <div style={{ color: C.muted, fontSize: '0.85rem' }}>{pricePreview.nights} night{pricePreview.nights > 1 ? 's' : ''}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: C.dark }}>₹{pricePreview.total.toLocaleString()}</div>
                    <div style={{ fontSize: '0.75rem', color: C.muted }}>total</div>
                  </div>
                </div>
              )}
              <div style={{ gridColumn: 'span 2' }}>
                <button type="submit" style={{ padding: '0.75rem 2rem', borderRadius: '10px', border: 'none', background: `linear-gradient(135deg, ${C.dark}, ${C.medium})`, color: '#fff', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>✅ Confirm Booking</button>
              </div>
            </form>
          </div>
        )}

        {loading ? <p style={{ color: C.muted, textAlign: 'center', padding: '2rem' }}>Loading...</p>
          : reservations.length === 0 ? (
            <div style={{ ...card, textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
              <h3 style={{ color: C.text, fontWeight: 700 }}>No bookings yet</h3>
              <p style={{ color: C.muted }}>Click "Book New Room" to make your first reservation</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {reservations.map(r => (
                <div key={r.id} style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '1.5rem' }}>🛏️</span>
                      <span style={{ fontWeight: 700, color: C.text, fontSize: '1.05rem' }}>Room {r.room?.roomNumber || '—'}</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: statusColor(r.status), background: `${statusColor(r.status)}18`, padding: '0.2rem 0.6rem', borderRadius: '999px', textTransform: 'uppercase' }}>{r.status?.replace('_', ' ')}</span>
                    </div>
                    <p style={{ color: C.muted, fontSize: '0.85rem', margin: 0 }}>📅 {r.checkInDate} → {r.checkOutDate}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 800, color: C.dark, fontSize: '1.25rem' }}>₹{r.totalPrice?.toLocaleString()}</div>
                    <div style={{ fontSize: '0.75rem', color: C.muted }}>total</div>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    );
  };

  // ── CUSTOMER FEEDBACK TAB ──
  const CustomerFeedbackTab = () => {
    const [form, setForm] = useState({ rating: 5, category: 'Overall', comments: '' });
    const [msg,  setMsg]  = useState({ text: '', type: 'success' });

    const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: 'success' }), 4000); };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const { ok, data } = await apiFetch('/feedback', 'POST', { ...form, customerId: user?.userId, rating: parseInt(form.rating) });
        if (ok) { showMsg('✅ Thank you for your feedback!'); setForm({ rating: 5, category: 'Overall', comments: '' }); }
        else showMsg(data?.message || 'Failed', 'error');
      } catch { showMsg('Cannot connect', 'error'); }
    };

    const inputStyle = { width: '100%', padding: '0.7rem 1rem', borderRadius: '10px', border: `1.5px solid ${C.lavender}`, color: C.text, fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: C.white };
    const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 700, color: C.muted, marginBottom: '0.35rem', letterSpacing: '0.5px', textTransform: 'uppercase' };

    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: C.text, marginBottom: '0.4rem' }}>Share Feedback</h1>
        <p style={{ color: C.muted, marginBottom: '1.5rem' }}>We value your opinion</p>
        {msg.text && <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', marginBottom: '1rem', background: msg.type === 'error' ? '#fef2f2' : '#f0fdf4', color: msg.type === 'error' ? '#dc2626' : '#16a34a', border: `1px solid ${msg.type === 'error' ? '#fecaca' : '#bbf7d0'}` }}>{msg.text}</div>}
        <div style={card}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={labelStyle}>Category</label>
              <select style={inputStyle} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {['Room', 'Restaurant', 'Staff', 'Cleanliness', 'Overall'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={labelStyle}>Your Rating</label>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
                {[1, 2, 3, 4, 5].map(n => (
                  <span key={n} onClick={() => setForm({ ...form, rating: n })}
                    style={{ fontSize: '2rem', cursor: 'pointer', opacity: n <= form.rating ? 1 : 0.25, transition: 'opacity 0.15s' }}>⭐</span>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>Comments</label>
              <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }} placeholder="Tell us about your experience..."
                value={form.comments} onChange={e => setForm({ ...form, comments: e.target.value })} />
            </div>
            <button type="submit" style={{ padding: '0.8rem 2rem', borderRadius: '10px', border: 'none', background: `linear-gradient(135deg, ${C.dark}, ${C.medium})`, color: '#fff', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.95rem' }}>
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    );
  };

  // ── LOYALTY TAB ──
  const LoyaltyTab = () => {
    const [customerData, setCustomerData] = useState(null);

    useState(() => {
      apiFetch(`/customers/${user?.userId}`).then(({ ok, data }) => { if (ok) setCustomerData(data); });
    }, []);

    const points = customerData?.loyaltyPoints || 0;
    const nextLevel = points < 100 ? 100 : points < 500 ? 500 : 1000;
    const pct = Math.min(100, Math.round((points / nextLevel) * 100));

    return (
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: C.text, marginBottom: '0.4rem' }}>⭐ Loyalty Rewards</h1>
        <p style={{ color: C.muted, marginBottom: '1.5rem' }}>Earn points and unlock exclusive rewards</p>

        {/* Points Card */}
        <div style={{ background: `linear-gradient(135deg, ${C.dark}, ${C.medium})`, borderRadius: '20px', padding: '2.5rem', color: '#fff', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', margin: '0 0 0.5rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Your Points Balance</p>
          <div style={{ fontSize: '4rem', fontWeight: 900, lineHeight: 1 }}>{points}</div>
          <p style={{ color: 'rgba(255,255,255,0.6)', margin: '0.25rem 0 2rem' }}>loyalty points</p>
          <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '999px', height: '8px', marginBottom: '0.5rem' }}>
            <div style={{ background: C.periwinkle, height: '100%', width: `${pct}%`, borderRadius: '999px', transition: 'width 0.8s ease' }} />
          </div>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', margin: 0 }}>{points} / {nextLevel} points to next level</p>
        </div>

        {/* How it works */}
        <div style={card}>
          <h3 style={{ fontWeight: 700, color: C.text, marginBottom: '1.25rem' }}>How it works</h3>
          {[
            { icon: '🛏️', title: 'Book a Room', desc: 'Earn 1 point for every ₹100 spent on room bookings' },
            { icon: '🍽️', title: 'Order Food', desc: 'Points also earned on restaurant bills' },
            { icon: '⭐', title: '100 Points', desc: 'Unlock 5% discount on your next bill automatically' },
            { icon: '🎁', title: '500+ Points', desc: 'Elite member — priority check-in and special offers' },
          ].map(h => (
            <div key={h.title} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: `1px solid ${C.lavender}` }}>
              <span style={{ fontSize: '1.75rem' }}>{h.icon}</span>
              <div>
                <div style={{ fontWeight: 700, color: C.text, marginBottom: '0.2rem' }}>{h.title}</div>
                <div style={{ color: C.muted, fontSize: '0.85rem' }}>{h.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={page}>
      {/* Top Navigation */}
      <nav style={navStyle}>
        <div style={{ fontWeight: 800, fontSize: '1.25rem', color: C.dark, cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
          🏨 RoomVista
        </div>
        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {navLinks.map(l => (
            <button key={l.id} style={navLinkStyle(activeTab === l.id)} onClick={() => setActiveTab(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
        {/* User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: `linear-gradient(135deg, ${C.dark}, ${C.medium})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <button onClick={onLogout} style={{ padding: '0.4rem 0.85rem', borderRadius: '8px', border: `1.5px solid ${C.lavender}`, background: C.white, color: C.muted, fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>
            Logout
          </button>
        </div>
      </nav>

      {/* Page Content */}
      {activeTab === 'home'         && <HomePage />}
      {activeTab === 'rooms'        && <CustomerReservationTab />}
      {activeTab === 'reservations' && <CustomerReservationTab />}
      {activeTab === 'restaurant'   && (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: C.text, marginBottom: '0.4rem' }}>Restaurant</h1>
          <p style={{ color: C.muted, marginBottom: '1.5rem' }}>Order food for dine-in or room service</p>
          <RestaurantTab />
        </div>
      )}
      {activeTab === 'feedback'     && <CustomerFeedbackTab />}
      {activeTab === 'loyalty'      && <LoyaltyTab />}
    </div>
  );
}

// ─── ADMIN APP ─────────────────────────────────────────────────────────────────
function AdminApp({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navItems = [
    { id: 'dashboard',        label: '📊 Dashboard' },
    { id: 'rooms',            label: '🛏️ Rooms' },
    { id: 'reservations',     label: '📅 Reservations' },
    { id: 'restaurant',       label: '🍽️ Restaurant' },
    { id: 'billing',          label: '💳 Billing' },
    { id: 'customers',        label: '👥 Customers' },
    { id: 'staff',            label: '👨‍💼 Staff' },
    { id: 'feedback',         label: '💬 Feedback' },
    { id: 'events',           label: '🎉 Events' },
    { id: 'service-requests', label: '🛎️ Services' },
    { id: 'inventory',        label: '📦 Inventory' },
    { id: 'reports',          label: '📈 Reports' },
  ];

  return (
    <div style={S.appContainer}>
      <aside style={{ ...S.sidebar, overflowY: 'auto' }}>
        <div style={S.brand}>🏨 RoomVista</div>
        <div style={{ padding: '0.5rem 1rem', marginBottom: '0.5rem' }}>
          <div style={{ background: 'rgba(167,139,250,0.15)', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '6px', padding: '0.3rem 0.6rem', fontSize: '0.7rem', fontWeight: 700, color: '#a78bfa', textAlign: 'center', letterSpacing: '1px' }}>
            👨‍💼 ADMIN PORTAL
          </div>
        </div>
        <ul style={S.navLinks}>
          {navItems.map(item => (
            <li key={item.id} style={S.navItem(activeTab === item.id)} onClick={() => setActiveTab(item.id)}>
              {item.label}
            </li>
          ))}
        </ul>
        <div style={{ padding: '0.5rem' }}>
          <div style={{ padding: '0.75rem 1rem', fontSize: '0.8rem', color: '#6b6b80', borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: '0.5rem' }}>
            <div style={{ color: '#a78bfa', fontWeight: 700, fontSize: '0.75rem', marginBottom: '0.2rem' }}>ADMIN</div>
            {user?.name}
          </div>
          <button style={S.logoutBtn} onClick={onLogout}>🚪 Logout</button>
        </div>
      </aside>
      <main style={S.mainContent}>
        {activeTab === 'dashboard'        && <DashboardTab user={user} />}
        {activeTab === 'rooms'            && <RoomsTab />}
        {activeTab === 'reservations'     && <ReservationsTab />}
        {activeTab === 'restaurant'       && <RestaurantTab />}
        {activeTab === 'billing'          && <BillingTab />}
        {activeTab === 'customers'        && <CustomersTab />}
        {activeTab === 'staff'            && <StaffTab />}
        {activeTab === 'feedback'         && <FeedbackTab />}
        {activeTab === 'events'           && <EventsTab />}
        {activeTab === 'service-requests' && <ServiceRequestsTab />}
        {activeTab === 'inventory'        && <InventoryTab />}
        {activeTab === 'reports'          && <ReportsTab />}
      </main>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState(() => localStorage.getItem('rv_user') ? 'app' : 'landing');
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('rv_user')); } catch { return null; } });

  const handleLogin  = (userData) => { localStorage.setItem('rv_user', JSON.stringify(userData)); setUser(userData); setPage('app'); };
  const handleLogout = () => { localStorage.removeItem('rv_user'); setUser(null); setPage('landing'); };

  if (page === 'landing')        return <LandingPage        goToAdminLogin={() => setPage('admin-login')} goToCustomerLogin={() => setPage('customer-login')} goToRegister={() => setPage('register')} />;
  if (page === 'admin-login')    return <AdminLoginPage     onLogin={handleLogin} goToLanding={() => setPage('landing')} goToForgot={() => setPage('forgot')} />;
  if (page === 'customer-login') return <CustomerLoginPage  onLogin={handleLogin} goToLanding={() => setPage('landing')} goToRegister={() => setPage('register')} goToForgot={() => setPage('forgot')} />;
  if (page === 'register')       return <RegisterPage       onLogin={handleLogin} goToLogin={() => setPage('customer-login')} />;
  if (page === 'forgot')         return <ForgotPasswordPage goBack={() => setPage('landing')} />;

  // Route to correct dashboard based on role
  if (user?.role === 'ADMIN') return <AdminApp  user={user} onLogout={handleLogout} />;
  return <CustomerApp user={user} onLogout={handleLogout} />;
}
