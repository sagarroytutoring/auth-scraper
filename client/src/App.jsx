import { useState } from 'react';
import './App.css';

export default function App() {
  // Controlled input value for the URL field
  const [url, setUrl] = useState('');
  // Scrape result object: { found: bool, html: string|null, method: string }
  const [result, setResult] = useState(null);
  // True while the API request is in flight
  const [loading, setLoading] = useState(false);
  // Holds any error message to display to the user
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null); // Clear previous result
    setError(null);  // Clear previous error

    try {
      // POST the URL to the backend scrape endpoint
      const res = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      // Treat non-2xx responses as errors using the message from the server
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Auth Scraper</h1>
        <p>Enter a URL to extract the authentication component from the page.</p>
      </header>

      {/* URL input form — disabled while a scrape is in progress */}
      <form onSubmit={handleSubmit} className="scrape-form">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/login"
          required
          disabled={loading}
          className="url-input"
        />
        <button type="submit" disabled={loading || !url.trim()} className="scrape-btn">
          {loading ? 'Scraping…' : 'Scrape'}
        </button>
      </form>

      {/* Loading indicator shown while Puppeteer is running */}
      {loading && (
        <div className="status">
          <div className="spinner" />
          <span>Loading page and scanning for auth components…</span>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="result-box error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Success state — show the extracted HTML snippet or a "not found" message */}
      {result && !error && (
        <div className="result-box">
          {result.found ? (
            <>
              <div className="result-header">
                <span className="badge found">Auth component found</span>
              </div>
              {/* Display raw HTML as plain text inside a scrollable code block */}
              <pre className="code-block"><code>{result.html}</code></pre>
            </>
          ) : (
            <div className="result-header">
              <span className="badge not-found">No authentication component found</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
