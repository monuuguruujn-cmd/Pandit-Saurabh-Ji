# Schema & Structured Data Audit
**Target Property:** [mangaldoshpuja.co.in](https://mangaldoshpuja.co.in/)  

---

## 1. Schema Evaluation Summary

| Schema Type | Status | Current State | Recommendation |
| :--- | :---: | :--- | :--- |
| **LocalBusiness** | Partial | Address, Phone, GeoCoordinates, Rating present. | Add `sameAs` social/Maps links, enrich openingHours. |
| **Service** | Incomplete | Barebones (`name` + `provider`). | Add `offers`, `priceRange`, `serviceType`, `description`. |
| **FAQPage** | **MISSING** | 0% implemented despite 5+ FAQs on page. | **CRITICAL:** Add `FAQPage` schema on `index.html`. |
| **BreadcrumbList**| **MISSING** | 0% implemented across all 12 subpages. | Add `BreadcrumbList` on all puja pages. |
| **ItemList** | PASS | Present on `pujas.html` with 10 puja services. | Maintain and link to updated URLs. |
| **Person** | Missing | No schema entity for Pandit Sourbh Ji. | Add `Person` schema with credentials and jobTitle. |

---

## 2. Recommended Unified Schema Implementation

For `index.html`:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://mangaldoshpuja.co.in/#localbusiness",
      "name": "Pandit Sourbh Ji - Vedic Puja & Astrologer Ujjain",
      "alternateName": ["Sourabh Pandit", "Sourbh Pandit Ujjain"],
      "description": "Vedic Pandit in Ujjain specializing in Kaal Sarp Dosh Puja, Mangal Dosh Puja, Navgrah Shanti, Rudrabhishek, and Kundali Analysis at Mahakaleshwar & Mangalnath Temples.",
      "url": "https://mangaldoshpuja.co.in/",
      "telephone": "+91-6265066857",
      "email": "monuuguruujn@gmail.com",
      "priceRange": "₹₹",
      "image": "https://mangaldoshpuja.co.in/pandit-ji.jpg",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 23.1818,
        "longitude": 75.7782
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Near Mahakaleshwar Temple, Jaisinghpura",
        "addressLocality": "Ujjain",
        "addressRegion": "Madhya Pradesh",
        "postalCode": "456001",
        "addressCountry": "IN"
      },
      "areaServed": [
        {"@type": "AdministrativeArea", "name": "Ujjain"},
        {"@type": "Country", "name": "India"}
      ],
      "sameAs": [
        "https://maps.google.com/?cid=YOUR_GMB_CID",
        "https://www.youtube.com/@YOUR_CHANNEL"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://mangaldoshpuja.co.in/#panditji",
      "name": "Pandit Sourbh Ji",
      "jobTitle": "Head Vedic Astrologer & Purohit",
      "worksFor": {
        "@id": "https://mangaldoshpuja.co.in/#localbusiness"
      }
    }
  ]
}
```
