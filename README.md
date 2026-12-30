# SARANSH.EXE — Personal Engineering Portfolio

Interactive pixel-art and generative ASCII engineering portfolio for **Saransh Jajoo** (AI & Machine Learning, Computer Vision, MLOps, and Embedded Systems / IoT).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Graphics & Syntax Highlighting:** Custom Canvas ASCII engine (`ascii-magic-art`), Shiki, Lucide icons

## Routes

- `/` — Interactive pixel-art workstation hero with live ambient canvas animations, room hotspots, lighting mood toggle, and the Signal Run mini-game
- `/about` — Engineering philosophy, core focus areas, and education
- `/projects` & `/projects/[slug]` — Featured system case studies (Multi-Camera CCTV Analytics, Battery RUL Prediction, AURA-CX, PunarJAL, P10 RGB Display)
- `/skills` — Interactive 6-domain technical ecosystem constellation
- `/experience` — Industry internships at Saakh and iThink Software Labs
- `/achievements` — Verified national and institutional hackathon milestones
- `/resume` — Printable web resume + direct PDF download
- `/contact` — Verified channels, mailto composer, and Gmail Web fallback

## Development & GitHub Pages Deployment

```bash
npm install
npm run dev      # Local development server
npm run lint     # ESLint checks
npm run build    # Generates static export in ./out
```

Pushes to `main` automatically build and deploy the static export to **GitHub Pages** via `.github/workflows/deploy.yml` using `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL`.
