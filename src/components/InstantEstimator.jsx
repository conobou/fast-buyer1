import React, { useState } from 'react';
import { Calculator, ArrowRight, DollarSign, CheckCircle2, Sparkles } from 'lucide-react';

export default function InstantEstimator({ onClaimOffer }) {
  const [sqft, setSqft] = useState(2000);
  const [type, setType] = useState('Single Family');
  const [condition, setCondition] = useState('Good');

  // Calculate estimated range based on variables
  const baseRatePerSqft = type === 'Multi-Family' ? 190 : type === 'Condo' ? 165 : 175;
  const conditionMultiplier = condition === 'Excellent' ? 1.15 : condition === 'Good' ? 1.0 : condition === 'Fair' ? 0.85 : 0.72;

  const estimatedValue = Math.round((sqft * baseRatePerSqft * conditionMultiplier) / 1000) * 1000;
  const cashOfferLow = Math.round((estimatedValue * 0.88) / 1000) * 1000;
  const cashOfferHigh = Math.round((estimatedValue * 0.94) / 1000) * 1000;

  return (
    <div className="estimator-card" id="estimator-widget">
      <div className="estimator-step-header">
        <div>
          <span className="badge badge-cash" style={{ marginBottom: '0.5rem' }}>
            <Calculator size={13} /> Instant Valuation Tool
          </span>
          <h3 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Instant Cash Offer Estimator</h3>
          <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
            Select your property details below to calculate your estimated cash payout range instantly.
          </p>
        </div>
      </div>

      <div className="grid-3" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Sqft Slider */}
        <div className="form-group">
          <label style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Estimated Square Footage</span>
            <span style={{ color: 'var(--accent-cash)', fontWeight: '800' }}>{sqft.toLocaleString()} sq ft</span>
          </label>
          <input
            type="range"
            min="600"
            max="6000"
            step="100"
            value={sqft}
            onChange={(e) => setSqft(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-cash)', cursor: 'pointer', marginTop: '0.5rem' }}
          />
        </div>

        {/* Type Select */}
        <div className="form-group">
          <label>Home Category</label>
          <select className="form-control" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Single Family">Single Family House</option>
            <option value="Multi-Family">Multi-Family / Duplex</option>
            <option value="Condo">Townhome / Condo</option>
          </select>
        </div>

        {/* Condition Select */}
        <div className="form-group">
          <label>Overall Condition</label>
          <select className="form-control" value={condition} onChange={(e) => setCondition(e.target.value)}>
            <option value="Excellent">Excellent (Move-in Ready)</option>
            <option value="Good">Good (Minor Cosmetic Updates)</option>
            <option value="Fair">Fair (Needs Painting/Repairs)</option>
            <option value="Needs Repairs">Heavy Repairs Needed</option>
          </select>
        </div>
      </div>

      {/* Calculated Result Box */}
      <div className="estimator-result-box">
        <div style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
          Estimated Net Cash Payout Range
        </div>
        <div className="estimator-price-tag">
          ${cashOfferLow.toLocaleString()} – ${cashOfferHigh.toLocaleString()}
        </div>
        <p style={{ fontSize: '0.875rem', color: '#cbd5e1', marginBottom: '1.25rem' }}>
          ✓ Includes $0 Fees, 100% Paid Title Closing Costs, and As-Is Purchase Guarantee.
        </p>

        <button
          className="btn btn-primary btn-pulse"
          onClick={() => {
            if (onClaimOffer) {
              onClaimOffer(`Estimated Offer for ${sqft} sqft ${type} (${condition}): $${cashOfferLow.toLocaleString()} - $${cashOfferHigh.toLocaleString()}`);
            } else {
              window.location.hash = '#/contact';
            }
          }}
          style={{ padding: '0.9rem 2rem' }}
        >
          Claim This Cash Offer <Sparkles size={18} />
        </button>
      </div>
    </div>
  );
}
