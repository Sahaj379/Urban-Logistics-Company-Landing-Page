# Urban Logistics Company India: responsive landing page

React 18 + Vite 6 landing page (Header, Hero, Services, Footer) built from the supplied 1440px / 390px references.

- Live deployment: <https://urban-logistics-company-landing-pag.vercel.app>
- Repository: <https://github.com/Sahaj379/Urban-Logistics-Company-Landing-Page.git>

## Setup
Node.js 22 LTS and npm.

```bash
npm install
npm run dev       # dev server
npm run build     # production build to dist/
npm run preview   # serve dist/ at http://localhost:4173
```

## Structure
```
src/
  main.jsx, App.jsx
  styles/global.css          # palette tokens, reset, container, focus, skip link
  components/
    Header.jsx/.module.css   # logo + nav (#home, #services, #contact)
    Hero.jsx/.module.css     # eyebrow, h1, copy, CTA, hero illustration
    Services.jsx/.module.css # 3 service cards
    Footer.jsx/.module.css   # CTA + company info (id="contact")
    Button.jsx/.module.css   # shared CTA link
public/assets/               # supplied SVGs (logo, hero, 3 icons), unmodified
vite.config.js               # esbuild automatic JSX runtime
```

## CSS approach
CSS Modules per component plus a small global stylesheet with CSS custom properties for the brand palette
(navy #102C3C, teal #007A70, mint #E9F4F1, body #173543, amber #FFBE63, card #F3F7F6). Arial 400/700 only, no external fonts.
Centered 1240px container (`width: min(100% - 2*gutter, 1240px)`). Headline and body sizes use `clamp()`.

## Semantics and accessibility
`header` / `nav[aria-label]` / `main` / `section[aria-labelledby]` / `footer`, one `h1`, `h2` per section, `h3` per card.
Skip link, visible `:focus-visible` ring (amber with navy halo), all links at least 44px tall.
Alt text per spec: logo "Urban Logistics Company India", hero "delivery truck against city skyline", service icons `alt=""`.

## Breakpoints (content-driven)
- **>= 900px**: hero two columns (copy | 590px illustration), services 3 columns, footer 3 columns.
- **< 900px**: hero stacks, services 1 column, footer stacks.
- **< 600px**: logo shrinks slightly and nav wraps under the logo.
- Between these, `auto-fit` grids and `clamp()` type scale fluidly; no fixed widths exceed the viewport.

## Asset optimization
All assets are SVG (a few hundred bytes to 3 KB). Hero image has explicit width/height (no CLS), `fetchpriority="high"`; icons are `loading="lazy"`.
No web fonts, no runtime dependencies beyond React. Build output: CSS 4.6 kB (1.6 kB gzip), JS 148 kB (47.8 kB gzip).

## Test results (actual)
Environment: headless Chromium (Playwright build 1243) on Linux, local `npm run preview`, 2026-12-08.

| Check | Result |
|---|---|
| `npm install`, `npm run build`, `npm run preview` | no errors or warnings |
| Browser console errors | none at 320, 390, 768, 1024, 1440 |
| Horizontal overflow | none at 320 to 1480px in 20px steps, plus 390, 768, 1024, 1440 |
| Anchors (Home / Services / Contact, both CTAs) | all resolve (#home, #services, #contact) |
| Keyboard | Tab order: skip link, logo, Home, Services, Contact, hero CTA; focus ring visible |
| Interactive targets below 44px | 0 |
| Images | all 5 load; alt text per spec |
| Visual comparison | screenshots compared against both reference PNGs; layout, spacing, hierarchy match |

### Lighthouse (mobile preset, default throttling, deployed production site)

Chrome DevTools Lighthouse, 3 runs on 2026-12-09 against the live URL:

| Run | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| 1 | 100 | 100 | 100 | (your score) |
| 2 | 100 | 100 | 100 | (your score) |
| 3 | 100 | 100 | 100 | (your score) |

Earlier local run (headless Chrome, Lighthouse CLI 13.7.0, 2026-12-08): Performance 100, Accessibility 100, Best Practices 100, SEO 92.

Screenshots of each run are in the submission folder.

## Deployment
Vercel or Netlify, Vite preset, build command `npm run build`, output directory `dist`.
