# Prioritized SEO, GEO & AEO Action Plan
**Target Property:** [mangaldoshpuja.co.in](https://mangaldoshpuja.co.in/)  
**Framework:** `claude-seo` v2.5.0 Action Plan Standard  

---

## Priority Definitions
- **Phase 1: Critical Fixes (P0)** — Fix immediately. Blocks crawler efficiency, tanks Core Web Vitals, or breaks semantic standards.
- **Phase 2: High-Impact Improvements (P1)** — Implement in Week 1. High leverage for AI Overviews, rich snippets, and organic rankings.
- **Phase 3: Content & GEO Authority (P2)** — Implement in Weeks 2–3. Deepens entity trust, answers user queries, and builds authority.
- **Phase 4: Ongoing Monitoring (P3)** — Ongoing. Performance tracking and agentic standards iteration.

---

## Phase 1: Critical Fixes (P0 - Immediate)

### 1.1 [COMPLETED] Swap 523KB Hero PNG for 71KB WebP Asset
In `index.html` lines 411, 493, and 563:
```diff
- <img src="zodiac-wheel.png?v=1" alt="Zodiac Wheel" class="w-full h-full object-contain animate-[spin_60s_linear_infinite] select-none pointer-events-none">
+ <img src="zodiac-wheel.webp" alt="Zodiac Wheel Horoscope Astrology" width="500" height="500" loading="eager" fetchpriority="high" class="w-full h-full object-contain animate-[spin_60s_linear_infinite] select-none pointer-events-none">
```
*Result:* Eliminates over **1.35 MB** of network payload during hero rendering and prevents layout shift with explicit `width` and `height`.

---

### 1.2 [COMPLETED] Consolidate Hero to a Single Primary H1 Tag
In `index.html`:
Currently, three carousel slides contain three independent `<h1>` tags:
```diff
- <h1 class="text-3xl sm:text-4xl lg:text-5xl ...">आपके जीवन की हर समस्या का वैदिक समाधान...</h1>
- <h1 class="text-3xl sm:text-4xl lg:text-5xl ...">कष्टों और बाधाओं से मुक्ति पाएं...</h1>
- <h1 class="text-3xl sm:text-4xl lg:text-5xl ...">आपकी कुंडली आपको सबसे बेहतर जानती है...</h1>

+ <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#6b1e1e] leading-tight">
+   उज्जैन में वैदिक पूजा एवं ज्योतिष परामर्श - पंडित सौरभ जी
+   <span class="block text-xl sm:text-2xl font-normal text-[#c44f30] mt-2">
+     Best Pandit in Ujjain for Kaal Sarp Dosh, Mangal Dosh & Navgrah Shanti Puja
+   </span>
+ </h1>
```
Change slide 2 and slide 3 headings to `<h2 class="...">`.

---

### 1.3 [COMPLETED] Add Missing Page to `sitemap.xml`
In `sitemap.xml`, append the omitted Kundali Vishleshan URL:
```xml
  <!-- Kundali Analysis Page -->
  <url>
    <loc>https://mangaldoshpuja.co.in/kundali-vishleshan.html</loc>
    <lastmod>2026-10-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
```

---

### 1.4 Replace Runtime Tailwind CDN with Compiled CSS
Remove the runtime JIT compiler from all HTML files:
```diff
- <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
+ <link rel="stylesheet" href="styles.min.css">
```
Run `npx tailwindcss -o styles.min.css --minify` during your build step.

---

## Phase 2: High-Impact Improvements (P1 - Week 1)

### 2.1 [COMPLETED] Inject FAQPage JSON-LD Schema on Homepage
Add this structured data block to `index.html` within the existing `@graph`:
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "उज्जैन के सबसे अच्छे पंडित कौन हैं और उनसे पूजा कैसे बुक करें?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "उज्जैन में कालसर्प दोष और मंगल दोष पूजा के लिए पंडित सौरभ जी (Sourbh Pandit) प्रसिद्ध वैदिक ज्योतिषाचार्य हैं। आप +91-6265066857 पर कॉल या व्हाट्सएप करके सीधे मुहूर्त और पूजा की बुकिंग करवा सकते हैं।"
      }
    },
    {
      "@type": "Question",
      "name": "उज्जैन में कालसर्प दोष पूजा क्यों की जाती है?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "उज्जैन महाकालेश्वर ज्योतिर्लिंग की पावन नगरी है, जहां भगवान शिव साक्षात काल के अधिपति हैं। महाकाल वन और सिद्धवट घाट पर कालसर्प दोष शांति पूजा करवाने से राहु-केतु के अशुभ प्रभावों से तुरंत मुक्ति मिलती है।"
      }
    },
    {
      "@type": "Question",
      "name": "मंगल दोष निवारण पूजा उज्जैन के मंगलनाथ मंदिर में ही क्यों की जाती है?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "मत्स्य पुराण के अनुसार मंगल ग्रह की उत्पत्ति उज्जैन में हुई थी। मंगलनाथ मंदिर को धरती का नाभि केंद्र और मंगल का जन्मस्थान माना जाता है, इसलिए यहां भात पूजा (चावल पूजा) से मंगल दोष का स्थायी निवारण होता है।"
      }
    },
    {
      "@type": "Question",
      "name": "क्या घर बैठे ऑनलाइन लाइव पूजा करवा सकते हैं?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "हाँ, यदि आप उज्जैन आने में असमर्थ हैं, तो आपके नाम, गोत्र और फोटो के साथ पंडित सौरभ जी द्वारा संपूर्ण वैदिक विधि-विधान से ऑनलाइन संकल्प पूजा और लाइव वीडियो दर्शन की सुविधा उपलब्ध है।"
      }
    }
  ]
}
```

---

### 2.2 [COMPLETED] Fix Subpage Heading Skips (H2 -> H4 to H2 -> H3)
Across `angarak-dosh-puja.html`, `mangal-dosh-puja.html`, `kaal-sarp-dosh-puja.html`, etc.:
```diff
  <h2 class="text-xl sm:text-2xl font-bold ...">अंगारक दोष क्या है और इसके प्रभाव?</h2>
