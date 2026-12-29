# Hemant Khadka — SOC Analyst Portfolio

React + Tailwind CSS v4 portfolio with a Node/Express backend powering the
AI Portfolio Assistant.

## Run locally

```bash
npm install
npm run server   # backend API on :3001 (terminal 1)
npm run dev      # Vite dev server on :5173, proxies /api -> :3001 (terminal 2)
```

Production (single process serves API + built site):

```bash
npm run build
npm start        # http://localhost:3001
```

## AI Portfolio Assistant

`POST /api/chat { "message": "..." }` — grounded retrieval over
`server/kb.js`, which is derived from `src/data/content.js` (the same data the
site renders). Rate-limited to 20 requests / 10 min / IP; input validated.

To enable live LLM answers, copy `.env.example` to `.env` and set
`LLM_API_KEY` (OpenAI-compatible). Without a key the assistant answers
deterministically from the knowledge base — nothing is fabricated either way.

## Content management

All site content (profile, links, skills, projects, experience) lives in
`src/data/content.js`. The LinkedIn URL is configured once in
`profile.linkedin` and propagates to the hero, nav, contact, footer, CV, and
the assistant's answers.

## CV

`/?cv=1` renders a print-optimized CV page — open it and use "Save as PDF".
It reads the same `content.js` data, so the CV stays in sync with the site.
