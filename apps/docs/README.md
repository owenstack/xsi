# XSI Docs

The documentation site for XSI, built with [Astro](https://astro.build) and
[EmDash](https://emdashcms.com). Content is stored in a local SQLite database
and edited in the EmDash admin.

## Commands

| Command                | Action                                                |
| :--------------------- | :---------------------------------------------------- |
| `bun run dev`          | Start the dev server at `http://localhost:4321`       |
| `bun run build`        | Build the production server to `./dist/`              |
| `bun run start`        | Run the built server (`node ./dist/server/entry.mjs`) |
| `bun run seed`         | Apply `seed/seed.json` to the local database          |
| `bun run emdash types` | Regenerate the EmDash collection types                |

## First run

1. Run `bun run dev`.
2. Open `http://localhost:4321/_emdash/admin` and complete the setup wizard.
3. Choose sample content during setup, or apply the seed with `bun run seed`.

The runtime applies the seed schema and structure on the first request. Sample
content from the seed is only loaded when you choose it during setup, hit the
dev bypass at `/_emdash/api/setup/dev-bypass`, or run `bun run seed`.

## Content model

The site has two EmDash collections:

- **Guides** (`/guides/[slug]`) - task-focused walkthroughs.
- **Reference** (`/reference/[slug]`) - detailed reference pages.

Edit the content model and sample content in `seed/seed.json`. The seed is only
applied to an empty database; later schema changes should be made in the EmDash
admin or with the EmDash schema API.

## Local data

EmDash writes `data.db` and `uploads/` inside this directory. Both are ignored
by git. Delete them to start over with a fresh database.

## Project structure

```text
.
├── public/
├── seed/seed.json          # Schema and sample content
├── src/
│   ├── layouts/            # Base and docs shell layouts
│   ├── lib/                # Section metadata and content helpers
│   ├── pages/              # Home, section index, and doc routes
│   ├── styles/global.css   # Site styles
│   └── live.config.ts      # EmDash live collection loader
├── astro.config.mjs
└── package.json
```
