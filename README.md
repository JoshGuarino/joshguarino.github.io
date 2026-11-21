# joshguarino.github.io

Personal site for Josh Guarino, live at https://joshguarino.github.io.

Built with Vite, React, TypeScript, Tailwind CSS v4, and [Skeleton](https://www.skeleton.dev/) v5.
Color themes: Catppuccin (default), Dracula, Rosé Pine, Tokyo Night, Nord, and Gruvbox Dark.

## Content

Edit the markdown files in `content/`. No component changes are needed for text updates.

- `content/profile.md`: name, headline, stats, skills, links, and the bio (the body text).
- `content/projects.md`: the featured repo names shown in the Projects section.

Project descriptions, languages, and stars come from GitHub at build time. Add a repo to `featured` to show it on the site.

## Development

```bash
npm install
npm run dev
```

`predev` regenerates `src/generated/content.json` from `content/` and GitHub before the dev server starts.

## Build

```bash
npm run build
```

Output goes to `dist/`. The deploy workflow copies `dist/index.html` to `dist/404.html` so that
client-side routes survive a refresh on GitHub Pages.

## Deploy

The site is rebuilt and deployed on every push to `main` and once a day at midnight UTC, so GitHub
repo changes show up without a code change.

In repo settings, Pages must be set to **Source: GitHub Actions**.

## Adding a theme

1. Add a CSS file in `src/themes/` (or import one from `@skeletonlabs/skeleton/themes/*`) in `src/index.css`.
2. Add an entry to `themes` in `src/data/themes.ts`.
