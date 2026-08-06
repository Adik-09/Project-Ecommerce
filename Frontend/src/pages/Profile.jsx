import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import Navbar from '../components/Navbar';
import ConfirmDialog from '../components/ConfirmDialog';
import { User as UserIcon, MapPin, Plus, Edit2, Trash2, Check, Star } from 'lucide-react';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { showSuccess, showError } = useToast();

  const [profileData, setProfileData] = useState({ first_name: '', last_name: '', email: '' });
  const [profileLoading, setProfileLoading] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [addressForm, setAddressForm] = useState({
    address: '', is_default: false
  });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, addressId: null });

  useEffect(() => {
    if (user) {
      setProfileData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || ''
      });
      fetchAddresses();
    }
  }, [user]);

  const fetchAddresses = async () => {
    try {
      const res = await api.get('/addresses/');
      setAddresses(res.data);
    } catch (err) {
      console.error('Error fetching addresses:', err);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    await updateProfile(profileData);
    setProfileLoading(false);
  };

  const openAddAddressModal = () => {
    setEditingAddress(null);
    setAddressForm({ address: '', is_default: addresses.length === 0 });
    setAddressModalOpen(true);
  };

  const openEditAddressModal = (addr) => {
    setEditingAddress(addr);
    setAddressForm({
      address: addr.address,
      is_default: addr.is_default
    });
    setAddressModalOpen(true);
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAddress) {
        await api.put(`/addresses/${editingAddress.id}/`, addressForm);
        showSuccess('Address updated successfully.');
      } else {
        await api.post('/addresses/', addressForm);
        showSuccess('New address added.');
      }
      setAddressModalOpen(false);
      fetchAddresses();
    } catch (err) {
      showError('Error saving address.');
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/addresses/${deleteDialog.addressId}/`);
      showSuccess('Address deleted.');
      setDeleteDialog({ open: false, addressId: null });
      fetchAddresses();
    } catch (err) {
      showError('Could not delete address.');
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await api.post(`/addresses/${id}/set-default/`);
      showSuccess('Default address updated.');
      fetchAddresses();
    } catch (err) {
      showError('Error setting default address.');
    }
  };

  return (
    <div>
      <Navbar />

      <main style={{ maxWidth: '1160px', margin: '40px auto 100px auto', padding: '0 20px' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '36px' }}>
          My Account
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
          {/* User Profile Card */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #E2E8F0', paddingBottom: '16px' }}>
              <UserIcon size={22} style={{ color: '#FF6A00' }} />
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0F172A' }}>Personal Information</h2>
            </div>

            <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#475569', marginBottom: '6px' }}>First Name</label>
                  <input
                    type="text"
                    value={profileData.first_name}
                    onChange={(e) => setProfileData({ ...profileData, first_name: e.target.value })}
                    className="glass-input"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#475569', marginBottom: '6px' }}>Last Name</label>
                  <input
                    type="text"
                    value={profileData.last_name}
                    onChange={(e) => setProfileData({ ...profileData, last_name: e.target.value })}
                    className="glass-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#475569', marginBottom: '6px' }}>Email Address</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="glass-input"
                />
              </div>

              <button type="submit" disabled={profileLoading} className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '4px' }}>
                {profileLoading ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          </div>

          {/* Address Management Section */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MapPin size={22} style={{ color: '#FF6A00' }} />
                <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0F172A' }}>Saved Addresses</h2>
              </div>
              <button onClick={openAddAddressModal} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                <Plus size={16} />
                <span>Add Address</span>
              </button>
            </div>

            {addresses.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748B' }}>
                You have not saved any addresses yet. Add an address for faster checkout!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="glass-card"
                    style={{
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      border: addr.is_default ? '1px solid #FF6A00' : '1px solid #E2E8F0'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontWeight: 600, color: '#0F172A', fontSize: '1.05rem' }}>
                            {addr.address}
                          </span>
                          {addr.is_default && (
                            <span className="badge" style={{ background: 'rgba(255,106,0,0.15)', color: '#FF6A00', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Star size={10} fill="#FF6A00" />
                              Default
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => openEditAddressModal(addr)}
                          className="btn-secondary"
                          style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                          title="Edit address"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteDialog({ open: true, addressId: addr.id })}
                          className="btn-secondary"
                          style={{ padding: '6px 10px', fontSize: '0.8rem', color: '#EF4444' }}
                          title="Delete address"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {!addr.is_default && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px', borderTop: '1px solid #E2E8F0' }}>
                        <button
                          onClick={() => handleSetDefault(addr.id)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#FF6A00',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Check size={14} />
                          <span>Set as default</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add/Edit Address Modal */}
        {addressModalOpen && (
          <div style={{
            position: 'fixed',
            top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 10000, padding: '20px'
          }}>
            <div className="glass-panel" style={{ maxWidth: '480px', width: '100%', padding: '28px', background: '#FFFFFF' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0F172A', marginBottom: '20px' }}>
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </h3>
              <form onSubmit={handleAddressSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#475569', marginBottom: '6px' }}>Full Delivery Address (Street, City, Country, Postal Code)</label>
                  <textarea
                    rows={3}
                    required
                    value={addressForm.address}
                    onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                    className="glass-input"
                    placeholder="e.g. 123 Fashion Blvd, Suite 400, San Francisco, CA 94105, United States"
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                  <input
                    type="checkbox"
                    id="default-chk"
                    checked={addressForm.is_default}
                    onChange={(e) => setAddressForm({ ...addressForm, is_default: e.target.checked })}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <label htmlFor="default-chk" style={{ color: '#0F172A', fontSize: '0.9rem' }}>Set as my default address</label>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                  <button type="button" onClick={() => setAddressModalOpen(false)} className="btn-secondary">Cancel</button>
                  <button type="submit" className="btn-primary">Save Address</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Address Confirmation Dialog */}
        <ConfirmDialog
          isOpen={deleteDialog.open}
          title="Delete Address?"
          message="Are you sure you want to remove this delivery address?"
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteDialog({ open: false, addressId: null })}
          confirmText="Delete"
        />
      </main>
    </div>
  );
}
