# Spaceship Earth — fidelity ledger

QA viewport: 1536 × 1024 desktop, 390 × 844 mobile. Browser: Codex in-app Chromium browser against the local Vite server.

| Comparison point | Concept evidence | Render evidence | Resolution |
| --- | --- | --- | --- |
| First-viewport composition | `01-hero.png` uses a left editorial headline, right toy globe, quiet manual header, and the next chapter peeking below. | Browser hero preserves the same split, scale contrast, orbital annotation, orange CTA, and orange chapter preview. | Hero height was reduced to 92svh and the stage rebalanced so the next chapter is visible at 1536 × 1024. |
| Typography | Concepts use oversized condensed display type, readable grotesk copy, mono instrument labels, and an editorial serif for explanatory material. | Barlow Condensed, IBM Plex Sans/Mono, and Source Serif 4 reproduce those roles throughout the implementation. | Long glossary terms were reduced slightly after screenshot review to prevent awkward single-letter wrapping. |
| Palette and texture | Warm ivory paper, black technical ink, cobalt, signal orange, solar ochre, and pale cyan. | The same semantic palette is locked in CSS tokens; subtle paper grain and registration rules are shared across sections. | No material color mismatch remains. |
| Container model | Open manual spreads, hard rules, chapter bands, folios, rails, and lists—not rounded cards. | Situation, principles, context, notes, and footer use open ruled layouts. The crew check uses one deliberate paper instrument panel. | Matches the concept family; no generic card grid was introduced. |
| Globe treatment | A tactile, oversized, cartoony geodesic planet with domes, trees, turbines, solar panels, clouds, capsule, and orbit lines. | The browser renders an original interactive WebGL planet with those same object families, low-poly faceting, geodesic shells, hotspots, shadows, drag, inertia, and focus motion. | Intentional medium change: the concept is a raster design reference; production is procedural 3D so it can be explored. |
| Situation report | `02-situation.png` pairs a full orange chapter band with a large statement, a vessel diagram, and four inventory rows. | Browser render keeps the same hierarchy and inventory labels; the central drawing is an original code-native systems diagram. | Diagram is intentionally simpler than the concept cutaway so it remains crisp, original, and responsive. |
| Principles index | `03-principles.png` uses side rails, six ruled entries, one cobalt selection, object glyphs, and a folio. | Browser implementation preserves that anatomy and adds accessible expandable explanations and source notes. | Selected content is taller than the compact concept quote because the production version carries the accessible overview copy. |
| Closing action | `04-field-notes.png` shifts to dark navy with a giant headline, three checks, an orange action, and a globe horizon. | Browser render keeps the navy/ivory/orange composition, horizon, directives, and adds a functioning five-question crew action log. | Intentional functional expansion; checklist, textarea, progress, confirmation, and reset behavior were verified. |
| Responsive behavior | Concepts specify the desktop design language. | At 390px the hero, globe, chapter banner, principle accordion, crew check, notes, menu, and footer preserve hierarchy without horizontal scrolling. | Globe overflow and mobile-menu persistence were found in QA and fixed. |

## Above-the-fold copy lock

- Exact: “A manual for our only spaceship.”
- Exact: “Buckminster Fuller asked us to see Earth as a finite vessel with no instruction book — and ourselves as its crew.”
- Exact: “BEGIN THE MANUAL”
- Exact navigation: “THE SITUATION”, “THE PRINCIPLES”, “FIELD NOTES”
- Intentional manual chrome: folio/figure codes, vessel/crew coordinates, and the motion control. The motion control is an accessibility affordance paired with `prefers-reduced-motion` support.

No fixable visual mismatches remain after the final concept/render review.
