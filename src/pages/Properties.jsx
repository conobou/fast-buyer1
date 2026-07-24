import React, { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import PropertyModal from '../components/PropertyModal';
import { Search, Filter, Sparkles } from 'lucide-react';

export default function Properties({ properties = [], categories = [], addToast }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = properties.filter((prop) => {
    const matchesCategory = selectedCategory === 'all' || prop.category_id === selectedCategory;
    const matchesSearch =
      prop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="properties-page animate-fade-in" id="properties-page-root">
      {/* Header */}
      <section className="section bg-gradient-hero" style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-blue" style={{ marginBottom: '1rem' }}>Acquisitions Portfolio</span>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>Featured Properties & Case Studies</h1>
          <p style={{ maxWidth: '680px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Browse real homes purchased direct from sellers cash, fully renovated, or under active contract.
          </p>
        </div>
      </section>

      {/* Filter & Catalog */}
      <section className="section">
        <div className="container">
          {/* Controls Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem', backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
            {/* Search Input */}
            <div style={{ position: 'relative', flex: '1', minWidth: '260px' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.75rem' }}
                placeholder="Search by title, city, or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                className={`btn ${selectedCategory === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  className={`btn ${selectedCategory === c.id ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  onClick={() => setSelectedCategory(c.id)}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid-3">
              {filteredProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} onSelectProperty={setSelectedProperty} />
              ))}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <h3>No properties match your filter criteria.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Try resetting your search query or selecting a different category.
              </p>
              <button
                className="btn btn-secondary"
                style={{ marginTop: '1.5rem' }}
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onInquire={(msg) => addToast ? addToast(msg, 'info') : null}
        />
      )}
    </div>
  );
}
