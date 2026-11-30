# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: the tonight-decider.** Locals and visitors on Coast Hwy 101, usually on a phone, deciding whether to go to The Roxy tonight. They want to know: are you open, who's playing, can I walk in, how do I get there.
- **The planner.** Someone booking dinner for a date or group (reserves via OpenTable), or checking the menu ahead of time.
- **The gift buyer.** Buying a gift card online (egift.technology), heaviest around the holidays.
- **The owner/staff (admin).** Updates menu images through the `/admin` back office (WorkOS login) and keeps the Google Calendar of performers current.

## Product Purpose

The marketing site for The Roxy Encinitas, a 1920s-style restaurant and bar with live music every night it's open. Success is a visitor quickly learning what's on tonight and either walking in, reserving, or buying a gift card.

## Positioning

A neighborhood restaurant and bar on Coast Hwy 101, established 1978, with live music nightly from local acts, classic cocktails, and shared plates in a 1920s-ambiance room. The live calendar of real performers is the differentiator a neighboring restaurant can't copy.

## Operating Context

- Address: 517 S Coast Hwy 101, Encinitas, CA 92024.
- Phone: 760.230.2899 (from code; **confirm** — a "760.492.ROXY" number was seen on the live page and is unresolved).
- Email: info@roxyencinitas.com · Band booking: booking@roxyencinitas.com.
- Walk-ins welcome. Reservations via OpenTable (the single reservation provider going forward; Yelp link retired).
- Cover charge and age policy: **undecided / not stated** — do not claim either.
- Hours:
  - Sun 10 AM–10 PM · Mon Closed · Tue–Wed 11:30 AM–10 PM · Thu 11:30 AM–11 PM · Fri 11:30 AM–12 AM · Sat 11 AM–12 AM
  - Happy hour: 3–6 PM, Tue–Sun
  - Lunch: Tue–Sat 11:30 AM–3 PM; Sun 10 AM–3 PM
  - Brunch: Sat 11 AM–3 PM; Sun 10 AM–3 PM
- Sister venue: Broadway Roxy, 554 S Broadway, Denver, CO (broadwayroxy.com) — a footer mention only.

## Capabilities and Constraints

- Performer schedule comes from the public Google Calendar `info@roxyencinitas.com` via the Calendar API; event `description` holds details and `location` currently holds a ticket URL. Must keep working.
- Menus (Specials, Dinner, Brunch, Lunch, Desserts, Drinks) are images uploaded by the owner in `/admin` → Cloudinary → Netlify Blobs via `netlify/functions/menu-images.js`. Menus stay image-based; the site presents them (sharp, zoomable, downloadable, "updated" date). No text extraction.
- **No AI in any site or admin workflow.**
- Email list signup via Mailchimp (`netlify/functions/subscribe.js`), gated by `REACT_APP_ENABLE_EMAIL_CAPTURE`; offer is 10% off the next in-person order.
- Gift cards: https://egift.technology/Main.aspx?key=theroxy. Online shop: Toast.
- Stack: React (Create React App), deployed on Netlify; Material-UI v4 and FullCalendar v6 present.
- Known gap: the menu-images POST endpoint has no admin auth check.

## Brand Commitments

- Name: The Roxy Encinitas. "Est. 1978."
- Owner's binding direction: keep the old-school gramophone speakeasy vibe; modernize everything else.
- Existing assets to keep: hero SVG logo (`src/Home/Home.jsx`), gramophone icon (`src/images/gramophone_logo_white.png`), marquee-bulb ROXY wordmark (`src/images/roxy_blocks.png`), gramophone hero photo (`src/images/gramophone_ivory.jpg`).

## Evidence on Hand

- Real: the live performer calendar, uploaded menus, hours above, address/contact.
- Photos are stock (gramophone, wood, barrels); there are no photos of the actual room, stage, or drinks in the repo. Do not present stock as the venue.
- Restaurant Guru "Recommended 2019" badge exists but is dated.
- No testimonials, press, or reviews on hand; do not fabricate them.

## Product Principles

1. Tonight first: what's playing and whether we're open beats everything else.
2. The music is the product; the calendar deserves to be the centerpiece, not a widget.
3. The owner's workflow stays simple: upload an image, edit a calendar event, done.
4. One way to reserve, and walk-ins are welcome.
5. Atmosphere through craft, not stock photos or filler prose.

## Accessibility & Inclusion

WCAG 2.1 AA as the working standard: text contrast, keyboard-reachable events and menus, meaningful alt text, reduced-motion respected.
