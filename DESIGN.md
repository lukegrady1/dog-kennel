# DESIGN.md — [Kennel Name] Website

> Multi-page marketing site for a full-service dog kennel offering boarding, daycare, grooming, and training. Built for trust, conversion, and tail-wagging delight.

---

## 1. Project Overview

**Client:** [Kennel Name]
**Location:** [City, State]
**Tagline:** "Where every dog has their day." *(placeholder — refine with brand voice)*

**Primary Goals**
- Drive boarding & daycare reservations (primary CTA)
- Capture leads for grooming and training inquiries (secondary CTA)
- Build trust with first-time pet parents who are nervous about leaving their dog
- Showcase the facility, the team, and happy alumni dogs

**Target Audience**
- Working dog parents (25–55) needing daycare 1–5 days a week
- Travelers planning vacations and needing overnight boarding
- New puppy owners shopping for training and socialization
- Owners of high-energy or anxious dogs who need a vetted, caring facility

**Conversion Hierarchy**
1. **Book a Stay** (boarding/daycare reservation) — primary CTA, repeated throughout
2. **Schedule a Free Tour** — for hesitant first-time visitors
3. **Request a Quote** (grooming/training) — secondary services
4. **Call/Text Us** — sticky for mobile users

---

## 2. Aesthetic Direction

**Vibe:** Playful, friendly, sun-drenched — like the best dog park you've ever been to, bottled into a website. Energetic but never chaotic. Trustworthy but never sterile.

**Mood Board References**
- Casper the mattress brand's friendly approachability
- Bark.co's playful illustration style
- Outdoor Voices' warm, sunny photography
- A handwritten "Welcome" sign at a small-town bakery

**Design Principles**
- **Joyful, not juvenile** — playful elements that adults find charming, not childish
- **Real dogs, real moments** — photography of actual guests, not stock photos
- **Warmth over polish** — slightly imperfect details (hand-drawn icons, off-grid layouts) feel more human than pixel-perfect corporate
- **Confidence in white space** — let the photos and headlines breathe

---

## 3. Visual Identity

### Color Palette

```css
:root {
  /* Primary — sun-drenched, friendly */
  --color-cream:        #FDF6E9;   /* primary background */
  --color-marigold:     #F4A93D;   /* primary accent — CTAs, highlights */
  --color-sunset:       #E76F3C;   /* secondary accent — hover states, badges */

  /* Supporting — grounded, trustworthy */
  --color-forest:       #2D4A3E;   /* deep green — body text, headers */
  --color-clay:         #B85C3C;   /* terracotta — illustrations, dividers */
  --color-sky:          #A8C9D9;   /* soft blue — backgrounds, callouts */

  /* Neutrals */
  --color-bone:         #F5EFE0;   /* card backgrounds */
  --color-charcoal:     #1F2A24;   /* primary text */
  --color-stone:        #6B7068;   /* secondary text, captions */

  /* Functional */
  --color-success:      #5B8C5A;
  --color-error:        #C44536;
}
```

**Usage rules**
- Cream is the dominant surface — appears on ~70% of every page
- Marigold is reserved for CTAs and key highlights (no more than 3 marigold elements above the fold)
- Forest green carries the body copy weight — never use pure black
- Sky blue appears in supporting cards and the testimonials band for breathing room

### Typography

```css
/* Display — for hero, section headers */
font-family: 'Recoleta', 'Recoleta Alt', Georgia, serif;
/* Alternative if Recoleta unavailable: 'Fraunces' (Google Fonts) */

/* Body — readable, warm */
font-family: 'Söhne', 'Inter', system-ui, sans-serif;
/* Alternative: 'DM Sans' (Google Fonts) */

/* Accent — handwritten touches for personality */
font-family: 'Caveat', cursive;
/* Used sparingly: tagline accents, photo captions, "from our pack" notes */
```

**Type scale**
```
Display XL    72px / 1.05 / -0.02em   (hero headline desktop)
Display L     56px / 1.08 / -0.02em   (page headlines)
Display M     40px / 1.1  / -0.01em   (section headlines)
Heading L     28px / 1.2              (subsections)
Heading M     22px / 1.3              (card titles)
Body L        18px / 1.6              (lead paragraphs)
Body M        16px / 1.6              (default body)
Body S        14px / 1.5              (captions, metadata)
```

Mobile: scale down display sizes by ~30% (Display XL → 48px).

### Imagery Direction

- **Hero imagery:** Wide candid shots — dogs mid-zoomies, a groomer's hands on a happy spaniel, golden-hour boarding suite. Always real dogs, real staff. Warm color grade slightly amber-shifted.
- **Service imagery:** Square 1:1 framing for service cards. Tight crops on dog faces, paws, wagging tails.
- **Avoid:** Stock photos with watermarked smiles, generic "puppy on white background" shots, anything that screams "petfood ad."

