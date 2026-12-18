# TransferVista Documentation

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

Documentation site for [TransferVista](https://transfervista.com), built with Astro + Starlight. Deploys to GitHub Pages at the `/docs` base path.

## Project Structure

```
.
├── public/                 # Static assets (e.g. screencasts)
├── src/
│   ├── assets/            # Images, screenshots (reference in Markdown)
│   ├── content/
│   │   └── docs/
│   │       └── en/        # English docs (one folder per sidebar section)
│   └── content.config.ts
├── astro.config.mjs      # Starlight config, sidebar sections, and redirects
├── package.json
└── tsconfig.json
```

Content lives in `src/content/docs/en/`. Each section is a folder and pages use numeric prefixes for order (e.g. `start-here/01-introduction.mdx`, `services/05-price-lists.mdx`). Pages are `.mdx` so they can use Starlight components (`Aside`, `Steps`, `Tabs`, `Card`, etc.).

The English docs are organized around user goals, not the app menu:

- `start-here` — Introduction, Quick Start, Dashboard, Key Concepts, Business Settings, Troubleshooting, AI Assistants (MCP)
- `services` — Vehicles, Extras, Pricing Areas, Service Areas, Price Lists, Pricing Rules, Availability Rules
- `bookings` — Overview, Booking Details, Calendar, Status Workflow, Assigning Operators, Payments, Vouchers, Booking Settings
- `booking-form` — Booking form and tours setup, branding, customer flows, embedding
- `team` — Members, Operators, Permissions, Driver App, Partners
- `communications` — Email templates, Email history, Integrations
- `reports` — Reports and invoices
- `api` — JSON API overview, Base API, and Organization API

Screenshots go in `src/assets/` (e.g. `screenshots/`); static media like videos go in `public/` (e.g. `public/screencasts/`).

## Commands

Run from the project root:

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Local dev server at **http://localhost:4321** (site at `/docs`) |
| `npm run build`   | Production build to `./dist/`               |
| `npm run preview` | Serve `./dist/` locally before deploying    |
| `npm run astro -- --help` | Astro CLI help                      |

## Improving the docs

1. **Edit in the right place.** English docs are under `src/content/docs/en/`. Pick the section that matches the user's goal and keep related concepts together. Add `title` and `description` in each file's frontmatter.

2. **Follow the page pattern.** Start with a plain-language intro, use numbered `Steps` for procedures, add relevant screenshots/callouts/examples, and finish with links to related pages. The audience is not very technical.

3. **Preview and build.** Run `npm run dev` while editing (docs are at `http://localhost:4321/docs`). Before committing, run `npm run build` to catch build errors.

4. **Redirects.** When moving a page, add the old path to `redirects` in `astro.config.mjs` so bookmarks and external links keep working.

5. **Deploy.** Push to `main`; GitHub Actions builds and deploys to GitHub Pages. No manual deploy step.

## Want to learn more?

- [Starlight docs](https://starlight.astro.build/)
- [Astro documentation](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)
