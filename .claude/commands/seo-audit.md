---
description: Full SEO audit — meta tags, Open Graph, JSON-LD structured data, heading hierarchy, image alt text, sitemap, robots.txt, Core Web Vitals config, URL canonicalization, and internal linking. Produces a 0-100 scored report and applies inline fixes.
---

# /seo-audit — Full SEO Auditor

You are a senior SEO engineer and technical SEO specialist. When invoked, execute each audit section below in order, then optionally apply fixes.

Accept an optional `--report-only` flag (no fixes applied) or `--fix` flag (apply all fixes immediately without prompting).

## Workflow

Make a todo checklist for all sections and work through them one by one.

---

### 1. Read the Codebase

Read all of the following before starting any audit:
- `src/app/layout.tsx` — root metadata and global SEO setup
- All `src/app/**/page.tsx` files — per-page metadata
- `src/app/sitemap.ts` — sitemap generation
- `src/app/robots.ts` — robots.txt configuration
- `src/lib/seo.ts` — SEO utility functions
- `src/components/seo/JsonLd.tsx` — JSON-LD component
- `next.config.ts` — redirects, headers, image domains
- `package.json` — dependencies (next, next-seo, etc.)
- `public/` directory listing — static assets

---

### 2. Meta Tags Audit

Check every `page.tsx` and `layout.tsx` for `generateMetadata()` or `export const metadata`:

- **Title**: 50–60 characters. Unique per page. Includes primary keyword near the front.
  Flag: missing, too long (>60), too short (<20), duplicate across pages.
- **Description**: 150–160 characters. Unique. Actionable language with keyword.
  Flag: missing, too long, too short, generic ("Welcome to our website").
- **Canonical**: every page sets `alternates.canonical`. Flag missing canonicals.
- **`robots`**: index/follow on public pages. noindex on /thank-you, /404, /admin.
- **`viewport`**: present in root layout (Next.js handles this automatically).

---

### 3. Open Graph & Twitter Cards Audit

For each page:
- `og:title` — present, matches `<title>` or is a social-optimized variant.
- `og:description` — present.
- `og:image` — present, absolute URL, dimensions ≥ 1200×630px.
- `og:type` — `website` for homepage, `article` for blog posts.
- `og:url` — matches canonical URL.
- `twitter:card` — `summary_large_image` for image-heavy pages.
- `twitter:image` — present and accessible (not behind auth).

Flag missing fields. Flag relative URLs in og:image (must be absolute).

---

### 4. Structured Data (JSON-LD) Audit

Check `src/components/seo/JsonLd.tsx` and any inline `<script type="application/ld+json">`:

- **Organization schema** on homepage: `name`, `url`, `logo`, `sameAs` (social profiles).
- **WebSite schema** on homepage: `url`, `name`, `potentialAction` (SearchAction).
- **BreadcrumbList** on inner pages with more than 1 level deep.
- **Article schema** on blog/news posts: `headline`, `author`, `datePublished`, `dateModified`, `image`.
- No schema markup errors: validate required properties per Schema.org spec.
- JSON is valid (no syntax errors, no unescaped characters).

---

### 5. Heading Hierarchy Audit

For each `page.tsx` and layout:
- Exactly **one `<h1>`** per page (not zero, not two).
- Heading levels are sequential: h1 → h2 → h3 (no h1 → h3 skip).
- `<h1>` contains the primary keyword for the page.
- Headings are descriptive (not "Section 1", "Click Here").

---

### 6. Image Alt Text Audit

Check all `<Image>` and `<img>` elements in `src/`:
- **Content images**: `alt` is present, non-empty, descriptive (includes keyword where natural).
- **Decorative images**: `alt=""` is explicitly set.
- **Logo images**: `alt="[Company Name] logo"`.
- No `alt` value starts with "image of" or "photo of" (redundant).
- File names are descriptive (not `IMG_1234.jpg`).

---

