import React from 'react';
import { ShoppingBag, Package, Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmptyState({
  title = "No items found",
  message = "We couldn't find anything here.",
  icon = "cart",
  actionText = "Shop Now",
  actionLink = "/"
}) {
  const renderIcon = () => {
    switch (icon) {
      case 'cart':
        return <ShoppingBag size={64} style={{ color: '#FF6A00' }} />;
      case 'orders':
        return <Package size={64} style={{ color: '#FF6A00' }} />;
      case 'search':
        return <Search size={64} style={{ color: '#FF6A00' }} />;
      case 'address':
        return <MapPin size={64} style={{ color: '#FF6A00' }} />;
      default:
        return <ShoppingBag size={64} style={{ color: '#FF6A00' }} />;
    }
  };

  return (
    <div
      className="glass-panel animate-fade-in"
      style={{
        padding: '60px 24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: '520px',
        margin: '40px auto',
        gap: '16px'
      }}
    >
      <div
        style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 106, 0, 0.25) 0%, rgba(15, 23, 42, 0.4) 70%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(255, 106, 0, 0.3)',
          marginBottom: '8px',
          boxShadow: '0 0 25px rgba(255, 106, 0, 0.2)'
        }}
      >
        {renderIcon()}
      </div>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>{title}</h3>
      <p style={{ color: '#94A3B8', maxWidth: '360px', lineHeight: 1.5 }}>{message}</p>
      {actionLink && (
        <Link to={actionLink} className="btn-primary" style={{ marginTop: '12px' }}>
          {actionText}
        </Link>
      )}
    </div>
  );
}
