# Project Overview

This is the PrairieLearn marketing website built with Next.js 16 and TypeScript. It showcases PrairieLearn's educational assessment platform features and hosts content from the PrairieLearn example course via a git submodule.

## Guidelines

- NEVER amend commits or force push unless specifically requested.
- NEVER rebase unless specifically requested, always use merge commits.
- NEVER use `as any` casts in TypeScript code to avoid type errors.
- Don't add extra defensive checks or try/catch blocks that are abnormal for that area of the codebase (especially if called by trusted / validated codepaths).
- Don't add extra comments that a human wouldn't add or that are inconsistent with the rest of the file.
- When opening a pull request, follow the template in `.github/PULL_REQUEST_TEMPLATE.md`.

## Commands

```bash
pnpm dev          # Start development server on localhost:3000
pnpm build        # Production build
pnpm lint         # Run ESLint and Prettier checks
pnpm format       # Auto-format with Prettier
```

## Git Submodule

The `PrairieLearn/` directory is a git submodule containing the example course content:

```bash
git submodule init && git submodule update    # Initial setup
git submodule update --remote                  # Update to latest
```

## Architecture

### Content Pipeline

The site pulls content from `PrairieLearn/exampleCourse/` and processes it for display:

- **src/lib/catalog/** - Utilities that read markdown files from the submodule, parse frontmatter with `gray-matter`, and expose content for pages
- **src/remarkPlugins/** - Custom Remark plugins for markdown processing (extractImages, loadCode, rewriteAssessmentLinks)
- `COURSE_ROOT` in `src/lib/catalog/util.ts` points to `PrairieLearn/exampleCourse/`

### MDX Configuration

MDX support is configured in `next.config.ts` with:
- Math rendering via `remark-math` and `rehype-katex`
- GitHub Flavored Markdown via `remark-gfm`
- Auto-linking headings via `rehype-slug` and `rehype-autolink-headings`

### Page Structure

- **src/pages/** - Next.js page routes (catalog/, about/, products/, pricing/, etc.)
- **src/components/** - Reusable React components with co-located `.module.scss` files
- **src/lib/images/** - Static image assets

### Key Components

- `ExampleQuestion.tsx` - Renders interactive PrairieLearn question examples
- `ExampleEditor.tsx` - Shows code editor examples
- `BlogMarkdownLayout.tsx` - Layout wrapper for markdown content pages

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
