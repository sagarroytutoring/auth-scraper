const express = require('express');
const cors = require('cors');
const path = require('path');
const { scrapeAuthComponents } = require('./scraper');

const app = express();
app.use(cors());             // Allow cross-origin requests (needed during dev with separate Vite server)
app.use(express.json());     // Parse JSON request bodies

// POST /api/scrape — accepts { url } and returns { found, html, method }
app.post('/api/scrape', async (req, res) => {
  const { url } = req.body;

  // Reject missing URL
  if (!url) {
    return res.status(400).json({ error: 'URL is required.' });
  }

  // Reject malformed URLs before passing to Puppeteer
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL. Make sure to include http:// or https://.' });
  }

  try {
    const result = await scrapeAuthComponents(url);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: `Scrape failed: ${err.message}` });
  }
});

// Serve the compiled React app for all non-API routes (production)
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (_req, res) => {
  // SPA fallback: let React Router handle client-side routing
  res.sendFile(path.join(clientDist, 'index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
