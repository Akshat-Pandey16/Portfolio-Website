# Akshat Pandey — Portfolio

A single-page portfolio for a **backend engineer (real-time data & video systems)**,
built as an interactive terminal. A short boot splash gives way to a two-pane shell:
a right-hand rail with a neofetch identity, the menu and a real command line, and a
left content pane that **swaps in place** as you click a menu item or type a
command — so the page never scrolls away from you.

Built with React 19, Vite 8, TypeScript 7 and Tailwind CSS 4.

## Highlights

- **Two-pane, click-first** — designed to be legible to non-technical visitors, with
  the terminal's power tucked into an optional command line.
- **Scannable experience** — headline numbers as tiles, then one card per system
  built, all straight from the résumé.
- **Terminal delighters** for developers/recruiters who poke around: `neofetch`,
  `git log` (career history), `htop` (a simulated process monitor of a video
  backend), `ssh <project>` (a simulated log tail), a mini filesystem
  (`ls`/`cd`/`cat`), and `sudo hire-me`.
- **Real URLs** — every view has its own address (`#experience`,
  `#projects/onveef`), so links can be shared and the browser's Back button walks
  back through the site instead of leaving it. Older `#project onveef` links still
  resolve.
- **Reduced-motion aware** and keyboard navigable (`Esc` home, `↑/↓` history, `Tab`
  completion, `Ctrl+L` clear), with a no-JS `<noscript>` résumé for crawlers. The
  boot splash shows once per tab and never on a deep link.

## Stack

- **React 19** + **Vite 8** (Rolldown) via `@vitejs/plugin-react`
- **TypeScript 7** (native `tsc`) with strict + verbatim module syntax. typescript-eslint
  still needs the TS 6 API, so `typescript` is aliased to `@typescript/typescript6` and
  TS 7 is installed as `@typescript/native` — the side-by-side setup from the TS 7
  release notes. Drop the alias once typescript-eslint supports TS 7.
- **Tailwind CSS 4** (CSS-first, design tokens in `src/index.css`) via `@tailwindcss/vite`
- **ESLint 10** flat config with `typescript-eslint` + React Hooks + React Refresh
- **Vitest** for the `data.ts` content contract tests
- **Bun** for package management and scripts
- Self-hosted, latin-subset **JetBrains Mono** variable font (preloaded)

## Project layout

```
public/
├── fonts/                    # self-hosted latin-subset JetBrains Mono woff2 (preloaded)
├── Akshat-Pandey-Resume.pdf  # served same-origin for the résumé view/download
├── og.png                    # 1200×630 social-share card
├── robots.txt, sitemap.xml
src/
├── App.tsx                   # renders <Terminal/>
├── main.tsx                  # entry, createRoot
├── index.css                 # Tailwind v4 + design tokens + two-pane layout + @font-face
├── components/
│   ├── Terminal.tsx          # the whole app: rail, pane, dispatcher, delighters
│   ├── AsciiFace.tsx         # two-tone ASCII portrait renderer
│   └── Htop.tsx              # the `htop` overlay
└── lib/
    ├── data.ts               # ALL content: role, experience, projects, skills, contact
    ├── data.test.ts          # content contract tests
    └── face.ts               # the ASCII self-portrait
```

## Scripts

| Command             | Description                             |
| ------------------- | --------------------------------------- |
| `bun install`       | Install dependencies                    |
| `bun run dev`       | Start the Vite dev server with HMR      |
| `bun run build`     | Type-check then build for production    |
| `bun run preview`   | Preview the production bundle locally   |
| `bun run test`      | Run the Vitest content tests            |
| `bun run typecheck` | Run `tsc -b` without emitting           |

A `Makefile` wraps these — `make help` lists every target.

## Editing content

Almost everything lives in **[`src/lib/data.ts`](src/lib/data.ts)** — the role title
(`ROLE`), the tagline, experience, open source, projects, lab repos, skills and
contact links. The career `git log`, the `htop` process list and the `ssh` log tails
live near the top of [`src/components/Terminal.tsx`](src/components/Terminal.tsx).

**When the résumé changes**, keep every copy in step — recruiters compare them:

1. `src/lib/data.ts` — the content (the tests reject claims the résumé dropped)
2. `public/Akshat-Pandey-Resume.pdf` — the PDF itself, and bump `RESUME_UPDATED`
3. `index.html` — meta description, OG/Twitter text, JSON-LD and the `<noscript>` résumé
4. `scripts/og-card.html` → regenerate `public/og.png` (steps in the file)

## Configuration

Set your deployed domain in **one** place — `SITE_URL` in
[`src/lib/data.ts`](src/lib/data.ts) — and mirror it in the absolute URLs inside
[`index.html`](index.html) (`canonical`, `og:url`, `og:image`, JSON-LD),
[`public/robots.txt`](public/robots.txt) and [`public/sitemap.xml`](public/sitemap.xml).

## Theming

The palette is a set of CSS custom properties under `:root` in `src/index.css`
(`--accent`, `--fg`, `--bg`, …). Dark is the default; a paper-light theme lives under
`:root[data-theme='light']` (the toggle in the window chrome, `theme` in the shell, or
`?theme=light`). Every component reads the tokens directly — no conditional class
names.
