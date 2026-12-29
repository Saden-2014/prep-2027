# prep-2027 — build state

**PAUSED 2026-12-29 10:24 — the user decided not to publish now: «لا الترم الجاي لما نعمل حاجته».**
Nothing is published beyond what is already live. The next session starts by reading this file.

## Where things live (this box rebuilds; /workspace persists)
- Source of truth for edits: `/workspace/prep-2027/site/src/*.ts|tsx|style.css`
- Build harness (Vite+React+TS): `/workspace/prep-2027/pages` — `npm install` once, then `npm run build` → `pages/dist`
- `pages/src/instinct-files.tsx` is a local shim for the platform `@instinct/files` import (CopyButton, FileRouter); vite.config aliases it. Only delta vs the platform build: the copy button's "copied" label.
- Copy sources into the build before building: `cp site/src/*.ts site/src/*.tsx site/src/style.css pages/src/` (fonts/ and photos/ dirs already in pages/src).

## Publish in one command
`bash /workspace/prep-2027/publish.sh "commit message"` — builds from /workspace, stages both branches into /downloads/prep-repo and /downloads/prep-src, pushes main + source with the token from /tmp/tok.json, then polls the live URL until the new bundle name appears (up to 10 min). `DRY_RUN=1` builds and stages without pushing. It never prints the token (push output is filtered).

## Ready to publish later (deferred to next term)
- The staged batch contains: age-adaptive visual modes (stage 4), three new games — spelling, logic, geography (stage 5), the offline service worker, vendor chunk splitting, a favicon, plus everything already live (admin v2, lesson notes).
- Built and verified locally only; nothing of it is on the live site. Live is still `index-CPJ_DCSY.js` from 2026-12-28 17:23.
- **The GitHub token from Dec 28 is gone and cannot be recovered.** A new one must be created: `GH_DEBUG=api gh auth login --hostname github.com --git-protocol https --web --scopes repo` prints both the one-time code and the device_code; poll `POST https://github.com/login/oauth/access_token` (the device endpoint is `/login/device/code`, not `/login/oauth/device/code` — that path returns 422).
- Two test accounts still need cleaning up when work resumes: `test-student3` and `test-admin2` (profiles + auth.users), both created for the admin-panel delete test, which was never completed.

## Publish-ready (staged and committed, waiting only for a token)
- Both branches are already **committed locally**: `/downloads/prep-repo` on `main` (53deb46) and `/downloads/prep-src` on `source` (a6a7b08). Only the push is missing.
- `/downloads/repo` — clone of `main`, `rsync`ed with the new `dist` (index-CgjTl9e-.js / index-Tkilwuye.css), uncommitted.
- `/downloads/repo-src` — clone of `source`, `src/` synced (4 files: App.tsx, i18n.ts, style.css modified, notes.ts new), uncommitted.
- With a token: `cd /downloads/repo && git add -A && git commit -m "…" && git push https://<token>@github.com/Saden-2014/prep-2027.git main`; same in `/downloads/repo-src` for `source`. Re-`rsync` and re-sync first if the build changed.

## Publish (needs a GitHub token)
- `git clone https://github.com/Saden-2014/prep-2027` → repo (main = built site, source = src tree)
- `rsync -a --delete pages/dist/ repo/ --exclude .git`; commit; `git push https://<token>@github.com/Saden-2014/prep-2027.git main` and the same for branch `source` (push `site/src` as `src/`)
- Token: none right now. It lives in `/tmp/tok.json` (workspace box) as `{"token": "..."}`; lost on rebuild. GitHub device flow: POST https://github.com/login/device/code (client_id=178c6fc778ccc68e1d6a, scope repo) → user approves at https://github.com/login/device → poll /login/oauth/access_token. First POST sometimes returns 422; retry once.
- GitHub Pages serves a stale bundle 3-8 min: confirm the `assets/index-*.js` name in the live index.html changed.

## Live now (main @ 14bfac9)
Bundle `assets/index-CPJ_DCSY.js`, css `index-DsAF_SEp.css`. Live: home dashboard, subject/lesson, explain/solve, timed exams+keys, dash, search/bookmarks/theme, grades+onboarding, sidebar, books, quick quiz, daily goal, weak topics, games (memory+term+math), mistakes, recommended, report, daily challenge, admin v2, lesson notes + "My notes" card.

## Built but not published (dist index-BR8rhPae.js)
- Stage 4 age-adaptive visual modes: `data-p2-stage` on <html> from `gradeById(profile.grade).stage` (App.tsx ~3714) + CSS block at the end of style.css. Not visually verified yet.
- Stage 5 games: spelling, logic, geography are all in (`SpellingGame`, `LogicGame`, `GeoGame` in App.tsx, added to GamesHub + GamesView with stars in loadGameStars under keys spelling/logic/geo; i18n keys gameSpell/gameLogic/gameGeo + their strings). None of the three has been clicked through in a browser yet; the build is clean and typechecks.

## Admin account (2026-12-28 19:45)
- The user forgot his admin password and asked for a reset. Done through the Supabase Admin API (`PUT /auth/v1/admin/users/7abc1bf1-192d-4367-871a-3584bafe104c`, project secret key) — not the dashboard UI.
- The new password lives in the vault as **«prep-2027 admin (Saden)»** (sites: saden-2014.github.io, supabase.com). Its copy_url was given to the parent; the password itself never appeared in any message.
- The site's login field takes the **username `admin`**, not the email. `is_admin` is still true (verified by a real sign-in).
- Project keys are the new format: publishable `sb_publishable_…`, secret `sb_secret_…` (Settings → API keys; the secret is masked until revealed).

