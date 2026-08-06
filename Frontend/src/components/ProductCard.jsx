import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Star } from 'lucide-react';

export default function ProductCard({ product, onOrderNow, style = {} }) {
  const isOutOfStock = product.stock <= 0;
  const isLowStock = !isOutOfStock && product.stock <= 5;

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        opacity: isOutOfStock ? 0.7 : 1,
        position: 'relative',
        ...style
      }}
    >
      {/* Stock Badges positioned over image */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 10, display: 'flex', gap: '6px' }}>
        {isOutOfStock ? (
          <span className="badge badge-out-of-stock">Out of Stock</span>
        ) : isLowStock ? (
          <span className="badge badge-low-stock">Low Stock</span>
        ) : (
          <span className="badge badge-in-stock">In Stock</span>
        )}
      </div>


      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        style={{
          width: '100%',
          height: '240px',
          overflow: 'hidden',
          display: 'block',
          position: 'relative',
          backgroundColor: '#F1F5F9'
        }}
      >
        <img
          src={product.image_url || 'https://via.placeholder.com/400?text=No+Image'}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </Link>

      {/* Card Content */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FF6A00' }}>
            ${product.price}
          </span>
          <div style={{ display: 'flex', gap: '2px', color: '#F59E0B' }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={14} fill="#F59E0B" />
            ))}
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#0F172A', lineHeight: 1.3 }}>
            {product.name}
          </h3>
        </Link>

        <p style={{
          fontSize: '0.88rem',
          color: '#475569',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: 1.5,
          flex: 1
        }}>
          {product.description}
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button
            onClick={() => onOrderNow && onOrderNow(product)}
            disabled={isOutOfStock}
            className="btn-primary"
            style={{
              flex: 1,
              padding: '10px 14px',
              fontSize: '0.9rem',
              borderRadius: '9999px',
              opacity: isOutOfStock ? 0.5 : 1
            }}
          >
            <ShoppingCart size={16} />
            {isOutOfStock ? 'Sold Out' : 'Order Now'}
          </button>

          <Link
            to={`/product/${product.id}`}
            className="btn-secondary"
            style={{
              padding: '10px 14px',
              fontSize: '0.9rem',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Eye size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
