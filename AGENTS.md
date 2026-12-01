# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, Copilot…) working in this repository.
Humans: start with [CONTRIBUTING.md](CONTRIBUTING.md), which covers the same ground in more detail.

## What this is

Single-page bilingual (Thai/English) portfolio for Prawut Jempit, live at https://jojocode.web.app.
Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Motion, built as a **static export** (`out/`)
and served by Firebase Hosting.

## Commands

| Task                                       | Command          |
| ------------------------------------------ | ---------------- |
| Dev server (http://localhost:3000)         | `npm run dev`    |
| Everything CI checks (lint, types, format) | `npm run check`  |
| Auto-format                                | `npm run format` |
| Production build → `out/`                  | `npm run build`  |

Run `npm run check` and `npm run build` before you say a change is done.

## Where things live

- `lib/content.ts`: **all** text, projects, skills, timeline and contact details. Content edits go here, not in components.
- `components/`: one file per page section (`Hero`, `About`, `Folders`, `PortfolioTitle`, `Portfolio`, `ProjectDialog`, `Contact`, `Nav`).
- `components/T.tsx`: `<T th="…" en="…" />` and `<B v={bilingual} />` for every piece of visible text.
- `app/globals.css`: theme colours (`ink`, `paper`, `brand`, `gold`), the topographic background, portrait fade.
- `lib/icons.ts` + `public/icons/`: favicon set. Bump `ICON_VERSION` when icon files change.
- `firebase.json`: hosting config, cache rules and security headers (CSP).

## Rules (and why)

1. **Every visible string needs Thai and English.** Use `<T>`/`<B>`; never hard-code one language.
   Why: both languages are in the HTML and CSS hides one, so the page never flashes the wrong language on load.
2. **Keep it a static export.** No server code: no Server Actions, route handlers that read the request,
   `cookies()`, `headers()`, rewrites or redirects. Why: Firebase Hosting serves plain files only.
3. **Do not put the email address or phone number in the HTML.** They are assembled in the browser in
   `components/Contact.tsx`. Why: keeps them away from scrapers that harvest contact details.
4. **No external scripts, fonts or images.** The CSP in `firebase.json` allows only `'self'`. Fonts come through
   `next/font`, which self-hosts them. If something external is truly needed, update the CSP in the same change
   and say so in the PR.
5. **Respect reduced motion.** New scroll/parallax effects must check `useReducedMotion()`.
6. **Images:** use `next/image` with explicit `width`/`height`. Resize images to their displayed size before adding them.
7. **Never commit secrets** (`.env*`, service-account JSON, tokens). Deploy credentials live in GitHub Actions secrets.

## Workflow

- Never commit to `main`. Branch as `feature/…`, `fix/…`, `docs/…` or `chore/…`, then open a pull request.
- One topic per PR. Fill in the PR template (what, why, how tested, screenshots for UI changes).
- Commit messages: imperative subject under ~72 characters ("Add certificates tab"), body explains why.
- Deploying is manual (`firebase deploy --only hosting:portfolio`) and done by the maintainer. Never deploy unless asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
