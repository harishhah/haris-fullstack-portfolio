# Muhammad Haris Shah â€” Portfolio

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

- **Next.js 15.5** â€” App Router, static prerendering, `next/font` (Inter + JetBrains Mono)
- **TypeScript** â€” strict typing across all content and components
- **Tailwind CSS v4** â€” design tokens in `globals.css`, class-based dark mode
- **Framer Motion** â€” reveal/stagger entrance animations (respects `prefers-reduced-motion`)

## Project structure

```
src/
â”œâ”€â”€ app/
â”‚   â”œâ”€â”€ layout.tsx            # metadata, fonts, no-flash theme script, skip link
â”‚   â”œâ”€â”€ page.tsx              # home page + JSON-LD Person schema
â”‚   â”œâ”€â”€ globals.css           # tokens, dark/light themes, utilities
â”‚   â”œâ”€â”€ not-found.tsx         # custom 404
â”‚   â”œâ”€â”€ sitemap.ts / robots.ts / manifest.ts
â”‚   â”œâ”€â”€ opengraph-image.tsx   # generated 1200Ã—630 OG card
â”‚   â””â”€â”€ favicon.ico / apple-icon.png / icon.png
â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ navbar.tsx            # sticky nav + mobile menu
â”‚   â”œâ”€â”€ hero.tsx              # headline + production-status card
â”‚   â”œâ”€â”€ marquee.tsx           # tech ticker
â”‚   â”œâ”€â”€ about.tsx / services.tsx / projects.tsx
â”‚   â”œâ”€â”€ experience.tsx / skills.tsx / process.tsx
â”‚   â”œâ”€â”€ contact.tsx           # form + direct channels (phone/WhatsApp/email)
â”‚   â”œâ”€â”€ footer.tsx / back-to-top.tsx / theme-toggle.tsx
â”‚   â””â”€â”€ ui/                   # kit.tsx, reveal.tsx, icons.tsx
â””â”€â”€ lib/
    â”œâ”€â”€ data.ts               # ALL site content lives here
    â””â”€â”€ utils.ts              # cn() class helper
public/
â”œâ”€â”€ haris-shah.png            # portrait
â”œâ”€â”€ Haris_Shah_CV.pdf         # CV download (linked from hero + contact)
â””â”€â”€ icon-512.png
```

## Editing content

All copy â€” profile, projects, experience, skills, services, contact details â€” is centralized in **`src/lib/data.ts`**. Edit that one file to update the site without touching components.

Key facts (keep consistent across the site):

- Phone: `+966 55 054 1731` â†’ `tel:+966550541731`, WhatsApp `https://wa.me/966550541731`
- Location: Dammam, Saudi Arabia
- Email: `engrharisshah1122@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/haris-shah22/`
- GitHub: `https://github.com/harishhah` (update to your new GitHub account URL when available)

## SEO & metadata

- Canonical URL, Open Graph + Twitter card tags in `layout.tsx`
- Auto-generated OG image (1200Ã—630) via `opengraph-image.tsx`
- `sitemap.ts` and `robots.ts` for crawlers
- JSON-LD `Person` structured data on the home page

Update `metadataBase` / canonical URLs in `src/lib/data.ts` (`site.url`) if the domain changes.

## Deploy

Push to GitHub and import on [Vercel](https://vercel.com/new) â€” zero config required. After deploy, verify the custom domain or replace `site.url` in `src/lib/data.ts`.

