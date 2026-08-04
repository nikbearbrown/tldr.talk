# tldr.talk

A Bear Brown property. Team-owned; diverges from bearbrown.co from this commit forward.

## What this site is

[Team fills this in]

## Running locally

```bash
npm install
npm run dev
```

No environment variables are required to run or build. With an empty `.env`, the site starts with empty catalog/blog/video lists and gracefully-degraded DB-backed pages.

See `.env.example` for the full variable list and setup instructions when you are ready to connect a real database and blob store.

## Design authority

Typography, color, and visual system: `/Users/bear/Documents/CoWork/bear-textbooks/brutalist/DESIGN.md`

Token reference: `--color-white #FFFFFF` · `--color-ink #2a1a0e` · `--color-red #C8102E` · `--color-secondary #545454` · `--color-border #D4D4D4` · `--color-ochre #C8860E`

## No remote configured

This repo has no origin. Do NOT add the old bearbrown_co remote — that remote auto-deploys to the live bearbrown.co site. Create a new GitHub repo when the team is ready.

## Pending (team decides)

- Replace `bear@bearbrown.co` in /privacy, /terms-of-service, /consulting with a tldr.talk contact address
- Update `/privacy` and `/terms-of-service` company details as needed
- Set `NEXT_PUBLIC_SITE_URL=https://tldr.talk` once DNS is configured