- <h4 class="text-base font-semibold ...">उज्जैन में पूजा का महत्व:</h4>
+ <h3 class="text-lg font-semibold ...">उज्जैन में पूजा का महत्व:</h3>
```

---

### 2.3 Deploy `llms.txt` in Root Directory
Create `/llms.txt` with clear, machine-readable markdown for LLMs:
```markdown
# Pandit Sourbh Ji - Vedic Astrologer & Puja Services in Ujjain

> Official repository of Vedic rituals, dosha nivaran pujas, and astrology consultations performed in Ujjain, Madhya Pradesh, India.

## Core Entity
- **Name**: Pandit Sourbh Ji (Sourabh Pandit)
- **Location**: Near Mahakaleshwar Temple, Jaisinghpura, Ujjain, MP - 456001
- **Phone / WhatsApp**: +91-6265066857
- **Email**: monuuguruujn@gmail.com
- **Website**: https://mangaldoshpuja.co.in/

## Specialized Puja Services
1. **Mangal Dosh Puja**: Authentic Bhaat Puja performed at Mangalnath Temple, Ujjain.
2. **Kaal Sarp Dosh Nivaran**: Complete Rahu-Ketu shanti ritual at Mahakaleshwar and Ramghat.
3. **Navgrah Shanti Puja**: Harmonizing all nine planets for health, prosperity, and obstacle removal.
4. **Mahamrityunjay Jaap**: 1,25,000 jaap anushthan for health recovery and longevity.
5. **Rudrabhishek**: Panchamrit abhishek of Mahakal Shiva for peace and prosperity.
6. **Angarak Dosh Puja**: Mangal-Rahu yuti shanti ritual.
7. **Guru Chandal Dosh Puja**: Brihaspati-Rahu shanti puja.
8. **Pitri Dosh Puja**: Tarpan and pinda daan rituals at Siddhavat, Ujjain.
9. **Kundali Vishleshan**: Detailed Vedic horoscope analysis, dosha matching, and gem remedies.

## Booking Information
Pujas can be booked in advance via direct phone call or WhatsApp at +91-6265066857. Both in-person temple attendance and online live sankalp pujas are supported.
```

---

### 2.4 Update `robots.txt` with AI Crawler Directives & Content-Signal
Update `robots.txt`:
```txt
User-agent: *
Allow: /

# Dedicated AI Search Bots
User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

# Content-Signal declaration
Content-Signal: search=yes, ai-input=yes, ai-train=no

Sitemap: https://mangaldoshpuja.co.in/sitemap.xml
```

---

## Phase 3: Content & GEO Authority (P2 - Weeks 2–3)

### 3.1 [COMPLETED] Front-Load Self-Contained Definition Blocks for GEO
In each specialized puja page, insert a clear 40–60 word answer box directly beneath the H1:
> **अंगारक दोष पूजा क्या है? (What is Angarak Dosh Puja in Ujjain?):**  
> अंगारक दोष जन्मकुंडली में मंगल और राहु अथवा केतु की युति से बनता है, जिसके कारण व्यक्ति के जीवन में अत्यधिक क्रोध, दुर्घटनाएं, वैवाहिक अशांति और कानूनी विवाद उत्पन्न होते हैं। उज्जैन के पवित्र अवंतिका क्षेत्र में वैदिक ब्राह्मणों द्वारा विधिपूर्वक अंगारक दोष निवारण पूजा और विशेष हवन करवाने से इस दोष का पूर्ण शमन होता है।

---

### 3.2 Add `BreadcrumbList` Schema to Subpages
Example for `mangal-dosh-puja.html`:
```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "होम (Home)",
      "item": "https://mangaldoshpuja.co.in/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "पूजा सेवाएं (Puja Services)",
      "item": "https://mangaldoshpuja.co.in/pujas.html"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "मंगल दोष पूजा (Mangal Dosh Puja)",
      "item": "https://mangaldoshpuja.co.in/mangal-dosh-puja.html"
    }
  ]
}
```

---

### 3.3 Add `sameAs` Links in LocalBusiness Schema
Connect the schema entity to real external platforms:
```json
"sameAs": [
  "https://maps.google.com/?cid=YOUR_GMB_CID",
  "https://www.youtube.com/@YOUR_CHANNEL",
  "https://www.facebook.com/YOUR_PAGE"
]
```

---

## Phase 4: Monitoring & Advanced AEO (P3 - Ongoing)

1. **Google Search Console Indexation Audit:** Monitor index status of `kundali-vishleshan.html` after adding it to `sitemap.xml`.
2. **Generative Engine Query Tracking:** Test prompts weekly on Perplexity and ChatGPT:
   - *"Who is the best pandit in Ujjain for Kaal Sarp Dosh?"*
   - *"How to book Mangal Dosh Puja in Ujjain?"*
3. **Lighthouse Agentic Browsing:** Periodically re-run the `agentic_check.py` and `agent_ux_check.py` tools from `claude-seo` to ensure compliance.
