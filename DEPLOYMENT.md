# GitHub Deployment Guide (Frontend on GitHub Pages)

This repository contains a full-stack app (React + FastAPI + Mongo). We deploy the frontend to GitHub Pages and keep the backend running on the existing server. Frontend talks to backend via REACT_APP_BACKEND_URL.

Important
- Do not modify any .env files. We pass REACT_APP_BACKEND_URL at build time via GitHub Secrets.
- All backend routes must start with /api and the frontend uses only REACT_APP_BACKEND_URL.

Prerequisites
1) A GitHub repository (private or public)
2) The production backend URL value used in frontend/.env as REACT_APP_BACKEND_URL

Set up GitHub Pages workflow
1) Push code to a GitHub repo (branch: main)
2) In the repo: Settings → Secrets and variables → Actions → New repository secret
   - Name: REACT_APP_BACKEND_URL
   - Value: https://YOUR-BACKEND-DOMAIN (same value as your frontend/.env)
3) Settings → Pages
   - Source: GitHub Actions (no branch selection needed)
4) The included workflow .github/workflows/deploy-frontend.yml will build the frontend and publish to GitHub Pages on every push to main.

Local commands if you want to push yourself
```
# from /app (root of project)
# initialize git if needed
git init
git add .
git commit -m "Initial commit: Tech Sleek demo store"
# set your repo URL
git remote add origin https://github.com/USER/REPO.git
# push main
git branch -M main
git push -u origin main
```

What the workflow does
- Installs dependencies with yarn in /frontend
- Builds the React app with REACT_APP_BACKEND_URL from secrets
- Adds SPA fallback (copies index.html to 404.html)
- Deploys the build to GitHub Pages

After deployment
- The Pages URL appears under Actions → latest run, and under Settings → Pages.
- The site will consume the backend at REACT_APP_BACKEND_URL.

Troubleshooting
- 404 on deep links: ensure the 404.html fallback is present (the workflow already copies it).
- Blank API data: confirm the REACT_APP_BACKEND_URL secret is present and reachable, and that CORS allows your GitHub Pages domain.
- If images don’t load, check mixed-content (always use https URLs).