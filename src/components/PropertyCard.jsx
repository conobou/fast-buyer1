import React from 'react';
import { Bed, Bath, Maximize, MapPin, Tag, ArrowRight } from 'lucide-react';

export default function PropertyCard({ property, onSelectProperty }) {
  const fallbackImage = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="property-card" id={`property-card-${property.id}`}>
      <div className="property-image-wrapper">
        <img
          src={property.image_url || fallbackImage}
          alt={property.title}
          loading="lazy"
          onError={(e) => { e.target.src = fallbackImage; }}
        />
        <div className="property-tag-overlay">
          <span className={`badge ${property.status === 'Sold' ? 'badge-blue' : property.status === 'Under Contract' ? 'badge-amber' : 'badge-cash'}`}>
            {property.status}
          </span>
        </div>
        <div className="property-price-badge">
          {property.price}
        </div>
      </div>

      <div className="property-content">
        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem', fontWeight: '800' }}>{property.title}</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <MapPin size={14} style={{ color: 'var(--accent-cash)' }} /> {property.address}
        </p>

        <div className="property-specs">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Bed size={16} /> <strong>{property.bedrooms}</strong> Beds
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Bath size={16} /> <strong>{property.bathrooms}</strong> Baths
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Maximize size={16} /> <strong>{property.sqft?.toLocaleString()}</strong> Sqft
          </div>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {property.description}
        </p>

        <button
          className="btn btn-secondary"
          style={{ width: '100%', padding: '0.6rem 1rem', fontSize: '0.875rem' }}
          onClick={() => onSelectProperty(property)}
        >
          View Case Details <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
