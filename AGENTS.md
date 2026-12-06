# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, Copilot…) working in this repository.
Humans: start with [CONTRIBUTING.md](CONTRIBUTING.md), which covers the same ground in more detail.

## What this is

Single-page bilingual (Thai/English) portfolio for Prawut Jempit, live at https://jojocode.web.app.
Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Motion, built as a **static export** (`out/`)
and served by Firebase Hosting.

## Commands

| Task                                | Command          |
| ----------------------------------- | ---------------- |
| Dev server (http://localhost:3000)  | `npm run dev`    |
| Lint, types, format, bilingual docs | `npm run check`  |
| Auto-format                         | `npm run format` |
| Production build → `out/`           | `npm run build`  |

Run `npm run check` and `npm run build` before you say a change is done.

## Where things live

- `lib/content.ts`: **all** text, projects, skills, timeline and contact details. Content edits go here, not in components.
- `components/`: one file per page section (`Hero`, `About`, `Folders`, `PortfolioTitle`, `Portfolio`, `ProjectDialog`, `Contact`, `Nav`).
- `components/T.tsx`: `<T th="…" en="…" />` and `<B v={bilingual} />` for every piece of visible text.
- `app/globals.css`: theme colours (`ink`, `paper`, `brand`, `gold`), the topographic background, portrait fade.
- `lib/icons.ts` + `public/icons/`: favicon set. Bump `ICON_VERSION` when icon files change.
- `firebase.json`: hosting config, cache rules and security headers (CSP).
- `.github/`: CI workflow, Dependabot, CODEOWNERS, bilingual PR and issue templates.
- `scripts/check-bilingual.mjs`: the bilingual docs check run by `npm run check`.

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
7. **Never commit secrets** (`.env*`, service-account JSON, tokens). CI has no deploy credentials and needs none;
   deploying is done by hand. Why: this repository is public; a leaked key has to be rotated.
8. **Everything on GitHub is bilingual: Thai first, then English.**
   - README.md, CONTRIBUTING.md, SECURITY.md: one file each, English under `<a id="english"></a>`, same
     headings in both languages (`npm run check:docs` enforces this in CI).
   - PR and issue bodies: Thai, `---`, English. PR/issue templates and label descriptions are bilingual.
   - PR titles and commit subjects: `English / ไทย`, imperative, under ~72 characters
     (`Add certificates tab / เพิ่มแท็บใบรับรอง`). If both do not fit, English subject and Thai as the first body
     line. Commit bodies: Thai, then English. PRs are squash-merged, so the PR title becomes the commit on `main`.
   - English only: branch names, label names, CI job names, code comments and this file (AGENTS.md).
     Dependabot PR titles are English only too (Dependabot cannot write Thai); write bilingual comments on them.
   - When you change one language, change the other in the same commit.
     Why: teammates who are not strong in English must be able to follow every change, and separate translated
     files drift out of date.
9. **Keep `typescript` below 7 and `@types/node` on the Node.js major in `.nvmrc` (24).** `dependabot.yml` ignores
   those majors; lift the ignore only together with the fix. Why: typescript-eslint does not support TS 7 yet,
   and Node types newer than the runtime hide calls to APIs that do not exist at runtime.
10. **Do not weaken the repository protection.** Keep CI least-privilege (`permissions: contents: read`), keep
    actions pinned to full commit SHAs, and do not remove the `check-build` job, which the `main` ruleset requires.
    Why: the repository is public; a workflow with write permissions or a moved action tag can be abused.
11. **Ask the maintainer before anything hard to undo or visible to others**: deploying (`firebase deploy`),
    pushing, force-pushing, deleting files or branches, and merging pull requests.
    Explain what will happen and wait for a yes; approval for one action does not cover the next.
    Why: a deploy changes the live portfolio recruiters see at once, and a force push or a deleted branch can lose
    work that no new commit brings back.

## Workflow

- Never commit to `main` (a ruleset enforces it). Branch as `feature/…`, `fix/…`, `docs/…` or `chore/…`, then open
  a pull request. PRs are squash-merged; the branch is deleted automatically after merge.
- One topic per PR. Fill in the PR template (Thai, then English: what, why, how tested, screenshots for UI changes).
- Commit messages: see rule 8 (`English / ไทย` subject, body explains why in both languages).
- Deploying is manual (`firebase deploy --only hosting:portfolio`) and done by the maintainer. Never deploy unless asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
