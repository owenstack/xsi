# XSI Blog and Docs

The XSI content site uses [Astro](https://astro.build) content collections.
Articles, guides, and reference pages are Markdown files in `src/content/`.

## Commands

| Command               | Action                                        |
| :-------------------- | :-------------------------------------------- |
| `bun run dev`         | Start Astro's local dev server                |
| `bun dev:infra`       | Run the site and app services through Alchemy |
| `bun run build`       | Build the production site                     |
| `bun run check-types` | Check Astro and TypeScript types              |

## Writing content

Add a Markdown file to one of these folders:

- `src/content/blog/` for blog posts
- `src/content/guides/` for task-focused guides
- `src/content/reference/` for reference pages

For example, `src/content/blog/my-post.md` becomes `/blog/my-post`. Add YAML
frontmatter at the top:

```md
---
title: My post
description: A short summary for listings and search results.
pubDate: 2026-12-10
author: Your name
draft: true
---

Write the post in Markdown here.
```

Posts are ordered by publication date. Guides and reference pages use the
`order` field. Drafts are visible in development for preview and excluded from
production pages. Set `draft: false` when the post is ready to publish.

## Deployment

The site is part of the Alchemy stack in `packages/infra`; run `bun dev:infra`
for local infrastructure development or `bun run deploy` to deploy.

## Project structure

```text
apps/docs/
├── public/
└── src/
    ├── content/            # Blog posts, guides, and reference Markdown
    ├── content.config.ts   # Content collections and frontmatter schema
    ├── layouts/            # Base and docs shell layouts
    ├── lib/                # Section metadata and content helpers
    ├── pages/              # Home, section index, and article routes
    └── styles/global.css
```
