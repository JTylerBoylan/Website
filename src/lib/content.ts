import { getCollection } from "astro:content";

// Drafts show in `astro dev` but are left out of production builds.
const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;

export async function getProjects() {
  const all = await getCollection("projects", visible);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

const statusOrder = { live: 0, beta: 1, "in-development": 2, archived: 3 } as const;

export async function getGames() {
  const all = await getCollection("games", visible);
  return all.sort(
    (a, b) =>
      statusOrder[a.data.status] - statusOrder[b.data.status] ||
      (b.data.released?.getTime() ?? 0) - (a.data.released?.getTime() ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );
}
