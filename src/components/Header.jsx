import React, { useState, useEffect } from 'react';
import { Zap, Menu, X, Phone, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Header({ currentPath, siteSettings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const navItems = [
    { label: 'Home', path: '#/' },
    { label: 'About Us', path: '#/about' },
    { label: 'Services', path: '#/services' },
    { label: 'Featured Properties', path: '#/properties' },
    { label: 'Contact', path: '#/contact' },
  ];

  const phone = siteSettings.company_phone || '(800) 555-0199';

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="site-header">
      <div className="header-container">
        {/* Brand Logo */}
        <a href="#/" className="logo" id="header-brand-logo">
          <div className="logo-icon">
            <Zap size={19} fill="currentColor" strokeWidth={2.5} />
          </div>
          <span>Fast<span style={{ color: 'var(--accent-cash)' }}>Buyer</span></span>
        </a>

        {/* Desktop Nav */}
        <nav>
          <ul className="nav-menu">
            {navItems.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  className={`nav-link ${currentPath === item.path ? 'active' : ''}`}
                  id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`tel:${phone.replace(/\D/g, '')}`}
                className="btn btn-primary"
                style={{ padding: '0.6rem 1.15rem', fontSize: '0.9rem' }}
                id="header-cta-phone"
              >
                <Phone size={15} /> {phone}
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          id="mobile-nav-toggle"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" id="mobile-drawer">
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="mobile-nav-link"
              style={{ color: currentPath === item.path ? 'var(--accent-cash)' : 'var(--text-primary)' }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${phone.replace(/\D/g, '')}`}
            className="btn btn-primary"
            style={{ marginTop: '0.5rem', width: '100%' }}
          >
            <Phone size={16} /> Call {phone}
          </a>
        </div>
      )}
    </header>
  );
}
