---
version: 1
slug: "src-app-js"
primary_target: "src/App.js"
related_targets: ["src/Home","src/Masthead"]
---

# Home page (single-page site)

Scope: the public one-page site at `/` (src/App.js and its sections). Mode: Persuade.
Audience/job: the tonight-decider on a phone on the 101; planners reserving; gift buyers.
Action: Reserve on OpenTable, Directions, see tonight's acts. Proof: the live Google Calendar bill.
Constraints: keep Google Calendar feed, admin image-upload menus, Mailchimp (env-gated), gift card + Toast links. No AI anywhere. No loader.
Approved mock: .impeccable/mocks/rotogravure.html (user-approved 2026-11-29).

## Direction contract

THESIS: The Roxy as a 1920s rotogravure picture section whose lead story is tonight's bandstand. Refuses the dark gold-Deco speakeasy page and the pastel restaurant template.

OWN-WORLD: Gravure-brown ink (#3a2316, #1f140d) on halftone-dotted newsprint (#e9dfc8), one red accent (#a12f1b) for actions (Reserve, tickets), "on stage now", and today/selected markers (today's day and hours row, active menu tab, open-now status), plus the drop cap and seal star, as in the user-approved mock. League Gothic heads, Old Standard TT text, Libre Franklin labels. Column rules, double rules, ears, a printer's gramophone cut, the hero SVG logo as nameplate, the bulb ROXY wordmark on an ink band, Restaurant Guru 2019 as an ink seal on the lead plate.

STORY: Visitor sees open-now and hours, who is playing tonight and when the next set starts, then reserves or gets directions; scrolls to the week's bill, the menu sheet, hours, gift cards, last call.

FIRST VIEWPORT: Nameplate centered with ears (gramophone cut + live-music note left, open-now right), dateline, section index with red Reserve slug. Below: "Tonight on the Roxy stage" headline over the sepia gramophone plate with seal (left 1.75fr), "Now playing" bill column right with Reserve on OpenTable + Directions. Phone: nameplate, dateline with open status, headline, Now playing bill, actions, then plate; fixed bottom dock Tonight/Menu/Map/Reserve.

Deviation (cited): Reserve/Directions sit directly under the Now playing list rather than anchored to the column base as in the mock, so the primary action stays in the 1440x900 first viewport.

FORM: Rotogravure Amusements Page, position 4 of the grounded list, user-steered variation adding real brand assets. seed:f41846c18745c2e0

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
