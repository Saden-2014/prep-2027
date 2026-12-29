# DAHDOHY — study platform (source)

A mobile-first study site for Egyptian prep students: Arabic first with a full English
version, lessons with terms and video explanations, practice questions with graded and
locked answers, governorate-style exam papers, a planner, flashcards, bookmarks, a
progress dashboard, and accounts with synced progress.

Live site: https://saden-2014.github.io/prep-2027/

## What is in this folder

```
pages/            the app
  index.html      entry point (also carries the pre-paint theme script)
  package.json    dependencies and scripts
  vite.config.ts  build config, base path for GitHub Pages
  tsconfig.json
  src/            all app code and curriculum content
    App.tsx       the whole UI: routes, screens, question rendering
    style.css     the design system and every screen's styles
    content-*.ts  the curriculum: subjects, units, lessons, terms, questions
    exams*.ts     governorate-style papers and their keys
    grade.ts      written-answer grading (keyword coverage, offline)
    mic.tsx       dictation for written answers (browser speech recognition)
    auth.ts       accounts and synced progress (hosted Postgres + row-level security)
    avatar.ts     avatar art and the accent colour derived from it
    theme-mode.ts light / dark / follow-system
    fonts/        self-hosted Inter and Noto Sans Arabic (woff2)
  public/         icons, avatar art, sticker art, exam images, service worker (sw.js)
STATE.md          the running log of what changed, slice by slice
```

## Run it locally

```
cd pages
npm install
npm run dev        # local dev server
npm run build      # production build into pages/dist
npm run preview    # serve the production build
```

Requires Node 18 or newer. The build is a static site: `pages/dist` can be served by any
static host. The GitHub Pages base path is set in `vite.config.ts`.

## Accounts

The site works with no account: answers, bookmarks, notes, planner pace and the theme are
kept on the device. Signing in syncs progress to a hosted Postgres backend with row-level
security, so a student can only read and write their own rows. The project URL and the
public (anon) key are in the source because they ship to the browser by design; the
server-side secret key is not in this folder and must never be committed.

## Data

Curriculum content is plain TypeScript under `pages/src/content-*.ts`: subjects, units,
lessons, terms and questions. Nothing is generated at read time and nothing is fetched
from a third party. To add a lesson, add it to the subject's units; to add a question, add
it to the lesson's `qs` array.

## Notes

- No analytics, no advertising, no third-party trackers.
- The service worker in `pages/public/sw.js` caches the app shell for offline reopening.
- Exam papers are practice papers written in the governorate style, not official ministry
  documents, and the site says so.
