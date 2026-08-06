import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { ShoppingCart, Zap, ArrowLeft, Plus, Minus, Star, ShieldCheck, Truck, RefreshCw, X, MapPin, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Order modal state
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    address: '',
    is_default: true
  });
  const [placingOrder, setPlacingOrder] = useState(false);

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
    const fetchProductDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}/`);
        setProduct(res.data);
        const relatedRes = await api.get(`/products/${id}/related/`);
        setRelatedProducts(relatedRes.data);
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (user) {
      fetchAddresses();
    }
  }, [user]);

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px' }}>
          <div className="skeleton" style={{ width: '100%', height: '500px', borderRadius: '24px' }} />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <Navbar />
        <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0F172A', marginBottom: '16px' }}>Product Not Found</h2>
          <Link to="/" className="btn-primary">Back to Store</Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const isLowStock = !isOutOfStock && product.stock <= 5;

  const handleQuantityChange = (delta) => {
    const nextVal = quantity + delta;
    if (nextVal >= 1 && nextVal <= product.stock) {
      setQuantity(nextVal);
    }
  };

  const handleOrderClick = () => {
    if (!user) {
      showToast('Please sign in to place an order.', 'info');
      navigate('/login');
      return;
    }
    fetchAddresses();
    setOrderModalOpen(true);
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
        product_id: product.id,
        quantity: quantity,
        address_id: selectedAddressId
      });
      showToast('Order placed successfully!', 'success');
      setOrderModalOpen(false);
      navigate('/orders');
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to place order.';
      showToast(msg, 'error');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div>
      <Navbar />

      <main style={{ maxWidth: '1160px', margin: '40px auto 100px auto', padding: '0 20px' }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#475569',
            fontSize: '0.95rem',
            marginBottom: '30px'
          }}
        >
          <ArrowLeft size={18} />
          <span>Back to products</span>
        </Link>

        {/* Product Details Card */}
        <div className="glass-panel" style={{ padding: '36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
          {/* Large Product Image Display */}
          <div style={{
            borderRadius: '20px',
            overflow: 'hidden',
            backgroundColor: '#F1F5F9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            position: 'relative',
            border: '1px solid #E2E8F0'
          }}>
            <img
              src={product.image_url || 'https://via.placeholder.com/600'}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '8px' }}>
              {isOutOfStock ? (
                <span className="badge badge-out-of-stock">Out of Stock</span>
              ) : isLowStock ? (
                <span className="badge badge-low-stock">Low Stock - Only {product.stock} Left</span>
              ) : (
                <span className="badge badge-in-stock">In Stock ({product.stock} Available)</span>
              )}
            </div>
          </div>

          {/* Product Information & Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>
                {product.name}
              </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700, color: '#FF6A00' }}>
                ${product.price}
              </span>
              <div style={{ display: 'flex', gap: '3px' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={18} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
            </div>

            <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.7 }}>
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div style={{ marginTop: '10px' }}>
              <label style={{ display: 'block', color: '#475569', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                Quantity
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="glass-panel" style={{ display: 'inline-flex', alignItems: 'center', padding: '4px', borderRadius: '9999px', background: '#F8FAFC' }}>
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={isOutOfStock || quantity <= 1}
                    className="btn-secondary"
                    style={{ width: '38px', height: '38px', padding: 0, borderRadius: '50%' }}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span style={{ width: '40px', textAlign: 'center', fontWeight: 700, fontSize: '1.1rem', color: '#0F172A' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={isOutOfStock || quantity >= product.stock}
                    className="btn-secondary"
                    style={{ width: '38px', height: '38px', padding: 0, borderRadius: '50%' }}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                {isLowStock && (
                  <span style={{ color: '#F59E0B', fontSize: '0.85rem', fontWeight: 600 }}>
                    Only {product.stock} items remaining.
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
              <button
                onClick={handleOrderClick}
                disabled={isOutOfStock}
                className="btn-primary"
                style={{ flex: 1, padding: '16px 24px', fontSize: '1.05rem' }}
              >
                <ShoppingCart size={20} />
                <span>{isOutOfStock ? 'Out of Stock' : 'Order Now (1-Click)'}</span>
              </button>
            </div>

            {/* Value Props */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '1px solid #E2E8F0'
            }}>
              <div style={{ textAlign: 'center' }}>
                <Truck size={22} style={{ color: '#FF6A00', margin: '0 auto 6px auto' }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0F172A' }}>Express Shipping</div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Docker CI/CD Demo</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <ShieldCheck size={22} style={{ color: '#FF6A00', margin: '0 auto 6px auto' }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0F172A' }}>Verified Database</div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>PostgreSQL 15</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <RefreshCw size={22} style={{ color: '#FF6A00', margin: '0 auto 6px auto' }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0F172A' }}>Instant Order</div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>DRF APIView</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: '80px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0F172A', marginBottom: '28px' }}>
              Related Products
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* 1-Click Instant Order Modal */}
      {orderModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 3000, padding: '20px'
        }}>
          <div className="glass-panel" style={{
            width: '100%', maxWidth: '520px', padding: '28px',
            background: '#FFFFFF', borderRadius: '20px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
            position: 'relative'
          }}>
            <button
              onClick={() => setOrderModalOpen(false)}
              style={{
                position: 'absolute', top: '20px', right: '20px',
                background: '#F1F5F9', border: 'none', borderRadius: '50%',
                width: '32px', height: '32px', display: 'flex',
                alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
              }}
            >
              <X size={18} color="#475569" />
            </button>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', marginBottom: '4px' }}>
              Instant 1-Click Order
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '20px' }}>
              Confirm your order for <strong style={{ color: '#0F172A' }}>{product.name}</strong>
            </p>

            {/* Product Summary Card */}
            <div style={{
              display: 'flex', gap: '14px', padding: '14px',
              background: '#F8FAFC', borderRadius: '12px',
              border: '1px solid #E2E8F0', marginBottom: '20px'
            }}>
              <img
                src={product.image_url || 'https://via.placeholder.com/100?text=No+Image'}
                alt={product.name}
                style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px' }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: 700, color: '#0F172A' }}>{product.name}</h4>
                <p style={{ color: '#FF6A00', fontWeight: 700, fontSize: '1.1rem' }}>
                  ${product.price}
                </p>
                <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600, marginTop: '4px' }}>
                  Quantity: {quantity}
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
                    background: 'transparent', border: 'none', color: '#FF6A00',
                    fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}
                >
                  <span>{showAddAddress ? 'Cancel' : 'Add New Address'}</span>
                </button>
              </div>

              {showAddAddress ? (
                <form onSubmit={handleCreateAddress} style={{
                  padding: '14px', background: '#F8FAFC', borderRadius: '10px',
                  border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '10px'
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
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '16px 0', borderTop: '1px solid #E2E8F0'
            }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: '#64748B', display: 'block' }}>Total Amount</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>
                  ${(product.price * quantity).toFixed(2)}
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
