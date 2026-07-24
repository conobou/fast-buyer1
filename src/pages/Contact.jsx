import React from 'react';
import LeadForm from '../components/LeadForm';
import DynamicIcon from '../components/DynamicIcon';
import { Phone, Mail, MapPin, Clock, ShieldCheck, MessageSquare } from 'lucide-react';

export default function Contact({ siteSettings, socialLinks = [], addToast }) {
  const phone = siteSettings.company_phone || '(800) 555-0199';
  const email = siteSettings.company_email || 'offers@fasthomebuyer.com';
  const address = siteSettings.company_address || '100 Premium Realty Blvd, Austin, TX 78701';
  const hours = siteSettings.company_hours || 'Monday – Saturday: 8:00 AM – 8:00 PM EST';

  return (
    <div className="contact-page animate-fade-in" id="contact-page-root">
      {/* Header */}
      <section className="section bg-gradient-hero" style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-cash" style={{ marginBottom: '1rem' }}>24/7 Acquisition Team</span>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>Contact Fast Buyer</h1>
          <p style={{ maxWidth: '680px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Have questions or ready to request your official cash offer? Reach out directly to our acquisition team.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'flex-start', gap: '3rem' }}>
            {/* Contact Coordinates */}
            <div>
              <h2 style={{ fontSize: '2.1rem', fontWeight: '800', marginBottom: '1.25rem' }}>Direct Communication</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2rem' }}>
                Our experienced real estate acquisition team is available to assist you with free valuations, probate questions, and cash offer estimates.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="card" style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', alignItems: 'center' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Phone / Text</div>
                    <a href={`tel:${phone.replace(/\D/g, '')}`} style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="card" style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', alignItems: 'center' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Email Address</div>
                    <a href={`mailto:${email}`} style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                      {email}
                    </a>
                  </div>
                </div>

                <div className="card" style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', alignItems: 'center' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Headquarters</div>
                    <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                      {address}
                    </div>
                  </div>
                </div>

                <div className="card" style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', alignItems: 'center' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Clock size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Working Hours</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                      {hours}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              {socialLinks && socialLinks.length > 0 && (
                <div style={{ marginTop: '2.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Connect On Social Media</h4>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {socialLinks.filter(s => s.is_active).map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                        style={{ padding: '0.6rem 1.15rem', fontSize: '0.875rem' }}
                      >
                        <DynamicIcon name={social.icon || social.platform} size={18} /> {social.platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Offer Form */}
            <div>
              <LeadForm formTitle="Request Offer & Valuation" addToast={addToast} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
