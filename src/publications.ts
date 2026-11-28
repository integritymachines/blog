import type { MarkdownInstance } from 'astro';
import manifest from './generated/post-versions/manifest.json';

interface Frontmatter {
  title: string;
  pubDate: string;
  description?: string;
  shorthand?: string;
  author?: string | string[];
  authors?: string | string[];
  affiliation?: string | string[];
  affiliations?: string | string[];
}

interface Revision {
  version: string;
  id: string;
  commit: string;
  timestamp: string;
  path: string;
}

const articles = import.meta.glob<MarkdownInstance<Frontmatter>>('../posts/*.md', { eager: true });
const archives = import.meta.glob<MarkdownInstance<Frontmatter>>('./generated/post-versions/*.md', { eager: true });

export const publications = Object.entries(articles).map(([file, article]) => {
  const slug = file.slice('../posts/'.length, -3);
  const revisions = (manifest as Record<string, Revision[]>)[slug] ?? [];
  return { slug, article, revisions };
});

export function archivedArticle(slug: string, id: string) {
  return archives[`./generated/post-versions/${slug}--${id}.md`];
}
