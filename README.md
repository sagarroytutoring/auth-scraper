# auth-scraper

A web app that scrapes any URL and extracts the authentication component (login form) from the page HTML.

## How it works

1. User enters a URL in the UI
2. The backend launches a headless Chromium browser via Puppeteer and navigates to the page
3. The scraper searches the DOM for authentication components using three strategies in order:
   - A `<input type="password">` → its parent `<form>`, or nearest block container
   - Any `<form>` with login/auth-related attributes or inner text
   - Any element with an `id` or `class` containing `login`, `signin`, or `auth`
4. The matched HTML snippet is returned and displayed, or a "not found" message is shown

## Stack

- **Backend**: Node.js, Express, Puppeteer
- **Frontend**: React, Vite

## Setup

```bash
# Install all dependencies
npm install          # installs root, server/, and client/ deps

# Development (Express on :3001, Vite dev server on :5173)
npm run dev

# Production
npm run build        # compiles React app to client/dist/
npm start            # serves API + static frontend on :3001
```

## API

**POST** `/api/scrape`

Request body:
```json
{ "url": "https://example.com/login" }
```

Response:
```json
{ "found": true, "html": "<form>...</form>", "method": "form" }
```

`method` indicates which detection strategy matched: `form`, `container`, `input`, `form-heuristic`, or `heuristic`.
