# Trinàcria — Horse Leasing in Sicily

**Design spec** · 2026-06-23 · MVP (real production launch)

---

## 1. Purpose & Strategy

Build the first professional, bilingual horse leasing website for a Sicily-based
company. The market has total whitespace: structured horse leasing as a consumer
product does not exist in Sicily or Italy. The goal is to become the #1 search
result for "horse leasing Sicily" / "leasing cavallo Sicilia" within 6–12 months
against essentially zero competition.

The site is designed against the 10 principles in `Best Practice.md` (the
competitive intelligence report benchmarking 29 global leasing sites). Benchmarks
to match or beat: Karel Cox (86), Lincourt (79), INShowjumpers (77).

**Success criteria for the MVP**
- A premium, fast, responsive site that visually signals a serious business
  (not a template) — the design itself is the primary trust signal.
- Every one of the 10 principles is expressed in structure and content.
- A clear conversion path: visitor → named horse → enquiry (form / WhatsApp).
- Architected so Italian translation, a blog, and real content/CMS drop in later
  without rework.

---

## 2. Brand

| Element | Decision |
|---|---|
| Name | **Trinàcria** (the three-legged symbol of Sicily) |
| Tagline | *Horse Leasing in Sicily* / hero: "Ride under the Sicilian sun, all year round." |
| Logo mark | Spinning **triskelion** (three rotational blades + centre dot), gold |
| Display font | **Fraunces** (variable serif) |
| Text font | **Outfit** (sans-serif) |
| Palette | Olive `#1f2a23` · deep olive `#3a4a3c` · gold `#c9a24b` · sand `#e7dcc6` · cream `#f4efe6` |

Mood: Sicilian-estate / agriturismo-luxe — grounded, expensive, warm. Photography
leads; the gold accent is used sparingly for CTAs and the mark.

---

## 3. Architecture

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Deployed to Vercel.

