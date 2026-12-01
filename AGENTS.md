## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Git workflow

Git flow and Conventional Commits are mandatory.

- `main` is production: every push to `main` triggers the Vercel deploy. `develop` is the integration branch.
- There are no `release/*` branches: to deploy, merge `develop` into `main` and push.
- Right after each deploy, fast-forward `develop` to `main` (`git checkout develop && git merge --ff-only main`) and push it, so `develop` never trails `main` by merge commits.
- Work happens on `feature/*` (from `develop`) and `hotfix/*` (from `main`, merged back into both).
- Merge branches directly with `--no-ff`, no pull requests (single-person team), then delete the branch.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`, etc.
