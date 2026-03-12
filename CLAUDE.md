# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## General Principles
- Keep code and UI minimal and clean.
- Think about deployment options while working.
- Follow any instructions with strict fidelity and ask for clarification if appropriate.

## Background

This project was given to me as part of an AI Engineer Technical Assessment. I am explicitly expected to use AI to write my code.

Objective: Evaluate my ability to design, build, and deliver an AI-powered tool that
involves web scraping, component detection, and functional delivery. Also evaluate my ability to use AI to quickly build and deploy code.

## Requirements

My task is to build a small application that demonstrates my ability to:
- Scrape and analyze website markup.
- Identify authentication components in web pages.
- Handle input dynamically and return structured results.
- Use AI coding tools to quickly write and iterate code

Requirements
1. Web Scraper:
    - Search the HTML to locate the Username and Password authentication section (e.g., `<input type="password">`, `<form>` tags, login divs, etc.).

2. Dynamic Input Functionality:
    - My solution should allow users to input any website URL (UI).
    - When provided with a URL, the program should return the scraped
authentication component (or state that none was found).

3. Output:
    - The output should display or return the HTML snippet that contains the
login form or related authentication component.

4. Deployment:
    - Deploy my application on a free hosting platform like Vercel, Heroku, or GitHub Pages.
    - This will allow my interviewers to interact with the application directly.

## Tools

App is written with Node.js/Express backend, React + Vite frontend, Puppeteer for scraping.

## Commands

```bash
# Install all dependencies (root + server + client)
npm install

# Run in development (Express on :3001, Vite dev server on :5173 with /api proxy)
npm run dev

# Build client for production
npm run build

# Start production server (serves API + static client build)
npm start
```

To run only the backend: `npm run dev --prefix server`
To run only the frontend: `npm run dev --prefix client`

## Architecture

```
auth-scraper/
├── server/
│   ├── index.js      # Express server; serves /api/scrape + static client/dist in prod
│   └── scraper.js    # Puppeteer logic; 3-strategy auth component detection
└── client/
    ├── vite.config.js  # Proxies /api → localhost:3001 in dev
    └── src/
        └── App.jsx     # Single-page UI: URL input → POST /api/scrape → display HTML snippet
```

The scraper uses three strategies in order:
1. Find `input[type="password"]` → walk up to its `<form>`, then nearest block container
2. Scan all `<form>` elements for password/login/auth text or attributes
3. Query elements whose `id` or `class` contains login/signin/auth keywords

In production, Express serves the Vite build from `client/dist/` and handles all SPA routing via a `*` catch-all.
