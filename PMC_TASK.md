# Production task

Build a reusable sales-demo website-generation system for independent automotive
garages using Next.js, TypeScript, Tailwind CSS, and Zod.

## System contract

- One client JSON plus a small client-assets directory must personalize the entire site.
- Support an equivalent of `npm run dev -- --client client-data.json`.
- Parse and validate raw JSON centrally, normalize defaults once, and pass normalized
  data into dumb rendering components.
- Keep generic data-loading/configuration infrastructure separate from
  `templates/automotive` so future dentist and restaurant renderers can be added.
- Do not expose dozens of visual knobs. Identity/content vary; the automotive design is controlled.
- Bad configuration must produce a useful development error.
- Optional data must disappear cleanly without empty sections or broken layouts.

## Automotive renderer

Implement reusable header, hero, services, about, trust metrics, gallery, location,
final CTA, footer, and persistent mobile WhatsApp action. Visitors must immediately
understand the business, repair offering, location, trust evidence, and contact action.

The design must feel trustworthy, local, physical, competent, restrained, and modern—not
like a SaaS dashboard. Use typography and whitespace for structure, subtle borders,
modest radii, rare shadows, no gradients, little animation, and real-photo-friendly
aspect-ratio crops. Mobile is the primary layout: large concrete Spanish CTAs, safe tap
targets, no overflow, compact services/gallery, and prominent WhatsApp/phone access.

Generate WhatsApp and telephone links from configuration. Allow an overridable Spanish
WhatsApp message. Generate metadata from client SEO data. Apply restrained client colors
through CSS variables. Never hardcode business names, contacts, services, testimonials,
ratings, warranties, colors, or asset paths inside reusable components.

## Fixtures and resilience

Provide materially different fixtures:
- `demo/garage-red.json`
- `demo/garage-blue.json`
- `demo/garage-minimal.json`

Cover missing logo, rating, warranty, gallery, about copy, and short service lists in tests.
Include usable placeholder/local demo assets without pretending stock imagery is real client evidence.

## Definition of done

- Changing JSON visibly personalizes all identity/content without TypeScript edits.
- Three fixtures render intentionally at mobile and desktop sizes.
- Configuration schema/normalization and conditional rendering have automated tests.
- WhatsApp, call, metadata, branding, and image paths derive from configuration.
- `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` pass.
- The result does not resemble a generic shadcn/SaaS template.
