# Repository Guidelines

## Project Structure & Module Organization
Editable Markdown articles live in `posts/`. In `src/`, use `pages/` for routes, `components/` for reusable UI fragments, `layouts/` for page shells, and `styles/` for shared CSS. Static assets go in `public/`. The build generates `src/generated/post-versions/` and `dist/` from the Markdown and full Git history.

## Build, Test, and Development Commands
- `npm install` – install dependencies once per environment.
- `npm run dev` – start Astro in dev mode with hot-reload at `http://localhost:4321`.
- `npm run build` – create a production build in `dist/`; run before publishing or reviewing major changes.
- `npm run preview` – serve the built site locally to check production output.
- `npm run astro -- check` – run Astro’s diagnostics (frontmatter, routing, TypeScript) before opening a PR.

## Coding Style & Naming Conventions
Follow Astro/Prettier defaults: two-space indentation in Markdown, CSS, and JavaScript; tabs are acceptable inside existing `.astro` markup—match surrounding code. Name components in PascalCase (e.g., `Navigation.astro`), layouts in PascalCase, and Markdown posts in kebab-case with publication dates encoded in frontmatter. Keep CSS class names lowercase-hyphenated. Co-locate shared styles in `src/styles/global.css` and import them explicitly.

## Testing Guidelines
Run `npm test` for the publication tests. Validate changes by running `npm run build` followed by `npm run preview` and checking critical routes (`/`, `/posts/*`). The site redirects to GitHub. Inspect the actual Markdown there, including math in light and dark themes. Run `npm run verify:live` after deployment. When adding new content, lint prose for broken links and ensure images referenced in Markdown exist in `public/`.

## Commit & Pull Request Guidelines
Follow `docs/PUBLISHING.md` for editorial review. Keep drafts private until the author requests public staging. Require explicit author approval for the exact article revision before merging.

Commits should be concise, lower-case summaries (e.g., `update favicon`, `smol updates`). Group related edits together rather than stacking tiny commits. For pull requests, include: the change summary, testing notes (`dev`, `build`, or `preview` runs), and screenshots/GIFs for visual tweaks. Link issues when relevant and call out any follow-up tasks explicitly.

## Math & Markdown Notes
Math macros are declared in `astro.config.mjs`; prefer reusing existing definitions and request additions via PR review if needed. Use fenced code blocks with language hints for syntax highlighting, and keep frontmatter minimal (`title`, `pubDate`, optional `description`).
