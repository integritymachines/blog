import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { checkArticle, checkSlug } from './articles.mjs';
import { checkRedirect } from './verify-routes.mjs';

const source = `---
title: "Question: how?"
pubDate: 2028-02-29
author: ["@author", "@co-author"]
---
## Abstract

A result.

## 2. Hand notes

## Cites

[Guide](../docs/PUBLISHING.md)
`;

test('Markdown, quoted titles, lists, relative links and valid leap days', () => {
  checkArticle('did-d', source);
  checkArticle('did-d', source + '\n```md\n![example](missing.png)\n```');
});

test('reject invalid paths, ambiguous metadata and incomplete manuscripts', () => {
  for (const slug of ['../foo', 'WPIC', 'a--b', 'world-peace-impossibility-conjecture']) {
    assert.throws(() => checkSlug(slug));
  }
  for (const [from, to, reason] of [
    ['2028', '2027', /pubDate/],
    ['title:', 'draft: true\ntitle:', /release flags/],
    ['title:', 'title: twice\ntitle:', /unique/],
    ['Question: how?', '', /title/],
    ['A result.', '<!-- TODO: fill -->', /template/],
    ['Hand notes', 'More', /Hand notes/],
    ['Cites', 'Other', /Hand notes/],
    ['../docs/PUBLISHING.md', 'missing.svg', /Missing repository/],
  ]) assert.throws(() => checkArticle('test', source.replace(from, to)), reason);
});

test('local draft creation escapes titles, protects edits and supports review', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'blog-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, 'docs'));
  const script = resolve('scripts/articles.mjs');
  const run = (...args) => execFileSync(process.execPath, [script, ...args], { cwd, stdio: 'pipe' });
  for (const file of ['post-template.md', 'PUBLISHING.md']) {
    writeFileSync(join(cwd, 'docs', file), readFileSync('docs/' + file));
  }
  run('draft', 'example', 'A "test": $&');
  const file = join(cwd, 'drafts', 'example.md');
  assert.ok(readFileSync(file, 'utf8').includes(JSON.stringify('A "test": $&')));
  assert.throws(() => run('review', 'example'), /template/);
  writeFileSync(file, source);
  assert.throws(() => run('draft', 'example', 'Other'), /EEXIST/);
  run('review', 'example');
  assert.equal(readFileSync(file, 'utf8'), source);
});

test('both the redirect and the fallback must point at the cited version', () => {
  const html = '<meta http-equiv="refresh" content="2;url=/old/"><a href="/old/">';
  checkRedirect(html, '/old/');
  assert.throws(() => checkRedirect(html.replace('/old/', '/latest/'), '/old/'));
  assert.throws(() => checkRedirect(html.replace('href="/old/"', 'href="/latest/"'), '/old/'));
});
