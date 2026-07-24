import React, { useState } from 'react';
import LeadForm from '../components/LeadForm';
import InstantEstimator from '../components/InstantEstimator';
import PropertyCard from '../components/PropertyCard';
import PropertyModal from '../components/PropertyModal';
import DynamicIcon from '../components/DynamicIcon';
import { Phone, ArrowRight, Star, Plus, Minus, ShieldCheck, Check, Sparkles, Building, Award, Clock } from 'lucide-react';

export default function Home({ siteSettings, services, testimonials, faqs, properties = [], banners = [], categories = [], addToast }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fallbacks for site settings
  const heroTitle = siteSettings.hero_title || 'Sell Your House Fast For Cash in Any Condition';
  const heroSubtitle = siteSettings.hero_subtitle || 'Skip real estate agents, costly repairs, open houses, and closing fees. Get a fair cash offer within 24 hours and close on your schedule.';
  const heroCtaText = siteSettings.hero_cta_text || 'Get My Cash Offer Now';
  const phone = siteSettings.company_phone || '(800) 555-0199';
  const servicesTitle = siteSettings.services_title || 'Comprehensive Real Estate Buying Solutions';
  const servicesSubtitle = siteSettings.services_subtitle || 'No matter your property condition or life situation, we provide customized cash offers with zero hassle.';
  const testimonialsTitle = siteSettings.testimonials_title || 'What Real Homeowners Say About Fast Buyer';
  const testimonialsSubtitle = siteSettings.testimonials_subtitle || 'Join hundreds of satisfied sellers who received fair cash offers and closed in days.';
  const faqTitle = siteSettings.faq_title || 'Frequently Asked Questions';
  const faqSubtitle = siteSettings.faq_subtitle || 'Everything you need to know about our instant cash offer process.';

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Filtered properties
  const featuredProperties = properties.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category_id === selectedCategory;
  });

  return (
    <div className="home-page animate-fade-in" id="home-page-root">
      {/* 1. Hero Section */}
      <section
        className="hero-section bg-gradient-hero"
        style={{
          padding: '6rem 0 4rem',
          backgroundImage: siteSettings.hero_image_url
            ? `linear-gradient(rgba(248, 250, 252, 0.92), rgba(248, 250, 252, 0.92)), url(${siteSettings.hero_image_url})`
            : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'flex-start' }}>
            <div className="hero-content" style={{ paddingTop: '1rem' }}>
              <div className="badge badge-cash" style={{ marginBottom: '1.25rem' }}>
                <Sparkles size={14} /> Rated #1 Direct Cash Home Buyer
              </div>
              
              <h1 style={{ fontSize: '3.35rem', fontWeight: '900', letterSpacing: '-0.03em', lineHeight: '1.15', marginBottom: '1.25rem' }}>
                {heroTitle}
              </h1>
              
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                {heroSubtitle}
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2.5rem' }}>
                <a href="#lead-form-root" className="btn btn-primary btn-pulse" style={{ padding: '0.95rem 2rem' }}>
                  {heroCtaText} <ArrowRight size={18} />
                </a>
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn btn-secondary" style={{ padding: '0.95rem 1.75rem' }}>
                  <Phone size={18} /> Call {phone}
                </a>
              </div>

              {/* Trust Metrics */}
              <div style={{ display: 'flex', gap: '2rem', borderTop: '1px solid var(--border-light)', paddingTop: '2rem', flexWrap: 'wrap' }}>
                <div>
                  <h4 style={{ fontSize: '1.75rem', fontWeight: '900', color: 'var(--accent-cash)' }}>$0</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Fees & Commissions</p>
                </div>
                <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '2rem' }}>
                  <h4 style={{ fontSize: '1.75rem', fontWeight: '900', color: 'var(--accent-cash)' }}>100% As-Is</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No Repairs Needed</p>
                </div>
                <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '2rem' }}>
                  <h4 style={{ fontSize: '1.75rem', fontWeight: '900', color: 'var(--accent-cash)' }}>7 Days</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Fastest Cash Close</p>
                </div>
              </div>
            </div>

            {/* Lead Capture Form */}
            <div>
              <LeadForm formTitle="Get Your Fair Cash Offer" buttonText={heroCtaText} addToast={addToast} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Active Promo Banners Showcase */}
      {banners && banners.length > 0 && (
        <section style={{ backgroundColor: 'var(--bg-dark)', color: 'white', padding: '1.5rem 0' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              {banners.filter(b => b.is_active).map((b) => (
                <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="badge badge-cash">{b.badge_text || 'PROMO'}</span>
                  <div>
                    <strong style={{ color: 'white', fontSize: '1rem' }}>{b.title}</strong>
                    {b.subtitle && <span style={{ color: '#94a3b8', fontSize: '0.875rem', marginLeft: '0.5rem' }}>— {b.subtitle}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Instant Offer Calculator Section */}
      <section className="section">
        <div className="container">
          <InstantEstimator onClaimOffer={(msg) => addToast ? addToast(msg, 'info') : null} />
        </div>
      </section>

      {/* 4. 3-Step Process Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge badge-cash">Simple 3-Step Purchase Process</span>
            <h2>How Fast Buyer Works</h2>
            <p>We eliminate all real estate listing hassle, agent open houses, and closing delay headaches.</p>
          </div>

          <div className="grid-3" style={{ position: 'relative' }}>
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <div style={{ width: '3.75rem', height: '3.75rem', borderRadius: '50%', background: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', fontSize: '1.5rem', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '2px solid var(--accent-cash-border)' }}>
                1
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Submit Details</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Fill out our simple online offer form or call our office. It takes under 2 minutes and is 100% confidential.
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <div style={{ width: '3.75rem', height: '3.75rem', borderRadius: '50%', background: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', fontSize: '1.5rem', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '2px solid var(--accent-cash-border)' }}>
                2
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Get Cash Offer</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                We evaluate market comparables and present a fair, no-obligation written cash offer within 24 hours.
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <div style={{ width: '3.75rem', height: '3.75rem', borderRadius: '50%', background: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', fontSize: '1.5rem', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '2px solid var(--accent-cash-border)' }}>
                3
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Choose Closing Date</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                If you accept, we close at a reputable local title company on the exact date you choose and transfer your cash payout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Properties / Portfolio Showcase */}
      {featuredProperties && featuredProperties.length > 0 && (
        <section className="section" id="featured-properties">
          <div className="container">
            <div className="section-header">
              <span className="badge badge-blue">Proven Track Record</span>
              <h2>Recent Property Acquisitions</h2>
              <p>Explore real properties purchased cash direct from homeowners with zero agent commissions.</p>
              
              {/* Category Filter Tabs */}
              {categories && categories.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
                  <button
                    className={`btn ${selectedCategory === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
                    onClick={() => setSelectedCategory('all')}
                  >
                    All Properties
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      className={`btn ${selectedCategory === c.id ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
                      onClick={() => setSelectedCategory(c.id)}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid-3">
              {featuredProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} onSelectProperty={setSelectedProperty} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Services & Solutions Section */}
      {services && services.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div className="container">
            <div className="section-header">
              <span className="badge badge-cash">Tailored Cash Solutions</span>
              <h2>{servicesTitle}</h2>
              <p>{servicesSubtitle}</p>
            </div>

            <div className="grid-3">
              {services.map((svc) => (
                <div key={svc.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <DynamicIcon name={svc.icon} size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem' }}>{svc.title}</h3>
                  <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: '1.6', flexGrow: 1 }}>
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Comparison Matrix */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Compare Direct Cash Buyer vs. Realtor Listing</h2>
            <p>See why direct cash selling saves you time, money, and stress.</p>
          </div>

          <div className="comparison-container">
            <div style={{ overflowX: 'auto' }}>
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Sale Factor</th>
                    <th>Fast Buyer Direct Cash Sale <span className="badge badge-cash" style={{ marginLeft: '0.5rem' }}>CASH GUARANTEE</span></th>
                    <th>Listing With Real Estate Agent <span className="badge badge-blue" style={{ marginLeft: '0.5rem' }}>TRADITIONAL</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: '700' }}>Realtor Commission Fees</td>
                    <td style={{ color: 'var(--accent-cash)', fontWeight: '800' }}>$0 (Zero Fees)</td>
                    <td>6% average listing commission</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: '700' }}>Title & Closing Costs</td>
                    <td style={{ color: 'var(--accent-cash)', fontWeight: '800' }}>We pay 100% of closing fees</td>
                    <td>Seller pays ~2-3% closing costs</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: '700' }}>Repairs & Maintenance</td>
                    <td style={{ color: 'var(--accent-cash)', fontWeight: '800' }}>$0 (We buy 100% As-Is)</td>
                    <td>Seller must fix roof, paint, and stage</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: '700' }}>Showings & Open Houses</td>
                    <td style={{ color: 'var(--accent-cash)', fontWeight: '800' }}>None (Direct private sale)</td>
                    <td>Dozens of disruptive showings</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: '700' }}>Time to Close Payout</td>
                    <td style={{ color: 'var(--accent-cash)', fontWeight: '800' }}>7 to 14 days (You pick date)</td>
                    <td>30 to 90+ days, prone to bank buyer loan denial</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      {testimonials && testimonials.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div className="container">
            <div className="section-header">
              <span className="badge badge-amber">★ ★ ★ ★ ★ Reviews</span>
              <h2>{testimonialsTitle}</h2>
              <p>{testimonialsSubtitle}</p>
            </div>

            <div className="grid-3">
              {testimonials.map((t) => (
                <div key={t.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ color: 'var(--amber-rating)', marginBottom: '1rem', display: 'flex', gap: '0.25rem' }}>
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" />
                      ))}
                    </div>
                    <p style={{ fontStyle: 'italic', fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                      "{t.quote}"
                    </p>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                    <div style={{ width: '2.75rem', height: '2.75rem', borderRadius: '50%', overflow: 'hidden', backgroundColor: 'var(--bg-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800' }}>
                      {t.image_url ? (
                        <img src={t.image_url} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        t.name.substring(0, 2)
                      )}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem' }}>{t.name}</h4>
                      {t.location && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.location}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Searchable FAQ Section */}
      {faqs && faqs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{faqTitle}</h2>
              <p>{faqSubtitle}</p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div key={faq.id} className={`faq-item ${openFaq === idx ? 'open' : ''}`}>
                  <div className="faq-question" onClick={() => toggleFaq(idx)}>
                    <span>{faq.question}</span>
                    <span>{openFaq === idx ? <Minus size={18} /> : <Plus size={18} />}</span>
                  </div>
                  {openFaq === idx && (
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Call To Action Banner */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div style={{ maxWidth: '600px', zIndex: 2 }}>
              <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '1rem' }}>
                Ready to Sell Your House Fast For Cash?
              </h2>
              <p style={{ fontSize: '1.1rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                No obligation. No repairs required. Get your binding cash offer in less than 24 hours.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 2, alignItems: 'center' }}>
              <a href="#lead-form-root" className="btn btn-primary btn-pulse" style={{ padding: '1rem 2.25rem', fontSize: '1.1rem' }}>
                Get My Fair Offer Now <ArrowRight size={20} />
              </a>
              <div style={{ color: 'var(--accent-cash-light)', fontWeight: '800', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={20} /> <a href={`tel:${phone.replace(/\D/g, '')}`}>{phone}</a>
              </div>
            </div>
          </div>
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
