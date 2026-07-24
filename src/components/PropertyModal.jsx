import React from 'react';
import { X, Bed, Bath, Maximize, MapPin, CheckCircle, ShieldCheck, Phone } from 'lucide-react';

export default function PropertyModal({ property, onClose, onInquire }) {
  if (!property) return null;
  const fallbackImage = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80';

  return (
    <div className="modal-overlay" onClick={onClose} id="property-modal-overlay">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ position: 'relative', height: '280px', backgroundColor: 'var(--bg-dark)' }}>
          <img
            src={property.image_url || fallbackImage}
            alt={property.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.target.src = fallbackImage; }}
          />
          <button
            onClick={onClose}
            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(15, 23, 42, 0.8)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
          
          <div style={{ position: 'absolute', bottom: '1rem', left: '1.5rem' }}>
            <span className="badge badge-cash">{property.status}</span>
          </div>
        </div>

        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.25rem' }}>{property.title}</h2>
              <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={16} style={{ color: 'var(--accent-cash)' }} /> {property.address}
              </p>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--accent-cash)' }}>
              {property.price}
            </div>
          </div>

          {/* Specs */}
          <div className="property-specs" style={{ margin: '1.5rem 0', fontSize: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bed size={20} /> <strong>{property.bedrooms}</strong> Bedrooms
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bath size={20} /> <strong>{property.bathrooms}</strong> Bathrooms
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Maximize size={20} /> <strong>{property.sqft?.toLocaleString()}</strong> Square Feet
            </div>
          </div>

          <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Acquisition & Condition Summary</h4>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            {property.description}
          </p>

          <div style={{ backgroundColor: 'var(--bg-primary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              <CheckCircle size={16} style={{ color: 'var(--accent-cash)' }} />
              <span>Purchased 100% Cash Direct From Owner</span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.9rem' }}>
              <ShieldCheck size={16} style={{ color: 'var(--accent-cash)' }} />
              <span>$0 Agent Commissions & Title Costs Paid</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>
              Close Preview
            </button>
            <button
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                onClose();
                if (onInquire) onInquire(`Inquiry for property: ${property.title}`);
                else window.location.hash = '#/contact';
              }}
            >
              Have a Similar Home? Get Cash Offer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
