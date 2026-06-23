# Trinàcria Horse Leasing — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. When building any visual component, also invoke the **frontend-design** skill for production-grade polish.

**Goal:** Build the MVP of Trinàcria — the first professional, bilingual horse leasing website for a Sicily-based company.

**Architecture:** Next.js (App Router) + TypeScript + Tailwind. Content lives in typed data modules (`src/content/`) so it is trivially editable and CMS-ready. Locale-prefixed routing (`/en`, `/it`) with per-locale dictionaries; English written first, Italian falls back to English. Each page section is an isolated component consuming typed props. Deploys to Vercel.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, `next/font` (Fraunces + Outfit), `next/image`, Vitest for unit tests, Zod for form/data validation.

**Reference spec:** `docs/superpowers/specs/2026-06-23-trinacria-horse-leasing-design.md`

**Design tokens (use everywhere):**
- Colours: `olive #1f2a23`, `olive-deep #3a4a3c`, `gold #c9a24b`, `sand #e7dcc6`, `cream #f4efe6`, `ink #161513`
- Fonts: display **Fraunces**, text **Outfit**
- Hero headline: "Ride under the Sicilian sun, all year round."

---

## File Structure

```
src/
  app/
    layout.tsx                      # root: fonts, <html>, metadata defaults
    globals.css                     # Tailwind + theme tokens + base styles
    [locale]/
      layout.tsx                    # locale provider, Nav, Footer, WhatsAppFloat
      page.tsx                      # Home (assembles the 11 sections)
      horses/page.tsx               # Horses grid + filters
      horses/[slug]/page.tsx        # Horse detail
      leasing/page.tsx              # Leasing journey + tiers
      faq/page.tsx                  # FAQ accordion
      contact/page.tsx              # Contact + enquiry form
    api/enquiry/route.ts            # POST handler for enquiry form
    sitemap.ts                      # sitemap
    robots.ts                       # robots
  components/
    layout/Nav.tsx, Footer.tsx, WhatsAppFloat.tsx, LocaleToggle.tsx
    ui/Button.tsx, SectionHeading.tsx, Badge.tsx, LevelSelector.tsx, Accordion.tsx
    home/Hero.tsx, TrustBar.tsx, WhySicily.tsx, LeaseTiers.tsx, FeaturedHorses.tsx,
        HowItWorks.tsx, WhatsIncluded.tsx, MeetTheTeam.tsx, Testimonials.tsx, FaqTeaser.tsx
    horses/HorseCard.tsx, HorseFilters.tsx, HorseGallery.tsx
    enquiry/EnquiryForm.tsx
  content/
    site.ts, horses.ts, leaseTiers.ts, reviews.ts, faqs.ts, team.ts, whySicily.ts, steps.ts
  lib/
    i18n.ts                         # locales, getDictionary, types
    enquirySchema.ts                # Zod schema shared by form + API
  messages/
    en.ts, it.ts                    # translation dictionaries
tests/
    content.test.ts, i18n.test.ts, enquirySchema.test.ts
```

---

## Task 1: Scaffold the project

**Files:**
- Create: project root files via `create-next-app`
- Modify: `package.json`, `src/app/globals.css`, `src/app/layout.tsx`
- Create: `tailwind` theme tokens in `globals.css`

- [ ] **Step 1: Scaffold Next.js**

Run (from the project root, which already contains `Best Practice.md`, `docs/`, `.git`):
```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir --eslint --use-npm --no-import-alias
```
If prompted about a non-empty directory, choose to proceed (the existing files are unrelated). Confirm Turbopack default.

- [ ] **Step 2: Install deps**

```bash
npm install zod
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 3: Add test script + vitest config**

Add to `package.json` scripts: `"test": "vitest run"`, `"test:watch": "vitest"`.

Create `vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", globals: true, include: ["tests/**/*.test.{ts,tsx}"] },
});
```

- [ ] **Step 4: Define theme tokens + fonts**

Replace `src/app/globals.css` with Tailwind import plus a `@theme` block defining the brand tokens:
```css
@import "tailwindcss";

@theme {
  --color-olive: #1f2a23;
  --color-olive-deep: #3a4a3c;
  --color-gold: #c9a24b;
  --color-sand: #e7dcc6;
  --color-cream: #f4efe6;
  --color-ink: #161513;
  --font-display: var(--font-fraunces);
  --font-sans: var(--font-outfit);
}

