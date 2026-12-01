# Contributing

Thanks for helping with this portfolio. This guide should be enough to get you from a fresh clone to a merged
pull request without having to ask anyone. If something here is unclear or out of date, fixing this file is a
welcome first PR.

## 1. Set up (about 5 minutes)

You need **Node.js 24** (see `.nvmrc`; with nvm: `nvm use`) and Git.

```bash
git clone https://github.com/Joeboontoub/jojocode-portfolio.git
cd jojocode-portfolio
npm ci
npm run dev        # open http://localhost:3000
```

Add `?lang=en` or `?lang=th` to the URL to force a language.

## 2. How the project is organised

```
app/
  layout.tsx        <html>, fonts, metadata, the script that picks the language before first paint
  page.tsx          puts the sections in order
  globals.css       theme colours, topographic background, portrait fade, dialog animation
  manifest.ts       web app manifest (home-screen icons)
components/         one file per section: Nav, Hero, About, Folders, PortfolioTitle, Portfolio,
                    ProjectDialog, Contact; plus T.tsx (bilingual text) and icons.tsx
lib/
  content.ts        ALL text, projects, skills, timeline and contact details
  icons.ts          favicon paths and cache-busting version
public/
  img/              photos and screenshots (already resized)
  icons/            favicon set
firebase.json       hosting: serves out/, cache rules, security headers
```

**Most changes are content changes, and those only touch `lib/content.ts`.** For example, to add a project,
append an object to `PROJECTS` and put its screenshots in `public/img/`.

## 3. Design decisions (please keep them, or discuss first)

| Decision                                               | Why                                                                                                     |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Static export (`output: "export"`), no server          | Firebase Hosting serves plain files: free, fast, nothing to maintain.                                   |
| Both languages rendered, CSS hides one (`<T th en />`) | No flash of the wrong language on load; works without waiting for JavaScript.                           |
| Email and phone assembled in the browser               | Keeps them out of the HTML, away from scrapers.                                                         |
| Content in one file (`lib/content.ts`)                 | Non-developers can update text without touching layout code.                                            |
| Strict CSP (`'self'` only) in `firebase.json`          | Blocks injected third-party scripts. Adding an external resource means updating the CSP in the same PR. |
| Motion animations check reduced-motion                 | Respects visitors who turn off animation in their OS settings.                                          |

## 4. Making a change

1. **Pick or open an issue** so others know you are on it. Use the bug or feature template.
2. **Create a branch** from an up-to-date `main`:
   ```bash
   git switch main && git pull
   git switch -c feature/short-description   # or fix/…, docs/…, chore/…
   ```
3. **Make the change.** Keep it to one topic; small PRs get reviewed faster.
4. **Check locally**, the same checks CI runs:
   ```bash
   npm run format     # fixes formatting
   npm run check      # lint + type check + format check
   npm run build      # must succeed
   ```
5. **Commit** with an imperative subject under ~72 characters (`Add certificates tab`, not `added stuff`).
   Use the body to explain _why_.
6. **Push and open a pull request.** The template asks for what, why, how you tested, and screenshots for UI changes.
   Write `Closes #<issue>` so the issue closes when the PR merges.

## 5. Review and release

- CI must pass (lint, type check, format, build) before a PR can be merged.
- For visual changes, attach before/after screenshots so reviewers can see the result without running it.
- `main` is protected: changes land through pull requests only.
- **Deploying is a separate, manual step** done by the maintainer after merging, from an up-to-date `main`:
  ```bash
  git switch main && git pull
  npm ci && npm run build
  firebase deploy --only hosting:portfolio
  ```
  Then open https://jojocode.web.app and check the change is live.

## 6. Working together remotely

- Post updates in the issue or PR, not only in chat, so decisions stay findable.
- When asking for help, include what you expected, what happened, what you tried, and a screenshot or error text.
- Stuck for more than 30–60 minutes? Ask. Early questions are cheaper than late surprises.
- Decisions made on a call: write a one-line summary in the related issue.
