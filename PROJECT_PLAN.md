# Personal Website — Project Plan

A personal site with two jobs:

1. **Portfolio** — who I am, what I've built, how to reach me.
2. **Games hub** — a home for my web game projects, where each one gets a page and a link to play it.

The first game, **Ulticause Graph** (the "Why?" game, repo `JTylerBoylan/Why`), already exists and is set up to deploy on Railway. Portfolio content will be supplied during implementation.

---

## 1. Goals and non-goals

**Goals**
- Fast, simple, mostly static site that's cheap (ideally free) to host.
- Adding a portfolio project or a new game means adding one content file, not editing page code.
- Each game keeps its own repo, stack and deploy. The site links to them and doesn't depend on their internals.
- Looks good on phones; accessible; decent SEO and link previews.

**Non-goals (for v1)**
- No CMS or admin panel. Content lives in Markdown in the repo.
- No user accounts, comments or shared backend for the main site.
- No blog (the structure leaves room to add one later).

---

## 2. Key constraint from the existing game

Ulticause Graph is a full server app: Next.js 15, Postgres + pgvector, a local embedding model, and the Claude API. It runs as a roughly 1.7 GB Docker image on Railway. Its production config also shapes how the site can include it:

- It sends `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'`, so **it can't be embedded in an iframe** on the portfolio.
- Players can keep their own Anthropic API key in browser storage, so **it should keep its own origin** and not be path-proxied under the main site (`example.com/games/why`), which would share storage with everything else on that domain.

**Decision:** server-backed games run as their own Railway service on their own **subdomain** (for example `why.<domain>`). The main site gives each one a detail page with a "Play" button that links out to it.

Future games that are purely client-side (canvas/JS/WASM, no server) can be hosted *inside* the main site under `/games/<slug>/play/` instead. The game registry (section 5) supports both.

---

## 3. Architecture

```
<domain>                 → Main site (static, Astro)
  /                        Home: intro, featured work, featured games
  /projects                Portfolio index
  /projects/<slug>         Project case study
  /games                   Games index
  /games/<slug>            Game page: description, screenshots, Play button
  /games/<slug>/play/      (static games only) the game itself
  /about                   Bio, skills, résumé download
  /contact (or footer)     Email/socials

why.<domain>             → Ulticause Graph (Railway service + pgvector DB)
<game>.<domain>          → future server-backed games, one Railway service each
```

### Stack

