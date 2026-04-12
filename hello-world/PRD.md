# Product Requirements Document — Hello World App

**Project:** `hello-world`
**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4
**Date:** 2026-04-12

---

## 1. Overview

A minimal Next.js web application that displays a "Hello World" landing page. The app serves as a baseline scaffold for future feature development within the `ai-play` experimentation workspace.

---

## 2. Goals

- Provide a working, deployable Next.js app as a starting point for AI-assisted frontend experiments.
- Establish conventions (App Router, Tailwind v4, TypeScript strict mode) that downstream features must follow.

---

## 3. Current State (v0.1)

| Area | Detail |
|---|---|
| Route | `/` → `src/app/page.tsx` |
| Content | Single `<h1>Hello World</h1>` centered on screen |
| Styling | Full-viewport flex centering; white/zinc-950 background; `text-primary` color token |
| Dark mode | Supported via Tailwind `dark:` variant |
| Fonts | Geist Sans + Geist Mono loaded via `next/font/google` |
| Testing | None configured |

---

## 4. Requirements

### 4.1 Functional

| ID | Requirement | Priority |
|---|---|---|
| F-01 | The `/` route must render without runtime errors | Must |
| F-02 | The page must display the text "Hello World" as the primary heading | Must |
| F-03 | The page must be responsive across mobile, tablet, and desktop viewports | Must |
| F-04 | Dark mode must render correctly without a flash of unstyled content | Should |

### 4.2 Non-Functional

| ID | Requirement | Priority |
|---|---|---|
| NF-01 | `npm run build` must complete with zero errors | Must |
| NF-02 | `npm run lint` must pass with zero ESLint errors | Must |
| NF-03 | Core Web Vitals: LCP < 2.5 s, CLS = 0 on a cold load | Should |
| NF-04 | TypeScript strict mode — no `any` types in app code | Should |

---

## 5. Out of Scope (v0.1)

- Authentication
- API routes or backend logic
- Database integration
- Analytics
- Internationalization (i18n)

---

## 6. Agent Workflow

Per `CLAUDE.md`, all implementation tasks follow this two-agent flow:

1. **agentFE** — applies all frontend code changes
2. **agentQA** — runs `npm run build` after each change and reports pass/fail

---

## 7. Acceptance Criteria

- [ ] `npm run build` exits 0
- [ ] `npm run lint` exits 0
- [ ] "Hello World" is visible and centered on `http://localhost:3000`
- [ ] Page renders correctly in both light and dark OS themes
- [ ] No TypeScript compiler errors (`tsc --noEmit`)
