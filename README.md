# Aesthetic Agent

A full-stack MVP that helps users discover their visual taste through a preference quiz, builds a reusable aesthetic profile, and generates AI-ready prompts styled to their taste.

---

## Overview

**Aesthetic Agent** works in three stages:

1. **Quiz** — The user answers pairwise image preference questions sourced from a local folder. No sign-up required.
2. **Profile** — The system infers aesthetic preferences from the choices and saves a structured style profile: tag scores, dimension scores, a natural-language summary, and generation-ready prompts.
3. **Generate** — The user enters a creative request (e.g. "fashion portrait", "cafe interior"). The system blends the request with the saved aesthetic profile to produce a final prompt, negative prompt, and JSON context ready for any image or video generation API.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Prisma + SQLite (local) |
| Validation | Zod |
| Testing | Jest + ts-jest |
| Question bank | Local filesystem |

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

The defaults work out of the box for local development. Edit `.env.local` if you want to change the database path or question bank location.

### 3. Run database migration

```bash
npm run db:migrate
```

This creates `dev.db` (SQLite) with the full schema.

### 4. (Optional) Seed demo data

```bash
npm run db:seed
```

Seeds the database with a demo user and syncs the bundled sample questions.

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Folder Structure

```
/
├── question_bank/              ← Local question bank (admin-managed)
│   ├── sets/
│   │   ├── q001/               ← One folder per question
│   │   │   ├── metadata.json
│   │   │   ├── a.svg
│   │   │   └── b.svg
│   │   └── ...
│   └── README.md               ← How to add/edit questions
│
├── prisma/
│   ├── schema.prisma           ← Data model
│   ├── migrations/             ← Auto-generated SQL migrations
│   └── seed.ts                 ← Demo data seed script
│
├── src/
│   ├── app/                    ← Next.js App Router pages
│   │   ├── page.tsx            ← Home
│   │   ├── quiz/
│   │   │   ├── page.tsx        ← Quiz flow
│   │   │   └── results/page.tsx ← Quiz results / profile
│   │   ├── profile/page.tsx    ← Saved profile view
│   │   ├── generate/page.tsx   ← Generation interface
│   │   ├── admin/page.tsx      ← Question bank inspector
│   │   └── api/                ← API routes (REST)
│   │       ├── session/
│   │       ├── questions/
│   │       ├── quiz/
│   │       ├── profile/
│   │       ├── generate/
│   │       └── admin/
│   │
│   ├── components/
│   │   ├── ui/                 ← Primitive UI components
│   │   ├── quiz/               ← Quiz-specific components
│   │   └── profile/            ← Profile display components
│   │
│   ├── hooks/
│   │   └── useSession.ts       ← Anonymous session management
│   │
│   ├── lib/
│   │   ├── db/                 ← Prisma client + user helpers
│   │   ├── questionBank/       ← Loader, schema validation, types
│   │   ├── aesthetic/          ← Profile inference engine
│   │   └── generation/         ← Prompt composer + provider registry
│   │
│   └── __tests__/              ← Jest unit tests
│
├── .env.example                ← Environment variable template
├── jest.config.js
└── ...
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `file:./dev.db` | Prisma SQLite connection string |
| `QUESTION_BANK_PATH` | `./question_bank` | Absolute or relative path to question bank root |
| `OPENAI_API_KEY` | _(unset)_ | Optional — enables OpenAI image generation |
| `REPLICATE_API_TOKEN` | _(unset)_ | Optional — enables Replicate generation |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Used for client-side links |

> The app works fully in **prompt-only mode** without any API keys. Set API keys only when you want actual image generation.

---

## Managing the Question Bank

The question bank lives in `question_bank/sets/`. The app scans this folder on every cold start (cached per process).

### Question folder structure

```
question_bank/sets/q001/
  metadata.json   ← required
  a.svg           ← image file for option A
  b.svg           ← image file for option B
