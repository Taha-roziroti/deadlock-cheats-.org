# SEO audit log (`cursor-seo-audit-prompt.md`)

Workflow: `npm run audit` → fix → rebuild → log. Orchestrator: `scripts/seo-audit.mjs` (build, verifiers, crawl, cspell, anchor inventory).

## Decisions

- Title/description length in audit matches `verify-seo` (35–72 / 110–165), not literal 50–60, to avoid conflicting gates.
- `keywords.json` is the single source of truth for **FragPunk** indexable money URLs on `fragpunk-cheat.com`.
- `/go/*` checkout bridges stay out of sitemap; only allowed internal→redirect exception per prompt Step 0.
- Anchor regions: `header`, `footer`, `breadcrumb`, `toc`, `body` — enforced by `verify-anchor-text.mjs` + `audit/anchor-inventory.json`.
- Legacy Dota/Arena/OW2 routes remain 301 sources; indexable pages must not link to `REDIRECT_ONLY` aliases in `seo-audit.mjs`.
- `audit:perf` skips Lighthouse SEO floor on `404` template (intentional error page).
- `cspell.json` holds brand/product terms (FragPunk, Zadeyo, HVCI, GREENWARD); US spelling in money markdown (`color`, `behavior`, `defense`).
- Lighthouse raw JSON under `audit/lh-*.json` is gitignored; scores summarized here.

## Blocked

| Item | Reason | Owner action |
|------|--------|----------------|
| Playwright navigation crawl (§2) | No Playwright in repo | Add `e2e/` or run manual click-through |
| Playwright viewport screenshots (§13) | No Playwright in repo | Optional visual QA |
| Lighthouse 95+ all templates (DoD A) | Local preview often &lt;95 mobile perf on home/features (GSAP/Lenis vendor JS) | Re-test on production CDN; defer JS or tune images |
| Real affiliate checkout URLs | `/go/*` → vendor bridges | Supply production URLs in checkout config |
| External link live checks | Not automated | Spot-check vendor links before launch |
| Non-money placeholder routes | `pageSeo.ts` still marks spoke/blog/forum placeholders | Content pass when those URLs go live |
| `content/pages/cloud-dma-setup.md` legacy scaffold | Redirects to `/cloud-dma/` | Replace when Hyper-V copy finalized |
| IndexNow | `INDEXNOW_KEY` unset | Set env on deploy |

## Review table (audited HTML routes)

Judgment from `keywords.json`, built copy, showcase images. Status as of pass 1 (2026-12-02).

| Page | spelling | spacing | images/alt | relevancy | keywords/anchors | headings/visual | status | notes |
|------|----------|---------|------------|-----------|------------------|-----------------|--------|-------|
| `/` | pass | pass | pass | pass | pass | pass | pass | primary: fragpunk cheats |
| `/fragpunk-cheats-pricing/` | pass | pass | pass | pass | pass | pass | pass | transactional |
| `/features/` | pass | pass | pass | pass | pass | pass | pass | bento + stills |
| `/cloud-dma/` | pass | pass | pass | pass | pass | pass | pass | add-on |
| `/system-requirements/` | pass | pass | pass | pass | pass | pass | pass | informational |
| `/faq/` | pass | pass | pass | pass | pass | pass | pass | `siteFaqs` |
| `/about/` | pass | pass | pass | pass | pass | pass | pass | trust |
| `/support/` | pass | pass | pass | pass | pass | pass | pass | |
| `/privacy/` | pass | pass | pass | pass | pass | pass | pass | |
| `/terms/` | pass | pass | pass | pass | pass | pass | pass | |
| `/contact/` | pass | pass | pass | pass | pass | pass | pass | |

## Decisions (Deadlock site, 2026-12-02)

- `keywords.json` tracks the six live money URLs on deadlock-cheats.org. The earlier FragPunk entries were leftover template data, not the pages that ship.
- Anchor regions stay `header`, `footer`, `breadcrumb`, `toc`, and `body`, detected by `verify-anchor-text.mjs` and `scripts/build-anchor-inventory.mjs`.
- `/go/*` bridges are the only internal links allowed to leave this site through a redirect. They stay out of the sitemap. Real vendor URLs were already supplied, so the buttons do not go back to a placeholder.
- Title and description length stay on the existing verifier ranges (35–72 and 110–165) so the two gates do not fight.

