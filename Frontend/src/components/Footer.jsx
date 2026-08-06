import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';
import { ADMIN_URL } from '../services/api';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #E2E8F0',
      background: '#FFFFFF',
      padding: '50px 20px 30px 20px',
      marginTop: '80px'
    }}>
      <div style={{
        maxWidth: '1160px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '40px',
        marginBottom: '36px'
      }}>
        {/* Brand Col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #FF6A00, #FF8C00)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              <Sparkles size={18} />
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              DEVOPS<span style={{ color: '#FF8C00' }}>STORE</span>
            </span>
          </div>
          <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '280px' }}>
            A minimalist full-stack e-commerce architecture designed to demonstrate Docker containers, CI/CD, and DevOps operations.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#0F172A', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Navigation
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
            <Link to="/" style={{ color: '#475569' }}>Products Storefront</Link>
            <Link to="/orders" style={{ color: '#475569' }}>My Order History</Link>
            <Link to="/profile" style={{ color: '#475569' }}>My Profile & Addresses</Link>
            <a href={ADMIN_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#FF6A00', fontWeight: 600 }}>
              Django Admin Interface
            </a>
          </div>
        </div>

        {/* DevOps Stack Info */}
        <div>
          <h4 style={{ color: '#0F172A', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Tech Stack
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: '#475569' }}>
            <span>Backend: Django 5 + DRF (APIView)</span>
            <span>Frontend: React + Vite (Glassmorphism)</span>
            <span>Database: PostgreSQL 15</span>
            <span>DevOps: Docker Compose & CI/CD</span>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1160px',
        margin: '0 auto',
        paddingTop: '24px',
        borderTop: '1px solid #F1F5F9',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        color: '#64748B',
        fontSize: '0.82rem'
      }}>
        <span>&copy; {new Date().getFullYear()} DevOps E-Commerce Project. All rights reserved.</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>Designed for</span>
          <Heart size={14} style={{ color: '#FF6A00' }} fill="#FF6A00" />
          <span>DevOps & Docker Demos</span>
        </div>
      </div>
    </footer>
  );
}
