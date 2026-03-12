const puppeteer = require('puppeteer');

async function scrapeAuthComponents(url) {
  // Launch headless Chromium with flags required for running inside Linux containers
  const browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--no-sandbox',            // Required in containerised/CI environments
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage', // Prevents crashes in low-memory environments
      '--disable-gpu',
    ],
  });

  try {
    const page = await browser.newPage();

    // Spoof a real browser User-Agent to avoid bot-detection blocks on some sites
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    );

    // Wait until network is idle so dynamically rendered login forms are present in the DOM
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    // Run detection logic inside the page context (has access to the live DOM)
    const result = await page.evaluate(() => {

      // --- Strategy 1 ---
      // Most reliable signal: look for a password input, then walk up to its form.
      // If there's no wrapping form, climb the DOM until we find a meaningful block element.
      const passwordInput = document.querySelector('input[type="password"]');
      if (passwordInput) {
        const form = passwordInput.closest('form');
        if (form) return { found: true, html: form.outerHTML, method: 'form' };

        // Walk up the DOM for a meaningful wrapper (stop before body/html)
        let el = passwordInput.parentElement;
        while (el && el !== document.body && el !== document.documentElement) {
          const tag = el.tagName.toLowerCase();
          if (['div', 'section', 'main', 'article', 'fieldset'].includes(tag)) {
            return { found: true, html: el.outerHTML, method: 'container' };
          }
          el = el.parentElement;
        }
        // Last resort: return just the input itself
        return { found: true, html: passwordInput.outerHTML, method: 'input' };
      }

      // --- Strategy 2 ---
      // No password input found. Check all <form> elements for login-related
      // text content or attributes (id, class, action).
      const allForms = Array.from(document.querySelectorAll('form'));
      for (const form of allForms) {
        const attrs = (form.id + ' ' + form.className + ' ' + (form.action || '')).toLowerCase();
        const inner = form.innerHTML.toLowerCase();
        if (
          inner.includes('password') ||
          attrs.includes('login') ||
          attrs.includes('signin') ||
          attrs.includes('sign-in') ||
          attrs.includes('auth')
        ) {
          return { found: true, html: form.outerHTML, method: 'form-heuristic' };
        }
      }

      // --- Strategy 3 ---
      // Fall back to matching any element whose id or class contains a login/auth keyword.
      const candidates = [
        '[id*="login"]', '[class*="login"]',
        '[id*="signin"]', '[class*="signin"]',
        '[id*="sign-in"]', '[class*="sign-in"]',
        '[id*="auth"]', '[class*="auth"]',
      ];
      for (const selector of candidates) {
        const el = document.querySelector(selector);
        if (el) return { found: true, html: el.outerHTML, method: 'heuristic' };
      }

      // No auth component detected
      return { found: false, html: null };
    });

    return result;
  } finally {
    // Always close the browser to free resources, even if an error occurred
    await browser.close();
  }
}

module.exports = { scrapeAuthComponents };
