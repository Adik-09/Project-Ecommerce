import React from 'react';

export function ProductCardSkeleton() {
  return (
    <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div className="skeleton" style={{ width: '100%', height: '220px', borderRadius: '12px' }} />
      <div className="skeleton" style={{ width: '60%', height: '18px' }} />
      <div className="skeleton" style={{ width: '90%', height: '14px' }} />
      <div className="skeleton" style={{ width: '40%', height: '22px', marginTop: '4px' }} />
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <div className="skeleton" style={{ flex: 1, height: '40px', borderRadius: '9999px' }} />
        <div className="skeleton" style={{ flex: 1, height: '40px', borderRadius: '9999px' }} />
      </div>
    </div>
  );
}

export function CartItemSkeleton() {
  return (
    <div className="glass-panel" style={{ padding: '18px', display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '12px' }}>
      <div className="skeleton" style={{ width: '90px', height: '90px', borderRadius: '12px' }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div className="skeleton" style={{ width: '50%', height: '20px' }} />
        <div className="skeleton" style={{ width: '30%', height: '16px' }} />
      </div>
      <div className="skeleton" style={{ width: '100px', height: '36px', borderRadius: '9999px' }} />
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div className="skeleton" style={{ width: '140px', height: '22px' }} />
        <div className="skeleton" style={{ width: '90px', height: '24px', borderRadius: '9999px' }} />
      </div>
      <div className="skeleton" style={{ width: '70%', height: '16px' }} />
      <div className="skeleton" style={{ width: '120px', height: '38px', borderRadius: '9999px', alignSelf: 'flex-end' }} />
    </div>
  );
}
