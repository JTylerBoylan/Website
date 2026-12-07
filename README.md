# jtboylan.io

Personal site: portfolio plus web games. Built with [Astro](https://astro.build) as a static site. See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the roadmap.

## Run it

Node lives in `~/.local/node/bin` on this machine, so add it to your PATH first (or put this line in `~/.bashrc`):

```bash
export PATH=~/.local/node/bin:$PATH
```

```bash
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # type-check + build to dist/
npm run preview    # serve dist/
```

## Where things live

| What | Where |
|---|---|
| Name, email, social links, nav | `src/site.config.ts` |
| Experience, education, skills, publications (About page) | `src/data/resume.ts` |
| Portfolio projects (one file each) | `src/content/projects/<slug>.md` |
| Games (one file each) | `src/content/games/<slug>.md` |
| Field definitions for projects and games | `src/content.config.ts` |
| Colors, fonts, light/dark tokens | `src/styles/global.css` |
| Résumé download | `public/resume.pdf` |

Images for a project or game go in `src/assets/…` and are referenced from the frontmatter (`thumbnail: ../../assets/games/why/thumb.png`). Astro resizes and converts them at build time. Set `draft: true` on an entry to hide it from production builds.
