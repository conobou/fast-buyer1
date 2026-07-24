import React from 'react';
import LeadForm from '../components/LeadForm';
import DynamicIcon from '../components/DynamicIcon';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Services({ siteSettings, services, addToast }) {
  const servicesTitle = siteSettings.services_title || 'Comprehensive Real Estate Buying Solutions';
  const servicesSubtitle = siteSettings.services_subtitle || 'No matter your property condition or life situation, we provide customized cash offers with zero hassle.';

  return (
    <div className="services-page animate-fade-in" id="services-page-root">
      {/* Hero Header */}
      <section className="section bg-gradient-hero" style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-cash" style={{ marginBottom: '1rem' }}>Solutions Catalog</span>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>Our Selling Solutions</h1>
          <p style={{ maxWidth: '680px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            We solve complex real estate challenges by purchasing properties 100% cash in as-is condition.
          </p>
        </div>
      </section>

      {/* Dynamic Services Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{servicesTitle}</h2>
            <p>{servicesSubtitle}</p>
          </div>

          <div className="grid-3" style={{ marginBottom: '4rem' }}>
            {services && services.length > 0 ? (
              services.map((svc) => (
                <div key={svc.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: '3.25rem', height: '3.25rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <DynamicIcon name={svc.icon} size={26} />
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem', fontWeight: '800' }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6', flexGrow: 1 }}>
                    {svc.description}
                  </p>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', gridColumn: 'span 3', padding: '3rem' }}>
                <p>No services registered yet. Add services via the Admin panel.</p>
              </div>
            )}
          </div>

          {/* Integrated Offer Form */}
          <div className="grid-2" style={{ backgroundColor: 'var(--bg-secondary)', padding: '3rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)' }}>
            <div>
              <span className="badge badge-cash" style={{ marginBottom: '1rem' }}>Direct Cash Guarantee</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>Sell Your Property On Your Exact Terms</h2>
              
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', fontSize: '1rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--accent-cash)' }} />
                  <span>No cleaning, staging, or expensive repairs required.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--accent-cash)' }} />
                  <span>Zero agent commissions (saves you ~6% instantly).</span>
                </li>
                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--accent-cash)' }} />
                  <span>We pay 100% of title, escrow, and closing fees.</span>
                </li>
                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--accent-cash)' }} />
                  <span>Pick your closing date from 7 to 60 days.</span>
                </li>
              </ul>
            </div>

            <div>
              <LeadForm formTitle="Request Offer For Your Property" addToast={addToast} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
