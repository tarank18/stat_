# PAPERBLOOM.

> **"Make ordinary days a little more colourful."**

PAPERBLOOM is a dreamy, Korean-stationery-inspired product showcase and catalogue built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**. Rather than a traditional cart-and-checkout store, visitors browse curated stationery essentials, pick colour variants and quantities, and place orders directly via pre-filled **WhatsApp** messages.

---

## Features

- **Editorial Pastel Design System**: Soft lavender (`#EAE4F7` / `#DCD2F4`), pastel teal (`#BDE5DF`), light mint (`#DDF1EC`), soft pink (`#F5D9E7`), and deep lavender (`#51466D`) paired with **Playfair Display** and **DM Sans**.
- **Interactive Product Catalogue**: Category filtering (`All`, `Notebooks`, `Pens`, `Planners`, `Accessories`) plus mood-based collection jumps (`The Study Edit`, `Journal & Plan`, `Desk Aesthetics`).
- **Product Detail Modal**: Multi-image gallery previews, colour/edition swatches, specifications, quantity stepper, related products, and live WhatsApp subtotal link.
- **Dynamic WhatsApp Ordering**: Central configuration in `src/config/whatsapp.ts` generating `https://wa.me/PHONE_NUMBER?text=...` URLs with `encodeURIComponent()`.
- **No Unnecessary Backend**: Pure static frontend output in `dist/` ready for instant edge deployment.

---

## Project Structure

```text
├── index.html                  # Fonts, SVG favicon, OpenGraph metadata
├── vercel.json                 # Vercel static SPA rewrites
├── vite.config.ts              # Vite + Tailwind CSS v4 + asset copy plugin
└── src/
    ├── assets/images/          # Curated stationery studio & lifestyle photos
    ├── config/
    │   └── whatsapp.ts         # Central WhatsApp number & message builder
    ├── data/
    │   └── products.ts         # Stationery catalogue, specs, variants & moods
    ├── components/
    │   ├── AnnouncementBar.tsx
    │   ├── BotanicalMotifs.tsx # Custom floral doodles, studio art & image fallbacks
    │   ├── BrandIntroSection.tsx
    │   ├── BrandStorySection.tsx
    │   ├── ContactFooter.tsx
    │   ├── FeaturedCollections.tsx
    │   ├── FloatingWhatsApp.tsx
    │   ├── HeroSection.tsx
    │   ├── InstagramGallery.tsx
    │   ├── LifestyleSection.tsx
    │   ├── Navbar.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductCatalogue.tsx
    │   └── ProductDetailModal.tsx
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

---

## Customising WhatsApp Business Number

Update `phoneNumber` in `src/config/whatsapp.ts` (international format without `+` or spaces):

```ts
export const WHATSAPP_CONFIG = {
  phoneNumber: '919876543210',
  ...
};
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local Vite dev server
npm run dev

# 3. Type-check and build production bundle
npm run lint
npm run build
```

---

## Deploying to GitHub & Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial PAPERBLOOM stationery showcase"
git branch -M main
git remote add origin https://github.com/<your-username>/paperbloom-stationery.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Log in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your `paperbloom-stationery` GitHub repository.
3. Confirm the build settings (Vercel auto-detects Vite):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Every subsequent push to `main` automatically deploys a fresh preview and production build.
