import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { ChevronRight, Check, Sparkles, Loader2, Home, Phone, ShieldCheck } from 'lucide-react';

export default function LeadForm({ formTitle, buttonText, addToast }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    property_address: '',
    property_type: 'Single Family Home',
    name: '',
    phone: '',
    email: '',
    property_condition: 'Good',
    asking_price: '',
    timeline: 'As soon as possible',
    reason_for_selling: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!formData.property_address.trim()) {
      setErrorMsg('Please enter your property address to get your offer.');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg('Your Full Name and Phone Number are required.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const { data, error } = await supabase.from('leads').insert([
        {
          property_address: formData.property_address,
          property_type: formData.property_type,
          name: formData.name,
          phone: formData.phone,
          email: formData.email || null,
          property_condition: formData.property_condition,
          asking_price: formData.asking_price || null,
          timeline: formData.timeline,
          reason_for_selling: formData.reason_for_selling || null,
          status: 'New',
        },
      ]);

      if (error) throw error;

      setSubmitted(true);
      if (addToast) addToast('Cash offer request submitted successfully!', 'success');
    } catch (err) {
      console.error('Error inserting lead into Supabase:', err);
      setErrorMsg(err.message || 'Error submitting request. Please try again.');
      if (addToast) addToast(err.message || 'Error submitting request.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="card card-glass" style={{ textAlign: 'center', padding: '3rem 2rem' }} id="lead-form-submitted">
        <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '2px solid var(--accent-cash)' }}>
          <Check size={36} strokeWidth={3} />
        </div>
        <h3 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Offer Request Received!</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
          Thank you, <strong>{formData.name}</strong>! Our acquisition specialist is reviewing property comparables for <strong>{formData.property_address}</strong> and will call you within 24 hours with your binding cash offer.
        </p>
        <button
          className="btn btn-secondary"
          onClick={() => {
            setSubmitted(false);
            setStep(1);
            setFormData({
              property_address: '',
              property_type: 'Single Family Home',
              name: '',
              phone: '',
              email: '',
              property_condition: 'Good',
              asking_price: '',
              timeline: 'As soon as possible',
              reason_for_selling: '',
            });
          }}
        >
          Submit Another Property
        </button>
      </div>
    );
  }

  return (
    <div className="card card-glass" style={{ padding: '2.25rem' }} id="lead-form-root">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{formTitle || 'Get Your Fair Cash Offer'}</h3>
        <span className="badge badge-cash">Step {step} of 2</span>
      </div>
      
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        No realtor fees. No open houses. We buy properties 100% As-Is.
      </p>

      {/* Step Indicators */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <div style={{ flex: 1, height: '4px', borderRadius: '2px', backgroundColor: step >= 1 ? 'var(--accent-cash)' : 'var(--border-light)', transition: 'all 0.3s' }} />
        <div style={{ flex: 1, height: '4px', borderRadius: '2px', backgroundColor: step >= 2 ? 'var(--accent-cash)' : 'var(--border-light)', transition: 'all 0.3s' }} />
      </div>

      {errorMsg && (
        <div style={{ backgroundColor: 'var(--rose-bg)', color: 'var(--rose-danger)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', marginBottom: '1.25rem', fontWeight: '600' }}>
          {errorMsg}
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleNextStep} id="lead-step-1">
          <div className="form-group">
            <label htmlFor="property_address">Property Address</label>
            <input
              type="text"
              id="property_address"
              name="property_address"
              className="form-control"
              placeholder="e.g. 1234 Main Street, Austin, TX"
              value={formData.property_address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="property_type">Property Type</label>
            <select
              id="property_type"
              name="property_type"
              className="form-control"
              value={formData.property_type}
              onChange={handleChange}
            >
              <option value="Single Family Home">Single Family Home</option>
              <option value="Multi-Family / Duplex">Multi-Family / Duplex</option>
              <option value="Townhouse / Condo">Townhouse / Condo</option>
              <option value="Commercial / Land">Commercial / Land</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-pulse" style={{ width: '100%', marginTop: '0.75rem' }}>
            {buttonText || 'Continue to Cash Offer'} <ChevronRight size={18} />
          </button>
        </form>
      ) : (
        <form onSubmit={handleSubmit} id="lead-step-2">
          <div className="form-group">
            <label htmlFor="name">Your Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid-2" style={{ gap: '1rem', marginBottom: '0.5rem' }}>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-control"
                placeholder="(512) 555-0199"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid-2" style={{ gap: '1rem', marginBottom: '0.5rem' }}>
            <div className="form-group">
              <label htmlFor="property_condition">Property Condition</label>
              <select
                id="property_condition"
                name="property_condition"
                className="form-control"
                value={formData.property_condition}
                onChange={handleChange}
              >
                <option value="Excellent">Excellent (Move-in ready)</option>
                <option value="Good">Good (Minor updates needed)</option>
                <option value="Needs Cosmetic Repairs">Needs Cosmetic Repairs</option>
                <option value="Heavy Repairs / As-Is">Heavy Repairs / As-Is</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="timeline">Selling Timeline</label>
              <select
                id="timeline"
                name="timeline"
                className="form-control"
                value={formData.timeline}
                onChange={handleChange}
              >
                <option value="As soon as possible">As soon as possible (7-14 days)</option>
                <option value="Within 30 days">Within 30 days</option>
                <option value="1-3 months">1-3 months</option>
                <option value="Just exploring options">Just exploring options</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="asking_price">Target Cash Price (Optional)</label>
            <input
              type="text"
              id="asking_price"
              name="asking_price"
              className="form-control"
              placeholder="e.g. $300,000"
              value={formData.asking_price}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setStep(1)}
              disabled={loading}
            >
              Back
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1 }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spinner-icon" style={{ animation: 'spin 1s linear infinite' }} /> Submitting...
                </>
              ) : (
                <>
                  Claim Cash Offer <Sparkles size={16} />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
