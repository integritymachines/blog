# Integrity Machines publications

[The World Peace Impossibility Conjecture](posts/wpic.md) · [All articles](posts/) · [Publication guide](docs/PUBLISHING.md)

GitHub renders the articles. [Integrity Machines](https://blog.integritymachines.com/) redirects current and versioned links to their source files.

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

The build runs tests, validates posts, checks Astro, generates citations from Git history and verifies the redirect targets. Run `npm run verify:live` on an up-to-date `master` after deployment.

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
