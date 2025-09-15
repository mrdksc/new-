# Co-Lab

Three-page research demo with Analyzer, Trials, Challenges, and a simple backend.

## Tech
- Next.js (pages router) + API routes
- Tailwind CSS
- Local JSON file persistence for saved cases
- Seeded trials + placeholder images

## Pages
- `/` Home
- `/analyzer` Analyzer (upload → analyze → viewer → trials)
- `/challenges` Challenge cards + Leaderboard
- `/login` Demo login

Demo user: **demo@colab.ai / Demo@123**

## Endpoints
- `POST /api/analyze` — accepts `file` and optional `cancer_type` (`breast|lung`), returns mock analysis, heatmap url, hotspots, and short “LLM-style” notes.
- `GET /api/trials?type=breast|lung&phase=&status=&distance=&biomarkers=` — seeded trials, filterable.
- `POST /api/cases` — save case summaries to `data/cases.json`.
- `GET /api/cases` — list saved cases.
- `POST /api/export/trials` — download CSV of filtered trials.

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

> Disclaimer: Research/Education only — Not a medical device.