html { scroll-behavior: smooth; }
body { background: var(--color-cream); color: var(--color-olive); font-family: var(--font-sans); }
h1,h2,h3 { font-family: var(--font-display); }
```

Set up fonts in `src/app/layout.tsx` with `next/font/google`:
```tsx
import { Fraunces, Outfit } from "next/font/google";
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
// apply `${fraunces.variable} ${outfit.variable}` on <html>
```
Set root `metadata` with default title template `%s · Trinàcria` and a description targeting "horse leasing Sicily".

- [ ] **Step 5: Verify build + commit**

Run: `npm run build` — Expected: builds with no errors.
Run: `npm run dev` and load `http://localhost:3000` — Expected: default page renders with cream background.
```bash
git add -A && git commit -m "chore: scaffold Next.js + Tailwind + brand tokens"
```

---

## Task 2: Content types & data modules

**Files:**
- Create: `src/content/site.ts`, `horses.ts`, `leaseTiers.ts`, `reviews.ts`, `faqs.ts`, `team.ts`, `whySicily.ts`, `steps.ts`
- Test: `tests/content.test.ts`

- [ ] **Step 1: Write the failing test**

`tests/content.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { horses } from "@/content/horses";
import { leaseTiers } from "@/content/leaseTiers";
import { reviews } from "@/content/reviews";
import { faqs } from "@/content/faqs";

describe("content integrity", () => {
  it("has at least 6 horses with unique slugs", () => {
    expect(horses.length).toBeGreaterThanOrEqual(6);
    const slugs = horses.map(h => h.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("includes at least one native Sanfratellano", () => {
    expect(horses.some(h => /sanfratellano/i.test(h.breed))).toBe(true);
  });
  it("every horse has required display fields", () => {
    for (const h of horses) {
      expect(h.name && h.breed && h.level && h.personality && h.images.length).toBeTruthy();
      expect(["available","booked","waitlist"]).toContain(h.availability);
    }
  });
  it("has exactly 3 lease tiers each with a price and inclusions", () => {
    expect(leaseTiers).toHaveLength(3);
    for (const t of leaseTiers) {
      expect(t.priceFrom).toBeGreaterThan(0);
      expect(t.includes.length).toBeGreaterThan(2);
    }
  });
  it("has reviews and faqs", () => {
    expect(reviews.length).toBeGreaterThanOrEqual(4);
    expect(faqs.length).toBeGreaterThanOrEqual(5);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test` — Expected: FAIL (modules not found).

- [ ] **Step 3: Implement the data modules**

Create `src/content/horses.ts` exporting `export type Horse = {...}` and `export const horses: Horse[]`. Type:
```ts
export type Availability = "available" | "booked" | "waitlist";
export type Horse = {
  slug: string; name: string; breed: string; age: number; heightCm: number;
  sex: "Mare" | "Gelding" | "Stallion"; level: string; disciplines: string[];
  pedigreeNote?: string; personality: string; suitableFor: string;
  availability: Availability; images: string[];
};
```
Populate **6 horses**: a mix of modern sport horses (e.g. KWPN, Sella Italiano, Hanoverian) and **at least one Sanfratellano** (native Nebrodi breed). Give each honest, specific personality + suitability copy (not "good temperament"). Use placeholder image paths under `/images/horses/<slug>-1.jpg` (real files added in Task 12; use remote Unsplash URLs via `next.config` allowlist for now — see Task 6 note).

Create the remaining modules with exported types + data:
- `leaseTiers.ts` — `LeaseTier { id, name, priceFrom, blurb, includes: string[], durationsMonths: number[], icon }`. Three tiers per spec §5 (Half €280, Full €520, Sport €780).
- `reviews.ts` — `Review { name, location, rating, text, avatar }`, ≥4 realistic entries.
- `faqs.ts` — `Faq { q, a }`, ≥6 covering injury, own trainer, lease-to-buy, level fit, what's included, cancellation.
- `team.ts` — `TeamMember { name, role, credentials: string[], bio, photo }`, 1–2 entries with concrete credentials (e.g. "FISE-certified instructor, 15 yrs").
- `whySicily.ts` — 4 reasons `{ title, body, icon }`: climate, Sanfratellano, all-inclusive, holiday-to-lease.
- `steps.ts` — 6 journey steps `{ n, title, body }`.
- `site.ts` — `{ name, whatsapp: "+39...", email, phone, instagram, address, fise: true }`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test` — Expected: PASS.

- [ ] **Step 5: Commit**
```bash
git add -A && git commit -m "feat: typed content data modules"
```

---

## Task 3: i18n scaffolding & dictionaries

**Files:**
- Create: `src/lib/i18n.ts`, `src/messages/en.ts`, `src/messages/it.ts`
- Modify: routing to `src/app/[locale]/` (move pages under locale segment)
- Test: `tests/i18n.test.ts`

- [ ] **Step 1: Write the failing test**

`tests/i18n.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { en } from "@/messages/en";
import { it as itMsg } from "@/messages/it";
import { locales, getDictionary } from "@/lib/i18n";