**Why:** A custom-engineered React site is exactly what the report says signals a
serious business (cf. Lincourt's Next.js build). SEO-friendly, scales to many
horse pages + a future blog, deploys free on Vercel.

### Internationalisation (bilingual-ready, English first)
- Locale-prefixed routing: `/(en|it)/...` via App Router segment, default `en`.
- A typed translation dictionary per locale (`messages/en.ts`, `messages/it.ts`).
  English is fully written; Italian file exists with English fallback so the IT
  toggle works structurally and is filled in as a fast follow.
- A language toggle in the nav and footer.

### Content as data (no CMS yet)
Typed data modules under `src/content/` so non-engineers can edit and a CMS can
later replace them:
- `horses.ts` — array of horse profiles
- `leaseTiers.ts` — the three tiers + inclusions + indicative pricing
- `reviews.ts` — testimonials (name, location, rating, text, avatar)
- `faqs.ts` — questions & answers
- `team.ts` — trainer(s) + credentials
- `site.ts` — contact details, WhatsApp number, social links, FISE info

### Component boundaries
Each section is an isolated, single-purpose component consuming typed props:
`Nav`, `Hero`, `TrustBar`, `WhySicily`, `LeaseTiers`, `FeaturedHorses`,
`HowItWorks`, `WhatsIncluded`, `MeetTheTeam`, `Testimonials`, `FaqTeaser`,
`EnquiryForm`, `Footer`, `WhatsAppFloat`. Reusable: `HorseCard`, `Button`,
`SectionHeading`, `Badge`, `LevelSelector`.

---

## 4. Pages (MVP core set)

### 4.1 Home — 11-block flow (approved)
1. **Hero** — full-bleed image; eyebrow "The first horse leasing in Sicily";
   headline; dual CTA: *Find your horse* + *WhatsApp us a riding video*.
2. **Trust bar** — ★ Google reviews · FISE affiliated · 10–11 months riding/year.
3. **Why lease in Sicily** — 4 cards: year-round climate · native Sanfratellano
   breed · all-inclusive care · holiday-to-lease.
4. **Lease types** — 3 tiers, each with icon, inclusions, indicative "from €X/mo".
5. **Featured horses** — 3–4 `HorseCard`s → "Meet all our horses".
6. **How it works** — 6-step leasing journey.
7. **What's included** — what you pay vs what's covered.
8. **Meet the team** — named trainer + credentials + the Sicily story.
9. **Testimonials** — embedded Google-style reviews with names, photos, ratings.
10. **FAQ teaser** — 4 most reassuring questions → full FAQ.
11. **Enquiry section** — embedded `EnquiryForm` + WhatsApp/email/phone.
Plus sticky `WhatsAppFloat` and `Footer`.

### 4.2 Horses (`/horses`)
Filterable grid (discipline / level / availability) of named profiles via
`HorseCard`: photo, name, breed, level, one-line personality, availability pill.

### 4.3 Horse detail (`/horses/[slug]`)
Image gallery; spec table (breed, age, height, sex, level, disciplines);
honest, specific personality + "who is this horse right for" copy; availability
status; CTA "Enquire about [name]" (pre-fills the form) + WhatsApp. If booked,
"Join the waitlist" instead.

### 4.4 Leasing (`/leasing`)
Expanded 6-step journey; the 3 tiers in full with durations (3 / 6 / 12 months);
what's-included list; indicative pricing; embedded enquiry CTA.

### 4.5 FAQ (`/faq`)
Accordion answering the uncomfortable questions: injury, training with own
trainer, lease-to-buy credit, level suitability, what's included, cancellation.

### 4.6 Contact / Enquiry (`/contact`)
Full `EnquiryForm` + all four channels (WhatsApp, form, email, phone) + map/area.

---

## 5. Product Model (realistic placeholders, editable)

### Lease tiers
| Tier | Indicative | Includes | Durations |
|---|---|---|---|
| Half Lease | from **€280/mo** | 3 days/week riding, shared care, arena access, group lessons | 3/6/12 mo |
| Full Lease | from **€520/mo** | Exclusive horse, full care (vet checks, farrier), arenas, weekly training | 3/6/12 mo |
| Sport / Competition | from **€780/mo** | Competition-ready horse, coaching, show entries support, full care | 3/6/12 mo |

"What's included" explicitly states covered items (vet visits, farrier, arena
access, training sessions) vs lessee-paid extras, to eliminate cost anxiety.

### Horses (~6 profiles)
Mix of modern sport horses and the native **Sanfratellano** breed. Each: name,
breed, age, height, sex, level, disciplines, pedigree-style note, honest
personality, suitability, multiple photos (stock placeholder), availability
status. The Sanfratellano horses are the unique Sicily story no competitor copies.

### Enquiry form fields
name · email · WhatsApp number · **rider level selector**
(`<1.0m / 1.10m / 1.20m / 1.30m / 1.40m+` and a leisure↔advanced scale) ·
discipline · goals (free text) · preferred tier · preferred duration ·
**"send us a short video of you riding"** prompt with guidance.
Client-side validation; POST to a Next.js route handler that validates and
returns a success state (MVP stub, ready to wire to email/WhatsApp/CRM later).

---

## 6. Cross-cutting Requirements

- **WhatsApp** floating button on every page, pre-filled message template.
- **Trust signals shown, not claimed:** FISE badge, named trainer with verifiable
  credentials, embedded reviews with names + photos, venue/credential badges.
- **Imagery:** curated high-quality stock (Sicilian landscape, horses) via
  `next/image`, structured so real photos drop straight in.
- **Responsive** (mobile-first) and **accessible** (semantic headings, labelled
  form fields, alt text, keyboard-navigable accordion/filters, AA contrast).
- **SEO:** per-page metadata (title/description/OG), semantic heading hierarchy,
  zero-competition keywords woven into copy, sitemap + robots, fast Core Web
  Vitals.

---

## 7. Out of Scope (MVP) — noted for later

- Blog / SEO article engine (the long-tail keyword content strategy).
- Agriturismo "riding holiday + lease evaluation" page (Heinshof model).
- Full Italian translation (architecture ready; content is a fast follow).
- Real CMS, live Google Reviews API, payments, user accounts.

---

## 8. Verification

- Builds and runs locally (`next dev`) and production build passes (`next build`).
- All six routes render; horse detail pages generate from `horses.ts`.
- Enquiry form validates and shows success state.
- Language toggle switches locale and routing without errors.
- Lighthouse: performance/accessibility/SEO all strong on the homepage.
- Visual QA on mobile + desktop against this spec.