## Supabase (project xhppxbdmuojsthncxlbs)
- Admin RPCs: is_admin, admin_list_users, admin_user_progress, admin_delete_user (self-delete blocked). profiles.is_admin.
- DB as of 17:49: auth.users = 3, profiles = 3 → `admin` (the user's, is_admin), `test-admin2` (test admin, is_admin), `test-student3` (created 17:43 via the real signup form, is_admin false).
- Dashboard SQL editor works through the cloud browser with the vault login "Supabase - sadenmohammedahmed@gmail.com".

## Open work
1. Delete `test-student3` from the admin panel with the two taps at 360 and screenshot the armed confirm (text must stay inside the card). Keep one connected session; do not fight ref churn.
2. Then delete `test-admin2` for good (profiles row + auth.users row `test-admin2@students.prep2027.app`). Nothing else.
3. Stage 5: games — spelling, logic, geography, each with stars.
4. Stage 6: full pass (routes, AR/EN+RTL, login, locking, sync, admin, 360/390/430, console). Videos last.
5. `/downloads/prep-2027-SPEC.md` was lost with the rebuild — rebuild it from the code and keep it current.

## Hard rules
Never delete a real account or real answers (only `test-*` you created). The user's admin is `admin@students.prep2027.app` — never change its password. Keep answer locking, grading, RLS and server-side admin checks. No paid services or keys in the bundle. Never invent curriculum for other grades. Free tier only.

## Stage 5 plan (games: spelling, logic, geography — all with stars)
Existing pattern in App.tsx: `GamesHub` (~1995) lists cards from a local array and calls `onPlay(id)`; `GamesView` (~2290) switches on the id; each game component ends by writing `loadGameStars()/saveGameStars()` with `starsFor(pct)` (or a moves rule like MemoryGame) and renders `<StarRow n={…} />`. Add ids to the union in GamesHub's `onPlay` type and to `GamesView`'s switch.
- Spelling (`spelling`): `termsOf('eng', lang)` (~1934) gives `{t: English word, d: meaning}` pairs; filter to `/^[A-Za-z][A-Za-z ]{2,13}$/`, show the meaning as the clue and tap letter tiles in order to build the word (no keyboard, mobile-safe). 8 words, stars by accuracy.
- Logic (`logic`): procedurally generated number/pattern puzzles (arithmetic and geometric sequences, odd-one-out), multiple choice, 8 rounds. Nothing curriculum-specific, so no invented school content.
- Geography (`geography`): Arab-world countries and capitals as a small fixed dataset, multiple choice both directions, 8 rounds. General knowledge, not curriculum.
- i18n: add keys next to gamesTitle/gamesSub in i18n.ts (AR ~502, EN ~782) — the interface type is at ~221.
- After adding: build, then verify each game at 360 and 390 (tiles must not overflow; the games hub must show three new cards with star rows).

## Performance / weak networks (built, unpublished)
- `vite.config.ts` splits vendor chunks: react (~45 KB gz) and supabase (~61 KB gz) apart from the app (~202 KB gz). ExamSection stays lazy (~53 KB gz).
- `pages/public/sw.js` (offline shell) + registration in `src/main.tsx` (PROD only). Navigation is network-first so a new deploy is picked up at once; hashed assets are cache-first. Bump `CACHE` in sw.js only if the caching rules change.
- `index.html` has a preconnect/dns-prefetch to the Supabase project.

## Notes from this run
- `tsconfig.json`: removed `baseUrl` (TypeScript 7 dropped it). `npx tsc --noEmit` in `pages/` is clean for App.tsx/i18n.ts (the remaining 101 errors are pre-existing `en` fields in content*.ts).
- The three new games first used `t.back`, which does not exist; fixed to the app's `<Ico back /> {t.gamesTitle}` pattern.
- `/downloads/prep-2027-SPEC.md` rebuilt from the code (also at `/workspace/prep-2027/SPEC.md`).

## Verified visually this run (headless Chrome at 360, local build)
- Games hub lists six cards; spelling, logic and geography each open, play, show right/wrong feedback and the next button. Screenshots in /tmp/verify/shots (regenerate with `node /tmp/verify/run.mjs` while a server runs on :8099 over `dist`).
- Fixed from the screenshots: empty spelling slots are dashed boxes, letter tiles and the logic sequence render LTR inside the RTL page, long words shrink the tiles so they stay on one row.
- Age modes: KG1 home renders brighter with 24px radii vs prep2; the attribute is on <html>.
- 390 and 430 for the games, EN direction, the finish screen and star persistence: checked. Stars saved in `p2-games:v1` and survive a reload. Service worker verified: after one online visit the page reloads fully offline.
- Fixed from those shots: the score line `{score} / {total}` rendered reversed in RTL — now `dir="ltr"`.
- Route pass on the local build at 390 (AR): `/`, `?v=games`, `?v=dash`, `?v=report`, `?v=mistakes`, `?v=daily`, `?v=books`, `?v=quick`, `?s=sci` all render their own screen with zero console errors.
- Added a favicon (`public/favicon.svg` + `<link rel="icon">` with `%BASE_URL%`) — that was the only console 404.
- Lesson notes (stage 3) verified end to end on the local build at 390: the notes card sits in the explain view, typing saves to `p2-notes:v1` under `subject:lesson`, the text survives a reload, and the home «ملاحظاتي» card lists the lesson name with the note.
- Not yet checked: 430 for the finish screen, the whole pass on the live URL, the admin delete flow.

## Verified on the local build (2nd pass, 390 AR)
- Lesson solve mode: answering records the answer, the chip shows «1 / 10 تمت الإجابة» and «سكورك 1 من 10», autosave on.
- Exams: the papers list renders (stage chips, subject chips, governorate sections, paper cards with question count/marks/time); a Science Alexandria October paper opens; «امتحان الامتحان» starts the runner with a 59:58 timer, «0 من 11» progress, A–D options, previous/next and submit. Zero console errors.
- The active segment (شرح / حل / امتحانات) is correct for `?s=…`, `&m=solve` and `&m=exam` (an earlier screenshot made it look wrong; it was a capture during a transition).
- Dashboard with seeded answers shows streak, 33% correct, lessons with answers and question counts.

## Verification still owed
- Stage 4 visually at 360/390/430 (KG vs primary vs prep vs sec: type size, tap heights, density) — switch grade in the grade sheet to see each mode.
- Admin panel two-tap delete at 360 with the armed confirm text inside the card.

## 2026-12-29 11:00 — grade-change test (live, test-student4, 390)
- Entry: home card chip «Prep 2 · National curriculum» -> sheet: stage (KG/Primary/Preparatory/Secondary) -> «Next» -> grade grid -> «Save». Also «Change» on the «Content is being prepared» screen. No grade control in the ⋮ menu.
- Any grade other than Prep 2 -> «Content is being prepared» + «Open Prep 2» shortcut.
- Choice persists after refresh and after logout/login (verified both).
- Answers survive a grade change (same progress 30 answered / 6 lessons / 5% after P4 -> Prep 2).
- Answers are NOT per-grade and NOT per-account: single localStorage `p2-answers:v2` per browser. Two students on one device share answers. FIX NEEDED (account-scoped key).
- Age modes: absent from live build index-CPJ_DCSY.js; only in the unpublished local build. FIX = publish.
- Hero name/initial stale until refresh after login/logout. FIX NEEDED.
- Screenshot: /downloads/cloud-browser-20261229-090147.png
- DB untouched except test-student4 (still present). Pending cleanup: test-admin2, test-student4.

## 2026-12-29 — رابع ابتدائي (Primary 4) Term 1 — بدأ التنفيذ
قرارات سادن (عبر Main): الأسئلة الأول وبعدها الشرح · فيديوهات للـICT بس وفي الآخر خالص · التربية الدينية إسلامية · ترتيب المواد: عربي → دراسات → ماث → ICT → إنجليزي → دين → ساينس · النشر لسه مؤجل.

### الكتب الرسمية (اتأكدت بـ HTTP من سيرفر الوزارة، 2026_2027/Primary/Primary4/Term1/StudentBook)
- Arabic_language_prim4_t1.pdf · English_language_prim4_t1.pdf · Math_Ar_prim4_t1.pdf + Math_EN_P4_T1.pdf · Science_Ar_prim4_t1.pdf + Science_EN_PRIM4_Tr1.pdf · Social_studies_prim4_t1.pdf · ICT_ARABIC_Prim4_TR1.pdf · Islamic_religion_prim4_t1.pdf (+ Cristian_religion_prim4_t1.pdf)
- ملاحظة: الإنجليزي والماث والعلوم (النسخة الإنجليزية) سكانر صور → OCR بـ tesseract eng. العربي/الدراسات/ICT/الدين فيهم نص رقمي.
- نصوص الكتب المستخرجة: books/*.txt و books/lessons/ar/*.txt

### ما تم بناؤه
- `content-p4-arabic.ts`: 3 وحدات × 4 دروس = 12 درس، 119 سؤال (MCQ/صح-غلط/أكمل/علّل) — من كتاب العربي نفسه.
- `subjects-p4.ts` + `exams-p4.ts`: امتحانات تُبنى من بنك أسئلة الدروس (أكتوبر/نوفمبر/نهائي، نموذج تدريبي) بمفاتيح إجابات من نفس الأسئلة.
- `active-grade.ts`: تبديل قوائم المواد والامتحانات حسب الصف؛ CONTENT_GRADES = ['prep2','p4'].
- تخطيط رابع ابتدائي: الأسئلة الأول ثم «الشرح» (isP4 في LessonView). تانية إعدادي زي ما هي.
- هيرو الرئيسية بقى يعرض الصف المختار بدل «تانية إعدادي» الثابتة.
- البناء المحلي: dist/assets/index-BM_gGYeO.js — تم التحقق: الرئيسية 12 درس/119 سؤال، صفحة المادة، الدرس (أسئلة أولاً ثم شرح)، شاشة الامتحانات — بدون أخطاء كونسول.
- الملفات متزامنة في site/src و pages/src.

### الباقي
دراسات اجتماعية → ماث → ICT → إنجليزي → دين → ساينس، ثم فيديوهات ICT آخر حاجة. لا نشر.

### 2026-12-29 11:21 — نصوص الصف الثابتة + الدراسات (وحدة 1)
- i18n: شلت «تانية إعدادي» من brandSub/docTitle/splashLine/homeExplainSub/booksSub. الهيرو يعرض الصف المختار. تحقق: 0 ظهور لـ«تانية إعدادي» في الرئيسية.
- content-p4-social.ts: الوحدة الأولى (اتجاهاتنا ترسم خطواتنا) 4 دروس/39 سؤال. الباقي: وحدتان (مدينتنا وحياتنا اليومية 5 دروس، مصر وطننا 5 دروس).
- الإجمالي الحالي في البناء: 16 درس / 158 سؤال. البناء: index-BPTIYMk8.js

### 2026-12-29 11:45 — نشر + ثيمات
- **الدفعة اتنشرت**: main + source اترفعوا بتوكن جديد؛ الباندل اللايف بقى index-BN-m4E4k.js (تم التحقق من اللايف).
- **نظام الثيمات** (themes.ts + CSS): 6 ثيمات (teal/violet/blue/green/rose/slate) × فاتح/غامق، وكل ثيم يغيّر الشكل كمان: نصف القطر (5px للحاد ← 30px للوردي)، شكل الزر (8px ← 999px pill)، سمك الحدود (1px ← 2px)، والظل (ناعم/جلو/بدون).
- نصف القطر بيتكوّم مع طور الصف: --p2-r = --p2-r-base × --p2-r-scale (kg 1.25 / primary 1.12 / prep 1 / sec 0.8).
- الاختيار من المنيو (6 دوائر ألوان)، محفوظ في localStorage `p2-theme-id:v1` (منفصل عن `p2-theme:v1` بتاع الفاتح/الغامق).
- تحقق بصري على 390 لكل الثيمات: قيم radius/shadow/button مختلفة فعلاً، صفر أخطاء كونسول، والاختيار بيثبت بعد الـreload.

### 2026-12-29 11:56 — استيكرات + CTA (لايف)
- CTA guard: --p2-cta1/--p2-cta2/--p2-cta-ink لكل ثيم (slate وgreen لهم زوج مخصص، وفي الفاتح نص أبيض).
- praise.ts + cheer.tsx: ٥ لحظات × ٥ نطاقات صفوف × عربي/إنجليزي، والجملة تتغيّر داخل النطاق حسب الصف نفسه؛ استيكرات SVG بأصولنا ملوّنة من باليتة الثيم (--p2-ac).
- مواضع التركيب: إجابة صح، كارت إكمال الدرس، نتيجة الامتحان، هدف اليوم، ستريك ≥٣.
- إصلاح: الـbanner كان بيقع جوه شبكة الاختيارات → بقى بلوك منفصل تحت الإجابات مع شريط أكسنت inline-start (RTL صح).
- أحجام الاستيكر بالطور: kg 42 / primary 38 / prep 34 / sec 26 + حدود متقطعة للثانوي.
- الباندل اللايف: index-Cr6R7J8s.js.

## Batch: Math complete (Primary 4 Term 1)
- content-p4-math.ts now 8 units / 50 lessons / 389 questions (units 5-8 added: Multiplication as a Relationship, Factors and Multiples, Multiplication and Division, Order of Operations).
- Build bundle: index-CRZKsx_m.js. Pushed main + source.

## Batch: ICT complete (Primary 4 Term 1)
- content-p4-ict.ts: 2 units / 12 lessons / 96 questions (دور تكنولوجيا المعلومات في حياتنا، احتياطات الأمن والسلامة الرقمية). Registered as subject p4-ict in subjects-p4.ts (order: عربي، دراسات، ماث، ICT) + exam bank.
- Build bundle: index-BeVXg3kV.js.

## Batch: Science complete (Primary 4 Term 1)
- content-p4-science.ts: 8 فصول / 26 درس / 186 سؤال من كتاب العلوم العربي الرسمي (Science_Ar_prim4_t1.pdf). الكتاب منظم بـ«الفصل» لا «الوحدة»، والنسخة الإنجليزية سكان صور فارغ فاستخدمنا العربية.
- مسجل كمادة p4-sci في subjects-p4.ts (الترتيب: عربي، دراسات، ماث، ICT، ساينس) + بنك الامتحانات.
- Build bundle: index-7tpx8oL9.js.

## Batch: DAHDOHY stickers + welcome screen
- src/dahdohy.tsx: welcome overlay (مش هتذاكر؟ → يلا بينا نبدأ!) مرة واحدة لكل طالب (localStorage p2-intro:v1) مع زر تخطي + احترام prefers-reduced-motion؛ استيكرات SVG أصلية (أينشتاين، الضحيه، تعليقات) بنص عربي جوّه الاستيكر؛ جاليري بفئات في صفحة الألعاب؛ دالة dahdohyLine لرياكشنز تلقائية.
- CSS: .p2-intro* و .p2-stickgal* + keyframes + media query للـ reduced motion.
- Build bundle: index-WD96QZZo.js.

## Batch: DAHDOHY v2 — real AI artwork
- 13 stickers generated with tools image.create (smart): einstein-1..5, daheeh-1..4, kid-1..4. Saved as 320px WebP (15-28 KB each) in pages/public/stickers/ + site/public/stickers/, with CREDITS.md noting they are AI-generated.
- dahdohy.tsx rewritten: StickerCard (image + HTML Arabic caption, never text inside art), 2-column gallery at 390, intro stage cross-fading kid-1 → einstein-4 with «مش هتذاكر؟» → «يلا بينا نبدأ!», Reaction pool for correct/wrong/done/challenge with pop animation, reduced-motion respected.
- Build bundle: index-Bk7WZqvr.js.
- Published live 13:04 EET: main + source pushed, index-Bk7WZqvr.js confirmed on GitHub Pages, /stickers/einstein-1.webp 200.
- Live verification at 390 (PNG in /downloads): live-gallery-1/2.png (12 stickers, 2 cols, captions fully visible, 12/12 loaded, 0 broken), live-intro-1/2.png, live-react-correct.png (Einstein+bulb «يا ذكي!»), live-react-wrong.png (Daheeh laugh «ركز معايا بقى!»). Reported to parent with 5 live screenshots.
- Batch 13:10 EET (live index-D4pB_mzm.js): removed old Cheer SVG sticker from correct-answer + lesson-done paths (one sticker per answer, verified cheer count 0); gallery rebuilt as equal-height 2-col flex with single-line 0.74rem captions and centred odd last card; added CSS motion (sticker pop/scale-in+rotate, sway, caption pop, staggered question entry, score/chip pop, intro card entry) with prefers-reduced-motion overrides. Live GIF: /downloads/g2-sticker-pop.gif. Reported with 3 live PNGs + GIF.
- Student cannot control stickers (no favourite/choice controls exist; auto reactions only). Gallery still lives in the games view; moving it into «إنجازاتي» is pending a user decision. Goal/streak stickers still old SVG.
- Next: English OCR pages 41-121 (1-40 done), then religion.
- English OCR COMPLETE: books/English_language_prim4_t1.ocr.txt now covers all 121 pages (81 page blocks, ~4.3k lines of text) using books/ocr2.sh (fresh render dir at 150dpi + tesseract -P 8, ~25 pages per 60s). Old ocr.sh left stale PNGs in /tmp and timed out - use ocr2.sh from now on.
- Next: read units 4-6 from the OCR (page blocks p-041..p-121) and write pages/src/content-p4-english.ts (lessons + questions from the book only), wire into subjects-p4.ts, build, publish, live screenshots, report. Then religion p4-rel from Islamic_religion_prim4_t1.pdf.
- Batch 13:2x live index-CvtcIhI9.js: mic rewritten (always visible, getUserMedia permission request, per-error Arabic messages, "unsupported browser" message, listening bubble above the field). Verified live: unsupported message, no-mic message, and text insertion with a stubbed recognizer (headless Chrome has no real mic).
- Stickers now render on EVERY submitted question: choice -> correct/wrong, written -> graded correct/wrong or done. Live check on a full science lesson: 7 questions / 7 stickers / 0 without.
- English P4 units 1-3 written from the official book (books/English_language_prim4_t1.ocr.txt, all 121 pages OCR'd with books/ocr2.sh) in pages/src/content-p4-english.ts: 21 lessons, 6-8 questions each. Registered p4-eng in subjects-p4.ts after p4-sci + examsForP4. Live: index-CdvFauiz.js, subject card shows 3 وحدات · 21 دروس.
- TODO English units 4-6: Unit 4 Egypt - My Homeland (p-061..078: Exploring Egypt with Ali, My City, prepositions of place, /p/ vs /b/, a blog about St. Catherine, a leaflet about Siwa), Unit 5 A Day at Work (p-079..094: jobs, superlatives, Sami the carpenter, non-fiction, origami), Unit 6 story The Hundred Dresses (p-095..113: characters, setting, events, moral, reviews). Then religion p4-rel (Islamic) from Islamic_religion_prim4_t1.pdf.
- Batch 13:33-13:36 live index-Dzj9JMof.js: sticker now pops immediately after each answered question (choice: as soon as an option is picked; written: as soon as that question is submitted) instead of only after the whole lesson is submitted. Verified live at 390 with an Android UA: 1 answer -> 1 sticker + «باقي ٦», 2 answers -> 2 stickers + «باقي ٥».
- Mic rewritten again: removed the extra getUserMedia pre-prompt (a second permission dialog on Android could kill the flow), recognition starts directly with interim results, always-visible 36px button, per-error Arabic messages (denied / no mic / no speech / network / unsupported / in-app browser), data-mic-code on the button for diagnosis, note rendered in normal flow under the field. Live mobile-UA check: https ✔, mediaDevices ✔, webkitSpeechRecognition ✔, click -> not-allowed -> Arabic permission message (headless has no mic permission).
- English unit 6 (The Hundred Dresses, 7 lessons) was already written and published earlier this run: English is now complete at 6 units / 42 lessons (index-BFHFZRD5.js build).
- Religion OCR done: books/Islamic_religion_prim4_t1.pdf has a broken text layer (mojibake), so the whole 98-page book was OCR'd in Arabic with tesseract + ara.traineddata (downloaded to /tmp/tdata; helper books/ocr_ar.sh, 150dpi, -P 6, ~20 pages per call) -> books/Islamic_religion_prim4_t1.ar.ocr.txt (98 page blocks).
- Religion book structure (from the OCR): U1 = الإيمان بالرسل، سورة الانفطار، أحكام لام (أل)، الزكاة (حكمها)، بناء المسجد النبوي، أبو أيوب الأنصاري، إكرام الضيف. U2 = سورة التكوير، الإظهار الحلقي (النون الساكنة والتنوين)، شروط وجوب الزكاة، المواخاة بين المهاجرين والأنصار، عبد الرحمن بن عوف، الاعتماد على النفس. U3 = بين النبوة والرسالة، سورة عبس، أحكام الوضوء والصلاة، أنواع الزكاة، وثيقة المدينة، عثمان بن عفان، السخاء والبخل. Then مراجعة عامة (1) و(2).
- NEXT: write pages/src/content-p4-religion.ts (subject p4-rel, Arabic, after p4-eng in subjects-p4.ts + examsForP4), 7-8 questions per lesson from the OCR, build, publish, live screenshots, report.
- Religion subject LIVE (index-LOq96Zr6.js): pages/src/content-p4-religion.ts, 3 units / 20 lessons written from books/Islamic_religion_prim4_t1.ar.ocr.txt, registered as p4-rel after p4-eng + examsForP4. Subject order now: عربي، دراسات، ماث، ICT، ساينس، إنجليزي، دين. Reported with 3 live screenshots.
- «أحكام الوضوء والصلاة» is NOT in this book file: page 73 is an activities page where the phrase only appears as a matching-exercise option; no lesson pages exist in the 98-page PDF. Left out rather than inventing rulings; told the parent.
- Curriculum is now complete for P4 Term 1: Arabic 12 lessons, Social 14, Math 50, ICT 12, Science 26, English 42 (6 units), Religion 20 (3 units).
- Remaining/optional: goal+streak stickers still the old SVG art; the sticker gallery is still inside the games view (parent said view-only is fine, moving it into «إنجازاتي» was offered but not decided); a few books may still have units beyond what was written if the ministry publishes more.
- QA pass after the curriculum completed (14 pages at 390 on the live site): zero JS errors, all 7 subjects open, lessons render their questions, the quick-exam builder lists all 7 subjects (English + Religion included), the student dashboard lists all 7. Counts: Arabic 12, Social 14, Math 50, ICT 12, Science 26, English 42, Religion 20 = 176 lessons.
- Wrote /downloads/prep-2027-build-prompt.md (27 KB, 17 sections): a self-contained rebuild brief for the whole platform written from the real code — constraints, stack, TS shapes, the 7-subject/176-lesson curriculum with counts, routes, design system, lesson + solve mechanics, the sticker system (art, timing, intro, no student control), the mic (no extra getUserMedia, per-error Arabic messages, data-mic-code, iOS limits), exams, progress, accounts/RLS/admin, storage keys, deploy, and a 12-point verification checklist. No keys or tokens inside. Sent to the parent as an attachment.

## Layer 3 — 2026-12-29 (live bundle index-DjRVI6tO.js)
- Character ages with the stage: avatars/av-1..4-prep.webp and av-1..4-sec.webp (512px webp).
  avatar.ts `avatarArt(id, stage)` maps kg|primary -> base, prep -> -prep, sec -> -sec.
- Stage sizing: --av-size 120/104/88/76 desktop (kg/primary/prep/sec), 78% on <=430px,
  smooth width/height transition, object-fit contain. Prep CSS block added (was missing).
- ComingSoon screen now shows the student's aged character instead of the ✦ badge.
- Tap/focus: global -webkit-tap-highlight-color: transparent; pointer focus draws no ring;
  keyboard :focus-visible keeps a 2px accent ring.
- Home: Continue Learning moved under the hero, stronger card. Bug fixed: `last` is now a
  useMemo over the loaded subjects (it used to be read once on mount and could stay empty).
- Card radius/shadow/transition tokens; hero glow toned down.
- Verified locally and live at 360/390/430/834/1280 for all four stages, AR+EN, routes
  (home, subject, lesson, exams) with no page errors and no horizontal overflow.

## Layer 4 — 2026-12-29 (live bundle index-DA_fl_0Z.js)
- Subject page: every unit opens by default (was first-unit-only), so EN and AR take the same taps.
- Lesson header is a card: title + star button (gold when saved) + meta pills; 860px reading cap on desktop.
- Exams list: card surface + hover lift + chip meta. Exam-taking screen and grading untouched.
- .p2-empty is now a dashed card.

## Layer 5 — 2026-12-29 (live bundle index-DqD89Ttx.js)
- Exam-taking screen restyled to the app card language: sticky top bar (close/timer/map),
  question card with section chip + marks pill, option rows with picked ring, sticky
  prev/next bar above the bottom nav, question-map tiles 44px with answered/current states,
  intro/result/review cards aligned. CSS only; no grading, timer or locking change.
- Loading states skipped on purpose: content ships in the bundle, there is no real gap.

## Layer 6 + acceptance — 2026-12-29 (live bundle index-mmcr7cyp.js)
- Study tools restyled: notes, daily challenge, mistakes review, games, badges, streak, activity rows.
  Missing from the product (not built, nothing faked): study planner, flashcards, bookmarks.
- Acceptance sweep: 6 routes x 360/390/430 x AR/EN + lesson page -> 0 overflow, 0 page errors,
  0 console errors on the live build. Source diff since layer 2: App.tsx, avatar.ts, style.css only;
  auth/submit/grade/exam-keys/content unchanged.

## Layers 7-9 + three real study tools — 2026-12-29 (live bundle index-Dtw64ueA.js)
- Layer 7: glass speech bubbles (.p2-bubble), welcome with «ساعدني» / «هعمل لوحدي» (p2-guide:v1),
  guided bubble on home driven by real state, three design personalities via data-p2-style
  (young/prep/senior; src/style-mode.ts, p2-style:v1, Settings row), intro z-index + pointer-events fix.
- Bookmarks: question stars (p2-qmarks:v1) + «المحفوظات» page (?v=saved) listing lessons and questions.
- Flashcards (?v=cards): generated from real terms and questions (1076 cards at prep2), known store
  p2-cards-known:v1, subject filter.
- Planner (?v=plan): real curriculum order minus finished lessons, pace 1/2/3 (p2-plan-pace:v1),
  seven real dated day groups. No invented exam dates (exam data has stage only).
- Avatar: explain tab header + settings menu top; av-1 is the default; solve/question screen untouched.
- Question-screen avatar was briefly shipped then reverted on the user's correction.

## Motion system — 2026-12-29 (live bundle index-GEYNMKZz.js)
- Slice 1: .p2-view page transition (p2-page-in 260ms), IntersectionObserver scroll reveal
  (.p2-inv, 45ms stagger capped at 8, only elements below 85% viewport, unobserved after playing),
  bottom-nav active bar (26px, 180ms) + icon lift, progress ring draws (p2-ring-in), theme glide 280ms.
- Slice 2: press feedback on every tappable (140ms scale), exam question transition (p2-q-in, key={idx}),
  option settle, plan dot / badge pop, hero avatar breathe (7s) + glow ambient (11s) — off for senior
  and reduced motion.
- Slice 3: overlay entrances (backdrop fade 180ms, panel p2-overlay-in 240ms), result card p2-result-in,
  shared pop for notifications, real spinner on the auth button (aria-busy) instead of «...».
- All motion disabled under prefers-reduced-motion; no AI chat exists so none was built.

## Planner tab, custom pace, swipe — 2026-12-29 (live bundle index-ukCzGkTM.js)
- Bottom bar is five tabs: home · subjects · plan · progress · exams (navPlan in i18n).
  360/390/430 verified: 85/90/100px tabs, 50px tall, no overflow, safe-area kept.
- Planner custom pace: «مخصص» after 1/2/3, number field 1..30, clamps, persists in p2-plan-pace:v1,
  days recalculated from real remaining lessons.
- Swipe between home/plan/progress/exams in bar order, direction per reading direction.
  Guards: vertical-dominant drag ignored (verified scroll 1199/1273px without tab change), fields and
  horizontal strips excluded, sheets/intro excluded, 24px edge exclusion, non-passive touchmove claims
  horizontal gestures so the browser back swipe no longer fires in Arabic.
- Subjects stays a drawer and is tap-only, not in the swipe ring.

## Five-tab bar fix — 2026-12-29 (live bundle index-95FeTMhe.js)
- Bug: .p2-nav was grid-template-columns: repeat(4,...) so the 5th tab wrapped to a second
  row and was clipped. Page-overflow checks did not catch it.
- Fix: repeat(5, minmax(0,1fr)) + grid-auto-flow: column, .p2-nav-btn min-width:0 + overflow hidden,
  labels ellipsis (never wrap), bar padding 8/10 + safe-area, tab min-height 52, label 10.5px
  (9.8 under 380px), .p2-shell padding-bottom 104px.
- Verified live: bar 71px, one row, five tabs fully inside viewport at 360/390/430 in AR and EN.
- Lesson: measure the bar's own rects (rows, per-tab bottom) not just page scrollWidth.

## Light bar + AA contrast + self-hosted UI faces (bundle index-4c17a00I.js)
- Bottom bar: light rule was `rgba(255,255,255,0.94)` with a backdrop blur, so page text showed through it and the safe-area strip read as page background. Now fully opaque (`#ffffff` light, `#1b2028` dark), no backdrop filter, top border kept, bottom padding `calc(10px + env(safe-area-inset-bottom))` so the bar paints its own surface to the bottom edge. Shell bottom padding `calc(96px + env(safe-area-inset-bottom))` so nothing hides under the bar at the end of a page.
- Filled blue: `#1685F8` gave white small text 3.66:1 (fails AA). Light `.p2-btn` / `.p2-auth-go` now `#0f6fd1` = 4.98:1, hover `#0c60b6` = 6.24:1. Accent blue stays for non-text uses.
- Fonts: added self-hosted Inter (latin + latin-ext) and Noto Sans Arabic (arabic + latin) as variable woff2 with `font-display: swap`; stacks are Inter → Noto Sans Arabic → system. IBM Plex files still ship as the older stack's fallback. No network font requests, no new dependency.
- Verified live at 360 / 390 / 430 / tablet / desktop, both languages: no horizontal overflow, nav one row, nav bottom == viewport bottom. Desktop hides the bar (sidebar shell) as before.

## Bar order: المواد last
- Subjects moves to the last slot because it opens a menu rather than a page; the swipe ring walks home → planner → progress → exams in that same order and skips the menu tab. Nothing deleted, the tab still opens «كل المواد / All subjects».
- Desktop (>=980px) has no bottom bar at all: `.p2-nav` is display:none and the shell is a 272px rail fixed under the 65px top bar, inline-start (right in Arabic, left in English), holding the subject list with search, per-subject progress and expandable units/lessons.

## P1: desktop content width
- `.p2-wrap` was capped at 760px inside a 1008px column at 1280, leaving dead margins. Now: no cap from 1100px with 28px inline padding (fills the column), and from 1560px a 1240px cap centred in the space left by the rail. Prose is capped at 78ch so lines stay readable.
- Measured: 1280 → 1008px column used; 1440 → 1168; 1920 → 1240 centred at x=340. No horizontal overflow at any width.

## Home search: duplicate removed on desktop
- The home page renders its own `.p2-search` block (needed on phones, where the subject rail is a drawer). From 980px the rail is permanent and carries the same search, so the home block is hidden there.
- Verified: one visible search input at 390 (home, y=1037), at 768 (home, y=836) and at 1280 (rail, x=42,y=123).

## Search moves to the top bar (phones)
- New `.p2-search-btn` in the top bar, next to the three segment tabs, phones only (<980px). It opens the subject rail, which carries the search field.
- The home `.p2-search` block and its `SearchBox` component are gone: one entry point in each layout (rail on desktop, top-bar button on phones).
- Open defect: the caret does not land in the rail's search field yet (focus call runs but the field is not the active element). Next run: focus from inside SubjectRail on `open` instead of from the click handler.

## Top-bar search, done properly
- The search control in the phone top bar now opens an inline panel under the bar: a field that takes the caret on open (native autofocus on mount, which is why it works where the drawer-focus attempts did not), and up to 8 lesson hits from the same `searchRows` index, Enter opens the first hit, Escape closes, one clear button.
- The drawer-focus attempts were removed; the rail keeps its own search for desktop.
- Verified at 390 in both languages: panel opens, activeElement is the search input, typing "matter" returns 8 hits (States of Matter, Changes in the States of Matter, ...), no page errors.

## P1 #4: mixed Arabic / English dictation
- `mic.tsx`: dictation language is now the student's choice per utterance, not the site language. A small chip beside the mic shows ع or EN and switches it; the choice is remembered (`p2-mic-lang:v1`).
- After each final transcript the script is checked (Arabic letters vs Latin): if the student spoke the other language, the chip switches itself and a note says so, so the next sentence is recognised in the right language. Dictated text appends to the existing answer, so one answer can hold Arabic prose and English terms.
- Verified at 390 in both languages: chip visible, toggles, persists across a reload, no page errors. The recognition itself cannot run in headless Chrome (no microphone), so the auto-switch path is code-reviewed, not exercised.

## Dictation language is shared across the page
- Each MicButton held its own state, so toggling one box left the others on the old language (a page could show ع and EN at once). The choice is now a module-level value with subscribers: every box re-renders together, and the stored preference still persists.
- Verified at 390 in both languages: 5 chips on the lesson page, all agree before and after a toggle (unique set = one value), stored value follows.

## HTML: Arabic from the first byte, zoom allowed
- `index.html` now ships `<html lang="ar" dir="rtl">`. A returning English student gets lang=en/dir=ltr from the pre-paint script (reads `p2-lang`), so direction is right before React runs.
- Removed `maximum-scale=1.0` from the viewport; pinch zoom works again.
- Dynamic updates on language change were already in App.tsx (sets `documentElement.lang` and `dir`), so that part needed no change.
- Verified without JS: raw HTML is lang=ar dir=rtl with no maximum-scale; with JS: ar/rtl for an Arabic student, en/ltr for an English one.

## Language bug: the choice was per-tab, and the default disagreed with the document
- `readLang`/`saveLang` used sessionStorage, so a switch to English held in that tab only; a new tab or a reopened browser fell back to the default. Now the choice lives in localStorage (sessionStorage still read for older sessions), and the default is Arabic, matching `<html lang="ar">` and the standing instruction. The pre-paint script reads localStorage too.
- Verified: fresh visitor → Arabic UI and ar/rtl (before: UI defaulted to English while the document said Arabic). Switch to English → new tab opens in English. Switch back → new tab opens in Arabic.
- Content mixing found while checking: term cards are stored as `{ t: English term, d: Arabic definition }`, so in Arabic mode a term reads "Matter — أي شيء له كتلة…". That is the data, not a rendering bug; the questions themselves render in the site language.

## Android: installable web app (PWA)
- Added `public/manifest.webmanifest`: id/start_url/scope `/prep-2027/`, display standalone, portrait, Arabic name «دحدوحي — منصة مذاكرة», light splash colours (#F5F6F8), icons 192/512 + a maskable 512.
- Generated the icons from the site's own mark (gradient square + bar and dot), at 192, 512, maskable 512 and an iOS 180.
- `index.html`: manifest link, apple-touch-icon, mobile-web-app-capable, apple status-bar metas.
- `sw.js` shell cache now includes the manifest and the icons, so an installed app opens offline.
- Verified: manifest 200 and parseable, all three icons 200 with the declared sizes, service worker active with the /prep-2027/ scope, and Chrome's own installability check returns zero errors.
- No APK: this environment has no Android SDK, no gradle, no signing tools, so a signed APK cannot be produced here.

## Motion: launch animation, flashcard flip, loops removed
- Launch: on the splash the bar traces a square path around the dot (1100ms, linear, 4 corners, rotating 90° per side), the dot bounces as the bar completes the loop (1100ms, peak at 814ms), and the DAHDOHY wordmark snaps in on that bounce (120ms, scale 0.92→1) with the Arabic name a beat later (80ms after). Splash fades out at 1400ms and unmounts at 2000ms. Transform and opacity only; reduced motion shows the final state with zero running animations (measured).
- Flashcards: the cross-fade is now a real flip — perspective(1400px) rotateY(180deg) over 460ms, back face pre-rotated and backface hidden so the answer stays readable; reduced motion flips instantly.
- Removed the three permanent loops that the brief forbids: the hero avatar's 6.5s float, the hero glow's 11s ambient breathe and the intro blobs' 7s float. Measured after the change: zero animations with infinite iterations, during the splash and on the home screen. The avatar still reacts on answers and stickers (event-driven).
- Already in place before this slice, not re-done: page transition (.p2-view, 260ms fade+8px), scroll-in stagger (IntersectionObserver, 45ms per item, 420ms each), question entrance, chip pop, ring entrance, button :active scale, sticker reactions.

## Launch: theme-matched and full screen
- The splash was hard-coded dark navy while light is the default, so a phone showed light OS splash → dark launch → light app. It now follows the student's theme: light background (#EAF3FF→#F5F6F8), dark ink and a blue bar in light mode, the old navy in dark mode. One continuous tone from OS splash to app.
- z-index raised from 80 to 400: the bottom bar (160) was painting over the launch. Measured with elementFromPoint at the bottom edge: the splash is what is hit, not the nav.
