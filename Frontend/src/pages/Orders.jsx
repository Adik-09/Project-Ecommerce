import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import EmptyState from '../components/EmptyState';
import { OrderCardSkeleton } from '../components/Skeleton';
import { Package, Calendar, MapPin } from 'lucide-react';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/');
        setOrders(res.data.results || res.data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return <span className="badge badge-in-stock">Delivered</span>;
      case 'Shipped':
        return <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', border: '1px solid rgba(59, 130, 246, 0.3)' }}>Shipped</span>;
      case 'Processing':
        return <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#A855F7', border: '1px solid rgba(139, 92, 246, 0.3)' }}>Processing</span>;
      case 'Cancelled':
        return <span className="badge badge-out-of-stock">Cancelled</span>;
      default:
        return <span className="badge badge-low-stock">Pending</span>;
    }
  };

  return (
    <div>
      <Navbar />

      <main style={{ maxWidth: '1100px', margin: '40px auto 100px auto', padding: '0 20px' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '8px' }}>
          My Orders
        </h1>
        <p style={{ color: '#475569', fontSize: '0.95rem', marginBottom: '32px' }}>
          View and track your previous purchases and product details
        </p>

        {loading ? (
          <div>
            <OrderCardSkeleton />
            <OrderCardSkeleton />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            title="No Orders Yet"
            message="You haven't placed any orders with us yet. Discover our collection and test placing an order."
            icon="orders"
            actionText="Start Shopping"
            actionLink="/"
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {orders.map((order) => {
              const formattedDate = new Date(order.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              });

              const product = order.product;
              const address = order.address;

              return (
                <div
                  key={order.id}
                  className="glass-card"
                  style={{
                    padding: '24px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
                    paddingBottom: '16px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0F172A' }}>
                        Order #{order.id}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748B', fontSize: '0.88rem' }}>
                      <Calendar size={14} />
                      <span>Placed on {formattedDate}</span>
                    </div>
                  </div>

                  {/* Product Details Section */}
                  {product && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '16px',
                      background: 'rgba(248, 250, 252, 0.8)',
                      padding: '16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 23, 42, 0.05)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px' }}
                          />
                        ) : (
                          <div style={{
                            width: '64px',
                            height: '64px',
                            background: '#E2E8F0',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#64748B'
                          }}>
                            <Package size={24} />
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '1.05rem', marginBottom: '4px' }}>
                            {product.name}
                          </div>
                          <div style={{ color: '#64748B', fontSize: '0.88rem' }}>
                            Unit Price: ${product.price} | Quantity: {order.quantity}
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.78rem', color: '#64748B', textTransform: 'uppercase' }}>Total Amount</div>
                        <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#FF8C00' }}>
                          ${order.total_price}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Delivery Address Section */}
                  {address && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#475569',
                      fontSize: '0.88rem'
                    }}>
                      <MapPin size={16} style={{ color: '#FF8C00' }} />
                      <span>Delivery Address: <strong style={{ color: '#0F172A' }}>{address.address}</strong></span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
