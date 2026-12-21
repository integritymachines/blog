# Integrity Machines publications

Read the [HTML editions with typeset equations](https://integritymachines.github.io/blog/).

- [Diff in Diff without the Diff](https://integritymachines.github.io/blog/posts/did-d/)
- [The World Peace Impossibility Conjecture](https://integritymachines.github.io/blog/posts/wpic/)

[Markdown sources](posts/) · [Publication guide](docs/PUBLISHING.md)

## From discussion to publication

Use `/blog` in the source discussion. Review the draft there, then request a draft pull request when the text can be public. The author approves the exact revision before merge.

For local writing, use a full checkout with Node.js 22 or newer.

```sh
npm ci
npm run draft -- did-d "A working title"
# Edit drafts/did-d.md, then check it locally
npm run review -- did-d
```

Follow [review and release](docs/PUBLISHING.md#review-and-release) to stage an approved manuscript. Everything in `posts/` is eligible for publication, regardless of date.

## Verify the site

```sh
npm run build
npm run preview
```

The build runs tests, validates posts, checks Astro, generates citations from Git history and checks the rendered pages and legacy redirects. Run `npm run verify:live` on an up-to-date `master` after deployment.

## Project structure

```text
public/                 Static fonts, icons, images, and video
src/components/         Reusable Astro components
src/layouts/            Page and article layouts
posts/                  Editable Markdown articles
src/styles/             Shared styles
```

## License

Copyright belongs to Integrity Machines and the respective article authors. No open-source or content license is granted unless a file states otherwise.
