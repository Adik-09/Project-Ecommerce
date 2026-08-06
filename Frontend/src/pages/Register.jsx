import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { UserPlus, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    password_confirm: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.first_name.trim()) newErrors.first_name = 'First name is required.';
    if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required.';
    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }
    if (formData.password !== formData.password_confirm) {
      newErrors.password_confirm = 'Passwords do not match.';
    }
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
    const res = await register(formData);
    setLoading(false);
    if (res.success) {
      navigate('/');
    } else if (res.error) {
      setErrors(res.error);
    }
  };

  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
        <div className="glass-panel" style={{ maxWidth: '520px', width: '100%', padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
              <UserPlus size={24} color="#FFFFFF" />
            </div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 700, color: '#0F172A' }}>Create Account</h1>
            <p style={{ color: '#475569', fontSize: '0.95rem' }}>Join DevOps Store for Docker & CI/CD Demo</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: '#475569', marginBottom: '6px' }}>
                  First Name
                </label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="First name"
                  className={`glass-input ${errors.first_name ? 'input-error' : ''}`}
                />
                {errors.first_name && <div className="form-helper-text error">{errors.first_name}</div>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: '#475569', marginBottom: '6px' }}>
                  Last Name
                </label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Last name"
                  className={`glass-input ${errors.last_name ? 'input-error' : ''}`}
                />
                {errors.last_name && <div className="form-helper-text error">{errors.last_name}</div>}
              </div>
            </div>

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
                  placeholder="Choose a username"
                  className={`glass-input ${errors.username ? 'input-error' : ''}`}
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.username && <div className="form-helper-text error">{errors.username}</div>}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: '#475569', marginBottom: '6px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={`glass-input ${errors.email ? 'input-error' : ''}`}
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.email && <div className="form-helper-text error">{errors.email}</div>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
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
                    placeholder="Min 6 characters"
                    className={`glass-input ${errors.password ? 'input-error' : ''}`}
                    style={{ paddingLeft: '44px' }}
                  />
                </div>
                {errors.password && <div className="form-helper-text error">{errors.password}</div>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: '#475569', marginBottom: '6px' }}>
                  Confirm Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
                  <input
                    type="password"
                    name="password_confirm"
                    value={formData.password_confirm}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    className={`glass-input ${errors.password_confirm ? 'input-error' : ''}`}
                    style={{ paddingLeft: '44px' }}
                  />
                </div>
                {errors.password_confirm && <div className="form-helper-text error">{errors.password_confirm}</div>}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: '10px' }}
            >
              <span>{loading ? 'Creating account...' : 'Create Account'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ textAlign: 'center', fontSize: '0.9rem', color: '#475569', borderTop: '1px solid #E2E8F0', paddingTop: '20px' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#FF6A00', fontWeight: 600 }}>
              Sign In
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
