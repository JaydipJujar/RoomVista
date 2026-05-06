import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data));
        navigate('/dashboard');
      } else {
        setError(data.message);
      }
    } catch {
      setError('Cannot connect to server. Is backend running?');
    }
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh' }}>
      <div className="glass-panel" style={{ width:'400px' }}>
        <h2 className="header-title">🏨 RoomVista Login</h2>
        <form onSubmit={handleLogin} style={{ display:'flex', flexDirection:'column', gap:'1rem', marginTop:'1.5rem' }}>
          <input className="input-field" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="input-field" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <p style={{ color:'red' }}>{error}</p>}
          <button className="btn" type="submit">Login</button>
          <p style={{ color:'var(--text-muted)', textAlign:'center' }}>
            No account? <Link to="/register" style={{ color:'var(--accent-color)' }}>Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}