| Piece | Choice | Why |
|---|---|---|
| Framework | **Astro** (static output) + TypeScript | Content-first, ships almost no JS by default, Markdown/MDX content collections with typed frontmatter, and lets me drop in a React/Svelte component wherever something needs to be interactive. |
| Styling | Plain CSS with custom properties (design tokens), or Tailwind if preferred | Small site; tokens make light/dark mode easy. |
| Content | Astro content collections (`src/content/projects`, `src/content/games`) | One Markdown file per item, validated by a Zod schema. |
| Hosting (main site) | **Cloudflare Pages** (recommended) or a static service on Railway | Static hosting is free on Cloudflare Pages with a global CDN and preview deploys per branch. Railway also works if I'd rather manage everything in one dashboard, but it bills for an always-on container. |
| Hosting (games) | **Railway**, one service per server game | Already chosen and configured for Ulticause Graph. |
| DNS | Cloudflare (or the registrar's DNS) | Apex → site host; `why` CNAME → Railway custom domain. |
| Analytics (optional) | Cloudflare Web Analytics, Plausible, or none | Privacy-friendly, no cookie banner needed. |

---

## 4. Repo layout

```
Website/
  astro.config.mjs
  package.json
  public/
    resume.pdf
    favicon.svg
    og/                        default social preview image(s)
  src/
    content/
      config.ts                collection schemas (projects, games)
      projects/<slug>.md
      games/<slug>.md
    assets/                    images processed by Astro (thumbnails, screenshots)
    components/                Header, Footer, ProjectCard, GameCard, PlayButton, TagList…
    layouts/                   BaseLayout (head/SEO/theme), PageLayout
    pages/
      index.astro
      about.astro
      projects/index.astro
      projects/[slug].astro
      games/index.astro
      games/[slug].astro
    styles/
      tokens.css               colors, spacing, type scale, light + dark
      global.css
  games/                       (later) source or build output of static games
  PROJECT_PLAN.md
```

---

## 5. Content models

### Game (`src/content/games/<slug>.md`)

```yaml
---
title: Ulticause Graph
slug: why
tagline: Keep asking "Why?" until you reach the root cause.
status: live            # live | beta | in-development | archived
hosting: external       # external = own server/subdomain; static = served from this site
playUrl: https://why.<domain>
repoUrl: https://github.com/JTylerBoylan/Why   # omit if private
thumbnail: ../../assets/games/why/thumb.png
screenshots: []
tech: [Next.js, Postgres, pgvector, Claude API, Railway]
featured: true
released: 2026-12-xx
---
Longer description: how to play, what's interesting about how it's built
(shared explanation graph, dedup via embeddings + LLM same-claim checks,
capped free AI turns), what I learned.
```

### Project (`src/content/projects/<slug>.md`)

```yaml
---
title:
summary:            # one line for cards
role:               # what I did
period:             # e.g. 2025–2026
tech: []
links: { live:, repo:, writeup: }
thumbnail:
featured: false
order:              # manual sort on the index
---
Case study body: problem → approach → result.
```

The schemas live in `src/content/config.ts`, so a missing field or a typo fails the build instead of shipping a broken page.

---

## 6. Phases

### Phase 0 — Decisions and setup
- [ ] Pick and buy the domain.
- [ ] Choose the main-site host (Cloudflare Pages recommended; Railway as the alternative).
- [ ] `git init`, create the GitHub repo, scaffold Astro with TypeScript, add Prettier.
- [ ] Choose a visual direction (minimal/editorial, playful/game-y, or terminal-style) and set the base tokens.

### Phase 1 — Site skeleton
- [ ] `BaseLayout`: `<head>` (title, description, Open Graph/Twitter tags, canonical URL), header nav, footer.
- [ ] Design tokens, light/dark mode (follows the system setting, with a manual toggle).
- [ ] Responsive nav (collapses on phones), skip link, visible focus styles.
- [ ] Placeholder Home, About, Projects and Games pages.
- [ ] Deploy the skeleton early so every later change gets a preview URL.

### Phase 2 — Portfolio (content supplied at implementation)
- [ ] Content collection schema for projects.
- [ ] Projects index (cards, optional tag filter) and project detail page.
- [ ] About page: bio, skills, experience timeline, résumé PDF.
- [ ] Contact: email link plus GitHub/LinkedIn/etc. (no form in v1, so no backend is needed).
- [ ] Home page: short intro, featured projects, featured games.

**Info I'll need from you:**
- Name and title/tagline as you want them shown; a short bio (2–4 sentences) and an optional longer one.
- Photo or avatar (optional).
- Résumé PDF.
- For each project: title, one-line summary, your role, dates, tech, links, 1–3 images, and a few paragraphs on problem → approach → result.
- Skills/tools to highlight.
- Contact links (email, GitHub, LinkedIn, others).

### Phase 3 — Games hub
- [ ] Content collection schema for games (section 5).
- [ ] Games index: grid of `GameCard`s with a status badge (Live / Beta / In development).
- [ ] Game detail page: tagline, screenshots, how to play, tech notes, **Play** button (opens `playUrl` in the same tab; external games get an "opens why.<domain>" hint), repo link.
- [ ] Ulticause Graph entry: write the copy, take screenshots of the play, explore and summary views.
- [ ] Support for `hosting: static` games (the `play/` route serves the game's built files). This can wait until the first static game exists.

### Phase 4 — Deploy Ulticause Graph under the domain
The game's `DEPLOY.md` covers Railway setup. The steps specific to the website are:
- [ ] Finish the Railway deploy (service root `/ulticause-graph`, pgvector template, variables, graph copied in).
- [ ] Railway service → *Settings → Networking → Custom Domain* → `why.<domain>`; add the CNAME it shows at the DNS provider.
- [ ] Confirm `https://why.<domain>/api/health` returns `{"ok":true}`.
- [ ] Add a small "← Back to <name>'s site" link in the game's nav pointing to `https://<domain>/games/why` (a change in the Why repo).
- [ ] Give the game proper Open Graph metadata (title, description, image) so shared links look right.
- [ ] Leave Railway's app sleeping **off** for the game so visitors don't hit a cold start (the embedding model is slow to load). Revisit if cost matters.
- [ ] Note the spend ceiling: `FREE_AI_TURNS_SITE` caps daily Claude usage paid by my key. Set it deliberately before linking the game publicly.

### Phase 5 — Polish and launch
- [ ] Main site on the apex domain plus `www` redirect; HTTPS everywhere.
- [ ] `sitemap.xml` (`@astrojs/sitemap`), `robots.txt`, a custom 404 page.
- [ ] Social preview images: one default, plus one per game/project from its thumbnail.
- [ ] Images through Astro's `<Image>` (responsive sizes, WebP/AVIF, lazy loading).
- [ ] Lighthouse: aim for 95+ on Performance, Accessibility, Best Practices and SEO.
- [ ] Accessibility pass: keyboard navigation, alt text, contrast in both themes, reduced-motion support.
- [ ] Optional analytics.
- [ ] Launch: share the links and pin the repo on GitHub.

---

## 7. Adding a game later (checklist)

**Server-backed game (own stack):**
1. Build and deploy it as its own Railway service (or another host).
2. Add custom domain `<slug>.<domain>` and its CNAME.
3. Add `src/content/games/<slug>.md` with `hosting: external` and `playUrl`.
4. Add a thumbnail and screenshots, then push. The site rebuilds and the game appears on `/games`.

**Static game (HTML/JS/canvas/WASM, no server):**
1. Build it to static files.
2. Put the output in `public/games/<slug>/play/` (or have a build step copy it from the game's own repo).
3. Add the content file with `hosting: static`. The Play button points to `/games/<slug>/play/`.

---

## 8. Risks and open questions

| Item | Notes |
|---|---|
| Domain name | Needed before Phase 4. Everything up to then works on the host's preview URLs. |
| Main-site host | Cloudflare Pages (free, CDN) vs Railway (one dashboard, small monthly cost). Decide in Phase 0. |
| Game running costs | Ulticause Graph needs about 1 GB RAM always on, plus Postgres, plus Claude usage up to the daily cap. Check Railway's estimate after the first week. |
| Claude spend from public traffic | Covered by the game's existing per-player, per-IP and site-wide daily caps. Set them conservatively at launch. |
| Visual style | Pick in Phase 0. The games may suggest a more playful tone than a typical résumé site. |
| Live "online" status on game cards | Optional later. The game would need to allow the main site's origin through CORS on `/api/health`. |

---

## 9. Rough effort

| Phase | Estimate |
|---|---|
| 0 Setup | ½ day |
| 1 Skeleton | 1 day |
| 2 Portfolio | 1–2 days (mostly writing content) |
| 3 Games hub | 1 day |
| 4 Ulticause under domain | ½ day (plus DNS propagation) |
| 5 Polish and launch | 1 day |
