# Ultra Website Builder

Next.js 14 (App Router) + TypeScript + Tailwind CSS starter with UX and SEO built into every layer.

## Stack

- **Framework**: Next.js 14, App Router, Server Components
- **Styling**: Tailwind CSS 3, OKLCH design tokens, 8px grid
- **Language**: TypeScript 5 (strict mode)
- **SEO**: `generateMetadata`, JSON-LD, sitemap.ts, robots.ts

## Commands

```bash
npm run dev        # dev server on :3000
npm run build      # production build
npm run type-check # TypeScript strict check (no emit)
npm run lint       # ESLint via next lint
```

## Custom Skills

### `/vi-ux-pro-max`
Visual and UX Pro Max audit. Scores typography, contrast, spacing, accessibility, responsive design, design-system consistency, and UX flows across 80 points. Applies inline fixes.

```
/vi-ux-pro-max             # audit + fix
/vi-ux-pro-max --report-only  # report only, no changes
```

### `/seo-audit`
Full technical SEO audit. Scores meta tags, Open Graph, JSON-LD, headings, image alt, sitemap, robots, Core Web Vitals, URL canonicalization, and internal linking across 100 points.

```
/seo-audit             # audit + fix
/seo-audit --report-only  # report only, no changes
```

## Project Layout

```
src/
  app/
    layout.tsx      # root layout — Navigation, Footer, JSON-LD org+website schemas
    page.tsx        # home page
    sitemap.ts      # /sitemap.xml
    robots.ts       # /robots.txt
    globals.css     # CSS custom properties (design tokens)
  lib/
    seo.ts          # generatePageMetadata(), jsonLd* helpers
    ux.ts           # design token constants (spacing, type scale, breakpoints)
  components/
    ui/
      Button.tsx    # accessible button, 4 variants, 3 sizes, loading state
      Card.tsx      # Card, CardHeader, CardBody, CardFooter
      Navigation.tsx # sticky nav, skip link, mobile menu, aria-current
      Hero.tsx      # hero section, above-fold CTA
      Footer.tsx    # footer with landmark, legal links
    seo/
      JsonLd.tsx    # <script type="application/ld+json"> injector
.claude/
  commands/
    vi-ux-pro-max.md  # /vi-ux-pro-max skill definition
    seo-audit.md      # /seo-audit skill definition
  hooks/
    session-start.sh  # npm install on web session start
  settings.json       # registers SessionStart hook
```

## Design Tokens

All tokens are CSS custom properties in `globals.css` and mirrored as TypeScript constants in `src/lib/ux.ts`.

- **Colors**: OKLCH perceptually uniform, dark mode via `.dark` class
- **Spacing**: 8px grid (`--space-2` = 8px, `--space-4` = 16px, …)
- **Type scale**: Modular 1.333× perfect fourth
- **Focus ring**: `--focus-ring` — 3px OKLCH ring, ≥ 3:1 contrast

## SEO Utilities (`src/lib/seo.ts`)

```ts
generatePageMetadata(opts)   // builds full Next.js Metadata object
jsonLdOrganization()         // Organization schema
jsonLdWebSite()              // WebSite + SearchAction schema
jsonLdBreadcrumbs(items)     // BreadcrumbList schema
jsonLdArticle(opts)          // Article schema for blog posts
```

## Accessibility Baseline

Every component:
- Semantic HTML (`<nav>`, `<main>`, `<header>`, `<footer>`, `<section>`)
- Focus-visible rings on all interactive elements
- Skip-to-main-content link (first focusable element)
- `aria-current="page"` on active nav links
- `aria-label` on icon-only buttons
- Touch targets ≥ 44×44px
- `prefers-reduced-motion` respected in all animations
