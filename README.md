# Doomsblocker Website

Business hub, flagship Android app showcase, and dedicated ad-campaign landing pages for **Doomsblocker**, built with **React + Vite + Tailwind CSS** using the Stitch-generated **Doomsblocker Digital Wellness** design system.

## Quick Customization (`src/config/site.ts`)
Open `src/config/site.ts` to update:
- `googlePlayBaseUrl`: Your live Google Play Store app URL
- `supportEmail` & `businessEmail`: Your contact emails
- `analytics`: Optional Meta Pixel / Google Tag IDs

## Routes Included
- `/` — Main Business Hub & Doomsblocker Homepage
- `/campaigns/reels-blocker` — Ad Campaign Landing Page (Reels & Shorts Blocker)
- `/campaigns/study-focus` — Ad Campaign Landing Page (Study & Deep Work Shield)
- `/apps` — Doomsblocker Labs (Upcoming Apps & Roadmap)
- `/privacy` — Privacy Policy (Google Play & Ad compliant)
- `/terms` — Terms of Service
- `/support` — Contact & Support + FAQ

## Local Development
```bash
npm install
npm run dev
```

## Deploy Free ($0/month) on Cloudflare Pages

### Option A: GitHub Auto-Deploy (Recommended)
1. Push this folder to a free GitHub repository.
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and use these build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. You get a free `*.pages.dev` URL with global CDN and HTTPS.

### Option B: Direct CLI Deploy (No GitHub needed)
```bash
npm run build
npx wrangler pages deploy dist --project-name=doomsblocker
```
