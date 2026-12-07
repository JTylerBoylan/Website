import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const links = z
  .object({
    live: z.url().optional(),
    repo: z.url().optional(),
    paper: z.url().optional(),
    book: z.url().optional(),
    // A file in public/ (e.g. "/docs/thesis.pdf") or a full URL.
    pdf: z.string().optional(),
    pdfLabel: z.string().optional(),
    writeup: z.url().optional(),
  })
  .default({});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      role: z.string(),
      period: z.coerce.string(), // coerce so `period: 2022` works
      org: z.string().optional(),
      tech: z.array(z.string()).default([]),
      links,
      thumbnail: image().optional(),
      featured: z.boolean().default(false),
      // Lower numbers sort first on the projects page.
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const games = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/games" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      status: z.enum(["live", "beta", "in-development", "archived"]),
      // external: runs on its own server/subdomain. static: served from this site at /games/<slug>/play/.
      hosting: z.enum(["external", "static"]),
      // Leave unset until the game is reachable; the Play button then shows "Coming soon".
      playUrl: z.string().optional(),
      repoUrl: z.url().optional(),
      thumbnail: image().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      tech: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      released: z.coerce.date().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, games };
