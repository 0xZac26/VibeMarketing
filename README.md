# VibeReach — Marketing for Indie Builders

A marketing insights and content planning dashboard built for indie makers.

## What it does

VibeReach gives you a single place to research competitors, spot content trends, understand how users engage with your product, generate platform-specific marketing copy, and schedule posts — all tuned for the indie builder workflow.

| Page | Purpose |
|------|---------|
| **Dashboard** | High-level overview of marketing metrics and vibe scores |
| **Competitors** | Audience breakdowns, channel strengths, review sentiment, and gap opportunities |
| **Trends** | Trending content hooks from Twitter, Product Hunt, Reddit, and TikTok |
| **Usage** | Feature-level engagement analytics — popular, surprise, power-user, and drop-off patterns |
| **Ideas** | Auto-generated marketing copy ideas per platform, tagged by insight type |
| **Plan** | Weekly content calendar with status tracking (planned → posted → done) |

## Tech stack

- **React 19** + **TypeScript 5.9**
- **Vite 7** — dev server and build tool
- **Tailwind CSS v4** — utility-first styling
- **React Router v7** — client-side routing
- **Recharts** — data visualizations
- **Lucide React** — icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Available scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── components/     # Shared layout components
├── pages/          # Route-level page components
├── data/           # Mock data
└── types/          # Shared TypeScript interfaces
```
