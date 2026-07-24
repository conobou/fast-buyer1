# Fast Buyer Pro - Direct Cash Home Buyer & Real Estate Acquisition Platform

A high-converting, full-stack real estate acquisition platform and content management system built with **Vite**, **React**, **Vanilla CSS Design System**, and **Supabase Backend** (Auth, Database, Storage, RLS).

---

## 🌟 Key Features

### 🚀 Front-End & User Experience
- **Hero & Cash Offer Wizard**: 2-step interactive lead capture form for instant cash offer requests.
- **Instant Cash Offer Estimator Widget**: Interactive valuation calculator that estimates cash payouts dynamically based on property type, square footage, and condition.
- **Featured Properties & Portfolio Catalog**: Category-filterable property showcase complete with specs (beds, baths, sqft), badges, price tags, and detailed modal previews.
- **Dynamic Banners & Promos**: Admin-manageable announcement banners.
- **Service & Solution Matrix**: Comprehensive scenarios showcase (Avoid Foreclosure, Probate, Distressed, Landlord, Divorce, Relocation).
- **Comparison Table**: Direct side-by-side comparison between Fast Buyer Cash Purchase vs. Realtor Listing.
- **Client Testimonials**: Customer review cards with star ratings and avatar images.
- **Searchable FAQ Accordion**: Expandable Q&A accordion.
- **Dynamic SEO Metadata**: Automatic injection of page titles and meta descriptions from Supabase settings.

### 🛡️ Administrative Console (`/#/admin`)
- **Secure Supabase Authentication**: Email/password admin authentication with persistent session state.
- **Dashboard Metrics**: Real-time stats on total offer inquiries, published properties, reviews, and active banners.
- **Leads Manager**: Filter inquiries by status (`New`, `Contacted`, `Offer Made`, `Closed`, `Rejected`), search by address or seller name, view lead details, update notes, and delete records.
- **Properties & Products Manager**: Full CRUD for portfolio properties including title, address, price, specs, status badge, category, description, and direct image uploads to Supabase Storage.
- **Categories Manager**: Full CRUD for real estate property categories.
- **Hero & Banners Manager**: Full CRUD for promo banners.
- **Site Settings & SEO Manager**: Real-time content editing for headlines, subtitles, phone, email, address, operating hours, SEO title, SEO meta description, hero background image, and about section image.
- **Social Links Manager**: Full CRUD for social media links (Facebook, Twitter, Instagram, LinkedIn).
- **Services Manager**: Full CRUD for services with dynamic Lucide icon selection.
- **Testimonials Manager**: Full CRUD for client reviews with avatar uploads.
- **FAQs Manager**: Full CRUD for frequently asked questions.

---

## 🔑 Supabase Credentials & Environment Configuration

The application is pre-configured to connect to your live Supabase project.

### `.env` File Setup
The project contains `.env` and `.env.example` pre-populated as follows:

```env
VITE_SUPABASE_URL=https://rvmrfcnsdwlpelrgnaqz.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_r-GToaDPNfytsdDnyja-hQ_OrDyiL2P
```

---

## 🗄️ Database & Storage Setup Instructions

1. Log into your [Supabase Dashboard](https://supabase.com/).
2. Select your project: **`https://rvmrfcnsdwlpelrgnaqz.supabase.co`**.
3. Go to **SQL Editor** -> **New Query**.
4. Open the `supabase_schema.sql` file included in this project, copy its entire contents, paste into the query window, and click **Run**.
   * *This creates all tables (`site_settings`, `leads`, `properties`, `categories`, `banners`, `services`, `testimonials`, `faqs`, `social_links`), sets Row Level Security (RLS) policies, initializes the `website_assets` storage bucket, and inserts initial seed data.*

---

## 💻 Local Development & Deployment

### Run Locally
```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev
```
Open `http://localhost:5173/` in your browser.

### Access Admin Panel
Navigate to `http://localhost:5173/#/admin`. Click **"First time set up? Register Admin"** to register your initial admin user credentials.

### Build for Production
```bash
npm run build
```
This produces a minified production bundle in the `dist/` directory ready for deployment on **Vercel**, **Netlify**, or **GitHub Pages**.

---

## ☁️ Deploying to Vercel

1. Push this project repository to **GitHub**.
2. Log into [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Add the Environment Variables:
   - `VITE_SUPABASE_URL` = `https://rvmrfcnsdwlpelrgnaqz.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `sb_publishable_r-GToaDPNfytsdDnyja-hQ_OrDyiL2P`
5. Click **Deploy**. Your site will be live instantly!
