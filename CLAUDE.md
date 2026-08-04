# CLAUDE.md — tldr.talk

**tldr.talk** is a Bear Brown property. This site diverges from bearbrown.co from its initial commit forward. The team owns its direction from here.

## What this site is

[Team fills this in — update this section once the site's purpose is defined]

## No remote — no auto-deploy

This repo has **no git remote**. Do NOT add `nikbearbrown/bearbrown_co` or any bearbrown.co remote — that remote auto-deploys to the live production bearbrown.co site. When the team creates a new repository, push there. Update this file.

## The no-production-env rule

**Never copy env values from bearbrown.co.** The admin panel writes to a Neon PostgreSQL database. Using the production DATABASE_URL from bearbrown.co here would corrupt the live blog. See `.env.example` for the full variable list — create a NEW Neon project and a NEW Vercel Blob store.

The site runs and builds with ALL env vars empty. With no DATABASE_URL, DB-backed pages (blog, videos, substack) return empty lists. Nothing crashes.

## Running locally

```bash
npm install
npm run dev       # no env vars required
npm run build     # must pass clean with no env vars
```

## Architecture

Next.js 15 App Router · React 19 · Tailwind CSS · shadcn/ui · Neon (PostgreSQL) · Vercel Blob

Key routes:
- `/` — home
- `/tools/[slug]` — plugin/tool verdicts (static catalog in data/catalog/entries.ts)
- `/blog/[slug]` — blog (Neon-backed)
- `/videos` — videos (Neon-backed)
- `/substack/[section]/[slug]` — Substack archive (Neon-backed)
- `/admin/dashboard/*` — admin panel (protected by HMAC session cookie)
- `/consulting`, `/about`, `/criteria` — static pages

DB-backed pages degrade to empty state when DATABASE_URL is not set.

## Design authority

Typography, color, and visual system: `/Users/bear/Documents/CoWork/bear-textbooks/brutalist/DESIGN.md`

This is the binding authority. When this file and any other specification conflict, DESIGN.md wins.

### Core tokens

```css
--color-white:     #FFFFFF;   /* canvas */
--color-ink:       #2a1a0e;   /* primary text — 16.8:1 */
--color-red:       #C8102E;   /* THE one accent — brand, emphasis, interactive */
--color-secondary: #545454;   /* captions, axis labels */
--color-border:    #D4D4D4;   /* hairlines only */
--color-ochre:     #C8860E;   /* decorative only */
```

Red is the one active color. It is never decorative, never used for danger/alert states.
White is the canvas — not off-white, not cream. `#FFFFFF`.

### Typography
- Display (H1/H2, titles): EB Garamond
- Body/UI: Inter
- Code/mono: JetBrains Mono

### Rules that must never be broken
1. Canvas is `#FFFFFF` (or `#111111` in dark mode)
2. Red is brand/emphasis/interactive only — not danger, not decoration
3. Ochre is decorative only — never on body text
4. No gradients as decoration
5. No sticky headers
6. Sentence case everywhere — no ALL-CAPS headings beyond eyebrow labels

## Catalog system

Static TypeScript catalog in `data/catalog/entries.ts`. Hard rule: **no audit, no listing** — never add an entry without a complete audit object. The catalog does not depend on the database.

## Pending (team decides)

- Replace `bear@bearbrown.co` contact emails in /privacy, /terms-of-service, /consulting with a tldr.talk address
- Update legal entity details in /privacy and /terms-of-service as needed
- Set `NEXT_PUBLIC_SITE_URL=https://tldr.talk` once DNS is live
- Update the "What this site is" section above

## Standing instructions

Update this file after every session if the site's architecture, design rules, or pending items change.
