# Sushi Matsuri 2026

Landing page for the (fictional) Sushi Matsuri 2026 event. Built with [Astro](https://astro.build) and Tailwind CSS, deployed on Vercel: <https://sushi-matsuri-2026.vercel.app>

## Requirements

- Node 26.x
- pnpm

## Commands

| Command             | Action                                    |
| :------------------ | :---------------------------------------- |
| `pnpm install`      | Installs dependencies and the git hooks   |
| `pnpm dev`          | Starts the dev server at `localhost:4321` |
| `pnpm build`        | Builds the site to `./dist/`              |
| `pnpm preview`      | Serves the build locally                  |
| `pnpm check`        | Type checking (`astro check`)             |
| `pnpm format`       | Formats the code with Prettier            |
| `pnpm format:check` | Checks formatting without modifying files |

## Structure

```text
src/
├── assets/            Images optimized with astro:assets
├── components/        Section components
├── content/           Content collection data
├── content.config.ts  Collection definitions
├── i18n/              Languages and UI strings
├── layouts/           BaseLayout (head, SEO, hreflang)
├── pages/             Routes: / (Japanese), /es/ (Spanish), 404, robots.txt
└── styles/            global.css (Tailwind)
```

## Languages

Japanese is the primary language (`/`) and Spanish the secondary one (`/es/`). To add another: add it in `astro.config.mjs` (in `i18n` and in the sitemap) and in `src/i18n/ui.ts`, and create `src/pages/<locale>/index.astro`.

## Workflow

- **Git flow**: work happens on `feature/*` branches from `develop`, merged with `--no-ff` and without pull requests.
- **Deploy**: every push to `main` deploys to Vercel. To deploy, merge `develop` into `main`, then fast-forward `develop` to `main` (`git merge --ff-only main`).
- **Conventional Commits**: mandatory; a hook (`commit-msg`) rejects messages that don't comply.
- **Pre-commit**: runs `pnpm format:check` and `pnpm check`.
