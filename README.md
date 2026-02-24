# City Guide (Next.js + Tailwind)

A lightweight weekly city guide with sections:
Top Picks / Events / Food / Outdoor / Nightlife / Neighborhoods

## Run locally
```bash
npm install
npm run dev
```

## Update weekly content
Add a new JSON file in `data/weeks/` (e.g. `2026-03-03.json`).  
The app auto-loads the latest file by filename sort.

## Push to GitHub
1. Create an empty repo on GitHub (e.g. `city-guide`)
2. In this project folder:
```bash
git init
git add -A
git commit -m "Initial city guide"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

## Deploy
- Vercel: import the GitHub repo and deploy (defaults work great).
