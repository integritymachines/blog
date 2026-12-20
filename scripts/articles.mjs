import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { parse } from 'yaml';

const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkMath);
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export function checkSlug(slug) {
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      slug === 'world-peace-impossibility-conjecture') {
    throw Error('Use an unreserved lowercase slug, e.g. did-d');
  }
}

export function createDraft(slug, title, date = new Date().toISOString().slice(0, 10)) {
  checkSlug(slug);
  if (!nonempty(title)) throw Error('Usage: npm run draft -- slug "Title"');
  if (statSync(`posts/${slug}.md`, { throwIfNoEntry: false })) throw Error('Slug already published');
  const template = readFileSync('docs/post-template.md', 'utf8');
  const source = template.replace('title: Article title', () => 'title: ' + JSON.stringify(title))
    .replace('pubDate: YYYY-MM-DD', 'pubDate: ' + date);
  mkdirSync('drafts', { recursive: true });
  const path = `drafts/${slug}.md`;
  writeFileSync(path, source, { flag: 'wx' });
  console.log(path);
}

export function checkArticle(slug, source) {
  checkSlug(slug);
  const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  if (!header) throw Error('Missing YAML frontmatter');
  const meta = parse(header[1]);
  if (!nonempty(meta?.title) || meta.title.trim() === 'Article title') throw Error('Set title');
  const date = meta.pubDate;
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) throw Error('Set pubDate to YYYY-MM-DD');
  if ('draft' in meta || 'version' in meta || 'published' in meta) {
    throw Error('Remove release flags and manual versions. Keep drafts outside posts/');
  }
  for (const key of ['author', 'authors', 'affiliation', 'affiliations']) {
    if (!(key in meta)) continue;
    const values = [meta[key]].flat();
    if (!values.length || !values.every(v => nonempty(v) && /^@?[a-z\d-]+$/i.test(v))) {
      throw Error(`Invalid ${key} handle(s)`);
    }
  }

  const body = source.slice(header[0].length);
  if (!body.trim() || body.includes('<!-- TODO:')) throw Error('Finish the draft template');
  const tree = markdown.parse(body);
  if (!tree.children.some(node => !['heading', 'html', 'definition'].includes(node.type))) {
    throw Error('Add the article text');
  }
  const headings = [];
  visit(tree, node => {
    if (node.type === 'heading' && node.depth === 2) {
      headings.push(toString(node).trim().toLowerCase().replace(/^\d+\.\s*/, ''));
    }
    if (node.type === 'code' && !node.lang) throw Error('Add a code language');
    if (!['link', 'image', 'definition'].includes(node.type)) return;
    const url = node.url;
    if (/^(https?:\/\/|mailto:|#)/i.test(url)) return;
    // GitHub resolves relative links against posts/<slug>.md at the cited revision.
    const path = decodeURIComponent(url.split(/[?#]/)[0]);
    const file = resolve('posts', path);
    if (!path || !file.startsWith(process.cwd() + sep) ||
        !statSync(file, { throwIfNoEntry: false })?.isFile()) {
      throw Error(`Missing repository file or unsupported URL: ${url}`);
    }
  });
  const notes = headings.indexOf('hand notes');
  const cites = headings.findIndex(h => ['cites', 'references', 'citations'].includes(h));
  if (notes < 0 || notes !== (cites < 0 ? headings.length : cites) - 1) {
    throw Error('Place ## Hand notes after the main text and before citations');
  }
}

export function checkPosts() {
  const files = readdirSync('posts');
  const past = execFileSync('git', ['log', '--first-parent', '--name-only', '--format=',
    '--', 'posts/*.md'], { encoding: 'utf8' });
  for (const path of new Set(past.split('\n').filter(Boolean))) {
    if (!files.includes(path.slice('posts/'.length))) throw Error(`Restore cited path ${path}`);
  }
  for (const file of files) {
    if (!file.endsWith('.md')) throw Error(`Unexpected file in posts/: ${file}`);
    try {
      checkArticle(file.slice(0, -3), readFileSync('posts/' + file, 'utf8'));
    } catch (error) {
      throw Error(file + ': ' + error.message);
    }
  }
  console.log(`Checked ${files.length} article(s).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , command, slug, title] = process.argv;
  if (command === 'draft') createDraft(slug, title);
  else if (command === 'review') {
    checkSlug(slug);
    const path = `drafts/${slug}.md`;
    checkArticle(slug, readFileSync(path, 'utf8'));
    console.log(`Checked ${path}. Obtain author permission before copying to posts/ or pushing.`);
  } else checkPosts();
}
