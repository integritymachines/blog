import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { articleLinks } from './article-links.mjs';
import { checkArticle, checkSlug } from './articles.mjs';
import { checkPage, checkRedirect } from './verify-routes.mjs';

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

test('legacy redirects and fallback links must agree', () => {
  const html = '<meta http-equiv="refresh" content="2;url=/old/"><a href="/old/">';
  checkRedirect(html, '/old/');
  assert.throws(() => checkRedirect(html.replace('/old/', '/latest/'), '/old/'));
  assert.throws(() => checkRedirect(html.replace('href="/old/"', 'href="/latest/"'), '/old/'));
});

test('readers get HTML with rendered equations and project-relative links', () => {
  const page = { article: 'posts/did-d.md', id: 'v1-0', links: ['/blog/posts/did-d/v1-0/'] };
  const html = '<link href="/blog/Temml-Latin-Modern.css"><a href="/blog/">Home</a>' +
    '<article><h1>Test</h1><math display="block"><mi>x</mi></math>' +
    '<a id="v1-0" href="/blog/posts/did-d/v1-0/">Version 1.0</a></article>';
  checkPage(html, page);
  assert.throws(() => checkPage('<meta http-equiv="refresh" content="0;url=post.md">' + html, page));
  assert.throws(() => checkPage(html.replace('/blog/posts/', '/posts/'), page));
  assert.throws(() => checkPage(html.replace(/<math.*<\/math>/, () => '$$x$$'), page));
  assert.throws(() => checkPage(html.replace('<mi>x</mi>', '<merror/>'), page));
});

test('relative article and asset links work from every edition', () => {
  const children = [
    { type: 'link', url: './wpic.md#notes' },
    { type: 'image', url: '../public/images/chart.png' },
    { type: 'definition', url: '../docs/PUBLISHING.md' },
    { type: 'link', url: '#same-page' },
    { type: 'link', url: 'https://example.com/' },
  ];
  articleLinks({ base: '/blog/' })({ type: 'root', children });
  assert.deepEqual(children.map(node => node.url), [
    '/blog/posts/wpic/#notes', '/blog/images/chart.png',
    'https://github.com/integritymachines/blog/blob/master/docs/PUBLISHING.md',
    '#same-page', 'https://example.com/',
  ]);
});
