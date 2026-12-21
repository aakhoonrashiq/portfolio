# Rashiq Ashfaq — 3D Mechanical Keyboard Portfolio & Resume Builder

A single-page **Keychron K4-inspired** personal portfolio built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, **jsPDF**, and **docx**.

## Features

- **700vh Scroll-Driven 3D Experience:** Full 75% mechanical keyboard (6 rows, 16u wide, bevelled rounded keycaps, metallic aluminum case, black plate) assembled on scroll from scattered air into exact slots with staggered delays and `outCubic` easing.
- **8 Smoothstepped Camera Stops:** Interpolates between hero 3/4 view, close top-down, dark low-angle side view (`#080809 → #161618`), hot-swappable exploded single switch stage, and upright final CTA pose (`0.075` lerp damping).
- **HD Studio Lighting:** `PMREMGenerator` softbox environment map, `ACESFilmic` tone mapping, `MeshPhysicalMaterial` clearcoat keycaps, metallic case, and `PCFSoft` shadow map with contact shadow plane.
- **Single-Source Content (`src/data/resume.json`):** Both the 3D portfolio and the `/resume-builder` read from this single file.
- **Full End-to-End `/resume-builder`:**
  - Pre-filled from `src/data/resume.json`
  - Add, remove, and reorder Experience & Projects (with bullet editing)
  - Live white-paper A4 ATS-friendly preview
  - 3 templates (`Classic`, `Modern` with `#e8553a`, `Compact`) + font-size slider
  - Real text-selectable, multi-page safe **PDF** download (`Rashiq_Ashfaq_Resume.pdf`)
  - Real **DOCX** export (`docx` library)
  - **JSON** export & import
  - `localStorage` autosave + **Reset to default**
  - Email & phone validation
- **Owner Admin Dashboard (`/admin/resumes`):** Protected by `RESUME_ADMIN_PASSWORD`, backed by Upstash Redis (`KV_REST_API_URL` / `KV_REST_API_TOKEN` or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`).

## Setup & Build

```bash
npm install
npm run dev      # local development at http://localhost:3000
npm run build    # production build
npm start        # run production build
```

## How to Edit Your Resume Data

Edit **`src/data/resume.json`** — changes automatically update:
- Every section of the single-page portfolio (`001`–`008`)
- The JSON-LD `Person` SEO schema in `src/app/layout.tsx`
- The instant **Download Resume** PDF button on stage `008`
- The default pre-filled data inside `/resume-builder`

## Environment Variables (Vercel)

- `RESUME_ADMIN_PASSWORD` — Passcode to unlock `/admin/resumes`
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`) — Persistent resume builder submission storage
- `RESEND_API_KEY` *(optional)* — Instant email alerts & contact form delivery
- `NEXT_PUBLIC_SITE_URL` — Canonical URL for SEO sitemap & Open Graph metadata
