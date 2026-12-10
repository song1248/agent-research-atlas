import type { APIRoute } from 'astro';
import { getResearch, topicById } from '../lib/research';
import { noteUrl } from '../lib/paths';

export const GET: APIRoute = async () => {
  const { notes } = await getResearch();
  return Response.json(notes.map(({ id, data }) => ({
    title: data.title,
    summary: data.summary,
    keywords: [...data.keywords, ...Object.values(data.tags).flat().map((tag) => topicById.get(tag)!.title)],
    href: noteUrl(id),
  })));
};