```

### metadata.json schema

```json
{
  "id": "q001",
  "type": "pairwise",
  "dimension": "lighting",
  "prompt": "Which feels more appealing to you?",
  "options": [
    {
      "id": "a",
      "label": "Option A",
      "file": "a.svg",
      "tags": ["soft_light", "natural_light", "low_contrast", "editorial"]
    },
    {
      "id": "b",
      "label": "Option B",
      "file": "b.svg",
      "tags": ["hard_flash", "high_contrast", "commercial", "sharp"]
    }
  ]
}
```

### Supported image types

SVG, JPG, PNG, WEBP — any format that browsers can display.

### Adding questions

1. Create a new folder (e.g. `q007/`) inside `question_bank/sets/`
2. Drop in your image files and a `metadata.json`
3. Restart the dev server (or use the **Reload** button on the Admin page)

### Removing questions

Delete the question folder. Invalid or missing folders are skipped without crashing the app.

### Admin page

Visit [/admin](http://localhost:3000/admin) to inspect all loaded questions, preview images and tags, and see any validation errors.

---

## Running Tests

```bash
npm test                  # run all tests once
npm run test:watch        # watch mode
```

Test coverage spans three core modules:

| Module | Test file |
|---|---|
| Question bank loader | `src/__tests__/questionBankLoader.test.ts` |
| Profile inference | `src/__tests__/inferProfile.test.ts` |
| Prompt composer | `src/__tests__/composePrompt.test.ts` |

---

## API Routes

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/session` | Create or get anonymous user session |
| `GET` | `/api/session?sessionId=` | Fetch session info |
| `GET` | `/api/questions` | Load and sync question bank |
| `GET` | `/api/questions/[id]/images/[optionId]` | Serve question image files |
| `POST` | `/api/quiz/responses` | Save a single quiz answer |
| `GET` | `/api/quiz/responses?userId=` | Get all responses for a user |
| `POST` | `/api/quiz/complete` | Finish quiz and generate profile |
| `GET` | `/api/profile?userId=` | Get user's latest aesthetic profile |
| `POST` | `/api/generate` | Generate prompts from profile + user request |
| `GET` | `/api/admin/questions` | Admin: inspect question bank state |

---

## Adding a Generation Provider

The provider system lives in `src/lib/generation/providers/index.ts`.

To add a real provider:

1. Create a class implementing `GenerationProvider`
2. Add it to the `ALL_PROVIDERS` array (before `PromptOnlyProvider`)
3. Gate it behind an env var check in `isAvailable()`

The OpenAI and Replicate stubs are already scaffolded — just uncomment the API call code and install the SDK.

---

## Architecture Notes

### Profile Inference Pipeline (`src/lib/aesthetic/inferProfile.ts`)

```
Quiz responses
  → Accumulate raw tag weights
  → Normalise to [0, 1]
  → Derive dimension scores (lighting, saturation, warmth, etc.)
  → Select top tags
  → Generate natural-language summary
  → Build positive + negative prompts
  → Return AestheticProfile
```

Each step is a pure function. **ML hooks** are marked in comments throughout the file, showing exactly where trained models can replace the heuristic logic.

### Prompt Composition Pipeline (`src/lib/generation/composePrompt.ts`)

```
User prompt + AestheticProfile
  → Extract subject (preserve user's exact intent)
  → Derive style descriptors from top tags
  → Derive lighting from dimension score
  → Derive mood from dimension scores
  → Derive technical descriptors
  → Assemble: "[subject], [style], [lighting], [mood], [technical]"
  → Return GenerationOutput
```

### Anonymous Sessions

Users are identified by a random `sessionId` stored in `localStorage`. No login required. The session maps to a `User` record in the database.

---

## Known Limitations (MVP)

- **No auth** — sessions are anonymous and tied to `localStorage`. Clearing browser data loses session continuity.
- **Single active profile** — the system keeps all profile versions but always loads the latest. Version browsing is not in the UI.
- **Sample images are SVGs** — the bundled question bank uses programmatic SVGs for demonstration. Replace with real photographs for production use.
- **Tag coverage** — the tag-to-dimension mapping covers 8 dimensions and ~50 tags. Expand `tagDimensions.ts` as your question bank grows.

---

## Next Steps

- [ ] Add real photographic images to the question bank
- [ ] Expand the tag-to-dimension table with more nuanced tags
- [ ] Replace profile inference heuristics with a trained ranking model
- [ ] Implement real OpenAI / Replicate generation (stubs are ready)
- [ ] Add profile versioning UI (compare v1 vs v2 after retake)
- [ ] Add admin authentication for the `/admin` page
- [ ] Add support for 4-choice questions (schema and loader are ready)
- [ ] Export profile as shareable link or JSON
- [ ] Integrate with an LLM to generate richer natural-language summaries

---

## License

MIT
