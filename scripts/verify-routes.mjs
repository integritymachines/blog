import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { generatePostVersions } from './post-versions.mjs';
import { setTimeout as sleep } from 'node:timers/promises';

const repo = 'https://github.com/integritymachines/blog';

export function routes() {
  const targets = new Map([
    ['/', repo], ['/legal/', repo], ['/impressum/', '/legal/'],
    ['/posts/world-peace-impossibility-conjecture/', '/posts/wpic/'],
  ]);
  const manifest = JSON.parse(readFileSync('src/generated/post-versions/manifest.json', 'utf8'));
  for (const file of readdirSync('posts')) {
    const slug = file.slice(0, -3);
    const latest = `/posts/${slug}/`;
    targets.set(latest, `${repo}/blob/master/posts/${file}`);
    const revisions = manifest[slug];
    if (!revisions?.length) throw Error(`Commit ${file} locally to generate its citation`);
    for (const { id, commit, path } of revisions) {
      targets.set(latest + id + '/', `${repo}/blob/${commit}/${path}`);
    }
  }
  return targets;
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
      checkRedirect(html, target);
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
  console.log(`Verified ${targets.size} redirects under ${base || 'dist/'}`);
}
