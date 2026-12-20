# Publishing guide

## Draft from a discussion

Run `/blog` in the source project session. No separate kickoff prompt is needed. Supply a title and abstract only if you already have them.

```text
/blog
/blog as "Title", "Abstract"
```

With plain `/blog`, propose a working title. With the second form, use the supplied title and put the supplied text in an **Abstract** section.

1. **Read the inputs.** Find the technical report (TR), its supporting sources and calculations, and the applicable writing register in the project material. Use the TR as the source of the scientific claims and the register for voice and form. Read [WPIC](../posts/wpic.md) as a published example and use the [post template](post-template.md) for Markdown structure. If a necessary input is missing or two versions would support materially different claims, ask only for that input or decision.
2. **Translate the TR.** Write around the strongest claim the report supports, with enough evidence and explanation for a reader outside the project. Reorder and compress the presentation without strengthening the finding or dropping assumptions that change it. Preserve the inputs, assumptions and sources needed to inspect any calculation carried into the post. Flag unsupported claims or missing evidence; do not silently reopen the research.
3. **Preserve authorship.** Distinguish the human author's and the LLM's contributions where it matters; flag unclear attribution. Keep **Hand notes** after the main text and before the citations. Leave author commentary to the author; do not invent it.
4. **Return the draft in the source session.** The handoff for review is the exact draft version, the pinned TR and supporting sources, the applicable register, and the intended takeaway in one sentence. Do not write a separate handoff report.

## Independent review and release

- A reviewer who did not write the draft first reads it on its own and states the claim a reader would take away. Then give the reviewer the TR, sources, register and intended takeaway. Check whether the title, examples, calculations and conclusion preserve the warrant, scope and uncertainty of the source; check the register and the separation of author commentary from findings.
- Return **pass** or **revise** for the exact version, with each blocker tied to a passage and its source. Fix blockers in the original writing session and have the reviewer clear the revised version. The site build and preview are separate from this review.
- Keep one draft in review and the next TR ready to enter a writing session. Use the existing status report for title, source link, stage and next action; no new tracker is needed.
- Open a draft pull request for a post only when the author asks to put it in the repository. Publish only after the author approves the cleared version.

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
- The exact draft version has cleared independent review; material edits have been rechecked.
- Headings form a sensible hierarchy and code fences specify a language.
- The article works in narrow and wide viewports.
- `npm run check` and `npm run build` pass.
- The production preview has been checked with `npm run preview`.
- The pull request includes screenshots for layout or styling changes.
