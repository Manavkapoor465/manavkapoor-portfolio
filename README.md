# manavkapoor.in — Personal Portfolio

Premium portfolio website for **Manav Kapoor**, Operations & Projects Executive.

## Tech Stack
- **Next.js 14** — React framework with App Router
- **TypeScript** — Type-safe code
- **Tailwind CSS** — Utility-first styling
- **DM Serif Display + DM Sans** — Premium Google Fonts

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## Deploy to Vercel (FREE)

### Method 1 — GitHub + Vercel (Recommended)
1. Push this folder to a GitHub repository
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Click **Deploy** — Vercel auto-detects Next.js
5. Go to Project Settings → Domains → Add `manavkapoor.in`
6. Update your domain DNS: Add CNAME record pointing to `cname.vercel-dns.com`

### Method 2 — Vercel CLI
```bash
npm install -g vercel
vercel
# Follow prompts — select Next.js, deploy
vercel --prod
```

## Customisation Guide

### Update Your Details
- **Hero**: `src/app/components/Hero.tsx`
- **About**: `src/app/components/About.tsx`
- **Skills**: `src/app/components/Skills.tsx`
- **Experience**: `src/app/components/Experience.tsx`
- **Certifications**: `src/app/components/Certifications.tsx` ← Add your real certs here
- **Contact**: `src/app/components/Contact.tsx`

### Add Resume PDF
Place your resume as `public/resume.pdf` — the "Download Resume" button links to it automatically.

### Change Colors
Edit `--accent` and `--gold` variables in `src/app/globals.css`

## Domain Setup (manavkapoor.in)
1. Buy domain from GoDaddy / Namecheap / Google Domains
2. In Vercel: Settings → Domains → Add `manavkapoor.in`
3. Add DNS records as shown by Vercel

---
Built with ❤️ | manavk894@gmail.com