### Iconography

Custom hand-drawn line icons (paw, bone, brush, leash, house, certificate). Slight wobble in the line weight — not perfectly geometric. If using a library, **Lucide** with custom stroke-width adjustments and rounded line caps.

---

## 4. Site Architecture

### Page Inventory

| # | Page | Slug | Purpose |
|---|------|------|---------|
| 1 | Home | `/` | Hero, service overview, social proof, primary conversion |
| 2 | Boarding | `/boarding` | Overnight stays — suites, pricing, what to bring |
| 3 | Daycare | `/daycare` | Daily play — schedule, packages, requirements |
| 4 | Grooming | `/grooming` | Bath, cuts, nail trims — service menu & pricing |
| 5 | Training | `/training` | Classes, private sessions, board-and-train |
| 6 | About | `/about` | Story, team, facility tour photos, values |
| 7 | FAQ | `/faq` | Common questions, vaccination requirements, policies |
| 8 | Contact | `/contact` | Form, hours, directions, phone, embedded map |
| 9 | Book a Stay | `/book` | Reservation form / booking widget |

**Optional Phase 2:**
- `/blog` — SEO content (puppy tips, seasonal care, training advice)
- `/gallery` — full photo gallery of guests
- `/team/[member]` — individual staff bios

### Global Navigation

**Desktop:**
```
[Logo]    Boarding · Daycare · Grooming · Training · About · FAQ · Contact    [Book a Stay →]
```

**Mobile:**
- Hamburger menu (left), logo (center), phone icon (right)
- Sticky bottom bar: `[Call] [Text] [Book a Stay]` — always visible on mobile

### Global Footer

- Three columns: Services / Visit Us / Stay in Touch
- Newsletter signup ("Get monthly pup tips & boarding deals")
- Social icons (Instagram primary — pet businesses live on IG)
- Hours, address, phone, email
- Trust badges: insured, bonded, [local vet partner], BBB if applicable
- Bottom row: copyright, privacy policy, terms

---

## 5. Page Designs

### 5.1 Home (`/`)

**Section 1 — Hero (the stunner)**

Layout: Full-bleed photograph, headline overlaid left, two CTAs.

- **Background:** Wide hero photo of 3–5 dogs mid-play in the outdoor yard, golden hour. Warm overlay gradient (cream-to-transparent, left to right) to ensure text legibility. Subtle ken-burns slow zoom on load.
- **Headline (Display XL, Recoleta):** "A vacation for your dog. Peace of mind for you."
- **Subhead (Body L):** "Full-service boarding, daycare, grooming, and training in [City]. Where tails wag from drop-off to pickup."
- **Primary CTA:** `Book a Stay →` (marigold button, forest text, lifts on hover)
- **Secondary CTA:** `Schedule a Free Tour` (ghost button with forest border)
- **Trust ribbon below CTAs:** "★★★★★ 4.9 from 280+ reviews · Family-owned since [Year] · Certified pet-care professionals"
- **Decorative element:** Hand-drawn paw print arc in the bottom-right corner, marigold, slight rotation animation on scroll

**Section 2 — Services Overview ("Everything your pup needs")**

4-card grid (2x2 on tablet, 4-across on desktop, 1-column mobile). Each card:
- Custom illustrated icon (sleeping dog / playing dogs / dog in tub / dog with trainer)
- Service name (Heading M)
- One-line value prop
- "Learn more →" link in marigold

Cards have a subtle `2px` cream-on-bone border, lift `4px` and rotate `-1deg` on hover.

**Section 3 — Why [Kennel Name] (social proof + differentiators)**

Split layout: left side photo of a staff member with a dog, right side three-up of value props with hand-drawn icons:
- "24/7 staff on-site" (no overnight alone time)
- "Climate-controlled suites" (cozy in every season)
- "Webcam access" (peek in anytime)

Below: a stat row in marigold band: `2,400+ happy guests · 12 years of tail-wagging · 48 5-star reviews this year`

**Section 4 — Meet Some Recent Guests**

Instagram-style 5-photo masonry grid of real dogs. Each with a `Caveat` font caption: "Biscuit, professional zoomies athlete." Pulls from IG feed if connected, otherwise hard-coded.

**Section 5 — Testimonials**

Sky-blue background band. Three stacked testimonial cards rotating in a slow carousel (or 3 visible on desktop). Each:
- Pull quote in Recoleta (Heading L)
- Owner name + dog name + photo of the dog
- 5-star marigold rating

**Section 6 — How It Works (booking flow demystifier)**

Three-step horizontal flow with hand-drawn arrows between steps:
1. **Book online or call** — "Pick your dates in 60 seconds"
2. **Drop off & meet the pack** — "Tour, intro, and a treat for the road"
3. **Relax — we've got it from here** — "Daily updates, photos, and a tired pup at pickup"

