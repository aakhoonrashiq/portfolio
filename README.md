# Rashiq Ashfaq — Personal Portfolio

A modern, dark-themed, responsive personal portfolio website for **Rashiq Ashfaq** (Data Scientist | AI/ML Engineer), built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Recharts**.

## Features

- **Hero Section** with animated neural network canvas visualization, floating technology badges, and direct links to LinkedIn, email, and downloadable resume.
- **About Section** highlighting core expertise areas and verified resume snapshot statistics.
- **Interactive Experience Timeline** with expandable cards covering AI IOT Geeks, Techboxx, and Cetpa Infotech internships.
- **Featured Projects** with category filtering, expandable architecture details, and interactive previews (clearly labeled as illustrative demo data where applicable).
- **Technical Skills** organized into filterable categories (Programming & Data, Machine Learning, Development & Engineering, and Soft Skills).
- **Education Section** featuring B.Tech in Computer Science at University of Kashmir (2021–2026).
- **Contact Form** backed by `/api/contact` with server-side validation, honeypot spam protection, and optional Resend integration (`RESEND_API_KEY`).
- **SEO & Public Sharing** with metadata, dynamic Open Graph image (`opengraph-image.tsx`), `sitemap.xml`, and `robots.txt`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

1. **Replace Resume PDF (Optional):** Replace `public/Rashiq_Ashfaq_Resume.pdf` with your exact original styled PDF if desired.
2. **Add GitHub Profile / Repo Links (Optional):** Update `SITE_CONFIG.githubUrl` and project `githubUrl` / `liveUrl` fields in `src/lib/data.ts`.
3. **Enable Contact Form Email Delivery:** Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`). Without `RESEND_API_KEY`, the API honestly returns HTTP `503` and provides a direct `mailto:` fallback.

## Deployment (Vercel)

1. Push this repository to GitHub (`portfolio`).
2. Import the repository into [Vercel](https://vercel.com/new).
3. Add optional environment variables (`RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy — Vercel builds and hosts the public URL automatically with no login required for visitors.
