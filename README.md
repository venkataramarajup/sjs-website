# SJS Shakti — Sri Jagadambika Charitable Trust (R) Static Website

A clean, fully responsive Angular 18 static website built around the official SJS Shakti brochure, spice labels, and brand color palette.

## Quick Start (Run Locally)

1. Make sure **Node.js (v18+ or v20+)** is installed.
2. Open a terminal inside the `sjs-shakti-website` folder and run:

```bash
npm install
npm start
```

3. Your browser will open at `http://localhost:4200`.

## Updating Content, Prices, or Contact Info

All text, phone numbers, email, address, mission pillars, and product details live in one file:
`src/app/data/site-data.ts`

## Building Static Files for GoDaddy / Hosting

Run:

```bash
npm run build
```

This generates static HTML/CSS/JS files inside:
`dist/sjs-shakti-website/browser/`

Upload the contents of `dist/sjs-shakti-website/browser/` to your GoDaddy hosting `public_html/` folder (or Netlify / Vercel / GitHub Pages) once your domain is purchased. Because the router uses hash URLs (`/#/home`, `/#/products`), page refreshes work automatically on any static host without extra `.htaccess` rules.