**Section 7 — FAQ Teaser**

Accordion of top 4 questions with "See all FAQs →" link. (Vaccinations, what to bring, half-day vs full-day, first-time discount.)

**Section 8 — Final CTA Band**

Full-width marigold band, large headline: "Ready to book your dog's next adventure?" with `Book a Stay →` button and phone number.

---

### 5.2 Boarding (`/boarding`)

- **Hero:** Photo of cozy suite with a sleepy dog. Headline: "Overnight stays that feel like home." CTA: `Reserve Boarding →`
- **Suite Tiers:** 3-card layout (Standard / Deluxe / Luxury) — shows photo of each suite type, square footage, included amenities, nightly rate.
- **What's Included:** Checklist with marigold checkmarks (4+ outdoor playtimes, climate control, twice-daily meals, cuddle time, nightly tuck-in)
- **What to Bring:** Friendly checklist (food, vaccination records, comfort item)
- **Pricing Table:** Clean, scannable. Multi-night discounts highlighted.
- **CTA Band:** "Holidays book out 6+ weeks ahead. Reserve your dates."

### 5.3 Daycare (`/daycare`)

- **Hero:** Action shot of 6 dogs mid-play. Headline: "Tired dogs are happy dogs." CTA: `Start Daycare →`
- **A Day in the Life:** Visual timeline (7am drop-off → morning play → nap → afternoon play → 6pm pickup) with photos at each step
- **Packages:** Single Day / 5-Pack / 10-Pack / Unlimited Monthly — pricing cards
- **Temperament Test:** Explainer that all dogs go through a free temperament test before joining the pack. Reassures the "is my dog ready?" question.
- **Requirements:** Vaccination list, age minimum, spay/neuter policy

### 5.4 Grooming (`/grooming`)

- **Hero:** Close-up of a freshly groomed face. Headline: "Looking good, feeling great." CTA: `Book Grooming →`
- **Service Menu:** Pricing table by size (toy / small / medium / large / XL) for: Bath & brush, Full groom, Nail trim, De-shed, Teeth brushing
- **Add-ons:** Fun extras (blueberry facial, paw balm, bandana)
- **Before & After Gallery:** 6-photo slider
- **Meet Your Groomer:** Bio + cert + photo

### 5.5 Training (`/training`)

- **Hero:** Trainer giving high-five to a dog. Headline: "Better behavior, stronger bond." CTA: `Schedule a Consult →`
- **Programs:**
  - Puppy Foundations (8 weeks)
  - Adult Manners (6 weeks)
  - Private Sessions (one-on-one)
  - Board-and-Train (boarding + daily training)
- **Methodology Statement:** Reassurance about positive reinforcement / no aversive methods
- **Trainer Credentials:** Logos of certifications (CPDT-KA, etc.)

### 5.6 About (`/about`)

- **Hero:** Founder + their dog, candid. Headline: "Our pack started with one good boy."
- **Origin Story:** 2–3 short paragraphs in Body L. Personal, warm, specific dates and details.
- **Meet the Team:** Grid of staff photos with names, roles, and "Favorite breed I've met" quote
- **Facility Tour:** 6–8 photo gallery of indoor/outdoor spaces with captions
- **Our Values:** 4 short principles with custom icons

### 5.7 FAQ (`/faq`)

- Search bar at top
- Categorized accordion: Booking & Policies / Vaccinations / Daycare / Boarding / Grooming / Training / Pricing
- "Didn't find your question?" CTA at bottom linking to contact

### 5.8 Contact (`/contact`)

