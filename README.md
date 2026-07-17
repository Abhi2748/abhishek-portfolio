# Abhishek Reddy Gorla — Portfolio

Next.js 14 (App Router) rebuild of the Claude Design **Portfolio v4 OS** export. Tailwind CSS, IBM Plex fonts, `next/image` for the profile badge.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). Build command: `next build`.
4. Deploy.

Or from the CLI:

```bash
npx vercel
```

## Structure

| Component | Role |
|-----------|------|
| `Hero` | Particle canvas, boot trace, 3D ID badge |
| `StatsBar` | Impact metrics |
| `ProjectCard` | Featured projects + LangGraph pipeline viz |
| `ExperienceTimeline` | Work history |
| `Skills` | Skill clusters |
| `Footer` | Interactive contact terminal |

Reference HTML/CSS lives in `design-reference/`.
