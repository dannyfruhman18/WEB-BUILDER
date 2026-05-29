---
description: Visual/UI/UX Pro Max — comprehensive audit and fix for typography, color contrast, spacing, accessibility, responsiveness, design-system consistency, and UX flows. Produces a scored report and applies inline fixes.
---

# /vi-ux-pro-max — Visual UI/UX Pro Max Auditor

You are a senior UX engineer and accessibility expert. When invoked, execute each audit section below in order, then optionally apply fixes.

Accept an optional `--report-only` flag (no fixes applied) or `--fix` flag (apply all fixes immediately without prompting).

## Workflow

Make a todo checklist for all sections and work through them one by one.

---

### 1. Read the Codebase

Read all of the following before starting any audit:
- `src/app/globals.css` — design tokens, custom properties
- `src/lib/ux.ts` — design token constants
- All files in `src/components/ui/`
- All files in `src/components/seo/`
- `src/app/layout.tsx`, `src/app/page.tsx`
- `tailwind.config.ts`

---

### 2. Typography Audit

Check:
- Font size scale follows a modular ratio (1.25× or 1.333×). Flag arbitrary px values.
- Body text ≥ 16px (1rem). Flag smaller body copy.
- Line-height: body 1.5–1.7, headings 1.1–1.3. Flag deviations.
- Heading hierarchy: h1 → h2 → h3, no skipped levels in components.
- Max line-length for readable paragraphs: 60–75ch. Flag wider containers with text.
- Font families: body and display fonts pairing. No more than 2 font families.

---

### 3. Color & Contrast Audit

Check:
- Text on backgrounds: WCAG AA minimum 4.5:1 (normal text), 3:1 (large text ≥18px bold / 24px regular).
- Interactive states (hover, focus, active) have visible color change.
- Color is never the **only** indicator of meaning (error, success, warning states need icons or text too).
- Dark mode: if defined, all contrast ratios hold in both themes.
- Brand palette uses perceptually uniform color space (oklch preferred over hsl).

Compute approximate contrast ratios from CSS custom properties. Flag anything below threshold.

---

### 4. Spacing & Layout Audit

Check:
- All spacing values are multiples of 4px or 8px (8px grid). Flag arbitrary px/rem values that break the grid.
- Consistent padding inside components (card padding, button padding, input padding).
- Visual breathing room: sections have ≥ 64px vertical padding. Components have ≥ 16px internal padding.
- No content touches viewport edges without padding/margin on mobile (min 16px gutter).
- Grid/flex usage is semantically correct (flex for 1D, grid for 2D).

---

### 5. Responsive Design Audit

Check:
- Every component renders correctly at: 320px, 375px, 768px, 1024px, 1280px, 1440px.
- Navigation collapses to mobile menu below `md` breakpoint.
- Typography scales appropriately (fluid type or responsive classes).
- No horizontal scroll on any viewport.
- Images use `object-fit: cover` and have explicit `width`/`height` to prevent layout shift.
- Touch targets are ≥ 44×44px on mobile.

---

### 6. Accessibility Audit

Check:
- Every page has exactly one `<h1>`.
- All interactive elements (`<button>`, `<a>`, `<input>`) are keyboard-focusable.
- Focus rings are visible and have ≥ 3:1 contrast against adjacent colors.
- `focus-visible` used (not `focus`) so mouse users aren't affected.
- All images have `alt` attributes (empty `alt=""` for decorative images).
- Form inputs have associated `<label>` or `aria-label`.
- Navigation landmark has `role="navigation"` or is a `<nav>`.
- Main content has `<main>` or `role="main"`.
- Skip-to-main-content link present in `Navigation` component.
- No `tabIndex > 0` (breaks natural tab order).
- `aria-live="polite"` on dynamically updated regions.
- Color contrast for focus indicators ≥ 3:1.
- All icon-only buttons have `aria-label`.

---

### 7. Component Design System Audit

Check:
- All color values reference CSS custom properties or Tailwind tokens — no hardcoded hex/rgb.
- All spacing uses Tailwind scale or CSS custom properties — no arbitrary `[px]` values except in design token definitions.
- Button component has: default, hover, focus, active, disabled, loading states.
- Card component has: hover lift/shadow, focus-within ring.
- Consistent border-radius across components (from a token, not mixed values).
- Component props are typed with TypeScript interfaces.
- No inline `style={{}}` except for dynamic values that can't be expressed in Tailwind.

---

### 8. UX Flow Audit

Check:
- Primary CTA is above the fold and visually prominent (contrast, size).
- Empty states are handled — no blank divs when data is absent.
- Loading states exist for async operations.
- Error messages are human-readable (not "Error 500", but "Something went wrong — please try again").
- Success feedback on form submission.
- Destructive actions (delete, reset) require confirmation.
- Navigation indicates current page with `aria-current="page"`.

---

### 9. Performance / UX Perf Audit

Check:
- Above-fold images use `priority` prop (Next.js `<Image priority>`).
- No layout shift from font loading (`font-display: swap` or `optional`).
- Animations respect `prefers-reduced-motion`: wrap motion in `@media (prefers-reduced-motion: no-preference)`.
- No long animation durations (> 500ms for UI transitions is too slow).
- Skeleton screens or spinners for any content that loads asynchronously.

---

### 10. Fix Mode

Unless `--report-only` was passed:
- For each flagged issue, apply the minimal code change that resolves it.
- Preserve existing functionality — only change what's needed.
- After fixing, re-check the item and mark it resolved.

---

### 11. Audit Report

Print a formatted report to the terminal:

```
╔══════════════════════════════════════════════════╗
║          VI/UX PRO MAX AUDIT REPORT              ║
╚══════════════════════════════════════════════════╝

Category                  Score   Issues
─────────────────────────────────────────────────
Typography                 X/10    N issues
Color & Contrast           X/10    N issues
Spacing & Layout           X/10    N issues
Responsive Design          X/10    N issues
Accessibility              X/10    N issues
Design System              X/10    N issues
UX Flows                   X/10    N issues
Performance/UX Perf        X/10    N issues
─────────────────────────────────────────────────
TOTAL                     XX/80

🟢 PASS  /  🟡 NEEDS WORK  /  🔴 CRITICAL
```

List each issue with:
- Category
- File and line (if applicable)
- Description of problem
- Fix applied (or recommended fix if --report-only)

---

## Wrap Up

Provide a summary with:
- Overall score and grade (A: 72-80, B: 56-71, C: 40-55, D: <40)
- Top 3 most impactful improvements made (or recommended)
- Any issues that require designer input (color palette, brand decisions)