- Two-column layout
- **Left:** Contact form (name, email, phone, dog's name, service interest, message). Submit triggers email + CRM lead.
- **Right:** Hours table, address with embedded Google Map, phone (click-to-call), email, "Drop in for a tour" callout
- Below: Photo of the front entrance so people know what to look for when they arrive

### 5.9 Book a Stay (`/book`)

- Multi-step booking form OR embedded booking widget (Gingr, PetExec, or custom)
- Step 1: Service type (boarding / daycare / grooming / training)
- Step 2: Dates & times
- Step 3: Dog info (name, breed, age, vaccination upload, special needs)
- Step 4: Owner info & confirmation
- Sticky progress indicator at top
- "Need help? Call us at [phone]" reassurance throughout

---

## 6. Component Library

### Buttons

```
Primary:   bg-marigold, text-charcoal, font-bold, rounded-full,
           px-8 py-4, hover: bg-sunset, translate-y(-2px), shadow-lg
Secondary: bg-transparent, text-forest, border-2 border-forest,
           rounded-full, hover: bg-forest, text-cream
Ghost:     text-marigold, underline-on-hover
```

### Cards

- Background: `bone`
- Border: `1px solid` cream tint
- Radius: `16px`
- Padding: `32px`
- Hover: lift `4px`, slight rotation (`-1deg` to `+1deg`, randomized for organic feel)

### Forms

- Inputs with `2px` forest border on focus
- Floating labels in stone, transition to forest on focus
- Error states in `--color-error` with friendly microcopy ("Oops — we need an email to reach you.")

### Navigation

- Desktop: transparent over hero, solid cream + shadow on scroll
- Mobile: full-screen overlay menu with staggered link reveal animation

### Animations

- Page load: hero text fades up with 100ms stagger between headline / subhead / CTAs
- Scroll reveals: sections fade in with `intersection observer`, 300ms duration
- Hover states: 200ms ease-out
- Reserved playful moment: paw print cursor trail on the home hero only (don't overuse)

---

## 7. Technical Stack

**Recommended:** Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + shadcn/ui (customized) + Vercel

**Why:**
- App Router for SEO-critical static pages (each service page targets local keywords)
- TypeScript for booking form type safety
- Tailwind for rapid iteration on the playful design system
- Framer Motion for the hero load and scroll reveals
- Vercel for instant previews and edge performance

**Integrations**
- **Booking:** Gingr API or PetExec (kennel-specific) — fallback to a custom form that creates leads in GoHighLevel
- **CRM:** GoHighLevel — captures leads from contact form, booking inquiries, newsletter
- **Email:** Resend for transactional (booking confirmations) + Mailchimp/GHL for newsletter
- **Analytics:** GA4 + GTM, with conversion events on `Book a Stay` clicks, form submits, and phone clicks
- **Reviews:** Google Reviews embed or BirdEye widget on home page
- **Photos:** Cloudinary or Vercel Image Optimization for the photo-heavy gallery and hero

**Performance Targets**
- LCP < 2.0s on 4G mobile
- Hero image: WebP, max 180KB, with `priority` flag
- All other images: lazy-loaded
- Lighthouse: 95+ Performance, 100 Accessibility, 100 SEO, 100 Best Practices

**SEO Foundation**
- Local schema.org markup (`LocalBusiness`, `AnimalShelter` or custom kennel type)
- Each service page targets `[service] [city]` (e.g., "dog boarding [city]")
- FAQ page with `FAQPage` schema for rich snippets
- Google Business Profile linked, NAP consistent across all footers
- Submit sitemap to GSC, programmatic alt text for all photos

---

## 8. Accessibility

- WCAG 2.1 AA minimum
- All marigold-on-cream combinations tested for 4.5:1 contrast (use forest text on marigold, never white)
- Skip-to-content link
- Keyboard navigation on all interactive elements
- Focus rings: `2px` forest outline with `4px` offset
- Form labels always visible (no placeholder-only)
- Reduced motion media query disables hero animations and scroll reveals

---

## 9. Content Tone of Voice

**Voice attributes**
- Warm, like a friend recommending their groomer
- Specific, never generic ("Biscuit had three potty breaks before lunch" beats "your dog will be cared for")
- Confident, never salesy ("We've got you" beats "We're the best")
- A little playful — occasional dog puns are welcome, but earn them

**Microcopy examples**
- 404 page: "Looks like this page chased a squirrel. [Back to Home]"
- Form empty state: "Tell us about your pup."
- Booking confirmation: "Pawsome — you're booked. Check your email for the details."
- Phone CTA: "Talk to a real human (and probably a dog) at [phone]."

---

## 10. Build Phases

**Phase 1 — MVP (Week 1–2)**
- Home, Boarding, Daycare, Contact, Book a Stay
- Mobile-first responsive
- Core booking form → GoHighLevel
- Google Business Profile linked

**Phase 2 — Full Site (Week 3–4)**
- Grooming, Training, About, FAQ
- Photo gallery integration
- Newsletter signup live
- Schema markup deployed

**Phase 3 — Optimize (Week 5+)**
- Blog launch with 5 seed posts (puppy tips, holiday boarding, etc.)
- A/B test hero headline and primary CTA copy
- Add live webcam if available
- Heatmap analysis (Hotjar) to refine conversion paths

---

## 11. Open Questions for Client

1. Do you have an existing booking system (Gingr/PetExec) we should integrate, or build the form custom?
2. Will you provide professional photography, or should we budget for a half-day photo shoot?
3. What's the founder/owner's story? (Critical for the About page)
4. Are there any specific certifications or partnerships to feature (local vet, training accreditations)?
5. Do you have an Instagram presence we should pull from?
6. Any specific competitors you want to position against or differentiate from?
7. Are there seasonal promotions or recurring deals to feature?
8. Do you offer pickup/drop-off transport, multi-pet discounts, or membership programs?

---