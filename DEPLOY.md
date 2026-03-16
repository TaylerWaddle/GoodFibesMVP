# GoodFibes MVP — Deployment Guide

## Local Development

```bash
# Install dependencies
npm install

# Copy env vars
cp .env.example .env.local
# Fill in your Supabase and Stripe keys

# Start dev server
npm run dev
# → http://localhost:3000
```

---

## Supabase Setup (5 min)

1. Go to [supabase.com](https://supabase.com) → New Project
2. Copy `Project URL` and `anon/public` key into `.env.local`
3. Enable **Google OAuth** under Authentication → Providers (optional)
4. That's it — auth works out of the box with the `@supabase/supabase-js` client

---

## Stripe Setup (10 min)

1. Go to [stripe.com](https://stripe.com) → Dashboard
2. Copy your **Publishable Key** and **Secret Key** into `.env.local`
3. Create Products for each formula:
   - GoodFibes Original → $54.99 (one-time), $46.74/mo (subscription)
   - Focus Blend → $59.99
   - Calm Blend → $57.99
   - Gut + Energy Mix → $62.99
4. Copy each **Price ID** (`price_xxx`) into `lib/products.ts` → `priceId` fields
5. For webhooks (subscription management), create a webhook at:
   `https://yourdomain.com/api/stripe-webhook`
   → Listen for: `checkout.session.completed`, `customer.subscription.updated`

---

## Vercel Deployment (3 min)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# Settings → Environment Variables → add all from .env.example
```

Or connect your GitHub repo directly at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js.

**Important:** Set `NEXT_PUBLIC_SITE_URL` to your production domain.

---

## Adding a New Brand (The Investor Story)

This codebase is structured for rapid multi-brand deployment:

1. **New brand = new Next.js project** — fork this repo, change:
   - `tailwind.config.ts` → update `brand` / `gold` color palette
   - `lib/products.ts` → swap in new products
   - `lib/blog.ts` → swap in new articles
   - `app/layout.tsx` → update metadata (title, description, OG tags)
   - `components/layout/Navbar.tsx` → update logo/brand name

2. **New Vercel project** — deploy under new domain

3. **New Supabase project** — user auth isolated per brand

4. **New Stripe account or products** — revenue separated per brand

**Time to launch a new brand:** ~2–4 hours.
**Time to launch a new product:** ~15 minutes (add entry to `lib/products.ts`).

---

## Project Structure

```
goodfibes-mvp/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── page.tsx                # Home page
│   ├── not-found.tsx           # 404
│   ├── globals.css             # Tailwind + custom CSS
│   ├── api/
│   │   └── checkout/route.ts   # Stripe checkout API
│   ├── products/
│   │   ├── page.tsx            # Products listing
│   │   └── [slug]/page.tsx     # Product detail
│   ├── about/page.tsx
│   ├── science/page.tsx
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx     # Blog post
│   ├── contact/page.tsx
│   └── login/page.tsx          # Supabase auth
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── products/
│       ├── ProductCard.tsx
│       └── AddToCart.tsx       # Stripe checkout trigger
├── lib/
│   ├── products.ts             # Product data + types
│   ├── blog.ts                 # Blog post data + types
│   ├── supabase.ts             # Supabase client
│   ├── stripe.ts               # Stripe server client
│   └── utils.ts                # cn(), formatPrice(), formatDate()
├── tailwind.config.ts          # Brand colors + typography
├── vercel.json
└── .env.example
```
