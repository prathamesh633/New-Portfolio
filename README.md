# Prathamesh Bhujade · Portfolio

[![CI/CD](https://github.com/prathamesh633/New-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/prathamesh633/New-Portfolio/actions/workflows/ci.yml)

Personal site of a DevOps engineer: featured case studies with architecture diagrams, a filterable project grid, experience, tech stack, GitHub activity and contact details.

**Live:** https://prathamesh633.github.io/New-Portfolio/

## How this site is built and deployed

A static [Astro](https://astro.build) site: TypeScript components, hand-written CSS, and about 36 kB of JavaScript for theme, filters and motion. The delivery pipeline is treated like a production service.

```
push / pull request / daily schedule
  └─ lint      ESLint + Stylelint + astro check (types)
  └─ build     astro build → dist/
  └─ validate  html-validate on every generated page
  └─ audit     Lighthouse CI: performance, accessibility, best practices, SEO ≥ 0.9
  └─ gate      master only: lists [ADD …] / [CONFIRM …] placeholders left
  └─ deploy    master only: dist/ → GitHub Pages
```

All of it is one workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

- Pull requests run every stage except the gate and deploy, so a broken page or a performance regression fails before merge.
- The content gate (`scripts/check-content.mjs`) lists every page that still has a placeholder. It only warns for now; set the repository variable `STRICT_CONTENT_GATE` to `true` (Settings → Secrets and variables → Actions → Variables) to make it block deploys.
- Only `dist/` is published. The deploy job is the only one with `pages: write` / `id-token: write`; everything else is read-only.
- A daily scheduled run rebuilds the site so the GitHub activity heatmap stays current.
- Every page footer shows the commit SHA it was built from.

### GitHub activity

The contribution heatmap is fetched from GitHub's public contribution calendar **at build time**, so visitors never call GitHub and no token is needed. If the fetch fails, the build uses `src/data/github-cache.json` instead. Refresh that fallback with `npm run github:cache`.

## Run it locally

Requires Node 22.12+ (see `.nvmrc`).

```sh
npm ci
npm run dev             # dev server at http://localhost:4321/New-Portfolio/
npm run check           # lint + types + build + HTML validation (CI minus Lighthouse)
npm run check:content   # the release gate: lists placeholders left per page
npm run preview         # serve the production build
```

## Editing content

Almost everything is in one typed file, **[`src/data/site.ts`](src/data/site.ts)**: profile and links, stats, experience, education, certifications, skills, and every project (including the case-study write-ups). Components only decide how things look.

| What | Where |
| --- | --- |
| Text, links, projects, roles, skills | `src/data/site.ts` |
| Architecture diagrams | `src/data/diagrams/<name>.json` (nodes, edges, zones) |
| Colours, type scale, spacing | `src/styles/tokens.css` |
| Components | `src/components/` (Section, Button, Chip, FeaturedProject, ProjectCard, FilterTabs, Timeline, …) |
| Résumé PDF | content comes from `site.ts`; regenerate with `npm run build && npm run resume` |
| Social card image | `scripts/og-card.html`, then `npm run og` |

Anything not yet known is written as `[ADD …]` or `[CONFIRM …]`. It renders as a visible placeholder on the site, is left out of the résumé, and is listed by the content gate until replaced.

To feature a different project, set `featured: true` on it in `site.ts`. A project with a `caseStudy` gets its own page at `/projects/<slug>/`.

## Design system

- **Palette:** warm neutrals with one amber accent, defined once with `light-dark()` for light and dark themes. Extra tokens (`--accent-soft`, `--accent-line`, `--shadow`) are tints mixed from the same colours. All text pairs meet WCAG AA.
- **Type:** IBM Plex Sans for text, IBM Plex Mono for labels, chips and metadata, on a fluid type scale.
- **Shape:** one 4px radius, a 4px spacing scale, hairline borders and soft elevation on hover.
- **Motion:** smooth scrolling (Lenis), staggered reveals and count-ups (Motion), animated filters, and a slow drift of config snippets behind the hero. All of it is switched off under `prefers-reduced-motion`.
