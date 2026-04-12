# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

This is an AI experimentation playground. Current projects:

- **`hello-world/`** — Next.js 16 app (App Router, TypeScript, Tailwind CSS v4, React 19)

## hello-world Commands

Run from `hello-world/`:

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint (Next.js config, ESLint 9 flat config)
```

use agentFE and agentQA for all the prompts tasks

## hello-world Architecture

- **App Router** — all routes live under `src/app/`. File-based routing: `page.tsx` = route, `layout.tsx` = shared shell.
- **Root layout** (`src/app/layout.tsx`) — sets up Geist fonts via CSS variables, applies `min-h-full flex flex-col` to `<body>`. All pages render inside this shell.
- **Styling** — Tailwind CSS v4 (PostCSS plugin, no `tailwind.config.*`). Global styles in `src/app/globals.css`. Dark mode via Tailwind's `dark:` variant.
- **No test runner configured** — add Vitest or Jest if tests are needed.

## Notes

- `pinecone.key` at repo root contains a Pinecone API key — never commit or expose it.
- `.agents/skills/` — Claude Code skill definitions (code-review-excellence, vercel-react-best-practices).
