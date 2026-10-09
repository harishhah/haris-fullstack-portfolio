# Muhammad Haris Shah — Portfolio

Personal portfolio site for **Muhammad Haris Shah**, Full Stack Developer & Backend Engineer based in Dammam, Saudi Arabia.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion. Dark mode by default with a light-theme toggle, full SEO metadata, Open Graph image generation, sitemap/robots, custom HS monogram favicon, and a custom 404 page.

**Live:** https://haris-fullstack-portfolio.vercel.app

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production

```bash
npm run build
npm start
npm run lint
```

## Stack

- **Next.js 15.5** — App Router, static prerendering, `next/font` (Inter + JetBrains Mono)
- **TypeScript** — strict typing across all content and components
- **Tailwind CSS v4** — design tokens in `globals.css`, class-based dark mode
- **Framer Motion** — reveal/stagger entrance animations (respects `prefers-reduced-motion`)

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # metadata, fonts, no-flash theme script, skip link
│   ├── page.tsx              # home page + JSON-LD Person schema
│   ├── globals.css           # tokens, dark/light themes, utilities
│   ├── not-found.tsx         # custom 404
│   ├── sitemap.ts / robots.ts / manifest.ts
│   ├── opengraph-image.tsx   # generated 1200×630 OG card
│   └── favicon.ico / apple-icon.png / icon.png
├── components/
│   ├── navbar.tsx            # sticky nav + mobile menu
│   ├── hero.tsx              # headline + production-status card
│   ├── marquee.tsx           # tech ticker
│   ├── about.tsx / services.tsx / projects.tsx
│   ├── experience.tsx / skills.tsx / process.tsx
│   ├── contact.tsx           # form + direct channels (phone/WhatsApp/email)
│   ├── footer.tsx / back-to-top.tsx / theme-toggle.tsx
│   └── ui/                   # kit.tsx, reveal.tsx, icons.tsx
└── lib/
    ├── data.ts               # ALL site content lives here
    └── utils.ts              # cn() class helper
public/
├── haris-shah.png            # portrait
├── Haris_Shah_CV.pdf         # CV download (linked from hero + contact)
└── icon-512.png
```

## Editing content

All copy — profile, projects, experience, skills, services, contact details — is centralized in **`src/lib/data.ts`**. Edit that one file to update the site without touching components.

Key facts (keep consistent across the site):

- Phone: `+966 55 054 1731` → `tel:+966550541731`, WhatsApp `https://wa.me/966550541731`
- Location: Dammam, Saudi Arabia
- Email: `engrharisshah1122@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/haris-shah-582794280`
- GitHub: `https://github.com/HarisShah1122`

## SEO & metadata

- Canonical URL, Open Graph + Twitter card tags in `layout.tsx`
- Auto-generated OG image (1200×630) via `opengraph-image.tsx`
- `sitemap.ts` and `robots.ts` for crawlers
- JSON-LD `Person` structured data on the home page

Update `metadataBase` / canonical URLs in `src/lib/data.ts` (`site.url`) if the domain changes.

## Deploy

Push to GitHub and import on [Vercel](https://vercel.com/new) — zero config required. After deploy, verify the custom domain or replace `site.url` in `src/lib/data.ts`.
