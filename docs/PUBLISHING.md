# Publishing guide

## Draft from a discussion

Use `/blog` in the chat where the topic is being discussed to request a first draft. Supply a title and abstract when you have them.

```text
/blog
/blog as "Do votes count", "A minor clerical error can have material consequences for parliamentary presentation"
```

For `/blog as "Title", "Abstract"`, use the first string as the title and the second as the body of an **Abstract** section. With plain `/blog`, propose a working title from the discussion.

1. Draft the article in Markdown using the [post template](post-template.md). Use the source discussion as the starting point.
2. Carry over the sources and calculations the argument depends on. Preserve the inputs and assumptions needed to reproduce the calculations. Flag claims that still need checking and identify any missing sources or inputs.
3. Identify what the human author contributed and what the LLM contributed where that distinction matters. Use the discussion as evidence for attribution and flag unclear cases.
4. Leave a separate **Hand notes** section for the author's commentary. Place it after the main text and before the citations.
5. Return the draft in the source chat for review. Open a draft pull request when the author asks to put the draft in the repository. Publication requires the author's approval.

For the next steps use [review and release](#review-and-release). Keep the source discussion and working files private. A branch or draft PR in this repository is public.

## Review and release

1. **Prepare the copy.** Work in the source chat or run `npm run draft -- did-d "Article title here"` in a full checkout after `npm ci`. The latter creates an ignored `drafts/did-d.md`. Replace the template comments, use the planned publication date, and run `npm run review -- did-d`. This checks the file locally. Keep unpublished assets outside Git, too.
2. **Check the argument.** Have a domain reviewer read the proposed article and state the claim they took away. Compare that with the author's intended claim and the evidence. Where a technical report exists, identify the exact revision and apply the project's writing register. Check decisive calculations against the underlying inputs. Flag dropped assumptions, errors of attribution and unsupported conclusions. Keep the report, source links and review in the source chat if private.
3. **Resolve findings.** Record the reviewed draft, reviewer and either *pass* or *revise*. For each blocker identify the passage, evidence and required change. Return revisions to the author and recheck changed claims. The author supplies the hand notes. They can leave that section empty.
4. **Stage on request.** Only after the author requests public staging, create a branch, copy the file to `posts/did-d.md`, add publishable assets, and commit locally. For a correction, edit the existing post in place. Run `npm run build` and `npm run preview`. Check the HTML preview at `http://localhost:4321/blog/posts/did-d/`, including narrow-screen layout, math and image links. Open a draft PR.
5. **Authorize.** Record the reviewed commit and the author's explicit release decision for that copy. Resolve any further edits and renew approval before merging. The PR checklist records this human decision. CI checks the files and cannot give consent. A date in the future does not schedule or delay publication.
6. **Release.** Squash merge the approved PR to `master`. The Pages workflow builds the publication index, current articles and archived HTML editions. Check [Deploy](https://github.com/integritymachines/blog/actions/workflows/deploy.yml) and run `npm run verify:live` from the updated full checkout. Return the latest link, versioned link and source commit to the author.

If a build fails, fix the reported file on the branch and rerun. If GitHub already has the merge, distinguish a missing HTML page from a content error. For a transient deployment failure, rerun Deploy on `master`. For a published error, make a reviewed correction at the same path, preserving the previous citation. Never rewrite published history.

## Files and metadata

Use a permanent lowercase filename such as `posts/did-d.md`. Set `title` and `pubDate` (`YYYY-MM-DD`). Optional fields are `description`, `shorthand`, `author`, and `affiliation`. Authors and affiliations accept one GitHub handle or a YAML list. Quote handles starting with `@`. The editorial defaults are `@oliverbeige` and `@integritymachines`. Include them explicitly when they should appear on GitHub.

## Versions and citations

The first committed article is v1.0. Each change to the Markdown that lands on `master` advances the minor counter. A pull request merged in one commit produces one version, regardless of how many times its branch was edited. There is no version field to maintain.

[The latest article](https://integritymachines.github.io/blog/posts/wpic/) always renders the current Markdown on `master`. To cite a specific edition, copy its HTML link from **Version history** at the bottom of the article, e.g. [WPIC v1.0](https://integritymachines.github.io/blog/posts/wpic/v1-0/). Each entry also links to the source at the corresponding commit. The build records these versions in `src/generated/post-versions/manifest.json`. [WPIC v0.3.1](https://integritymachines.github.io/blog/posts/wpic/v0-3-1/) remains available.

Builds need a full Git checkout. Use a new asset filename when revising an image or attachment already used by a published version.

## Assets and links

- Store assets for `wpic.md` in `public/images/wpic/`.
- Link relative to the Markdown, e.g. `![Chart description](../public/images/wpic/chart.png)`. Astro serves this file under `/blog/images/wpic/`. Link to another article with `[WPIC](./wpic.md)` to open its HTML edition.
- Prefer SVG for diagrams and PNG or WebP for raster images. Compress large files before committing.
- Use stable primary sources where possible and check every external link.
- Add useful alt text. If an image is purely decorative, use empty alt text.

## Review checklist

- The title, summary, authors, affiliations, and date are correct.
- Claims, equations, citations, and code have received domain review.
- Headings form a sensible hierarchy and code fences specify a language.
- The article works in narrow and wide viewports.
- `npm run build` passes tests, metadata and local link validation, Astro diagnostics, compilation and rendered-page checks.
- The production preview has been checked with `npm run preview`.
- The pull request includes screenshots for layout or styling changes.
