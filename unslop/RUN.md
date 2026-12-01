# Unslop run — fragpunk-cheat.com (home + money + product)

unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

## Mode

**Light slop** — FragPunk site already uses real showcase stills, sentence-case section eyebrows, and a warm ink ramp. This pass removed template tells (uppercase shout labels, pill badges, hover lifts, placeholder copy) without changing section order, URLs, or SEO.

## Direction

- **Product.** Listed FragPunk PC tools (aim, ESP, radar, Cloud DMA) for buyers who compare screenshots and requirements before checkout.
- **Character.** Tactical, direct, steady — reads like match notes, not a launch party.
- **World.** Dim corridors, HUD glass, monochrome gear with one accent for actions.
- **Moments.** Hero key art + in-match stills in the features bento and home gallery; pricing figures in the hero metrics row.
- **Signature.** Tabular price figures (`$35`, `$150`, `$50`) and showcase frames tied to real HUD stills — not generic “AI workflow” art.

## Audit (signs found → fix)

| Sign | Where |
| --- | --- |
| Uppercase tracked product labels | `ProductHero.astro`, `ProductPageHero.astro`, `ProductInfoSections.astro` |
| `font-bold` / 700 headings on marketing cards | `FeaturesSection`, `HomeGuidesSection`, `HomeLanding`, product headers |
| Glowing-style pill workflow badge | `workflow-section.css` `.workflow-section__badge` |
| Primary-colored uppercase eyebrows | `product-experience-section.css` |
| Uppercase compat terms | `product-cheat-page.css` `.product-compat-list__term` |
| `hover:-translate-y` on cards | `CatalogCard.astro`, `FeaturesSection.astro` |
| Placeholder good-to-know / limitations | `products.ts` |
| Radial primary wash on forum | `forum.css` |
| Uppercase 404 label | `404.astro` |

Skipped: hero neutral scrims (readability, not hue gradients); Starwind `transition-all` in vendor components; SplitText; forum tone gradient cards (legacy page, low traffic); story video (`story.html` / Playwright) — not requested.

## Passes (summary)

1. **Spacing** — No arbitrary spacing churn; existing 4px-scale Tailwind kept.
2. **Color** — Eyebrows/labels use muted foreground; workflow badge loses inverted pill; forum page background flattened to `--background`.
3. **Icons** — Lucide already unified; no emoji in chrome.
4. **Copy** — Product `goodToKnow` / `limitations` replaced with specific, checkable guidance (no new claims).
5. **Type** — Sentence case labels; `font-semibold` (600) instead of bold on marketing headings; tabular nums on hero stat in WhySetup.
6. **Layout** — Unchanged (asymmetric hero + bento already on-brand).
7. **Details** — Quieter workflow badge, compat list terms, product-experience callout tags.
8. **Visuals** — Existing showcase pipeline kept (real match stills).
9. **Motion** — Removed card hover lift per unslop; scroll reveals (GSAP) unchanged.

## Verification

- `npm run build` and `npm run audit` after edits.
- No Playwright story render (optional per skill).

## Story video

Not built. To render later: duplicate home into `unslop-story/story.html` per skill, then `node unslop/scripts/story.mjs unslop-story/story.html unslop-story.mp4` (requires Playwright + ffmpeg).