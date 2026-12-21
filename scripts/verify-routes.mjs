import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { generatePostVersions } from './post-versions.mjs';
import { setTimeout as sleep } from 'node:timers/promises';

const repo = 'https://github.com/integritymachines/blog';
const prefix = '/blog/';

export function routes() {
  const home = { links: [] };
  const targets = new Map([
    ['/', home], ['/legal/', { links: [] }],
    ['/impressum/', { redirect: prefix + 'legal/' }],
    ['/posts/world-peace-impossibility-conjecture/', { redirect: prefix + 'posts/wpic/' }],
  ]);
  const manifest = JSON.parse(readFileSync('src/generated/post-versions/manifest.json', 'utf8'));
  for (const file of readdirSync('posts').filter(name => name.endsWith('.md'))) {
    const slug = file.slice(0, -3);
    const latest = `/posts/${slug}/`;
    const url = prefix + latest.slice(1);
    home.links.push(url);
    const revisions = manifest[slug];
    if (!revisions?.length) throw Error(`Commit ${file} locally to generate its citation`);
    const versions = revisions.map(({ id }) => url + id + '/');
    targets.set(latest, { article: `posts/${file}`, id: revisions.at(-1).id, links: versions });
    for (const { id, commit, path } of revisions) {
      targets.set(latest + id + '/', {
        article: `src/generated/post-versions/${slug}--${id}.md`, id,
        links: [url, `${repo}/blob/${commit}/${path}`],
      });
    }
  }
  return targets;
}

export function checkPage(html, { redirect, article, id, links }) {
  if (redirect) return checkRedirect(html, redirect);
  if (/http-equiv="refresh"/i.test(html) || !/<h1\b/.test(html)) {
    throw Error('Expected rendered HTML');
  }
  for (const href of [prefix, prefix + 'Temml-Latin-Modern.css', ...links]) {
    if (!html.includes(`href="${href}"`)) throw Error('Missing link to ' + href);
  }
  if (!article) return;
  if (!/<article\b/.test(html) || !html.includes(`id="${id}"`)) {
    throw Error('Missing article or version ' + id);
  }
  const source = readFileSync(article, 'utf8');
  if (/<merror\b|temml-error/.test(html) ||
      (/^\$\$\s*$/m.test(source) && !html.includes('<math display="block"'))) {
    throw Error('Expected rendered equations in ' + article);
  }
}

export function checkRedirect(html, target) {
  const redirect = html.match(/<meta http-equiv="refresh" content="\d+;url=([^"]+)"/i);
  if (redirect?.[1] !== target || !html.includes(`<a href="${target}">`)) {
    throw Error(`Expected redirect and fallback link to ${target}`);
  }
}

async function verify(path, target, base) {
  for (let attempt = 0; ; attempt++) {
    try {
      let html;
      if (base) {
        const response = await fetch(new URL(path.slice(1), base), {
          signal: AbortSignal.timeout(10000), redirect: 'error',
        });
        if (!response.ok) throw Error('HTTP ' + response.status);
        html = await response.text();
      } else {
        html = readFileSync('dist' + path + 'index.html', 'utf8');
      }
      checkPage(html, target);
      return;
    } catch (error) {
      if (!base || attempt === 3) throw Error(path + ' ' + error.message);
      await sleep(5000 * (attempt + 1));
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.argv[2];
  if (base) generatePostVersions();
  const targets = routes();
  for (const [path, target] of targets) await verify(path, target, base);
  console.log(`Verified ${targets.size} routes under ${base || 'dist/'}`);
}
