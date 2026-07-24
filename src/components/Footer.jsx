import React from 'react';
import { Mail, Phone, MapPin, Shield, Zap, Lock } from 'lucide-react';
import DynamicIcon from './DynamicIcon';

export default function Footer({ siteSettings, socialLinks = [] }) {
  const phone = siteSettings.company_phone || '(800) 555-0199';
  const email = siteSettings.company_email || 'offers@fasthomebuyer.com';
  const address = siteSettings.company_address || '100 Premium Realty Blvd, Austin, TX 78701';

  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div>
            <a href="#/" className="logo" style={{ color: 'white', marginBottom: '1.25rem' }}>
              <div className="logo-icon">
                <Zap size={18} fill="currentColor" />
              </div>
              <span>Fast<span style={{ color: 'var(--accent-cash-light)' }}>Buyer</span></span>
            </a>
            <p style={{ fontSize: '0.925rem', lineHeight: '1.7', marginBottom: '1.5rem', color: '#94a3b8' }}>
              Nationwide cash home buyers providing homeowners with a transparent, fast, and stress-free way to sell properties in any condition. No fees, no repairs, no commissions.
            </p>
            
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div className="badge badge-dark">
                <Shield size={13} style={{ color: 'var(--accent-cash-light)' }} /> Verified Cash Buyer
              </div>
              <div className="badge badge-dark">
                ★ BBB A+ Rated
              </div>
            </div>

            {/* Social Links */}
            {socialLinks && socialLinks.length > 0 && (
              <div className="social-bar">
                {socialLinks.filter(s => s.is_active).map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn"
                    title={social.platform}
                  >
                    <DynamicIcon name={social.icon || social.platform} size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#/">Home</a></li>
              <li><a href="#/about">About Our Mission</a></li>
              <li><a href="#/services">Selling Services</a></li>
              <li><a href="#/properties">Featured Properties</a></li>
              <li><a href="#/contact">Get Cash Offer</a></li>
            </ul>
          </div>

          {/* Situations We Buy */}
          <div className="footer-column">
            <h4>Situations We Solve</h4>
            <ul className="footer-links">
              <li><a href="#/services">Avoid Foreclosure</a></li>
              <li><a href="#/services">Probate & Inherited</a></li>
              <li><a href="#/services">Tired Landlords</a></li>
              <li><a href="#/services">Houses Needing Repairs</a></li>
              <li><a href="#/services">Job Relocation</a></li>
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="footer-column">
            <h4>Contact Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.925rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={16} style={{ color: 'var(--accent-cash-light)' }} />
                <a href={`tel:${phone.replace(/\D/g, '')}`} style={{ color: 'white', fontWeight: '600' }}>{phone}</a>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={16} style={{ color: 'var(--accent-cash-light)' }} />
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ color: 'var(--accent-cash-light)', flexShrink: 0, marginTop: '3px' }} />
                <span>{address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem' }}>
          <div>
            &copy; {new Date().getFullYear()} Fast Buyer Platform. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <a href="#/about">Privacy Policy</a>
            <a href="#/about">Terms of Service</a>
            <a href="#/admin" style={{ color: 'rgba(255,255,255,0.4)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }} id="footer-admin-link">
              <Lock size={13} /> Admin Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
