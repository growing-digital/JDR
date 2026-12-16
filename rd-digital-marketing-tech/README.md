# RD Digital Marketing Tech — React Website

A complete responsive React + Vite website with:
- Animated intro/loading screen
- Scroll-controlled hero image sequence using the supplied 300 frames
- Digital Marketing, Website Development, App Development and AI Chatbots services
- About, process, CTA and contact sections
- Responsive mobile navigation
- Framer Motion reveal animations

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
npm run preview
```

## Before publishing

1. Replace `YOUR_EMAIL@example.com` in `src/App.jsx` with your real business email.
2. Replace the contact location text with your real city/address.
3. Add your real Instagram, Facebook and LinkedIn URLs if you want social links in the footer.
4. Review all service descriptions and company claims before publishing.

## Image sequence

The original 300 JPG frames supplied for this project have been converted to WebP and placed in `public/frames/` to reduce page weight. Keep filenames as `frame-001.webp` through `frame-300.webp`.

The hero section uses a sticky canvas. Scrolling down advances the sequence; scrolling up reverses it.