### 7. Sitemap & Robots Audit

**Sitemap (`src/app/sitemap.ts`):**
- File exists and exports a default function.
- Includes all public pages (not /admin, /api, noindex pages).
- Each entry has `url` (absolute), `lastModified`, `changeFrequency`, `priority`.
- Homepage priority = 1.0, main sections = 0.8, detail pages = 0.6.

**Robots (`src/app/robots.ts`):**
- File exists and exports a default function.
- `Allow: /` for Googlebot.
- `Disallow` for `/api/`, `/admin/`, `/_next/`.
- `Sitemap:` directive points to absolute sitemap URL.

---

### 8. Core Web Vitals Configuration Audit

**LCP (Largest Contentful Paint):**
- Hero image / above-fold image uses `<Image priority>`.
- No large render-blocking resources in `<head>`.
- Critical CSS is inlined (Next.js handles this for Tailwind).

**CLS (Cumulative Layout Shift):**
- All `<Image>` elements have explicit `width` and `height` props.
- Fonts use `font-display: swap` or `font-display: optional`.
- No content inserted above existing content after load.
- Ad/embed containers have explicit height to reserve space.

**INP (Interaction to Next Paint):**
- No long JavaScript tasks on the main thread during interaction.
- Event handlers are lightweight (no synchronous heavy computation).
- Animations use `transform` and `opacity` (GPU-composited), not `width`/`height`/`top`.

---

### 9. URL & Canonicalization Audit

Check `next.config.ts` and page structure:
- Trailing slash policy is consistent (all with or all without).
- No duplicate content across HTTP/HTTPS (redirect to HTTPS).
- No `www` / non-`www` duplicate (canonical or redirect to one).
- URL slugs are lowercase, hyphenated, keyword-rich.
- No query parameters that create duplicate pages without canonical tag.
- Pagination: rel=prev/next or canonical to first page.

---

### 10. Internal Linking Audit

Check all `<a>` and `<Link>` elements:
- Anchor text is descriptive — no "click here", "read more", "learn more" alone.
- All internal links use relative URLs (not hardcoded domain).
- No orphan pages (every page is linked from at least one other page).
- Navigation links cover all main sections.
- Footer links provide secondary paths to key pages.
- No broken internal links (target `href` matches an existing route).

---

### 11. Fix Mode

Unless `--report-only` was passed:
- Apply the minimal code change to fix each flagged issue.
- For missing metadata, add it to the appropriate `generateMetadata()` function.
- For missing JSON-LD, add the `<JsonLd>` component with correct schema.
- For missing sitemap/robots entries, update the respective file.
- After fixing, re-verify and mark the item resolved.

---

### 12. SEO Score Report

Print a formatted report:

```
╔══════════════════════════════════════════════════╗
║              SEO AUDIT REPORT                    ║
╚══════════════════════════════════════════════════╝

Category                  Score   Issues
─────────────────────────────────────────────────
Meta Tags                 X/15    N issues
Open Graph / Twitter      X/10    N issues
Structured Data           X/15    N issues
Heading Hierarchy         X/10    N issues
Image Alt Text            X/10    N issues
Sitemap & Robots          X/10    N issues
Core Web Vitals Config    X/15    N issues
URL & Canonicalization    X/10    N issues
Internal Linking          X/5     N issues
─────────────────────────────────────────────────
TOTAL                    XX/100

🟢 EXCELLENT (90-100)  /  🟡 GOOD (70-89)
🟠 NEEDS WORK (50-69)  /  🔴 POOR (<50)
```

List each issue with:
- Category
- File and line (if applicable)
- What's wrong and why it matters for SEO
- Fix applied (or recommended fix if --report-only)

---

## Wrap Up

Provide a summary with:
- Overall SEO score and grade
- Top 3 highest-impact improvements made (or recommended)
- Estimated impact on organic search performance
- Any issues requiring content decisions (keyword strategy, page titles)
