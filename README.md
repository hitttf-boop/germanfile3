# GERMAN FILE

**Learn German. Speak with Confidence.**

A complete, nine-volume German course for Persian-speaking learners, designed with the
pedagogical logic and book-like page experience of the American English File series —
with entirely original content, text and visual identity.

**Three languages throughout:** German is the main target language, English is the second
language (AEF-style glosses and translations), and Persian carries all pedagogical
explanations. Every German word, phrase, dialogue and text has embedded German audio
(real MP3 files) plus browser text-to-speech as a fallback.

## Run it

The app is a static web application with no build step (the only runtime CDN dependency is
the Supabase browser library, used only when a project is configured). Two options:

1. **Directly:** open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
2. **Local server (recommended):**
   ```bash
   cd D:\opencode\German
   python -m http.server 8000
   # then open http://localhost:8000
   ```

The local server is recommended because microphone-based speaking practice uses the
Web Speech API, which requires `localhost` or HTTPS in most browsers. Everything else —
including text-to-speech audio — also works from `file://`.

## Structure

```
index.html              app shell and navigation (14 main menu items)
css/styles.css          original book-inspired, responsive design
js/config.js            live Supabase URL + public anon key
js/config.example.js    safe template for configuration
js/supabase-client.js   Google OAuth, RLS storage, offline queue, teacher queries
supabase/schema.sql     tables, indexes, triggers, RLS policies
js/data-vol-0.js        Starter (A1.1) content
js/data-vol-1.js        German File 1–3 (A1.2 → A2.2)
js/data-vol-2.js        German File 4–6 (B1.1 → B2.1)
js/data-vol-3.js        German File 7–9 (B2.2 → C1.2 bridge)
js/data-builder.js      expands compact content into units, workbooks and banks
js/app.js               router, exercises, audio, recording, progress, search
js/DATA_SCHEMA.md       exact content-authoring contract
js/data-en.js           generated English gloss map + audio sequence map
assets/audio/*.mp3      embedded German pronunciation for every word and sentence
tools/generate-assets.js  regenerates English layer and audio
tools/validate.js       content integrity check
tools/test-supabase-client.js  offline unit test of the Supabase auth/storage layer
DEPLOY_FA.md            full Persian deployment guide
```

## CEFR mapping (reasoned, not just volume number)

| Volume | CEFR | Why |
|---|---|---|
| Starter | A1.1 | Rehearsed everyday phrases; `sein`, pronouns, numbers 0–20, short identity exchanges |
| German File 1 | A1.2 | Regular verbs, `haben`, V2 order, nominative/accusative, concrete everyday topics |
| German File 2 | A2.1 | Modals, dative, separable verbs, `Perfekt` with `sein/haben`, routines |
| German File 3 | A2.2 | Regular `Perfekt`, `weil`/`dass`, comparatives, prepositions + cases |
| German File 4 | B1.1 | `Präteritum`, `Konjunktiv II`, relative clauses, connectives |
| German File 5 | B1.2 | `Plusquamperfekt`, `wenn`/`obwohl`, reported-speech introduction, longer text |
| German File 6 | B2.1 | Passive, unreal conditions, complex connectives, register awareness |
| German File 7 | B2.2 | `Konjunktiv I`, infinitive/participial constructions, idiom, argument structure |
| German File 8 | C1.1 | Nominal style, `lassen`-passive, stylistic register, abstract topics |
| German File 9 | C1.2 | C1 consolidation and bridge to C2: academic/professional register, rhetoric, nuance |

## What is inside

- **10 books × 6 units × 9 sections (A–I)** — 540 connected learning sections.
- Each section follows the fixed A–I learning path: Grammar → Vocabulary → Practical German
  → Pronunciation → Listening → Speaking → Reading → Writing → Review.
- **Student Book** = teaching pages, examples, dialogues, model texts and class activities.
  **Workbook** = gap fills, translation, sentence building and consolidation tests for the
  same unit; completing a Student Book section suggests its workbook exercises.
- **Grammar Bank** (all grammar topics chaptered with unit references), **Vocabulary Bank**
  (every word with article, plural, Persian meaning, IPA, example, search and flipcards) and
  **Pronunciation Bank** (sounds, IPA, model audio and practice).
