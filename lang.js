// Language Switcher Configuration for Pandit Sourabh Ji Website
const dictionary = {
  // Navigation & Header
  "nav_title": { hi: "पंडित सौरभ जी", en: "Pandit Sourabh Ji" },
  "nav_subtitle": { hi: "वैदिक ज्योतिषी", en: "Vedic Astrologer" },
  "nav_home": { hi: "होम", en: "Home" },
  "nav_kaalsarp": { hi: "कालसर्प पूजा", en: "Kaal Sarp Puja" },
  "nav_mangal": { hi: "मंगल दोष पूजा", en: "Mangal Dosh Puja" },
  "nav_services": { hi: "पूजा सेवाएं", en: "Puja Services" },
  "nav_online": { hi: "ऑनलाइन पूजा", en: "Online Puja" },
  "nav_contact": { hi: "संपर्क करें", en: "Contact Us" },
  "nav_book": { hi: "पूजा बुक करें", en: "Book Puja" },
  "nav_drawer_title": { hi: "नेविगेशन", en: "Navigation" },
  
  // Footer
  "footer_title": { hi: "पंडित सौरभ जी", en: "Pandit Sourabh Ji" },
  "footer_desc": { hi: "© 2026 पंडित सौरभ जी - उज्जैन के वैदिक ज्योतिषाचार्य", en: "© 2026 Pandit Sourabh Ji - Vedic Astrologer of Ujjain" },
  "footer_privacy": { hi: "गोपनीयता नीति", en: "Privacy Policy" },
  "footer_terms": { hi: "सेवा की शर्तें", en: "Terms of Service" },
  "footer_disclaimer": { hi: "अस्वीकरण", en: "Disclaimer" }
};

function toggleLanguage() {
  const currentLang = localStorage.getItem('preferred-language') || 'hi';
  const newLang = currentLang === 'hi' ? 'en' : 'hi';
  setLanguage(newLang);
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  localStorage.setItem('preferred-language', lang);
  
  // Update switcher text
  const switcherTexts = document.querySelectorAll('.lang-switcher-text');
  switcherTexts.forEach(el => {
    el.textContent = lang === 'hi' ? 'EN' : 'HI';
  });

  // Toggle classes
  document.querySelectorAll('.lang-hi').forEach(el => {
    if (lang === 'hi') {
      el.classList.remove('hidden');
      if (el.tagName === 'SPAN' && el.style.display === 'none') {
        el.style.display = 'inline';
      }
    } else {
      el.classList.add('hidden');
    }
  });

  document.querySelectorAll('.lang-en').forEach(el => {
    if (lang === 'en') {
      el.classList.remove('hidden');
      if (el.tagName === 'SPAN' && el.style.display === 'none') {
        el.style.display = 'inline';
      }
    } else {
      el.classList.add('hidden');
    }
  });

  // Translate by data attribute
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (dictionary[key]) {
      el.textContent = dictionary[key][lang];
    }
  });

  // Dispatch custom event for dynamic elements (e.g. Muhurats or Horoscope results)
  document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function injectLanguageButton() {
  const target = document.querySelector('nav .flex-1.flex.justify-end') || 
                 document.querySelector('nav .justify-end') ||
                 document.querySelector('nav .flex-1.flex.justify-end.md\\:flex-none');
  
  if (target && !target.querySelector('.lang-switcher-btn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-switcher-btn flex items-center gap-1.5 bg-[#D87D0D]/10 hover:bg-[#D87D0D]/20 text-[#D87D0D] border border-[#D87D0D]/30 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all duration-200 transform active:scale-95';
    btn.onclick = toggleLanguage;
    
    const currentLang = localStorage.getItem('preferred-language') || 'hi';
    btn.innerHTML = `
      <span class="material-symbols-outlined text-[15px] font-bold">language</span>
      <span class="lang-switcher-text font-bold">${currentLang === 'hi' ? 'EN' : 'HI'}</span>
    `;
    
    target.insertBefore(btn, target.firstChild);
  }
}

// Initialise language settings
document.addEventListener('DOMContentLoaded', () => {
  injectLanguageButton();
  const savedLang = localStorage.getItem('preferred-language') || 'hi';
  setLanguage(savedLang);
});
