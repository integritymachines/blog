# Publishing guide

## Edit or publish

- To revise an article, use **Edit on GitHub** on the latest version, or edit its file in `posts/`. Commit to `master` or open a pull request.
- To publish a new article, copy [the template](post-template.md) to `posts/<shorthand>.md`. Use a lowercase filename such as `scc.md`, `esvm.md`, or `did-d.md`. Keep the filename stable after publication because it sets the URL.
- Fill in `title` and `pubDate` (`YYYY-MM-DD`). Optional fields are `description`, `shorthand`, `author`, and `affiliation`. Authors and affiliations accept a single GitHub handle or a YAML list. Use quotes around handles that start with `@`. The defaults are `@oliverbeige` and `@integritymachines`.

## Versions and citations

The first committed article is v1.0. Each change to the Markdown that lands on `master` advances the minor counter. A pull request merged in one commit produces one version, regardless of how many times its branch was edited. There is no version field to maintain.

`/posts/wpic/` shows the latest article, and `/posts/wpic/?versions` opens its history. Cite a specific version with a URL such as `/posts/wpic/v1-0/`. Each entry also links to the exact source commit on GitHub and shows its commit date. WPIC's earlier v0.3.1 is preserved at `/posts/wpic/v0-3-1/`.

Builds need a full Git checkout. Use a new asset filename when revising an image or attachment already used by a published version.

## Assets and links

- Store assets for `wpic.md` in `public/images/wpic/`.
- Reference public assets with root-relative URLs, such as `/images/wpic/chart.png`.
- Prefer SVG for diagrams and PNG or WebP for raster images. Compress large files before committing.
- Use stable primary sources where possible and check every external link.
- Add useful alt text. If an image is purely decorative, use empty alt text.

## Review checklist

- The title, summary, authors, affiliations, and date are correct.
- Claims, equations, citations, and code have received domain review.
- Headings form a sensible hierarchy and code fences specify a language.
- The article works in narrow and wide viewports.
- `npm run check` and `npm run build` pass.
- The production preview has been checked with `npm run preview`.
- The pull request includes screenshots for layout or styling changes.
