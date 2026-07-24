import React, { useState, useEffect } from 'react';
import { supabase, uploadStorageFile } from '../supabaseClient';
import {
  Lock,
  Mail,
  User,
  Plus,
  Trash2,
  Edit,
  LogOut,
  Settings,
  Star,
  Users,
  AlertTriangle,
  HelpCircle,
  Briefcase,
  Save,
  Upload,
  Check,
  ChevronRight,
  Eye,
  X,
  FileText,
  Building,
  Image,
  Share2,
  BarChart3,
  Search,
  Sparkles,
  RefreshCw,
  Sliders
} from 'lucide-react';
import DynamicIcon from '../components/DynamicIcon';

export default function Admin({ refreshData, services, testimonials, faqs, siteSettings, properties = [], categories = [], banners = [], socialLinks = [], addToast }) {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);

  // Auth Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Active Tab: 'dashboard', 'leads', 'properties', 'categories', 'banners', 'settings', 'social', 'services', 'testimonials', 'faqs'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Leads Data State
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState('all');
  const [leadNotes, setLeadNotes] = useState('');
  const [leadStatus, setLeadStatus] = useState('');

  // Site Settings Local Form State
  const [localSettings, setLocalSettings] = useState({});
  const [settingsSaving, setSettingsSaving] = useState(false);

  // Properties CRUD State
  const [editingProperty, setEditingProperty] = useState(null); // null = adding new
  const [propertyForm, setPropertyForm] = useState({ title: '', address: '', price: '', bedrooms: 3, bathrooms: 2, sqft: 1800, condition: 'Renovated', status: 'Recently Purchased', category_id: '', description: '', is_featured: true, image_url: '' });
  const [propertyFile, setPropertyFile] = useState(null);
  const [propertySaving, setPropertySaving] = useState(false);

  // Categories CRUD State
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', slug: '', description: '', icon: 'Home', sort_order: 0 });

  // Banners CRUD State
  const [editingBanner, setEditingBanner] = useState(null);
  const [bannerForm, setBannerForm] = useState({ title: '', subtitle: '', badge_text: '', cta_text: 'Get Offer', cta_link: '#/contact', image_url: '', is_active: true, sort_order: 0 });
  const [bannerFile, setBannerFile] = useState(null);

  // Social Links State
  const [editingSocial, setEditingSocial] = useState(null);
  const [socialForm, setSocialForm] = useState({ platform: 'Facebook', url: '', icon: 'Facebook', is_active: true });

  // Services CRUD State
  const [editingService, setEditingService] = useState(null);
  const [serviceForm, setServiceForm] = useState({ title: '', description: '', icon: 'Home', sort_order: 0 });

  // Testimonials CRUD State
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [testimonialForm, setTestimonialForm] = useState({ name: '', location: '', quote: '', rating: 5, image_url: '' });
  const [testimonialFile, setTestimonialFile] = useState(null);

  // FAQs CRUD State
  const [editingFaq, setEditingFaq] = useState(null);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General', sort_order: 0 });

  // Listen to Auth State
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch Leads & Sync Site Settings on Login
  useEffect(() => {
    if (session) {
      fetchLeads();
      setLocalSettings({
        hero_title: siteSettings.hero_title || '',
        hero_subtitle: siteSettings.hero_subtitle || '',
        hero_cta_text: siteSettings.hero_cta_text || '',
        company_phone: siteSettings.company_phone || '',
        company_email: siteSettings.company_email || '',
        company_address: siteSettings.company_address || '',
        company_hours: siteSettings.company_hours || '',
        about_title: siteSettings.about_title || '',
        about_content: siteSettings.about_content || '',
        services_title: siteSettings.services_title || '',
        services_subtitle: siteSettings.services_subtitle || '',
        testimonials_title: siteSettings.testimonials_title || '',
        testimonials_subtitle: siteSettings.testimonials_subtitle || '',
        faq_title: siteSettings.faq_title || '',
        faq_subtitle: siteSettings.faq_subtitle || '',
        seo_title: siteSettings.seo_title || '',
        seo_description: siteSettings.seo_description || '',
        hero_image_url: siteSettings.hero_image_url || '',
        about_image_url: siteSettings.about_image_url || '',
      });
    }
  }, [session, siteSettings]);

  const fetchLeads = async () => {
    setLeadsLoading(true);
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLeads(data || []);
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLeadsLoading(false);
    }
  };

  // AUTH ACTIONS
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccess('');

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (addToast) addToast('Authenticated successfully!', 'success');
    } catch (err) {
      setAuthError(err.message || 'Failed to sign in. Verify credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccess('');

    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      setAuthSuccess('Admin account created! You may now sign in.');
      setIsRegistering(false);
      if (addToast) addToast('Admin registered!', 'success');
    } catch (err) {
      setAuthError(err.message || 'Registration failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setSelectedLead(null);
    if (addToast) addToast('Logged out of admin dashboard.', 'info');
  };

  // LEADS ACTIONS
  const openLeadDetails = (lead) => {
    setSelectedLead(lead);
    setLeadNotes(lead.notes || '');
    setLeadStatus(lead.status || 'New');
  };

  const saveLeadUpdates = async () => {
    if (!selectedLead) return;
    try {
      const { error } = await supabase
        .from('leads')
        .update({ status: leadStatus, notes: leadNotes })
        .eq('id', selectedLead.id);

      if (error) throw error;

      setLeads((prev) =>
        prev.map((l) => (l.id === selectedLead.id ? { ...l, status: leadStatus, notes: leadNotes } : l))
      );
      setSelectedLead((prev) => ({ ...prev, status: leadStatus, notes: leadNotes }));
      if (addToast) addToast('Lead record updated.', 'success');
    } catch (err) {
      alert('Error updating lead: ' + err.message);
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm('Delete this lead submission permanently?')) return;
    try {
      const { error } = await supabase.from('leads').delete().eq('id', id);
      if (error) throw error;
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead && selectedLead.id === id) setSelectedLead(null);
      if (addToast) addToast('Lead deleted.', 'info');
    } catch (err) {
      alert('Error deleting lead: ' + err.message);
    }
  };

  // SITE SETTINGS ACTIONS
  const handleSettingChange = (key, value) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
  };

  const saveAllSettings = async (e) => {
    e.preventDefault();
    setSettingsSaving(true);
    try {
      const updates = Object.entries(localSettings).map(([key, value]) => ({
        key,
        value,
        updated_at: new Date().toISOString(),
      }));

      const { error } = await supabase.from('site_settings').upsert(updates);
      if (error) throw error;

      refreshData();
      if (addToast) addToast('Site settings & SEO updated live!', 'success');
    } catch (err) {
      alert('Error saving settings: ' + err.message);
    } finally {
      setSettingsSaving(false);
    }
  };

  // Upload Site Image Helper
  const uploadSiteImage = async (file, settingKey) => {
    try {
      const { url, error } = await uploadStorageFile('website_assets', 'site_assets', file);
      if (error) throw new Error(error);

      const { error: dbError } = await supabase
        .from('site_settings')
        .upsert([{ key: settingKey, value: url, updated_at: new Date().toISOString() }]);

      if (dbError) throw dbError;

      setLocalSettings((prev) => ({ ...prev, [settingKey]: url }));
      refreshData();
      if (addToast) addToast('Image uploaded successfully.', 'success');
    } catch (err) {
      alert('Upload error: ' + err.message);
    }
  };

  // PROPERTIES ACTIONS
  const saveProperty = async (e) => {
    e.preventDefault();
    setPropertySaving(true);
    let finalImageUrl = propertyForm.image_url;

    try {
      if (propertyFile) {
        const { url, error } = await uploadStorageFile('website_assets', 'properties', propertyFile);
        if (error) throw new Error(error);
        finalImageUrl = url;
      }

      const payload = {
        title: propertyForm.title,
        slug: propertyForm.title.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-'),
        address: propertyForm.address,
        price: propertyForm.price,
        bedrooms: Number(propertyForm.bedrooms),
        bathrooms: Number(propertyForm.bathrooms),
        sqft: Number(propertyForm.sqft),
        condition: propertyForm.condition,
        status: propertyForm.status,
        category_id: propertyForm.category_id || null,
        description: propertyForm.description,
        is_featured: propertyForm.is_featured,
        image_url: finalImageUrl,
      };

      if (editingProperty) {
        const { error } = await supabase.from('properties').update(payload).eq('id', editingProperty.id);
        if (error) throw error;
        if (addToast) addToast('Property updated.', 'success');
      } else {
        const { error } = await supabase.from('properties').insert([payload]);
        if (error) throw error;
        if (addToast) addToast('Property added to portfolio.', 'success');
      }

      setEditingProperty(null);
      setPropertyForm({ title: '', address: '', price: '', bedrooms: 3, bathrooms: 2, sqft: 1800, condition: 'Renovated', status: 'Recently Purchased', category_id: '', description: '', is_featured: true, image_url: '' });
      setPropertyFile(null);
      refreshData();
    } catch (err) {
      alert('Error saving property: ' + err.message);
    } finally {
      setPropertySaving(false);
    }
  };

  const deleteProperty = async (id) => {
    if (!window.confirm('Delete this property item?')) return;
    try {
      const { error } = await supabase.from('properties').delete().eq('id', id);
      if (error) throw error;
      refreshData();
      if (addToast) addToast('Property removed.', 'info');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // CATEGORIES ACTIONS
  const saveCategory = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: categoryForm.name,
        slug: categoryForm.slug || categoryForm.name.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-'),
        description: categoryForm.description,
        icon: categoryForm.icon,
        sort_order: Number(categoryForm.sort_order),
      };

      if (editingCategory) {
        const { error } = await supabase.from('categories').update(payload).eq('id', editingCategory.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('categories').insert([payload]);
        if (error) throw error;
      }

      setEditingCategory(null);
      setCategoryForm({ name: '', slug: '', description: '', icon: 'Home', sort_order: 0 });
      refreshData();
      if (addToast) addToast('Category saved.', 'success');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm('Delete category?')) return;
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) throw error;
      refreshData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // BANNERS ACTIONS
  const saveBanner = async (e) => {
    e.preventDefault();
    let finalUrl = bannerForm.image_url;

    try {
      if (bannerFile) {
        const { url, error } = await uploadStorageFile('website_assets', 'banners', bannerFile);
        if (error) throw new Error(error);
        finalUrl = url;
      }

      const payload = {
        title: bannerForm.title,
        subtitle: bannerForm.subtitle,
        badge_text: bannerForm.badge_text,
        cta_text: bannerForm.cta_text,
        cta_link: bannerForm.cta_link,
        image_url: finalUrl,
        is_active: bannerForm.is_active,
        sort_order: Number(bannerForm.sort_order),
      };

      if (editingBanner) {
        const { error } = await supabase.from('banners').update(payload).eq('id', editingBanner.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('banners').insert([payload]);
        if (error) throw error;
      }

      setEditingBanner(null);
      setBannerForm({ title: '', subtitle: '', badge_text: '', cta_text: 'Get Offer', cta_link: '#/contact', image_url: '', is_active: true, sort_order: 0 });
      setBannerFile(null);
      refreshData();
      if (addToast) addToast('Banner saved.', 'success');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteBanner = async (id) => {
    if (!window.confirm('Delete banner?')) return;
    try {
      const { error } = await supabase.from('banners').delete().eq('id', id);
      if (error) throw error;
      refreshData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // SOCIAL LINKS ACTIONS
  const saveSocial = async (e) => {
    e.preventDefault();
    try {
      if (editingSocial) {
        const { error } = await supabase.from('social_links').update(socialForm).eq('id', editingSocial.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('social_links').insert([socialForm]);
        if (error) throw error;
      }
      setEditingSocial(null);
      setSocialForm({ platform: 'Facebook', url: '', icon: 'Facebook', is_active: true });
      refreshData();
      if (addToast) addToast('Social link saved.', 'success');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteSocial = async (id) => {
    if (!window.confirm('Delete link?')) return;
    try {
      const { error } = await supabase.from('social_links').delete().eq('id', id);
      if (error) throw error;
      refreshData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // SERVICES ACTIONS
  const saveService = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        const { error } = await supabase.from('services').update(serviceForm).eq('id', editingService.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('services').insert([serviceForm]);
        if (error) throw error;
      }
      setEditingService(null);
      setServiceForm({ title: '', description: '', icon: 'Home', sort_order: 0 });
      refreshData();
      if (addToast) addToast('Service saved.', 'success');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm('Delete service?')) return;
    try {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) throw error;
      refreshData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // TESTIMONIALS ACTIONS
  const saveTestimonial = async (e) => {
    e.preventDefault();
    let avatarUrl = testimonialForm.image_url;

    try {
      if (testimonialFile) {
        const { url, error } = await uploadStorageFile('website_assets', 'avatars', testimonialFile);
        if (error) throw new Error(error);
        avatarUrl = url;
      }

      const payload = {
        name: testimonialForm.name,
        location: testimonialForm.location,
        quote: testimonialForm.quote,
        rating: Number(testimonialForm.rating),
        image_url: avatarUrl,
      };

      if (editingTestimonial) {
        const { error } = await supabase.from('testimonials').update(payload).eq('id', editingTestimonial.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('testimonials').insert([payload]);
        if (error) throw error;
      }

      setEditingTestimonial(null);
      setTestimonialForm({ name: '', location: '', quote: '', rating: 5, image_url: '' });
      setTestimonialFile(null);
      refreshData();
      if (addToast) addToast('Testimonial saved.', 'success');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteTestimonial = async (id) => {
    if (!window.confirm('Delete review?')) return;
    try {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw error;
      refreshData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // FAQS ACTIONS
  const saveFaq = async (e) => {
    e.preventDefault();
    try {
      if (editingFaq) {
        const { error } = await supabase.from('faqs').update(faqForm).eq('id', editingFaq.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('faqs').insert([faqForm]);
        if (error) throw error;
      }
      setEditingFaq(null);
      setFaqForm({ question: '', answer: '', category: 'General', sort_order: 0 });
      refreshData();
      if (addToast) addToast('FAQ saved.', 'success');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteFaq = async (id) => {
    if (!window.confirm('Delete FAQ?')) return;
    try {
      const { error } = await supabase.from('faqs').delete().eq('id', id);
      if (error) throw error;
      refreshData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // Filter Leads
  const filteredLeads = leads.filter((l) => {
    const matchesStatus = leadStatusFilter === 'all' || l.status.toLowerCase() === leadStatusFilter.toLowerCase();
    const matchesSearch =
      l.property_address.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
      (l.phone && l.phone.includes(leadSearch));
    return matchesStatus && matchesSearch;
  });

  // Auth Loading View
  if (authLoading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p style={{ fontWeight: '700' }}>Authenticating Admin Portal...</p>
      </div>
    );
  }

  // 1. LOGIN SCREEN IF NOT AUTHENTICATED
  if (!session) {
    return (
      <div className="section" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }} id="admin-login-screen">
        <div className="card card-glass" style={{ maxWidth: '440px', width: '100%', padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div className="logo-icon" style={{ margin: '0 auto 1rem', width: '3.25rem', height: '3.25rem' }}>
              <Lock size={22} />
            </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Admin Portal Login</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Supabase Auth Secured Console
            </p>
          </div>

          {authError && (
            <div style={{ backgroundColor: 'var(--rose-bg)', color: 'var(--rose-danger)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', marginBottom: '1.25rem', fontWeight: '600' }}>
              {authError}
            </div>
          )}

          {authSuccess && (
            <div style={{ backgroundColor: 'var(--accent-cash-bg)', color: 'var(--accent-cash)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', marginBottom: '1.25rem', fontWeight: '600' }}>
              {authSuccess}
            </div>
          )}

          <form onSubmit={isRegistering ? handleRegister : handleLogin}>
            <div className="form-group">
              <label>Admin Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="admin@fasthomebuyer.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {isRegistering ? 'Register Admin User' : 'Sign In To Console'} <ChevronRight size={18} />
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
            <span
              style={{ color: 'var(--accent-cash)', cursor: 'pointer', fontWeight: '700' }}
              onClick={() => {
                setIsRegistering(!isRegistering);
                setAuthError('');
                setAuthSuccess('');
              }}
            >
              {isRegistering ? 'Existing admin? Sign In' : 'First time set up? Register Admin'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 2. DASHBOARD VIEW WHEN AUTHENTICATED
  return (
    <div className="admin-layout" id="admin-dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <div className="logo-icon" style={{ width: '1.75rem', height: '1.75rem' }}>
              <Lock size={12} />
            </div>
            <h3 style={{ color: 'white', fontSize: '1.25rem', fontWeight: '800' }}>Admin Console</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Fast Buyer Control Panel</p>
        </div>

        <nav className="admin-sidebar-nav">
          <button className={`admin-sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <BarChart3 size={18} /> Dashboard Overview
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'leads' ? 'active' : ''}`} onClick={() => setActiveTab('leads')}>
            <FileText size={18} /> Offer Leads ({leads.length})
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'properties' ? 'active' : ''}`} onClick={() => setActiveTab('properties')}>
            <Building size={18} /> Featured Properties
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>
            <Sliders size={18} /> Categories
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'banners' ? 'active' : ''}`} onClick={() => setActiveTab('banners')}>
            <Image size={18} /> Hero & Banners
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
            <Settings size={18} /> Site Copy & SEO
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'social' ? 'active' : ''}`} onClick={() => setActiveTab('social')}>
            <Share2 size={18} /> Social Links
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'services' ? 'active' : ''}`} onClick={() => setActiveTab('services')}>
            <Briefcase size={18} /> Services
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'testimonials' ? 'active' : ''}`} onClick={() => setActiveTab('testimonials')}>
            <Users size={18} /> Testimonials
          </button>
          <button className={`admin-sidebar-btn ${activeTab === 'faqs' ? 'active' : ''}`} onClick={() => setActiveTab('faqs')}>
            <HelpCircle size={18} /> FAQs
          </button>
        </nav>

        <button className="admin-sidebar-btn" style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.25rem' }} onClick={handleLogout}>
          <LogOut size={18} /> Sign Out
        </button>
      </aside>

      {/* Main Panel Content */}
      <main className="admin-main">
        {/* TAB 0: DASHBOARD METRICS */}
        {activeTab === 'dashboard' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Platform Overview</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real-time statistics from Supabase Database</p>
              </div>
              <button className="btn btn-secondary" onClick={() => { fetchLeads(); refreshData(); }}>
                <RefreshCw size={16} /> Sync Live Data
              </button>
            </div>

            <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
              <div className="admin-stat-card">
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700' }}>Total Inquiries</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: '900', color: 'var(--accent-cash)' }}>{leads.length}</div>
                </div>
                <FileText size={32} style={{ color: 'var(--accent-cash)', opacity: 0.8 }} />
              </div>

              <div className="admin-stat-card">
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700' }}>Properties Showcase</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: '900', color: 'var(--blue-badge)' }}>{properties.length}</div>
                </div>
                <Building size={32} style={{ color: 'var(--blue-badge)', opacity: 0.8 }} />
              </div>

              <div className="admin-stat-card">
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700' }}>Published Reviews</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: '900', color: 'var(--amber-rating)' }}>{testimonials.length}</div>
                </div>
                <Star size={32} style={{ color: 'var(--amber-rating)', opacity: 0.8 }} />
              </div>

              <div className="admin-stat-card">
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700' }}>Active Banners</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: '900', color: 'var(--purple-badge)' }}>{banners.length}</div>
                </div>
                <Image size={32} style={{ color: 'var(--purple-badge)', opacity: 0.8 }} />
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Lead Inquiries</h3>
              {leads.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No lead submissions recorded yet.</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Address</th>
                        <th>Seller Name</th>
                        <th>Phone</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.slice(0, 5).map((l) => (
                        <tr key={l.id}>
                          <td>{new Date(l.created_at).toLocaleDateString()}</td>
                          <td style={{ fontWeight: '700' }}>{l.property_address}</td>
                          <td>{l.name}</td>
                          <td>{l.phone}</td>
                          <td><span className="badge badge-cash">{l.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: LEADS MANAGER */}
        {activeTab === 'leads' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2>Offer Lead Submissions</h2>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: '2.25rem', height: '2.5rem', fontSize: '0.875rem' }}
                    placeholder="Search address or name..."
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                  />
                </div>
                <select
                  className="form-control"
                  style={{ height: '2.5rem', fontSize: '0.875rem' }}
                  value={leadStatusFilter}
                  onChange={(e) => setLeadStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="offer made">Offer Made</option>
                  <option value="closed">Closed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="grid-2" style={{ alignItems: 'flex-start' }}>
              <div className="card" style={{ padding: '1rem' }}>
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Address</th>
                        <th>Name</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLeads.map((l) => (
                        <tr key={l.id} style={{ cursor: 'pointer', backgroundColor: selectedLead?.id === l.id ? '#f1f5f9' : '' }} onClick={() => openLeadDetails(l)}>
                          <td>{new Date(l.created_at).toLocaleDateString()}</td>
                          <td style={{ fontWeight: '700' }}>{l.property_address}</td>
                          <td>{l.name}</td>
                          <td><span className="badge badge-cash">{l.status}</span></td>
                          <td>
                            <div style={{ display: 'flex', gap: '0.35rem' }} onClick={(e) => e.stopPropagation()}>
                              <button className="action-btn edit" onClick={() => openLeadDetails(l)}><Eye size={16} /></button>
                              <button className="action-btn delete" onClick={() => deleteLead(l.id)}><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Lead Details Viewer */}
              {selectedLead ? (
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>Lead Information</h3>
                    <button className="action-btn" onClick={() => setSelectedLead(null)}><X size={18} /></button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
                    <div><strong>Address:</strong> <p style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)' }}>{selectedLead.property_address}</p></div>
                    <div><strong>Property Type:</strong> {selectedLead.property_type}</div>
                    <div className="grid-2">
                      <div><strong>Seller Name:</strong> {selectedLead.name}</div>
                      <div><strong>Phone:</strong> <a href={`tel:${selectedLead.phone}`}>{selectedLead.phone}</a></div>
                    </div>
                    <div className="grid-2">
                      <div><strong>Email:</strong> {selectedLead.email || 'N/A'}</div>
                      <div><strong>Asking Price:</strong> {selectedLead.asking_price || 'N/A'}</div>
                    </div>
                    <div className="grid-2">
                      <div><strong>Condition:</strong> {selectedLead.property_condition}</div>
                      <div><strong>Timeline:</strong> {selectedLead.timeline}</div>
                    </div>
                    {selectedLead.reason_for_selling && <div><strong>Reason:</strong> {selectedLead.reason_for_selling}</div>}

                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <div className="form-group">
                        <label>Update Status</label>
                        <select className="form-control" value={leadStatus} onChange={(e) => setLeadStatus(e.target.value)}>
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Offer Made">Offer Made</option>
                          <option value="Closed">Closed</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Internal Call Notes</label>
                        <textarea className="form-control" rows={3} value={leadNotes} onChange={(e) => setLeadNotes(e.target.value)} placeholder="Log offer details, call notes..." />
                      </div>
                      <button className="btn btn-primary" style={{ width: '100%' }} onClick={saveLeadUpdates}>
                        Save Lead Updates <Save size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card" style={{ textStyle: 'center', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Select a lead from the table to view full submission fields, update status, or write call notes.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: FEATURED PROPERTIES CRUD */}
        {activeTab === 'properties' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2>Featured Properties & Portfolio</h2>
              <button className="btn btn-primary" onClick={() => { setEditingProperty(null); setPropertyForm({ title: '', address: '', price: '', bedrooms: 3, bathrooms: 2, sqft: 1800, condition: 'Renovated', status: 'Recently Purchased', category_id: '', description: '', is_featured: true, image_url: '' }); }}>
                <Plus size={16} /> Add Property
              </button>
            </div>

            <div className="grid-2" style={{ alignItems: 'flex-start' }}>
              {/* Properties List */}
              <div className="card">
                <h3 style={{ marginBottom: '1rem' }}>Active Properties ({properties.length})</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {properties.map((p) => (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                      <div>
                        <strong style={{ fontSize: '0.95rem' }}>{p.title}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.address} | {p.price}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <button className="action-btn edit" onClick={() => { setEditingProperty(p); setPropertyForm(p); }}><Edit size={16} /></button>
                        <button className="action-btn delete" onClick={() => deleteProperty(p.id)}><Trash2 size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Form */}
              <div className="card">
                <h3 style={{ marginBottom: '1.25rem' }}>{editingProperty ? 'Edit Property' : 'Add New Property'}</h3>
                <form onSubmit={saveProperty}>
                  <div className="form-group">
                    <label>Title *</label>
                    <input type="text" className="form-control" value={propertyForm.title} onChange={(e) => setPropertyForm(p => ({ ...p, title: e.target.value }))} required />
                  </div>
                  <div className="form-group">
                    <label>Address *</label>
                    <input type="text" className="form-control" value={propertyForm.address} onChange={(e) => setPropertyForm(p => ({ ...p, address: e.target.value }))} required />
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label>Price Tag *</label>
                      <input type="text" className="form-control" placeholder="$350,000" value={propertyForm.price} onChange={(e) => setPropertyForm(p => ({ ...p, price: e.target.value }))} required />
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <select className="form-control" value={propertyForm.category_id} onChange={(e) => setPropertyForm(p => ({ ...p, category_id: e.target.value }))}>
                        <option value="">Select Category</option>
                        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid-3">
                    <div className="form-group"><label>Beds</label><input type="number" className="form-control" value={propertyForm.bedrooms} onChange={(e) => setPropertyForm(p => ({ ...p, bedrooms: e.target.value }))} /></div>
                    <div className="form-group"><label>Baths</label><input type="number" step="0.5" className="form-control" value={propertyForm.bathrooms} onChange={(e) => setPropertyForm(p => ({ ...p, bathrooms: e.target.value }))} /></div>
                    <div className="form-group"><label>Sqft</label><input type="number" className="form-control" value={propertyForm.sqft} onChange={(e) => setPropertyForm(p => ({ ...p, sqft: e.target.value }))} /></div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label>Status Badge</label>
                      <select className="form-control" value={propertyForm.status} onChange={(e) => setPropertyForm(p => ({ ...p, status: e.target.value }))}>
                        <option value="Recently Purchased">Recently Purchased</option>
                        <option value="Under Contract">Under Contract</option>
                        <option value="Sold">Sold</option>
                        <option value="Renovating">Renovating</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Condition</label>
                      <input type="text" className="form-control" value={propertyForm.condition} onChange={(e) => setPropertyForm(p => ({ ...p, condition: e.target.value }))} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea className="form-control" rows={3} value={propertyForm.description} onChange={(e) => setPropertyForm(p => ({ ...p, description: e.target.value }))} required />
                  </div>
                  <div className="form-group">
                    <label>Image File Upload (Supabase Storage)</label>
                    <input type="file" className="form-control" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) setPropertyFile(e.target.files[0]); }} />
                  </div>
                  <div className="form-group">
                    <label>Or Image Direct URL</label>
                    <input type="text" className="form-control" value={propertyForm.image_url} onChange={(e) => setPropertyForm(p => ({ ...p, image_url: e.target.value }))} />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={propertySaving}>
                    {propertySaving ? 'Saving...' : 'Save Property'} <Save size={16} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES CRUD */}
        {activeTab === 'categories' && (
          <div>
            <h2>Property Categories</h2>
            <div className="grid-2" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <div className="card">
                <h3>Existing Categories</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  {categories.map((c) => (
                    <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                      <div><strong>{c.name}</strong> <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({c.icon})</span></div>
                      <button className="action-btn delete" onClick={() => deleteCategory(c.id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3>Add Category</h3>
                <form onSubmit={saveCategory} style={{ marginTop: '1rem' }}>
                  <div className="form-group"><label>Category Name</label><input type="text" className="form-control" value={categoryForm.name} onChange={(e) => setCategoryForm(p => ({ ...p, name: e.target.value }))} required /></div>
                  <div className="form-group"><label>Lucide Icon Name</label><input type="text" className="form-control" placeholder="Home, Building, Wrench, etc." value={categoryForm.icon} onChange={(e) => setCategoryForm(p => ({ ...p, icon: e.target.value }))} /></div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Category <Plus size={16} /></button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: HERO & BANNERS CRUD */}
        {activeTab === 'banners' && (
          <div>
            <h2>Hero & Promo Banners</h2>
            <div className="grid-2" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <div className="card">
                <h3>Active Banners</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  {banners.map((b) => (
                    <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                      <div><strong>{b.title}</strong></div>
                      <button className="action-btn delete" onClick={() => deleteBanner(b.id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3>Add Banner</h3>
                <form onSubmit={saveBanner} style={{ marginTop: '1rem' }}>
                  <div className="form-group"><label>Title *</label><input type="text" className="form-control" value={bannerForm.title} onChange={(e) => setBannerForm(p => ({ ...p, title: e.target.value }))} required /></div>
                  <div className="form-group"><label>Subtitle</label><input type="text" className="form-control" value={bannerForm.subtitle} onChange={(e) => setBannerForm(p => ({ ...p, subtitle: e.target.value }))} /></div>
                  <div className="form-group"><label>Badge Text</label><input type="text" className="form-control" value={bannerForm.badge_text} onChange={(e) => setBannerForm(p => ({ ...p, badge_text: e.target.value }))} /></div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Banner <Plus size={16} /></button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SITE COPY & SEO MANAGER */}
        {activeTab === 'settings' && (
          <div>
            <h2>Site Settings & SEO Metadata</h2>
            <form onSubmit={saveAllSettings} className="card" style={{ marginTop: '1.5rem' }}>
              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Hero & Core Branding</h3>
              <div className="form-group"><label>Hero Main Headline</label><input type="text" className="form-control" value={localSettings.hero_title || ''} onChange={(e) => handleSettingChange('hero_title', e.target.value)} required /></div>
              <div className="form-group"><label>Hero Subtitle</label><textarea className="form-control" rows={2} value={localSettings.hero_subtitle || ''} onChange={(e) => handleSettingChange('hero_subtitle', e.target.value)} required /></div>
              <div className="form-group"><label>CTA Button Text</label><input type="text" className="form-control" value={localSettings.hero_cta_text || ''} onChange={(e) => handleSettingChange('hero_cta_text', e.target.value)} required /></div>

              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginTop: '1.5rem' }}>Contact Information</h3>
              <div className="grid-2">
                <div className="form-group"><label>Phone Number</label><input type="text" className="form-control" value={localSettings.company_phone || ''} onChange={(e) => handleSettingChange('company_phone', e.target.value)} required /></div>
                <div className="form-group"><label>Email Address</label><input type="email" className="form-control" value={localSettings.company_email || ''} onChange={(e) => handleSettingChange('company_email', e.target.value)} required /></div>
              </div>
              <div className="form-group"><label>Physical Address</label><input type="text" className="form-control" value={localSettings.company_address || ''} onChange={(e) => handleSettingChange('company_address', e.target.value)} required /></div>
              <div className="form-group"><label>Operating Hours</label><input type="text" className="form-control" value={localSettings.company_hours || ''} onChange={(e) => handleSettingChange('company_hours', e.target.value)} /></div>

              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginTop: '1.5rem' }}>SEO & Metadata Settings</h3>
              <div className="form-group"><label>SEO Title (Browser Tab)</label><input type="text" className="form-control" value={localSettings.seo_title || ''} onChange={(e) => handleSettingChange('seo_title', e.target.value)} required /></div>
              <div className="form-group"><label>SEO Meta Description</label><textarea className="form-control" rows={2} value={localSettings.seo_description || ''} onChange={(e) => handleSettingChange('seo_description', e.target.value)} required /></div>

              <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginTop: '1.5rem' }}>Website Media Images</h3>
              <div className="grid-2">
                <div className="form-group">
                  <label>Hero Background Image File Upload</label>
                  <input type="file" className="form-control" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) uploadSiteImage(e.target.files[0], 'hero_image_url'); }} />
                </div>
                <div className="form-group">
                  <label>About Section Image File Upload</label>
                  <input type="file" className="form-control" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) uploadSiteImage(e.target.files[0], 'about_image_url'); }} />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={settingsSaving}>
                {settingsSaving ? 'Saving...' : 'Save All Copy & SEO Settings'} <Save size={16} />
              </button>
            </form>
          </div>
        )}

        {/* TAB 6: SOCIAL LINKS */}
        {activeTab === 'social' && (
          <div>
            <h2>Social Media Links</h2>
            <div className="grid-2" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <div className="card">
                <h3>Active Social Channels</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  {socialLinks.map((s) => (
                    <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                      <div><strong>{s.platform}</strong>: <a href={s.url} target="_blank" rel="noreferrer" style={{ fontSize: '0.85rem' }}>{s.url}</a></div>
                      <button className="action-btn delete" onClick={() => deleteSocial(s.id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3>Add Social Channel</h3>
                <form onSubmit={saveSocial} style={{ marginTop: '1rem' }}>
                  <div className="form-group"><label>Platform</label><input type="text" className="form-control" value={socialForm.platform} onChange={(e) => setSocialForm(p => ({ ...p, platform: e.target.value }))} required /></div>
                  <div className="form-group"><label>URL Link</label><input type="url" className="form-control" value={socialForm.url} onChange={(e) => setSocialForm(p => ({ ...p, url: e.target.value }))} required /></div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Social Link <Plus size={16} /></button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: SERVICES */}
        {activeTab === 'services' && (
          <div>
            <h2>Services & Solutions</h2>
            <div className="grid-2" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <div className="card">
                <h3>Active Services</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  {services.map((svc) => (
                    <div key={svc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                      <div><strong>{svc.title}</strong></div>
                      <button className="action-btn delete" onClick={() => deleteService(svc.id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3>Add Service</h3>
                <form onSubmit={saveService} style={{ marginTop: '1rem' }}>
                  <div className="form-group"><label>Title *</label><input type="text" className="form-control" value={serviceForm.title} onChange={(e) => setServiceForm(p => ({ ...p, title: e.target.value }))} required /></div>
                  <div className="form-group"><label>Description *</label><textarea className="form-control" rows={3} value={serviceForm.description} onChange={(e) => setServiceForm(p => ({ ...p, description: e.target.value }))} required /></div>
                  <div className="form-group"><label>Lucide Icon Name</label><input type="text" className="form-control" placeholder="Home, AlertTriangle, Gift, Users, Wrench, etc." value={serviceForm.icon} onChange={(e) => setServiceForm(p => ({ ...p, icon: e.target.value }))} /></div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Service <Plus size={16} /></button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div>
            <h2>Client Reviews & Testimonials</h2>
            <div className="grid-2" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <div className="card">
                <h3>Active Reviews</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  {testimonials.map((t) => (
                    <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                      <div><strong>{t.name}</strong> ({t.rating} ★)</div>
                      <button className="action-btn delete" onClick={() => deleteTestimonial(t.id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3>Add Testimonial</h3>
                <form onSubmit={saveTestimonial} style={{ marginTop: '1rem' }}>
                  <div className="form-group"><label>Client Name *</label><input type="text" className="form-control" value={testimonialForm.name} onChange={(e) => setTestimonialForm(p => ({ ...p, name: e.target.value }))} required /></div>
                  <div className="form-group"><label>Location</label><input type="text" className="form-control" placeholder="Austin, TX" value={testimonialForm.location} onChange={(e) => setTestimonialForm(p => ({ ...p, location: e.target.value }))} /></div>
                  <div className="form-group"><label>Review Quote *</label><textarea className="form-control" rows={3} value={testimonialForm.quote} onChange={(e) => setTestimonialForm(p => ({ ...p, quote: e.target.value }))} required /></div>
                  <div className="form-group">
                    <label>Avatar File Upload</label>
                    <input type="file" className="form-control" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) setTestimonialFile(e.target.files[0]); }} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Testimonial <Plus size={16} /></button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: FAQS */}
        {activeTab === 'faqs' && (
          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="grid-2" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
              <div className="card">
                <h3>Active FAQs</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  {faqs.map((f) => (
                    <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                      <div><strong>{f.question}</strong></div>
                      <button className="action-btn delete" onClick={() => deleteFaq(f.id)}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3>Add FAQ</h3>
                <form onSubmit={saveFaq} style={{ marginTop: '1rem' }}>
                  <div className="form-group"><label>Question *</label><input type="text" className="form-control" value={faqForm.question} onChange={(e) => setFaqForm(p => ({ ...p, question: e.target.value }))} required /></div>
                  <div className="form-group"><label>Answer *</label><textarea className="form-control" rows={4} value={faqForm.answer} onChange={(e) => setFaqForm(p => ({ ...p, answer: e.target.value }))} required /></div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add FAQ <Plus size={16} /></button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
