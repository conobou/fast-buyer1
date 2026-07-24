-- ==========================================
-- FAST BUYER PRO - COMPLETE SUPABASE SCHEMA
-- Project URL: https://rvmrfcnsdwlpelrgnaqz.supabase.co
-- ==========================================

-- 1. EXTENSIONS & SETUP
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. SITE SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.site_settings (
    key text PRIMARY KEY,
    value text NOT NULL,
    category text DEFAULT 'general',
    description text,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. LEADS / CONTACT INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.leads (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    name text NOT NULL,
    phone text NOT NULL,
    email text,
    property_address text NOT NULL,
    property_type text DEFAULT 'Single Family Home',
    property_condition text DEFAULT 'Good',
    asking_price text,
    estimated_value text,
    timeline text DEFAULT 'As soon as possible',
    reason_for_selling text,
    status text DEFAULT 'New' NOT NULL, -- 'New', 'Contacted', 'Offer Made', 'Closed', 'Rejected'
    notes text
);

-- 4. CATEGORIES TABLE (For Properties & Solutions)
CREATE TABLE IF NOT EXISTS public.categories (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    name text NOT NULL,
    slug text UNIQUE NOT NULL,
    description text,
    icon text DEFAULT 'Home',
    sort_order integer DEFAULT 0 NOT NULL
);

-- 5. FEATURED PROPERTIES / PRODUCTS PORTFOLIO TABLE
CREATE TABLE IF NOT EXISTS public.properties (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    title text NOT NULL,
    slug text,
    address text NOT NULL,
    price text NOT NULL,
    bedrooms integer DEFAULT 3,
    bathrooms numeric(3,1) DEFAULT 2.0,
    sqft integer DEFAULT 1800,
    image_url text,
    gallery text[], -- Array of image URLs
    condition text DEFAULT 'Renovated',
    status text DEFAULT 'Recently Purchased' NOT NULL, -- 'Recently Purchased', 'Under Contract', 'Sold', 'Renovating'
    description text NOT NULL,
    is_featured boolean DEFAULT true NOT NULL,
    category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL
);

-- 6. HOMEPAGE BANNERS TABLE
CREATE TABLE IF NOT EXISTS public.banners (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    title text NOT NULL,
    subtitle text,
    badge_text text,
    cta_text text DEFAULT 'Get Cash Offer',
    cta_link text DEFAULT '#/contact',
    image_url text,
    is_active boolean DEFAULT true NOT NULL,
    sort_order integer DEFAULT 0 NOT NULL
);

-- 7. SERVICES / SOLUTIONS TABLE
CREATE TABLE IF NOT EXISTS public.services (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    title text NOT NULL,
    description text NOT NULL,
    icon text DEFAULT 'Home' NOT NULL,
    sort_order integer DEFAULT 0 NOT NULL
);

-- 8. TESTIMONIALS TABLE
CREATE TABLE IF NOT EXISTS public.testimonials (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    name text NOT NULL,
    location text,
    quote text NOT NULL,
    rating integer DEFAULT 5 NOT NULL,
    image_url text
);

-- 9. FREQUENTLY ASKED QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS public.faqs (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    question text NOT NULL,
    answer text NOT NULL,
    category text DEFAULT 'General',
    sort_order integer DEFAULT 0 NOT NULL
);

-- 10. SOCIAL MEDIA LINKS TABLE
CREATE TABLE IF NOT EXISTS public.social_links (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    platform text NOT NULL, -- 'Facebook', 'Twitter', 'Instagram', 'LinkedIn', 'YouTube'
    url text NOT NULL,
    icon text DEFAULT 'Share2',
    is_active boolean DEFAULT true NOT NULL
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- Drop any prior policies to prevent conflicts
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin write site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Public insert leads" ON public.leads;
DROP POLICY IF EXISTS "Admin all leads" ON public.leads;
DROP POLICY IF EXISTS "Public read categories" ON public.categories;
DROP POLICY IF EXISTS "Admin write categories" ON public.categories;
DROP POLICY IF EXISTS "Public read properties" ON public.properties;
DROP POLICY IF EXISTS "Admin write properties" ON public.properties;
DROP POLICY IF EXISTS "Public read banners" ON public.banners;
DROP POLICY IF EXISTS "Admin write banners" ON public.banners;
DROP POLICY IF EXISTS "Public read services" ON public.services;
DROP POLICY IF EXISTS "Admin write services" ON public.services;
DROP POLICY IF EXISTS "Public read testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin write testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public read faqs" ON public.faqs;
DROP POLICY IF EXISTS "Admin write faqs" ON public.faqs;
DROP POLICY IF EXISTS "Public read social_links" ON public.social_links;
DROP POLICY IF EXISTS "Admin write social_links" ON public.social_links;

-- Policies for public reading and admin authenticated modifications
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT TO public USING (true);
CREATE POLICY "Admin write site_settings" ON public.site_settings FOR ALL TO authenticated USING (true);

CREATE POLICY "Public insert leads" ON public.leads FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Admin all leads" ON public.leads FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read categories" ON public.categories FOR SELECT TO public USING (true);
CREATE POLICY "Admin write categories" ON public.categories FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read properties" ON public.properties FOR SELECT TO public USING (true);
CREATE POLICY "Admin write properties" ON public.properties FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read banners" ON public.banners FOR SELECT TO public USING (true);
CREATE POLICY "Admin write banners" ON public.banners FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read services" ON public.services FOR SELECT TO public USING (true);
CREATE POLICY "Admin write services" ON public.services FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT TO public USING (true);
CREATE POLICY "Admin write testimonials" ON public.testimonials FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read faqs" ON public.faqs FOR SELECT TO public USING (true);
CREATE POLICY "Admin write faqs" ON public.faqs FOR ALL TO authenticated USING (true);

CREATE POLICY "Public read social_links" ON public.social_links FOR SELECT TO public USING (true);
CREATE POLICY "Admin write social_links" ON public.social_links FOR ALL TO authenticated USING (true);

-- ==========================================
-- STORAGE BUCKETS SETUP
-- ==========================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('website_assets', 'website_assets', true) 
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public Storage Select" ON storage.objects;
DROP POLICY IF EXISTS "Admin Storage Insert" ON storage.objects;
DROP POLICY IF EXISTS "Admin Storage Delete" ON storage.objects;

CREATE POLICY "Public Storage Select" ON storage.objects FOR SELECT TO public USING (bucket_id = 'website_assets');
CREATE POLICY "Admin Storage Insert" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'website_assets');
CREATE POLICY "Admin Storage Delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'website_assets');

-- ==========================================
-- INITIAL SEED DATA
-- ==========================================

-- Seed Site Settings
INSERT INTO public.site_settings (key, value, category, description) VALUES
('hero_title', 'Sell Your House Fast For Cash in Any Condition', 'hero', 'Main headline on homepage'),
('hero_subtitle', 'Skip real estate agents, costly repairs, open houses, and closing fees. Get a fair, binding cash offer within 24 hours and close on your schedule.', 'hero', 'Hero section subtitle'),
('hero_cta_text', 'Get My Cash Offer Now', 'hero', 'Main CTA button text'),
('company_phone', '(800) 555-0199', 'contact', 'Primary phone number'),
('company_email', 'offers@fasthomebuyer.com', 'contact', 'Primary email address'),
('company_address', '100 Premium Realty Boulevard, Suite 400, Austin, TX 78701', 'contact', 'Office location address'),
('company_hours', 'Monday – Saturday: 8:00 AM – 8:00 PM EST', 'contact', 'Working hours'),
('about_title', 'We Are Nationwide Trusted Home Buyers Dedicated To Transparent Real Estate Solutions', 'about', 'About section main title'),
('about_content', 'At Fast Buyer, we believe selling a house should be simple, transparent, and completely stress-free. We eliminate middleman fees, real estate agent commissions, and traditional bank delays by purchasing properties directly for cash.\n\nWhether you are dealing with foreclosure, probate, inherited estate, heavy repair costs, or problematic tenants, our expert team works around your timeline to deliver a seamless closing experience.', 'about', 'About page content'),
('services_title', 'Comprehensive Real Estate Buying Solutions', 'services', 'Services section headline'),
('services_subtitle', 'No matter your property condition or life situation, we provide customized cash offers with zero hassle.', 'services', 'Services subtitle'),
('testimonials_title', 'What Real Homeowners Say About Fast Buyer', 'testimonials', 'Testimonials title'),
('testimonials_subtitle', 'Join hundreds of satisfied sellers who received fair cash offers and closed in days.', 'testimonials', 'Testimonials subtitle'),
('faq_title', 'Frequently Asked Questions', 'faq', 'FAQ section title'),
('faq_subtitle', 'Everything you need to know about our instant cash offer process.', 'faq', 'FAQ subtitle'),
('seo_title', 'Fast Buyer | Premium Cash Home Buyer & Real Estate Acquisition Platform', 'seo', 'Page HTML browser title'),
('seo_description', 'Get an instant fair cash offer for your home. We buy houses in any condition nationwide with no realtor fees, no repairs, and no closing costs.', 'seo', 'Meta description tag'),
('hero_image_url', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80', 'media', 'Hero background image URL'),
('about_image_url', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80', 'media', 'About section image URL')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- Seed Categories
INSERT INTO public.categories (name, slug, description, icon, sort_order) VALUES
('Single Family Homes', 'single-family', 'Stand-alone residential houses in suburban or urban neighborhoods.', 'Home', 1),
('Multi-Family & Units', 'multi-family', 'Duplexes, triplexes, and apartment buildings.', 'Building', 2),
('Fixer-Uppers & Distressed', 'distressed', 'Properties needing major cosmetic or structural repairs.', 'Wrench', 3),
('Inherited & Probate', 'probate', 'Properties passing through estate administration or inheritance.', 'Award', 4),
('Rental & Commercial', 'commercial', 'Occupied rentals, multi-unit complexes, and commercial plots.', 'Briefcase', 5)
ON CONFLICT (slug) DO NOTHING;

-- Seed Featured Properties / Products
INSERT INTO public.properties (title, slug, address, price, bedrooms, bathrooms, sqft, image_url, condition, status, description, is_featured) VALUES
('Modernized Suburban Haven', 'modernized-suburban-haven', '4821 Oakridge Drive, Austin, TX', '$385,000', 4, 2.5, 2450, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', 'Fully Renovated', 'Recently Purchased', 'Purchased in 100% as-is condition from an out-of-state landlord. Closed in 8 days with zero repair costs for the seller.', true),
('Craftsman Family Home', 'craftsman-family-home', '1209 Cedar Boulevard, Round Rock, TX', '$310,000', 3, 2.0, 1920, 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80', 'Good Condition', 'Sold', 'Bought directly from a seller relocating for work. Cash transferred at title closing within 7 business days.', true),
('Lakeview Estate Residence', 'lakeview-estate-residence', '7402 Highland Park Way, Georgetown, TX', '$525,000', 4, 3.0, 3100, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', 'Needs Cosmetic Repairs', 'Under Contract', 'Estate sale property acquired during probate. Handled all legal paperwork and cleared unwanted items for the family.', true),
('Urban Duplex Investment', 'urban-duplex-investment', '318 East 12th Street, Austin, TX', '$440,000', 4, 2.0, 2200, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', 'As-Is Condition', 'Recently Purchased', 'Tenant-occupied property bought cash. Seller avoided tenant eviction fees and long listing delays.', true)
ON CONFLICT DO NOTHING;

-- Seed Banners
INSERT INTO public.banners (title, subtitle, badge_text, cta_text, cta_link, image_url, is_active, sort_order) VALUES
('Get Up To 100% Market Value Cash Offer Today', 'No open houses. No Realtor 6% fee. Close on your exact chosen calendar date.', '⚡ Express Cash Sale', 'Calculate My Offer', '#/estimator', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80', true, 1),
('Facing Foreclosure or Inheritance?', 'We specialize in quick probate legal guidance and fast bank resolution.', '🛡️ Guaranteed Resolution', 'Schedule Consultation', '#/contact', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', true, 2)
ON CONFLICT DO NOTHING;

-- Seed Services
INSERT INTO public.services (title, description, icon, sort_order) VALUES
('Avoid Foreclosure', 'Stop impending bank foreclosure proceedings or sheriff auctions. We provide urgent cash solutions to clear mortgages and preserve seller credit.', 'AlertTriangle', 1),
('Probate & Inherited Estate', 'Managing inherited real estate can be emotional and expensive. We purchase probate homes cash and handle all leftover junk removal.', 'Gift', 2),
('Tired Landlord & Bad Tenants', 'Frustrated by non-paying tenants, property damage, or lease disputes? We buy occupied rental properties direct without eviction stress.', 'Users', 3),
('Major Repairs & Fire Damage', 'No need to spend thousands fixing roofs, foundations, or cosmetic issues. We buy properties 100% in as-is condition.', 'Wrench', 4),
('Rapid Job Relocation', 'Relocating for a career move or life change? Skip the 90-day real estate listing cycle and secure cash in as little as 7 days.', 'Compass', 5),
('Divorce Asset Settlement', 'A quick, guaranteed cash property sale simplifies asset division during divorce negotiations without ongoing maintenance costs.', 'HeartOff', 6)
ON CONFLICT DO NOTHING;

-- Seed Testimonials
INSERT INTO public.testimonials (name, location, quote, rating, image_url) VALUES
('Marcus & Elena Vance', 'Austin, TX', 'Fast Buyer gave us a cash offer within 18 hours of filling out the form. We closed in 8 days and did not have to clean or repair a single room!', 5, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'),
('Robert Sterling', 'Round Rock, TX', 'I inherited my uncle property that needed over $50k in foundation and roof work. Fast Buyer paid cash and took care of all the trash left inside.', 5, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'),
('Jennifer Lawson', 'Georgetown, TX', 'As a landlord tired of late rent and property damage, selling directly to Fast Buyer was the best financial decision I made this year. Smooth and professional!', 5, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80')
ON CONFLICT DO NOTHING;

-- Seed FAQs
INSERT INTO public.faqs (question, answer, category, sort_order) VALUES
('How does the Fast Buyer cash purchase process work?', 'It is simple and straightforward: 1. Submit your property address online or by phone. 2. We analyze local market comparables and inspect property details. 3. We deliver a written, binding cash offer. 4. Upon acceptance, we close at a licensed local title company on the exact date you choose!', 'Process', 1),
('Are there any hidden fees, commissions, or closing costs?', 'Zero! Unlike traditional real estate agents who charge a 6% commission plus closing fees, Fast Buyer charges $0 in fees and pays 100% of standard title and escrow closing costs.', 'Pricing', 2),
('Do I need to repair, clean, or renovate the property before selling?', 'Not at all. We purchase properties in 100% "as-is" condition. You can leave behind old furniture, appliances, or unwanted items, and our team will handle cleanout.', 'Property Condition', 3),
('How fast can we complete closing and receive cash?', 'We can close in as few as 7 business days once title work is verified. If you need more time to pack or find a new home, we can set the closing date 30 to 60 days out.', 'Timeline', 4),
('Is there any obligation when requesting a cash offer?', 'None whatsoever. Requesting an offer is 100% free and completely risk-free. You are free to evaluate our offer with no pressure.', 'General', 5)
ON CONFLICT DO NOTHING;

-- Seed Social Links
INSERT INTO public.social_links (platform, url, icon, is_active) VALUES
('Facebook', 'https://facebook.com/fastbuyer', 'Facebook', true),
('Twitter', 'https://twitter.com/fastbuyer', 'Twitter', true),
('Instagram', 'https://instagram.com/fastbuyer', 'Instagram', true),
('LinkedIn', 'https://linkedin.com/company/fastbuyer', 'Linkedin', true)
ON CONFLICT DO NOTHING;
