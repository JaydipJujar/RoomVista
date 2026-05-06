import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Registered! Redirecting to login...');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setError(data.message);
      }
    } catch {
      setError('Cannot connect to server.');
    }
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh' }}>
      <div className="glass-panel" style={{ width:'400px' }}>
        <h2 className="header-title">Create Account</h2>
        <form onSubmit={handleRegister} style={{ display:'flex', flexDirection:'column', gap:'1rem', marginTop:'1.5rem' }}>
          <input className="input-field" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          <input className="input-field" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input className="input-field" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          {error && <p style={{ color:'red' }}>{error}</p>}
          {success && <p style={{ color:'green' }}>{success}</p>}
          <button className="btn" type="submit">Register</button>
          <p style={{ color:'var(--text-muted)', textAlign:'center' }}>
            Have an account? <Link to="/login" style={{ color:'var(--accent-color)' }}>Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}