import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { LogIn, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { ADMIN_URL } from '../services/api';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required.';
    if (!formData.password) newErrors.password = 'Password is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const res = await login(formData);
    setLoading(false);
    if (res.success) {
      navigate('/');
    }
  };

  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div className="glass-panel" style={{ maxWidth: '440px', width: '100%', padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF6A00, #FF8C00)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto',
              boxShadow: '0 8px 25px rgba(255, 106, 0, 0.4)'
            }}>
              <LogIn size={24} color="#FFFFFF" />
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 700, color: '#0F172A' }}>Welcome Back</h1>
            <p style={{ color: '#475569', fontSize: '0.95rem' }}>Sign in to continue to DevOps Store</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: '#475569', marginBottom: '6px' }}>
                Username
              </label>
              <div style={{ position: 'relative' }}>
                <UserIcon size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  className={`glass-input ${errors.username ? 'input-error' : ''}`}
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.username && <div className="form-helper-text error">{errors.username}</div>}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: '#475569', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`glass-input ${errors.password ? 'input-error' : ''}`}
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.password && <div className="form-helper-text error">{errors.password}</div>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: '8px' }}
            >
              <span>{loading ? 'Signing in...' : 'Sign In'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ textAlign: 'center', fontSize: '0.9rem', color: '#475569', borderTop: '1px solid #E2E8F0', paddingTop: '20px' }}>
            User account creation is managed via the{' '}
            <a href={ADMIN_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#FF6A00', fontWeight: 600 }}>
              Django Admin Panel
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
