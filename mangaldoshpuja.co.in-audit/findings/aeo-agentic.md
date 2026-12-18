# Answer Engine Optimization (AEO) & Agentic Browsing Audit
**Target Property:** [mangaldoshpuja.co.in](https://mangaldoshpuja.co.in/)  

---

## 1. AEO & Voice Search Readiness

- **Voice Search Capability:** Poor. Voice assistants (Siri, Google Assistant, Alexa) answer local queries by reading concise `< 50-word` answers directly from verified `FAQPage` or `Speakable` schema.
- **On-Page FAQs vs Schema:**
  - 5 comprehensive bilingual FAQs exist on `index.html`.
  - **Zero `FAQPage` schema** exists in the code.
  - As a result, search engines treat the FAQ as plain text, eliminating the chance for voice answer playback or rich expandable snippets.

---

## 2. Lighthouse Agentic Browsing & Autonomous Agent Readiness

Ran `agentic_check.py` and `agent_ux_check.py` via `claude-seo`:

| Metric | Measured Value | Standard | Status |
| :--- | :---: | :---: | :---: |
| **Server-Rendered Content** | 3,317 words without JS | Required | PASS |
| **Robots AI Grouping** | Default '*' only | Recommended per bot | WARNING |
| **Content-Signal** | Absent | Recommended | WARNING |
| **llms.txt** | 404 Not Found | Recommended | WARNING |
| **Clickable Divs (`div_onclick`)**| **20 detected** | 0 (Use `<button>`/`<a>`) | FAIL |
| **Inputs without ARIA** | **17 detected** | 0 (Use `<label>`/`aria-*`) | FAIL |
| **WebMCP Tools** | 0 registered | Optional for forms | INFO |

### Specific Agent UX Issues
1. **Interactive Elements as Divs:**
   Tabs, FAQ accordions, and booking selection chips are styled `div` tags with `onclick` JavaScript listeners. Autonomous AI web browsers (e.g. ChatGPT Agent, Gemini in Chrome) rely on semantic HTML roles to determine clickability.
2. **Form Accessibility:**
   Input fields in `#kundaliForm` and `#online-puja-form` lack associated `<label for="...">` tags and `aria-label` attributes. When an agent attempts automated booking, field mapping fails.