- Interactive exercises: multiple choice, gap fill, sentence building, comprehension,
  writing with automatic correction and explained fixes, listening at normal/slow speed,
  speaking recording with model comparison, unit and level tests.
- Progress, section completion, workbook status, scores and weakness analysis are stored
  locally in the browser (`localStorage`, key `gfProgress`).

## Content rules

- All course content is German; every item is glossed in English and explained in Persian.
- Audio: `node tools/generate-assets.js` fetches German MP3 pronunciation for every
  vocabulary item, example, dialogue line and model text and writes `js/data-en.js`.
  The app plays those embedded files first and falls back to browser TTS if a file is missing.
- The course is progressive: each volume connects to previous vocabulary and grammar, and
  the learner gradually moves toward independent German.
- No copyrighted American English File logos, artwork or text are used. The layout follows
  the same *logic* of unit numbering, section labels, colour coding, banks and page design,
  but the visual identity is original.

## Publish on GitHub Pages + Gmail sign-in (free, Supabase)

GitHub Pages serves static files; all accounts, per-student data and the teacher panel are
handled by the **free Supabase plan** through REST/PostgREST. No backend code is needed.

### 1. GitHub repository

Push this folder to a new GitHub repository, then **Settings → Pages → Source: `main` / `(root)`**.
The site will be at `https://<username>.github.io/<repo-name>/`.

### 2. Supabase project and database

1. Create a free project at https://supabase.com/dashboard.
2. **SQL Editor → New query** → paste the whole contents of `supabase/schema.sql` → **Run**.
   This creates `profiles`, `student_progress`, `activity_log`, `exercise_answers`,
   `test_scores`, `bank_progress`, indexes, triggers and all RLS policies.
3. Every table has **Row Level Security** enabled: a student can only read/write rows whose
   `user_id` equals their own Auth UUID; teachers (`profiles.role = 'teacher'`) can read all
   rows for the instructor dashboard. A `SECURITY DEFINER` trigger creates the profile row
   automatically on signup, and another trigger blocks students from promoting themselves.

### 3. Google OAuth

1. Google Cloud Console → APIs & Services → **Credentials** → **OAuth client ID** (Web app).
2. Authorised redirect URI:
   `https://<project-ref>.supabase.co/auth/v1/callback`
3. Copy the **Client ID** and **Client secret** into
   Supabase → **Authentication → Providers → Google** and enable it.
4. Supabase → **Authentication → URL Configuration**:
   - Site URL: `https://<username>.github.io/<repo-name>/`
   - Redirect URLs: the same URL plus `http://localhost:8000/**`
5. Supabase → **Project Settings → API**: copy the **Project URL** and the public **anon key**.

### 4. Frontend config

Copy `js/config.example.js` to `js/config.js` (the latter is the live one) and fill in:

```js
GF.config = {
  supabase: {
    url: 'https://<project-ref>.supabase.co',
    anonKey: '<public-anon-key>',
    redirectTo: 'https://<username>.github.io/<repo-name>/'
  }
};
```

Commit and push. **Never put a service_role key in the frontend** — RLS protects the data.

### 5. Teacher account

Sign in once as the instructor, then in Supabase → **Table Editor → profiles** set that
user's `role` to `teacher` (a service-role operation, not possible from the browser).
The **TEACHER** menu item then shows all students, progress, test scores, weak points,
last activity and class-wide averages.

### 6. What is saved automatically

Progress is written on every action (no Save button): completed sections, answers, test
scores, per-volume/Unit progress, workbook status, Grammar/Vocabulary/Pronunciation bank
reviews, last study location, activity history and weak points. Data is stored in
`student_progress.data` plus the dedicated tables. When the connection drops, operations
are queued in `localStorage` and flushed on reconnect; a new Google account starts at 0 %.

Detailed Persian instructions: `DEPLOY_FA.md`.

## Adding content

Follow `js/DATA_SCHEMA.md`. Add a `js/data-vol-*.js` file that pushes volume objects into
`GF.rawVolumes`, include it in `index.html` before `data-builder.js`, and the builder will
automatically create all units, sections, workbook pages and bank entries.
