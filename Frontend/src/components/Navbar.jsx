import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Package, User as UserIcon, Search, Home as HomeIcon, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_URL } from '../services/api';

export default function Navbar({ onSearchChange, searchQuery }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery || '');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/?q=${encodeURIComponent(localSearch)}`);
    } else if (onSearchChange) {
      onSearchChange(localSearch);
    }
  };

  const handleSearchInput = (e) => {
    const val = e.target.value;
    setLocalSearch(val);
    if (location.pathname === '/' && onSearchChange) {
      onSearchChange(val);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header
      style={{
        position: 'sticky',
        top: '16px',
        zIndex: 1000,
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'center',
        width: '100%'
      }}
    >
      <nav
        className="glass-pill-navbar"
        style={{
          width: '100%',
          maxWidth: '1160px',
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap'
        }}
      >
        {/* Brand / Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.15rem', color: '#0F172A' }}>
          <span style={{ color: '#FF6A00' }}>DEVOPS</span>
          <span>STORE</span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} style={{ flex: '1 1 200px', maxWidth: '280px', position: 'relative' }}>
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#64748B'
            }}
          />
          <input
            type="text"
            placeholder="Search products..."
            value={localSearch}
            onChange={handleSearchInput}
            style={{
              width: '100%',
              padding: '8px 16px 8px 40px',
              borderRadius: '9999px',
              background: '#FFFFFF',
              border: '1px solid #CBD5E1',
              color: '#0F172A',
              fontSize: '0.9rem'
            }}
          />
        </form>

        {/* Center Nav Items: Home, Orders, Admin Dashboard */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <Link
            to="/"
            style={{
              padding: '8px 16px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: isActive('/') ? '#FFFFFF' : '#475569',
              background: isActive('/')
                ? 'linear-gradient(135deg, #FF6A00, #FF8C00)'
                : 'transparent',
              border: isActive('/') ? '1px solid #FF6A00' : '1px solid transparent'
            }}
          >
            <HomeIcon size={18} />
            <span>Products</span>
          </Link>

          <Link
            to="/orders"
            style={{
              padding: '8px 16px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: isActive('/orders') ? '#FFFFFF' : '#475569',
              background: isActive('/orders')
                ? 'linear-gradient(135deg, #FF6A00, #FF8C00)'
                : 'transparent',
              border: isActive('/orders') ? '1px solid #FF6A00' : '1px solid transparent'
            }}
          >
            <Package size={18} />
            <span>My Orders</span>
          </Link>

          <a
            href={ADMIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '8px 16px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#475569',
              background: 'transparent',
              border: '1px solid #CBD5E1'
            }}
          >
            <ShieldAlert size={18} />
            <span>Django Admin</span>
          </a>
        </div>

        {/* Right Aligned Circular Profile Button */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: user ? 'linear-gradient(135deg, #FF6A00, #FF8C00)' : '#F1F5F9',
              border: '1px solid #CBD5E1',
              color: user ? '#FFFFFF' : '#475569',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            aria-label="User account menu"
          >
            <UserIcon size={20} />
          </button>

          {/* Profile Dropdown */}
          {dropdownOpen && (
            <div
              className="glass-panel"
              style={{
                position: 'absolute',
                top: '48px',
                right: 0,
                width: '220px',
                padding: '12px',
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                zIndex: 2000
              }}
            >
              {user ? (
                <>
                  <div style={{ padding: '8px 10px', borderBottom: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '0.85rem', color: '#64748B' }}>Signed in as</div>
                    <div style={{ fontWeight: 700, color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {user.username}
                    </div>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.9rem',
                      color: '#0F172A'
                    }}
                  >
                    <UserIcon size={16} />
                    <span>My Profile & Addresses</span>
                  </Link>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      logout();
                    }}
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.9rem',
                      color: '#EF4444',
                      cursor: 'pointer',
                      textAlign: 'left',
                      width: '100%'
                    }}
                  >
                    <LogOut size={16} />
                    <span>Log Out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setDropdownOpen(false)}
                    className="btn-primary"
                    style={{ textAlign: 'center', width: '100%' }}
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