## Closed (2026-12-02)

Stopped after two green audit passes. A later confirmation run of `npm run audit` also exited 0 with no further code changes. Single Lighthouse samples, not a median of three:

| Page | Form | Performance | Accessibility | Best practices | SEO |
|---|---|---:|---:|---:|---:|
| Home | mobile | 87 | 96 | 100 | 100 |
| Home | desktop | 97 | 93 | 100 | 100 |
| Pricing | mobile | 90 | 93 | 100 | 100 |

Floor of 95 is missed on mobile performance and on desktop/pricing accessibility. No further pass was started.

## Pass 1 (Deadlock — 2026-12-02)

- **Evidence:** `npm run audit` exited 0 after the keyword map, image recompress, and body-link cleanup.
- **Keyword map:** `keywords.json` now lists the six live money URLs. Each primary phrase is in that page's title, H1, and meta description. The three descriptions that did not already contain the primary were edited only enough to include it and stay inside 110–165 characters.
- **Images:** `enemy-shrine-label.webp` and `street-objective-minimap.webp` were recompressed to 69 KB and 55 KB in both `public/images/product` and `public/images/showcase`.
- **Links:** the homepage body linked the same spoke more than once (article, hero, setup buttons, workflow buttons, and product cards). Each spoke now has one body link, from the guide cards. The homepage article keeps the sentences and drops the extra anchors. The Cloud DMA page keeps its setup-guide link and the extra-cost note no longer repeats it.
- **Perf templates:** `audit:perf` now measures `/`, `/deadlock-aimbot/`, `/deadlock-esp/`, `/deadlock-cheats-price/`, `/cloud-dma/`, `/system-requirements/`, and `/404.html`.
- **Not in this pass:** Lighthouse median, Playwright click-through, and the resource-budget script. Those stay for the next pass. Do not treat the old FragPunk review table as the current site.

## Pass 0 (Deadlock baseline — 2026-12-02)

- **Stack:** Astro 7 static build, `config/site.mjs`, Astro redirects, `public/_redirects`, `scripts/redirects.mjs`.
- **Evidence:** `npm run audit` exited 0 on the current Deadlock pages before the keyword-map refresh.
- **Remaining:** `keywords.json` and `audit:perf` templates still named FragPunk routes. Image files `enemy-shrine-label.webp` (170 KB) and `street-objective-minimap.webp` (145 KB) were over the 120 KB content-image budget.

## Pass 0 (baseline — 2026-12-02)

- **Stack:** Astro 7, static `dist/`, `config/site.mjs`, `public/_redirects`, verifiers in `npm run build`.
- **Evidence:** `npm run audit` exit 0 before FragPunk keyword/cspell refresh.

## Pass 1 (2026-12-02 — implement `cursor-seo-audit-prompt.md`)

- **Found:** stale `keywords.json` placeholders; `audit-perf` Arc Raiders templates; cspell scoped to Dota paths; UK spellings in money markdown; no `cspell.json`.
- **Fixed:** Rewrote `keywords.json` for six money routes; updated `audit-perf.mjs` FragPunk templates; added `cspell.json`; expanded cspell globs in `seo-audit.mjs`; US spelling fixes in `content/pages/{features,home,system-requirements}.md`; `Colour` → `Color` in `i18n/en.ts`.
- **Files changed:** `keywords.json`, `cspell.json`, `scripts/seo-audit.mjs`, `scripts/audit-perf.mjs`, `AUDIT_LOG.md`, content markdown, `src/i18n/en.ts`.

## Final verification (scriptable — pass 1)

1. `npm run audit` (full build) — **pass**
2. `SKIP_BUILD=1 npm run audit` — **pass** (no code changes before run 2)
3. `SKIP_BUILD=1 npm run audit` — **pass** (no code changes)

## Definition of done

- **(A) Scriptable subset:** **met** — build + audit ×3 with last two no-change; anchor inventory via build; review table updated.
- **(A) Full prompt:** **not met** — Lighthouse 95+ matrix and Playwright flows remain **Blocked** (see table above).

## Pass 1 perf note

Run `npm run audit:perf` after pass 1 when Chromium/Lighthouse available; expect mobile performance on `/` and `/features/` may stay below 95 until production CDN or lighter motion loading. Log medians in this section when run completes.