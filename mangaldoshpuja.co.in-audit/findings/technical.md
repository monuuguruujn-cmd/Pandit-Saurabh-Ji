# Technical SEO Deep-Dive Audit
**Target Property:** [mangaldoshpuja.co.in](https://mangaldoshpuja.co.in/)  

---

## 1. Crawl & Indexation Gates

| Element | Status | Details |
| :--- | :---: | :--- |
| **HTTPS / SSL** | PASS | Valid SSL certificate, HSTS enabled (`max-age=31536000`). |
| **Robots.txt** | WARNING | Reachable, but generic wildcard only. Missing AI bot rules & Content-Signal. |
| **Sitemap.xml** | FAIL | Misses `kundali-vishleshan.html`. 12 URLs present vs 13 published HTML files. |
| **Canonical Tags** | PASS | All 13 pages have canonical `<link rel="canonical">` matching their expected URLs. |
| **HTTP Status** | PASS | Clean HTTP 200 responses on Netlify Edge with `< 150ms` TTFB. |
| **Language & Hreflang** | WARNING | Client-side DOM translation without server-side routes or `hreflang="en"` alternates. |

---

## 2. On-Page HTML Quality

- **Homepage H1 Duplication:**
  Three `<h1>` elements are present on `index.html`. Google and Bing prefer a single, unambiguous `<h1>` per page summarizing the page's core subject.
- **Heading Skipping (H2 -> H4):**
  On all 12 subpages, `H2` is followed immediately by `H4`, skipping `H3`. This breaks the document outline in assistive technologies and automated semantic parsers.
- **Obsolete Meta Keywords:**
  `index.html` includes a 26-keyword meta tag. Search engines ignore this; removing it avoids exposing keyword targets to competitors.

---

## 3. Internal Link Equity

- Top-tier pages (`index.html`, `pujas.html`, `mangal-dosh-puja.html`, `kaal-sarp-dosh-puja.html`) have **13 inbound links**.
- Remaining 9 service pages (`angarak`, `grahan`, `guru-chandal`, `mahamrityunjay`, `navgrah`, `pitri`, `rudrabhishek`, `vastu`, `kundali`) have only **2 inbound links**.
- *Fix:* Create contextual cross-links between related pages (e.g. Mangal Dosh -> Angarak Dosh, Kaal Sarp -> Mahamrityunjay).
