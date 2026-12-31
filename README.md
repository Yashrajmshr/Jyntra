# JYNTRA — We Build Brands That Move.

A full-stack technology, artificial intelligence, digital marketing, and creative agency platform built with **Next.js 15 App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, **GSAP-ready**, **Prisma ORM (PostgreSQL/Supabase)**, and **Nodemailer / Resend**.

## Key Features

- **Custom Brand Identity**: Geometric `J` emblem, black (`#080808`) & electric yellow (`#FFDA00`) design system, Space Grotesk / Plus Jakarta Sans / Poppins / Inter typography.
- **Two-Level Sticky Navigation**: Yellow animated announcement ticker utility bar + black main bar with interactive **Services Mega Menu** (image previews), `Ctrl+K` site search modal, and full-screen animated mobile menu.
- **11-Section Homepage**: Cinematic generative canvas hero (play/pause, 4 scenes, showreel modal), tech stack marquee, light contrast About split, asymmetric Services showcase, filterable real Portfolio archive (only populated categories), Creative Concept Showcase, 9-step Interactive Process Timeline, Team, Blogs, FAQ accordion, and conversion Contact Brief form.
- **All Dedicated Pages**:
  - `/` (Home)
  - `/services` + 8 dedicated service pages: `website-development`, `app-development`, `digital-marketing`, `social-media-marketing`, `seo`, `google-ads`, `meta-ads`, `video-editing`
  - `/portfolio` + dynamic `/portfolio/[slug]` case studies for all 7 Yashraj Mishra team portfolio projects (**Attendify**, **Space & Ladder**, **Aashima ERP**, **Beemer**, **Legal Document Summarizer**, **Accident Severity Prediction**, **House Price Prediction**)
  - `/blogs` + dynamic `/blogs/[slug]` articles with Article schema, search, filters & sharing
  - `/about`, `/team`, `/contact`, `/admin`, `/privacy-policy`, `/terms-and-conditions`
  - `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, custom `404`
- **Honest Lead Generation**: Validates frontend & backend (Zod), blocks bot honeypots, persists genuinely to storage, attempts Resend/SMTP delivery only when configured, reports `emailDelivered` honestly, offers downloadable `.txt` enquiry summary and `mailto:` email-draft fallback.
- **Authenticated Admin Dashboard (`/admin`)**: Full CRUD across enquiries/leads, projects, blogs, team, services, media, content, SEO, testimonials, and client logos. Credentials live strictly in environment variables.
- **Transparency First**: Zero fabricated clients, testimonials, awards, or ranking guarantees. Concept creatives and sample marketing dashboards are clearly labelled.

## Local Development

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Configure environment variables
cp .env.example .env.local
# Edit .env.local to set ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET

# 3. Run development server
npm run dev
```

Visit `http://localhost:3000`.

### Local Storage vs PostgreSQL / Supabase (Prisma)

By default, the app persists all contact enquiries and Admin CRUD changes immediately into `.data/jyntra-db.json` (auto-seeded from `src/data/seed.ts`), so every feature works locally with zero external database setup.

A full PostgreSQL Prisma schema is included at `prisma/schema.prisma`. To connect PostgreSQL or Supabase:

```bash
# Set DATABASE_URL in .env.local
npm run prisma:generate
npm run prisma:push
```

## Regenerating Original SVG Assets

All 31 bespoke editorial SVG artworks live in `public/images/` and can be regenerated with:

```bash
node scripts/generate-assets.mjs
```

## Environment Variables

See `.env.example` for every supported variable including:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, social links
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`
- `RESEND_API_KEY` or `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS`
- `DATABASE_URL`

## Deployment

### Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Configure environment variables from `.env.example` (especially `NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and email/database credentials).
4. Deploy with the default Next.js build command (`next build`).

### Render
1. Create a new **Web Service** linked to your GitHub repo.
2. Build Command: `npm install --legacy-peer-deps && npm run build`
3. Start Command: `npm run start`
4. Add environment variables from `.env.example` and attach a Render PostgreSQL database if desired.
