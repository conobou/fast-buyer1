import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Properties from './pages/Properties';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { supabase } from './supabaseClient';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');
  const [loading, setLoading] = useState(true);

  // Dynamic Data States
  const [siteSettings, setSiteSettings] = useState({});
  const [servicesList, setServicesList] = useState([]);
  const [testimonialsList, setTestimonialsList] = useState([]);
  const [faqsList, setFaqsList] = useState([]);
  const [propertiesList, setPropertiesList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [bannersList, setBannersList] = useState([]);
  const [socialLinksList, setSocialLinksList] = useState([]);

  // Toast System State
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Route listener
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Fetch all site data dynamically from Supabase
  const fetchAllData = async () => {
    try {
      // 1. Site Settings
      const { data: settingsData } = await supabase.from('site_settings').select('*');
      if (settingsData) {
        const settingsMap = {};
        settingsData.forEach((s) => { settingsMap[s.key] = s.value; });
        setSiteSettings(settingsMap);
      }

      // 2. Categories
      const { data: catData } = await supabase.from('categories').select('*').order('sort_order', { ascending: true });
      if (catData) setCategoriesList(catData);

      // 3. Properties
      const { data: propData } = await supabase.from('properties').select('*').order('created_at', { ascending: false });
      if (propData) setPropertiesList(propData);

      // 4. Banners
      const { data: bannerData } = await supabase.from('banners').select('*').order('sort_order', { ascending: true });
      if (bannerData) setBannersList(bannerData);

      // 5. Services
      const { data: serviceData } = await supabase.from('services').select('*').order('sort_order', { ascending: true });
      if (serviceData) setServicesList(serviceData);

      // 6. Testimonials
      const { data: testData } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
      if (testData) setTestimonialsList(testData);

      // 7. FAQs
      const { data: faqData } = await supabase.from('faqs').select('*').order('sort_order', { ascending: true });
      if (faqData) setFaqsList(faqData);

      // 8. Social Links
      const { data: socialData } = await supabase.from('social_links').select('*');
      if (socialData) setSocialLinksList(socialData);

    } catch (err) {
      console.warn('Network / Supabase sync notice:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Update SEO Title & Description Tags
  useEffect(() => {
    if (siteSettings.seo_title) {
      document.title = siteSettings.seo_title;
    }
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && siteSettings.seo_description) {
      metaDescription.setAttribute('content', siteSettings.seo_description);
    }
  }, [siteSettings]);

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
        <Loader2 size={44} style={{ color: 'var(--accent-cash)', animation: 'spin 1s linear infinite' }} />
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.25rem', marginTop: '1rem', color: 'var(--text-primary)' }}>
          Loading Fast Buyer...
        </p>
      </div>
    );
  }

  // Page Switchboard
  const renderPage = () => {
    switch (currentPath) {
      case '#/':
      case '':
        return (
          <Home
            siteSettings={siteSettings}
            services={servicesList}
            testimonials={testimonialsList}
            faqs={faqsList}
            properties={propertiesList}
            banners={bannersList}
            categories={categoriesList}
            addToast={addToast}
          />
        );
      case '#/about':
        return <About siteSettings={siteSettings} />;
      case '#/services':
        return <Services siteSettings={siteSettings} services={servicesList} addToast={addToast} />;
      case '#/properties':
        return <Properties properties={propertiesList} categories={categoriesList} addToast={addToast} />;
      case '#/contact':
        return <Contact siteSettings={siteSettings} socialLinks={socialLinksList} addToast={addToast} />;
      case '#/admin':
        return (
          <Admin
            refreshData={fetchAllData}
            siteSettings={siteSettings}
            services={servicesList}
            testimonials={testimonialsList}
            faqs={faqsList}
            properties={propertiesList}
            categories={categoriesList}
            banners={bannersList}
            socialLinks={socialLinksList}
            addToast={addToast}
          />
        );
      default:
        return (
          <div className="container" style={{ padding: '8rem 1.5rem', textAlign: 'center' }}>
            <h2>404 - Page Not Found</h2>
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>The requested page could not be located.</p>
            <a href="#/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
              Return To Home Page
            </a>
          </div>
        );
    }
  };

  const isAdminDashboard = currentPath === '#/admin';

  return (
    <div className="app-container">
      <Toast toasts={toasts} removeToast={removeToast} />
      {!isAdminDashboard && <Header currentPath={currentPath} siteSettings={siteSettings} />}
      <main className="main-content">
        {renderPage()}
      </main>
      {!isAdminDashboard && <Footer siteSettings={siteSettings} socialLinks={socialLinksList} />}
    </div>
  );
}
