import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });

// Preserve the versions that were already named before automatic numbering.
const legacy = {
  wpic: [
    ['0.3.1', 'eec55bf', 'src/pages/posts/world-peace-impossibility-conjecture.md'],
    ['1.0', 'ebc3da348b575faca65f6dd9754cb9c0c18f0049', 'src/pages/posts/wpic.md'],
  ],
};

function stripLegacyFields(markdown) {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/, (header) =>
    header.replace(/^(?:layout|version):[^\r\n]*\r?\n/gm, ''));
}

export function generatePostVersions() {
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
    throw new Error('Post versioning needs full Git history. Run git fetch --unshallow.');
  }

  const output = new URL('../src/generated/post-versions/', import.meta.url);
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output, { recursive: true });

  const manifest = {};
  for (const file of readdirSync(new URL('../posts/', import.meta.url)).filter((name) => name.endsWith('.md'))) {
    const slug = file.slice(0, -3);
    const path = `posts/${file}`;
    const versions = [];
    let lastSource;

    function snapshot(version, revision, sourcePath, source) {
      const commit = git('rev-parse', revision).trim();
      const id = `v${version.replaceAll('.', '-')}`;
      const timestamp = git('show', '-s', '--format=%cI', commit).trim();
      writeFileSync(new URL(`${slug}--${id}.md`, output), source);
      versions.push({ version, id, commit, timestamp, path: sourcePath });
      lastSource = source;
    }

    const seeds = Object.hasOwn(legacy, slug) ? legacy[slug] : [];
    for (const [version, revision, sourcePath] of seeds) {
      snapshot(version, revision, sourcePath, stripLegacyFields(git('show', `${revision}:${sourcePath}`)));
    }

    const commits = git('log', '--first-parent', '--reverse', '--format=%H',
      '--diff-filter=AM', '--', path).trim().split('\n').filter(Boolean);
    let minor = seeds.length ? 1 : 0;
    for (const commit of commits) {
      const source = git('show', `${commit}:${path}`);
      if (source !== lastSource) snapshot(`1.${minor++}`, commit, path, source);
    }
    manifest[slug] = versions;
  }

  writeFileSync(new URL('manifest.json', output), JSON.stringify(manifest));
}