describe("i18n", () => {
  it("supports en and it", () => { expect(locales).toEqual(["en","it"]); });
  it("it has the same keys as en (fallback allowed but keys present)", () => {
    expect(Object.keys(itMsg).sort()).toEqual(Object.keys(en).sort());
  });
  it("getDictionary returns en for en", () => {
    expect(getDictionary("en")).toBe(en);
  });
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test` — Expected: FAIL.

- [ ] **Step 3: Implement**

`src/lib/i18n.ts`:
```ts
import { en } from "@/messages/en";
import { it } from "@/messages/it";
export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
const dict = { en, it };
export function getDictionary(locale: Locale) { return dict[locale]; }
export type Dictionary = typeof en;
```

`src/messages/en.ts` — export `const en = { nav: {...}, hero: {...}, ... }` covering every UI string used across the site (nav labels, hero eyebrow/headline/CTAs, section headings, form labels, footer). `src/messages/it.ts` — `export const it: typeof en = { ...en, /* Italian overrides where translated */ }` starting as a spread of `en` (structural fallback) so keys match; translate incrementally.

- [ ] **Step 4: Restructure routes under `[locale]`**

Move `src/app/page.tsx` → `src/app/[locale]/page.tsx`. Create `src/app/[locale]/layout.tsx` that reads `params.locale`, validates against `locales` (else `notFound()`), and exposes the dictionary to children. Add `generateStaticParams` returning `locales`. Add a root redirect: `src/app/page.tsx` → `redirect("/en")`.

- [ ] **Step 5: Run tests + build**

Run: `npm test` — Expected: PASS.
Run: `npm run build` — Expected: builds; `/en` and `/it` routes present.

- [ ] **Step 6: Commit**
```bash
git add -A && git commit -m "feat: bilingual routing + dictionaries (en first, it fallback)"
```

---

## Task 4: UI primitives

**Files:**
- Create: `src/components/ui/Button.tsx`, `SectionHeading.tsx`, `Badge.tsx`, `LevelSelector.tsx`, `Accordion.tsx`
- Create: `src/components/brand/Triskelion.tsx` (the logo mark as an inline SVG component)

> Invoke **frontend-design** skill while building these.

- [ ] **Step 1: Triskelion mark**

`Triskelion.tsx` — render the approved SVG (three rotated blades + centre dot), `fill="currentColor"`, accept `size` + `className`. Path: `M50 50 C40 28 52 12 66 8 C60 30 62 42 50 50 Z` rotated 0/120/240 about `50 50`, plus `<circle cx=50 cy=50 r=6>`.

- [ ] **Step 2: Button**

Variants: `primary` (gold bg, olive text), `outline` (gold border, current text), `ghost`. Props `{ as?: "a"|"button", href?, variant, children }`. Rounded `2px`, uppercase Outfit 500, letter-spacing, hover lift.

- [ ] **Step 3: SectionHeading, Badge, Accordion, LevelSelector**

- `SectionHeading` — eyebrow (gold uppercase) + Fraunces title + optional subtitle, centered/left prop.
- `Badge` — small pill (sand bg) for availability/FISE.
- `Accordion` — accessible expand/collapse (button + aria-expanded, region), used by FAQ.
- `LevelSelector` — radio group of levels (`<1.0m`,`1.10m`,`1.20m`,`1.30m`,`1.40m+`) returning value via `onChange`; keyboard accessible.

- [ ] **Step 4: Verify + commit**

Run: `npm run build` — Expected: passes.
```bash
git add -A && git commit -m "feat: UI primitives + triskelion mark"
```

---

## Task 5: Layout shell — Nav, Footer, WhatsAppFloat, LocaleToggle

**Files:**
- Create: `src/components/layout/Nav.tsx`, `Footer.tsx`, `WhatsAppFloat.tsx`, `LocaleToggle.tsx`
- Modify: `src/app/[locale]/layout.tsx` to render them around `{children}`

> Invoke **frontend-design** skill.

- [ ] **Step 1: Nav**

Sticky, transparent-over-hero → solid olive on scroll. Left: Triskelion + "TRINÀCRIA" (Marcellus/Fraunces, letter-spaced). Centre/right links from dictionary: Horses, Leasing, FAQ, Contact. Right: `LocaleToggle` (IT/EN) + gold WhatsApp `Button`. Mobile: hamburger → slide-over menu. All links locale-aware (`/${locale}/...`).

- [ ] **Step 2: LocaleToggle**

Switches between `/en/...` and `/it/...` preserving the current path; uses `usePathname`.

- [ ] **Step 3: Footer**

Olive bg, cream text. Columns: brand + tagline + FISE badge; quick links; contact (WhatsApp/email/phone from `site.ts`); Instagram. Bottom: © year, locale toggle, "Designed in Sicily".

- [ ] **Step 4: WhatsAppFloat**

Fixed bottom-right on every page; links to `https://wa.me/<number>?text=<prefilled>` from `site.ts`; gold circle, hover scale, `aria-label`.

- [ ] **Step 5: Wire into locale layout + verify + commit**

Run: `npm run dev`, load `/en` — Expected: nav, footer, floating WhatsApp visible.
```bash
git add -A && git commit -m "feat: layout shell (nav, footer, whatsapp, locale toggle)"
```

---

## Task 6: Home page sections

**Files:**
- Create: `src/components/home/Hero.tsx`, `TrustBar.tsx`, `WhySicily.tsx`, `LeaseTiers.tsx`, `FeaturedHorses.tsx`, `HowItWorks.tsx`, `WhatsIncluded.tsx`, `MeetTheTeam.tsx`, `Testimonials.tsx`, `FaqTeaser.tsx`
- Create: `src/components/horses/HorseCard.tsx` (shared, used here + on /horses)
- Create: `src/components/enquiry/EnquiryForm.tsx` (built fully in Task 11; import here)
- Modify: `src/app/[locale]/page.tsx` to assemble them; `next.config.ts` to allow Unsplash images

> Invoke **frontend-design** skill for all sections. Use real Unsplash imagery (horses, Sicilian landscape) so layout is judged honestly.

- [ ] **Step 1: Allow remote images**

In `next.config.ts` add `images.remotePatterns` for `images.unsplash.com`.

- [ ] **Step 2: Build each section** (one component each, consuming content modules + dictionary)

1. **Hero** — full-bleed image, dark olive gradient overlay, eyebrow "The first horse leasing in Sicily", Fraunces H1 headline, subcopy, dual CTA (`Find your horse` → `/horses`, `WhatsApp us a riding video` → wa.me). Min-height ~90vh.
2. **TrustBar** — horizontal strip: ★★★★★ rating, "FISE affiliated", "10–11 months riding/year". Sand bg.
3. **WhySicily** — 4 cards from `whySicily.ts` (icon + title + body).
4. **LeaseTiers** — 3 tier cards from `leaseTiers.ts`: name, "from €X/mo", blurb, includes list, durations, CTA to `/leasing`. Middle tier highlighted.
5. **FeaturedHorses** — first 3–4 horses via `HorseCard` + "Meet all our horses" → `/horses`.
6. **HowItWorks** — 6 steps from `steps.ts` as a numbered horizontal/vertical timeline.
7. **WhatsIncluded** — two columns: "Included in your lease" vs "You arrange" lists.
8. **MeetTheTeam** — `team.ts` member(s) with photo, credentials badges, bio + Sicily story.
9. **Testimonials** — `reviews.ts` rendered as Google-style cards (avatar, name, location, ★, text).
10. **FaqTeaser** — 4 questions from `faqs.ts` + CTA to `/faq`.

- [ ] **Step 3: HorseCard**

Image, availability `Badge`, name (Fraunces), breed · level, one-line personality, "View [name]" → `/horses/[slug]`. Hover: image zoom + lift.

- [ ] **Step 4: Assemble home page**

`src/app/[locale]/page.tsx` renders, in order: Hero, TrustBar, WhySicily, LeaseTiers, FeaturedHorses, HowItWorks, WhatsIncluded, MeetTheTeam, Testimonials, FaqTeaser, EnquiryForm. Export per-page `metadata`.

- [ ] **Step 5: Verify + commit**

Run: `npm run build` then `npm run dev`, load `/en` — Expected: full homepage renders top to bottom, responsive at 375px + 1440px.
```bash
git add -A && git commit -m "feat: homepage sections"
```

---

## Task 7: Horses listing page + filters

**Files:**
- Create: `src/components/horses/HorseFilters.tsx`
- Create: `src/app/[locale]/horses/page.tsx`

> Invoke **frontend-design** skill.

- [ ] **Step 1: Build filters (client component)**

`HorseFilters` — controls for discipline, level, availability; filters the `horses` array client-side; shows count. Accessible labelled selects.

- [ ] **Step 2: Build the page**

Header (SectionHeading: "Meet our horses"), intro line, responsive grid of `HorseCard` filtered by `HorseFilters`. Empty state when no matches. Page `metadata`.

- [ ] **Step 3: Verify + commit**

Run: `npm run dev`, load `/en/horses` — Expected: grid renders, filters narrow results.
```bash
git add -A && git commit -m "feat: horses listing with filters"
```

---

## Task 8: Horse detail page

**Files:**
- Create: `src/components/horses/HorseGallery.tsx`
- Create: `src/app/[locale]/horses/[slug]/page.tsx`

> Invoke **frontend-design** skill.

- [ ] **Step 1: generateStaticParams + notFound**

Page generates params from `horses` × `locales`; `notFound()` for unknown slug.

- [ ] **Step 2: Build layout**

Two-column on desktop: `HorseGallery` (main image + thumbnails) left; right: name (Fraunces H1), availability `Badge`, spec table (breed, age, height, sex, level, disciplines), pedigree note, personality, "Who is this horse right for?", CTAs — primary `Enquire about {name}` (links to `/contact?horse={slug}` which pre-fills the form) + WhatsApp. If `availability === "booked"`, show "Join the waitlist" instead of enquire.

- [ ] **Step 3: Dynamic metadata**

`generateMetadata` → title `{name} — {breed} for lease in Sicily`, description from personality.

- [ ] **Step 4: Verify + commit**

Run: load `/en/horses/<slug>` for a known slug — Expected: detail renders; unknown slug → 404.
```bash
git add -A && git commit -m "feat: horse detail pages"
```

---

## Task 9: Leasing page

**Files:**
- Create: `src/app/[locale]/leasing/page.tsx`

> Invoke **frontend-design** skill.

- [ ] **Step 1: Build page**

Sections: intro hero strip; expanded 6-step journey (reuse `HowItWorks` or a richer variant); the 3 tiers in full (reuse `LeaseTiers` with more detail + durations 3/6/12); `WhatsIncluded`; indicative pricing note; CTA to `/contact`. Page `metadata` targeting "horse leasing Sicily cost / leasing cavallo Sicilia".

- [ ] **Step 2: Verify + commit**

Run: load `/en/leasing` — Expected: renders all sections.
```bash
git add -A && git commit -m "feat: leasing page"
```

---

## Task 10: FAQ page

**Files:**
- Create: `src/app/[locale]/faq/page.tsx`

- [ ] **Step 1: Build page**

`SectionHeading` + `Accordion` list from `faqs.ts`. Closing CTA: "Still have questions? WhatsApp us." Page `metadata`. Add FAQ JSON-LD structured data for SEO.

- [ ] **Step 2: Verify + commit**

Run: load `/en/faq` — Expected: accordion expand/collapse works, keyboard accessible.
```bash
git add -A && git commit -m "feat: faq page with structured data"
```

---

## Task 11: Enquiry form + API route

**Files:**
- Create: `src/lib/enquirySchema.ts`
- Create: `src/components/enquiry/EnquiryForm.tsx`
- Create: `src/app/api/enquiry/route.ts`
- Create: `src/app/[locale]/contact/page.tsx`
- Test: `tests/enquirySchema.test.ts`

- [ ] **Step 1: Write the failing schema test**

`tests/enquirySchema.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { enquirySchema } from "@/lib/enquirySchema";

describe("enquirySchema", () => {
  const valid = { name:"Anna", email:"a@b.com", whatsapp:"+393331112233",
    level:"1.20m", discipline:"Showjumping", tier:"full", duration:6,
    goals:"Compete locally", videoUrl:"" };
  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a bad email", () => {
    expect(enquirySchema.safeParse({ ...valid, email:"nope" }).success).toBe(false);
  });
  it("requires a name", () => {
    expect(enquirySchema.safeParse({ ...valid, name:"" }).success).toBe(false);
  });
});
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test` — Expected: FAIL.

- [ ] **Step 3: Implement the Zod schema**

`src/lib/enquirySchema.ts`:
```ts
import { z } from "zod";
export const enquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  whatsapp: z.string().min(6),
  level: z.string().min(1),
  discipline: z.string().min(1),
  tier: z.enum(["half","full","sport"]),
  duration: z.coerce.number().int().positive(),
  goals: z.string().max(2000).optional().default(""),
  videoUrl: z.string().url().or(z.literal("")).optional().default(""),
});
export type Enquiry = z.infer<typeof enquirySchema>;
```

- [ ] **Step 4: Run to verify it passes**

Run: `npm test` — Expected: PASS.

- [ ] **Step 5: Build the API route**

`src/app/api/enquiry/route.ts` — `POST` parses JSON, validates with `enquirySchema`; on success returns `{ ok: true }` (MVP stub — log to server; TODO comment: wire to email/WhatsApp/CRM); on failure returns `400` with issues.

- [ ] **Step 6: Build the form (client component)**

`EnquiryForm` — fields per spec §5: name, email, whatsapp, `LevelSelector`, discipline, tier, duration, goals, and a **"send us a short video of you riding"** field with helper text. Reads `?horse=` and `?tier=` query params to pre-fill. Validates with the shared schema before POST to `/api/enquiry`; shows inline errors, a loading state, and a success confirmation. Accessible labels + `aria-invalid`.

- [ ] **Step 7: Build the contact page**

`/contact` — left: `EnquiryForm`; right: the four channels (WhatsApp button, email, phone, Instagram) + area/location note. Page `metadata`.

- [ ] **Step 8: Verify + commit**

Run: `npm test` — PASS. Run: submit the form in dev — Expected: success state; invalid input blocked.
```bash
git add -A && git commit -m "feat: enquiry form + validated api route + contact page"
```

---

## Task 12: Imagery, SEO plumbing, polish pass

**Files:**
- Create: `public/images/...` (or finalise Unsplash URLs), `src/app/sitemap.ts`, `src/app/robots.ts`
- Create: `src/app/[locale]/opengraph-image.tsx` (or static OG)
- Modify: per-page `metadata`

- [ ] **Step 1: Sitemap + robots**

`sitemap.ts` lists all routes × locales (home, horses, each horse slug, leasing, faq, contact). `robots.ts` allows all, points to sitemap.

- [ ] **Step 2: OG + favicon**

Add an OG image (triskelion + headline on olive) and a favicon derived from the triskelion.

- [ ] **Step 3: Metadata audit**

Confirm every page exports title + description with target keywords ("horse leasing Sicily", "leasing cavallo Sicilia", "lease a horse Sicily Italy").

- [ ] **Step 4: Responsive/a11y polish**

Manually check 375px and 1440px on every page; fix overflow, tap targets, contrast (AA), focus states.

- [ ] **Step 5: Verify + commit**

Run: `npm run build` — Expected: passes, sitemap/robots emitted.
```bash
git add -A && git commit -m "feat: seo plumbing, og image, responsive/a11y polish"
```

---

## Task 13: Final verification & deploy prep

- [ ] **Step 1: Full test + build**

Run: `npm test` — Expected: all PASS.
Run: `npm run build` — Expected: clean build, all routes prerendered.

- [ ] **Step 2: Lighthouse**

Run Lighthouse on `/en` (dev or preview). Expected: Performance, Accessibility, SEO each ≥ 90. Fix regressions.

- [ ] **Step 3: Manual QA checklist (against spec §8)**

All six routes render; horse detail generates from data; enquiry form validates + success; locale toggle switches routing; WhatsApp float present everywhere; mobile + desktop pass.

- [ ] **Step 4: Deploy to Vercel**

`vercel` (preview) → review → `vercel --prod` when approved. Capture the URL.

- [ ] **Step 5: Final commit / tag**
```bash
git add -A && git commit -m "chore: MVP complete" || true
```

---

## Self-Review notes (coverage vs spec)

- Brand/tokens → Task 1. Content model → Task 2. i18n → Task 3. Primitives → Task 4.
- Layout + WhatsApp float → Task 5. Home 11 blocks → Task 6 (+ EnquiryForm from Task 11).
- Horses grid → Task 7. Horse detail → Task 8. Leasing → Task 9. FAQ → Task 10.
- Enquiry form + API + Contact → Task 11. SEO/imagery/a11y → Task 12. Verification/deploy → Task 13.
- Out-of-scope items (blog, agriturismo, full IT translation, CMS, payments) intentionally excluded.
```
