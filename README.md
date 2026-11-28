# Akshat Pandey: portfolio

The source of [akshat16pandey.netlify.app](https://akshat16pandey.netlify.app), the portfolio of a
backend engineer working on real-time data and video systems. It is built as an interactive
terminal: a short boot screen, then two panes. The right-hand rail holds a neofetch-style
identity, the menu and a command line. The left pane swaps in place when you click a menu item or
type a command, so the page never scrolls away from you.

Built with React 19, Vite 8, TypeScript 7 and Tailwind CSS 4. Hosted on Netlify.

## Features

- Click-first two-pane layout, readable for non-technical visitors. The command line is optional.
- An experience page built for a quick scan: headline numbers as tiles, then one card per system,
  all taken from the résumé.
- Developer extras: `neofetch`, `git log` (career history), `htop` and `ssh <project>`
  (simulated monitor and log tail), a small filesystem (`ls`, `cd`, `cat`) and `sudo hire-me`.
- Real URLs. Every view has its own address (`#experience`, `#projects/onveef`), so links can be
  shared and the browser's Back button moves through the site instead of leaving it. Older
  `#project onveef` links still resolve.
- Keyboard support (`Esc` home, `↑`/`↓` history, `Tab` completion, `Ctrl+L` clear), a
  reduced-motion mode and a `<noscript>` résumé for crawlers. The boot screen shows once per tab
  and never on a deep link.
- Dark theme by default, plus a light theme (toggle in the title bar, `theme` in the shell, or
  `?theme=light`).

## Stack

- React 19 and Vite 8 (Rolldown) via `@vitejs/plugin-react`
- TypeScript 7 (native `tsc`), strict, with verbatim module syntax. typescript-eslint still needs
  the TypeScript 6 API, so `typescript` is aliased to `@typescript/typescript6` and TypeScript 7 is
  installed as `@typescript/native`, the side-by-side setup from the TypeScript 7 release notes.
  Remove the alias once typescript-eslint supports TypeScript 7.
- Tailwind CSS 4 (CSS-first; design tokens in `src/index.css`) via `@tailwindcss/vite`
- ESLint 10 flat config with typescript-eslint, React Hooks and React Refresh
- Vitest for the content tests in `src/lib/data.test.ts`
- Bun for packages and scripts
- Self-hosted JetBrains Mono (latin subset, preloaded)

## Project layout

```
public/
├── fonts/                    JetBrains Mono woff2
├── Akshat-Pandey-Resume.pdf  served same-origin for the résumé view and download
├── og.png                    1200×630 link-preview card
├── robots.txt, sitemap.xml
src/
├── App.tsx                   renders <Terminal/>
├── main.tsx                  entry point
├── index.css                 Tailwind, design tokens, layout, @font-face
├── components/
│   ├── Terminal.tsx          the app: rail, pane, command dispatcher, extras
│   ├── AsciiFace.tsx         two-tone ASCII portrait
│   └── Htop.tsx              the htop overlay
└── lib/
    ├── data.ts               all content: role, experience, projects, skills, contact
    ├── data.test.ts          content tests
    └── face.ts               the ASCII portrait
```

## Scripts

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `bun install`       | install dependencies                  |
| `bun run dev`       | start the Vite dev server             |
| `bun run build`     | type-check, then build for production |
| `bun run preview`   | serve the production build locally    |
| `bun run test`      | run the content tests                 |
| `bun run lint`      | run ESLint                            |
| `bun run typecheck` | run `tsc -b` without emitting         |

The `Makefile` wraps these; `make help` lists every target.

## Editing content

Almost everything lives in [`src/lib/data.ts`](src/lib/data.ts): the role (`ROLE`), the tagline,
experience, open source, projects, skills and contact links. The career `git log`, the `htop`
process list and the `ssh` log lines are near the top of
[`src/components/Terminal.tsx`](src/components/Terminal.tsx).

When the résumé changes, update every copy, because recruiters compare them:

1. `src/lib/data.ts` (the tests reject claims the résumé dropped)
2. `public/Akshat-Pandey-Resume.pdf`, and bump `RESUME_UPDATED` in `data.ts`
3. `index.html`: meta description, Open Graph and Twitter text, JSON-LD and the `<noscript>` résumé
4. `scripts/og-card.html`, then regenerate `public/og.png` (steps are in the file)

## Configuration

The site URL is set in `SITE_URL` in [`src/lib/data.ts`](src/lib/data.ts). Keep the absolute URLs
in [`index.html`](index.html) (canonical, `og:url`, `og:image`, JSON-LD),
[`public/robots.txt`](public/robots.txt) and [`public/sitemap.xml`](public/sitemap.xml) in step
with it.

## Deployment

Netlify builds every push to `main` with the settings in [`netlify.toml`](netlify.toml) (Bun and
Node versions are pinned there). GitHub Actions runs typecheck, lint, tests and a build on every
push and pull request.

## Theming

The palette is a set of CSS custom properties under `:root` in `src/index.css` (`--accent`,
`--fg`, `--bg`, …). The light theme overrides them under `:root[data-theme='light']`. Components
read the tokens directly, so a theme is a token swap.
