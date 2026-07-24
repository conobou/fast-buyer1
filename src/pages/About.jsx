import React from 'react';
import { ShieldCheck, Heart, Zap, Award, CheckCircle, ArrowRight } from 'lucide-react';

export default function About({ siteSettings }) {
  const aboutTitle = siteSettings.about_title || 'We Are Nationwide Trusted Home Buyers Dedicated To Transparent Real Estate Solutions';
  const aboutContent = siteSettings.about_content || 'At Fast Buyer, we believe selling a house should be simple, transparent, and completely stress-free. We eliminate middleman fees, real estate agent commissions, and traditional bank delays by purchasing properties directly for cash.\n\nWhether you are dealing with foreclosure, probate, inherited estate, heavy repair costs, or problematic tenants, our expert team works around your timeline to deliver a seamless closing experience.';
  const aboutImageUrl = siteSettings.about_image_url || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80';

  const values = [
    {
      title: 'Complete Transparency',
      desc: 'No hidden closing costs, no fine print. We break down our pricing methodology so you sell with total clarity.',
      icon: ShieldCheck,
    },
    {
      title: 'Seller-Centered Flexibility',
      desc: 'You pick your exact closing date on the calendar. Need 7 days or 60 days? We adapt to your schedule.',
      icon: Heart,
    },
    {
      title: 'Speed & Liquidity',
      desc: 'Direct cash funding means no bank mortgage approvals, no appraisal delays, and immediate cash payout.',
      icon: Zap,
    },
    {
      title: 'Proven Integrity',
      desc: 'Our written cash offers are binding. The price we agree upon is the exact cash check delivered at title closing.',
      icon: Award,
    },
  ];

  return (
    <div className="about-page animate-fade-in" id="about-page-root">
      {/* Hero Header */}
      <section className="section bg-gradient-hero" style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-cash" style={{ marginBottom: '1rem' }}>Company Mission</span>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>About Fast Buyer</h1>
          <p style={{ maxWidth: '680px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            Empowering homeowners with rapid, direct cash real estate acquisitions without agent fees or repair hassles.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2 style={{ fontSize: '2.1rem', fontWeight: '800', lineHeight: '1.25', marginBottom: '1.5rem' }}>
                {aboutTitle}
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                {aboutContent.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div style={{ marginTop: '2.25rem' }}>
                <a href="#/contact" className="btn btn-primary btn-pulse">
                  Get Your Cash Offer Today <ArrowRight size={18} />
                </a>
              </div>
            </div>

            {/* Dynamic Image / Trust Card */}
            <div>
              <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-premium)', minHeight: '380px' }}>
                <img
                  src={aboutImageUrl}
                  alt="About Fast Buyer Team"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Our Core Principles</h2>
            <p>The standard of excellence we uphold in every real estate transaction.</p>
          </div>

          <div className="grid-2">
            {values.map((val, idx) => (
              <div key={idx} className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', padding: '0.85rem', borderRadius: 'var(--radius-md)', flexShrink: 0 }}>
                  <val.icon size={26} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: '800' }}>{val.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
