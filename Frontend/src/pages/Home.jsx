import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import { ShoppingBag, Sparkles, X, MapPin, Plus, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const CATEGORIES = ['All', 'Men', 'Women', 'Shoes', 'Accessories', 'Bags', 'Watches', 'Electronics'];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [ordering, setOrdering] = useState('-created_at');

  // Instant Order Modal state
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [orderModalProduct, setOrderModalProduct] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    address: '',
    is_default: true
  });
  const [placingOrder, setPlacingOrder] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `/products/?ordering=${ordering}`;
      if (selectedCategory !== 'All') {
        url += `&category=${encodeURIComponent(selectedCategory)}`;
      }
      if (searchQuery.trim()) {
        url += `&q=${encodeURIComponent(searchQuery.trim())}`;
      }
      const res = await api.get(url);
      if (res.data.results) {
        setProducts(res.data.results);
      } else {
        setProducts(res.data);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchAddresses = async () => {
    if (!user) return;
    try {
      const res = await api.get('/addresses/');
      setAddresses(res.data);
      if (res.data.length > 0) {
        const defaultAddr = res.data.find(a => a.is_default) || res.data[0];
        setSelectedAddressId(defaultAddr.id);
      }
    } catch (err) {
      console.error('Error fetching addresses:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchQuery, ordering]);

  useEffect(() => {
    if (user) {
      fetchAddresses();
    }
  }, [user]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
  };

  const handleSearchChange = (q) => {
    setSearchQuery(q);
  };

  const handleOrderNowClick = (product) => {
    if (!user) {
      showToast('Please sign in to place an order.', 'info');
      navigate('/login');
      return;
    }
    setOrderModalProduct(product);
    setOrderQuantity(1);
    fetchAddresses();
  };

  const handleCreateAddress = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/addresses/', newAddress);
      setAddresses(prev => [res.data, ...prev]);
      setSelectedAddressId(res.data.id);
      setShowAddAddress(false);
      showToast('Address added successfully.', 'success');
    } catch (err) {
      showToast('Failed to add address.', 'error');
    }
  };

  const handleConfirmOrder = async () => {
    if (!selectedAddressId) {
      showToast('Please select or add a delivery address.', 'warning');
      return;
    }
    setPlacingOrder(true);
    try {
      await api.post('/orders/place/', {
        product_id: orderModalProduct.id,
        quantity: orderQuantity,
        address_id: selectedAddressId
      });
      showToast('Order placed successfully!', 'success');
      setOrderModalProduct(null);
      fetchProducts(); // refresh stock count
      navigate('/orders');
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to place order.';
      showToast(msg, 'error');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onSearchChange={handleSearchChange} searchQuery={searchQuery} />

      {/* Hero Section */}
      <section className="hero-section">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '9999px',
            background: 'rgba(255, 106, 0, 0.1)',
            border: '1px solid rgba(255, 106, 0, 0.25)',
            color: '#FF6A00',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '16px',
            textTransform: 'uppercase'
          }}>
            <Sparkles size={14} />
            <span>DevOps & CI/CD Demo Application</span>
          </div>

          <h1 className="hero-title">Containerized E-Commerce Architecture.</h1>
          <p className="hero-subtitle">
            A beginner-friendly Full-Stack Django & React application designed for Docker, Jenkins, and DevOps operational demonstrations.
          </p>
        </div>

      </section>


      {/* Main Product Grid */}
      <main style={{ maxWidth: '1240px', margin: '40px auto 100px auto', padding: '0 20px', width: '100%' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0F172A' }}>
              {selectedCategory === 'All' ? 'All Products' : `${selectedCategory} Collection`}
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
              Showing {products.length} items available in database
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#475569', fontSize: '0.9rem', fontWeight: 500 }}>Sort by:</span>
            <select
              value={ordering}
              onChange={(e) => setOrdering(e.target.value)}
              className="glass-input"
              style={{ width: 'auto', padding: '8px 16px', fontSize: '0.9rem' }}
            >
              <option value="-created_at">Newest Arrivals</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '24px'
          }}>
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '24px'
          }}>
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOrderNow={handleOrderNowClick}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={ShoppingBag}
            title="No Products Found"
            description="No products match your filter criteria or the database seed has not run yet."
            actionText="Reset Filters"
            onAction={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          />
        )}
      </main>

      {/* 1-Click Instant Order Modal */}
      {orderModalProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3000,
          padding: '20px'
        }}>
          <div className="glass-panel" style={{
            width: '100%',
            maxWidth: '520px',
            padding: '28px',
            background: '#FFFFFF',
            borderRadius: '20px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
            position: 'relative'
          }}>
            <button
              onClick={() => setOrderModalProduct(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#F1F5F9',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} color="#475569" />
            </button>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', marginBottom: '4px' }}>
              Instant 1-Click Order
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '20px' }}>
              Confirm your order for <strong style={{ color: '#0F172A' }}>{orderModalProduct.name}</strong>
            </p>

            {/* Product Summary Card */}
            <div style={{
              display: 'flex',
              gap: '14px',
              padding: '14px',
              background: '#F8FAFC',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              marginBottom: '20px'
            }}>
              <img
                src={orderModalProduct.image_url || 'https://via.placeholder.com/100?text=No+Image'}
                alt={orderModalProduct.name}
                style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px' }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: 700, color: '#0F172A' }}>{orderModalProduct.name}</h4>
                <p style={{ color: '#FF6A00', fontWeight: 700, fontSize: '1.1rem' }}>
                  ${orderModalProduct.price}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                  <label style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>Qty:</label>
                  <input
                    type="number"
                    min={1}
                    max={orderModalProduct.stock}
                    value={orderQuantity}
                    onChange={(e) => setOrderQuantity(Math.max(1, Math.min(orderModalProduct.stock, parseInt(e.target.value) || 1)))}
                    className="glass-input"
                    style={{ width: '70px', padding: '4px 8px' }}
                  />
                </div>
              </div>
            </div>

            {/* Address Selection */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={16} color="#FF6A00" />
                  <span>Delivery Address</span>
                </label>
                <button
                  onClick={() => setShowAddAddress(!showAddAddress)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#FF6A00',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Plus size={14} />
                  <span>{showAddAddress ? 'Cancel' : 'Add New Address'}</span>
                </button>
              </div>

              {showAddAddress ? (
                <form onSubmit={handleCreateAddress} style={{
                  padding: '14px',
                  background: '#F8FAFC',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}>
                  <textarea
                    rows={2}
                    placeholder="Full Delivery Address (Street, City, Country, Postal Code)"
                    required
                    value={newAddress.address}
                    onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                    className="glass-input"
                  />
                  <button type="submit" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                    Save Address
                  </button>
                </form>
              ) : addresses.length > 0 ? (
                <select
                  value={selectedAddressId}
                  onChange={(e) => setSelectedAddressId(e.target.value)}
                  className="glass-input"
                  style={{ width: '100%', padding: '10px 14px' }}
                >
                  {addresses.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.address}
                    </option>
                  ))}
                </select>
              ) : (
                <div style={{ padding: '12px', background: '#FEF3C7', color: '#B45309', borderRadius: '8px', fontSize: '0.85rem' }}>
                  No delivery address saved. Click "Add New Address" above to enter one.
                </div>
              )}
            </div>

            {/* Total computation and Submit */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 0',
              borderTop: '1px solid #E2E8F0'
            }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: '#64748B', display: 'block' }}>Total Amount</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>
                  ${(orderModalProduct.price * orderQuantity).toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleConfirmOrder}
                disabled={placingOrder || !selectedAddressId}
                className="btn-primary"
                style={{ padding: '12px 28px' }}
              >
                <CheckCircle2 size={18} />
                <span>{placingOrder ? 'Placing Order...' : 'Confirm Order'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
