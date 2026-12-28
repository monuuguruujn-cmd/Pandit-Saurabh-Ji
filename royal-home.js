(function () {
  'use strict';

  const phone = '916265066857';
  const callHref = 'tel:+916265066857';
  const whatsappHref = 'https://wa.me/' + phone;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const services = [
    ['01', 'Kaal Sarp Dosh Puja', 'कालसर्प दोष पूजा', 'राहु-केतु से जुड़े पारंपरिक शांति अनुष्ठान की जानकारी और व्यक्तिगत बुकिंग सहायता।', 'kaal-sarp-dosh-puja.html', 'photo/kaal.png', 'कालसर्प दोष पूजा'],
    ['02', 'Mangal Dosh Bhat Puja', 'मंगल दोष भात पूजा', 'मंगलनाथ मंदिर से जुड़ी भात पूजा, तैयारी और बुकिंग प्रक्रिया की जानकारी।', 'pujas.html', 'photo/mangalbhat.png', 'मंगल दोष भात पूजा'],
    ['03', 'Navgrah Shanti', 'नवग्रह शांति', 'नौ ग्रहों से जुड़ी वैदिक पूजा और मंत्र जाप की जानकारी।', 'pujas.html', 'photo/navgahre.png', 'नवग्रह शांति'],
    ['04', 'Rudrabhishek', 'रुद्राभिषेक', 'महाकालेश्वर से जुड़ी शिव आराधना और अभिषेक की जानकारी।', 'rudrabhishek.html', 'photo/rudra.png', 'रुद्राभिषेक'],
  ];

  function whatsappUrl(message) {
    return whatsappHref + '?text=' + encodeURIComponent(message);
  }

  function createHeader() {
    const header = document.createElement('header');
    header.className = 'editorial-header';
    header.innerHTML =
      '<div class="editorial-header-inner">' +
      '<a class="editorial-brand" href="index.html" aria-label="Pandit Sourabh Ji home">' +
      '<span><span class="editorial-brand-wordmark">PANDIT SOURABH JI</span><span class="editorial-brand-sub">Ujjain · Vedic Puja Guidance</span></span>' +
      '</a>' +
      '<nav class="editorial-nav" aria-label="Primary navigation">' +
      '<a href="#home">Home</a><a href="#about">About</a><a href="#rituals">Puja Services</a><a href="#ujjain">Ujjain</a><a href="#journal">Journal</a><a href="#booking">Contact</a>' +
      '</nav>' +
      '<div class="editorial-header-actions">' +
      '<a class="editorial-cta" href="#booking">Book Puja</a>' +
      '<button class="editorial-menu-button" type="button" aria-label="Open menu" aria-expanded="false">☰</button>' +
      '</div></div>';

    const drawer = document.createElement('aside');
    drawer.className = 'editorial-mobile-drawer';
    drawer.setAttribute('aria-label', 'Mobile navigation');
    drawer.innerHTML =
      '<button class="editorial-mobile-close" type="button" aria-label="Close menu">×</button>' +
      '<nav><a href="#home">Home</a><a href="#about">About</a><a href="#rituals">Puja Services</a><a href="#ujjain">Ujjain</a><a href="#journal">Journal</a><a href="#kundali">Kundali</a><a href="#dosh-checker">Dosh Analyzer</a><a href="#faq">FAQ</a><a href="#booking">Contact</a></nav>';

    const menuButton = header.querySelector('.editorial-menu-button');
    const closeButton = drawer.querySelector('.editorial-mobile-close');

    function closeDrawer() {
      drawer.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.addEventListener('click', function () {
      drawer.classList.add('is-open');
      menuButton.setAttribute('aria-expanded', 'true');
      closeButton.focus();
    });

    closeButton.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 28);
    }, { passive: true });

    return { header: header, drawer: drawer };
  }

  function createMain() {
    const main = document.createElement('main');
    main.id = 'heritage-main';
    main.className = 'editorial-main';

    const serviceMarkup = services.map(function (service) {
      const whatsapp = whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे ' + service[6] + ' की जानकारी और बुकिंग चाहिए।');
      return '<article class="editorial-service editorial-reveal">' +
        '<figure class="editorial-service-media"><img src="' + service[5] + '" alt="' + service[2] + ' - वैदिक पूजा" width="900" height="1100" loading="lazy"></figure>' +
        '<div class="editorial-service-copy"><span class="editorial-service-number">' + service[0] + '</span><h3>' + service[1] + '<span>' + service[2] + '</span></h3><p>' + service[3] + '</p>' +
        '<div class="editorial-service-actions"><a class="editorial-text-link" href="' + service[4] + '">Discover the ritual →</a><a class="editorial-whatsapp-link" href="' + whatsapp + '" target="_blank" rel="noopener noreferrer">WhatsApp booking</a></div></div>' +
        '</article>';
    }).join('');

    main.innerHTML =
      '<section class="editorial-hero" id="home">' +
      '<div class="editorial-hero-inner">' +
      '<div class="editorial-hero-heading"><div><span class="editorial-hero-kicker">Ujjain · Vedic Rituals · Personal Guidance</span><h1>Ancient rituals.<br>Timeless faith.</h1></div>' +
      '<div><p class="editorial-hero-hindi">उज्जैन की पावन धरती पर वैदिक परंपराओं का अनुभव।</p><p class="editorial-hero-intro">Traditional Vedic ceremonies and personalized puja guidance in Ujjain.</p>' +
      '<div class="editorial-hero-actions"><a class="editorial-cta" href="#rituals">Explore Puja Services →</a><a class="editorial-cta editorial-cta-outline" href="#booking">Book a Consultation →</a></div></div></div>' +
      '<div class="editorial-hero-composition"><figure class="editorial-hero-image editorial-hero-image-main editorial-reveal"><img src="photo/hero.png" alt="उज्जैन वैदिक पूजा और मंदिर का दृश्य" width="1200" height="900" fetchpriority="high"></figure>' +
      '<figure class="editorial-hero-image editorial-hero-image-side editorial-reveal"><img src="gallery-2.webp" alt="मंगलनाथ मंदिर से जुड़ी वैदिक पूजा" width="540" height="680" loading="lazy"></figure>' +
      '<figure class="editorial-hero-image editorial-hero-image-side editorial-reveal"><img src="gallery-4.webp" alt="वैदिक अनुष्ठान की वास्तविक झलक" width="540" height="680" loading="lazy"></figure></div>' +
      '</div></section>' +

      '<section class="editorial-section editorial-intro" id="about">' +
      '<div class="editorial-section-inner editorial-intro-grid">' +
      '<div class="editorial-intro-visual editorial-reveal"><img src="pandit-ji.webp" alt="पंडित सौरभ जी का प्रामाणिक चित्र" width="720" height="900" loading="eager"></div>' +
      '<div class="editorial-intro-copy editorial-reveal"><span class="editorial-label">About Pandit Sourabh Ji</span><h2 class="editorial-title">Faith,<br>rooted in<br><em>tradition.</em></h2>' +
      '<p>पंडित सौरभ जी उज्जैन में वैदिक पूजा, मंत्र जाप और ज्योतिष परामर्श से जुड़ी व्यक्तिगत सेवा प्रदान करते हैं। हर अनुष्ठान का स्वरूप नाम, गोत्र, जन्म विवरण, तिथि और पारंपरिक विधि के अनुसार चर्चा करके तय किया जाता है।</p>' +
      '<p>पूजा से पहले स्थान, सामग्री, अपेक्षित समय और प्रक्रिया की जानकारी सीधे साझा की जाती है। संपर्क के लिए फोन या WhatsApp का उपयोग किया जा सकता है।</p>' +
      '<div class="editorial-intro-note"><span>Direct Contact</span><span>Personal Consultation</span><span>Ujjain-Based Guidance</span></div></div>' +
      '</div></section>' +

      '<section class="editorial-section editorial-services" id="rituals">' +
      '<div class="editorial-section-inner"><div class="editorial-services-head"><div><span class="editorial-label">Signature Puja Services</span><h2 class="editorial-title">Sacred<br><em>experiences.</em></h2></div><p>उज्जैन की प्रमुख वैदिक पूजा सेवाओं की जानकारी, तैयारी और व्यक्तिगत बुकिंग सहायता।</p></div>' +
      '<div class="editorial-service-list">' + serviceMarkup + '</div></div></section>' +

      '<section class="editorial-featured" id="mangalnath">' +
      '<div class="editorial-featured-grid"><div class="editorial-featured-media editorial-reveal" role="img" aria-label="मंगलनाथ मंदिर में वैदिक पूजा"></div>' +
      '<div class="editorial-featured-copy editorial-reveal"><span class="editorial-label">Featured Experience</span><h2>Mangal Dosh Bhat Puja</h2>' +
      '<p>मंगल ग्रह से जुड़ी पारंपरिक भात पूजा की जानकारी मंगलनाथ मंदिर के संदर्भ में दी जाती है। पूजा का स्वरूप जन्म विवरण, आवश्यकता और उपलब्ध तिथि के अनुसार व्यक्तिगत रूप से तय किया जाता है।</p>' +
      '<div class="editorial-featured-list"><div><strong>Significance</strong><span>मंगल से जुड़ी पारंपरिक पूजा और संकल्प</span></div><div><strong>Location</strong><span>मंगलनाथ मंदिर, उज्जैन</span></div><div><strong>Preparation</strong><span>नाम, गोत्र, जन्म विवरण और सामग्री की पुष्टि</span></div><div><strong>Booking</strong><span>फोन या WhatsApp पर सीधे संपर्क</span></div></div>' +
      '<a class="editorial-cta" href="' + whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे मंगल दोष भात पूजा की जानकारी और बुकिंग चाहिए।') + '" target="_blank" rel="noopener noreferrer">Discover the Ritual →</a>' +
      '</div></div></section>' +

      '<section class="editorial-section editorial-ujjain" id="ujjain">' +
      '<div class="editorial-section-inner editorial-ujjain-grid"><div class="editorial-ujjain-copy editorial-reveal"><span class="editorial-label">Ujjain · Sacred Heritage</span><h2 class="editorial-title">A city of<br><em>sacred</em><br>heritage.</h2><p>महाकालेश्वर, मंगलनाथ और पवित्र शिप्रा तट उज्जैन की वैदिक परंपरा से जुड़े प्रमुख स्थल हैं। यहाँ पूजा की प्रक्रिया, स्थान और उपलब्धता की पुष्टि व्यक्तिगत रूप से की जा सकती है।</p></div>' +
      '<div class="editorial-ujjain-images"><figure class="editorial-ujjain-image editorial-reveal"><img src="photo/c.png" alt="महाकालेश्वर मंदिर से जुड़ी उज्जैन की पावन धरोहर" width="900" height="1100" loading="lazy"></figure><figure class="editorial-ujjain-image editorial-reveal"><img src="gallery-4.webp" alt="मंगलनाथ मंदिर में वैदिक पूजा" width="700" height="500" loading="lazy"></figure><figure class="editorial-ujjain-image editorial-reveal"><img src="gallery-6.webp" alt="उज्जैन के पवित्र वैदिक अनुष्ठान" width="700" height="500" loading="lazy"></figure></div>' +
      '</div></section>' +

      '<section class="editorial-section editorial-approach" id="journey">' +
      '<div class="editorial-section-inner"><div class="editorial-approach-head"><div><span class="editorial-label">Our Approach</span><h2 class="editorial-title">A thoughtful<br><em>process.</em></h2></div><p>संपर्क से पूजा पूर्ण होने तक का सरल और पारदर्शी क्रम।</p></div>' +
      '<div class="editorial-timeline">' +
      '<article class="editorial-timeline-step editorial-reveal"><strong>01 · Consultation</strong><h3>संपर्क करें</h3><p>फोन या WhatsApp पर पंडित जी से सीधा संपर्क करें।</p></article>' +
      '<article class="editorial-timeline-step editorial-reveal"><strong>02 · Requirements</strong><h3>विवरण साझा करें</h3><p>नाम, गोत्र, जन्म विवरण और पूजा की आवश्यकता बताएं।</p></article>' +
      '<article class="editorial-timeline-step editorial-reveal"><strong>03 · Confirmation</strong><h3>तिथि और विधि</h3><p>उपलब्ध तिथि, स्थान और पूजा की प्रक्रिया की पुष्टि करें।</p></article>' +
      '<article class="editorial-timeline-step editorial-reveal"><strong>04 · Arrangements</strong><h3>पूजा पूर्ण</h3><p>तय विधि से अनुष्ठान संपन्न करें और आवश्यक मार्गदर्शन लें।</p></article>' +
      '</div></div></section>' +

      '<div id="gallery-slot"></div>' +
      '<div id="reviews-slot"></div>' +

      '<section class="editorial-section editorial-journal" id="journal">' +
      '<div class="editorial-section-inner"><div class="editorial-journal-head"><div><span class="editorial-label">Journal · Vedic Knowledge</span><h2 class="editorial-title">Stories of<br><em>tradition.</em></h2></div><p>पूजा विधि, उज्जैन की परंपरा और तैयारी से जुड़ी उपयोगी जानकारी।</p></div>' +
      '<div class="editorial-journal-grid"><a class="editorial-journal-feature editorial-reveal" href="importance-of-ujjain.html"><span class="editorial-label">Ujjain · Heritage</span><h3>उज्जैन का आध्यात्मिक महत्व</h3></a>' +
      '<div class="editorial-journal-side"><a class="editorial-journal-card editorial-reveal" href="resources/guides/mangal-dosh-puja-cost.html"><span class="editorial-label">Guide</span><h3>मंगल दोष पूजा की तैयारी</h3></a><a class="editorial-journal-card editorial-reveal" href="resources/comparisons/mangal-vs-angarak-dosh.html"><span class="editorial-label">Comparison</span><h3>मंगल दोष बनाम अंगारक दोष</h3></a></div></div>' +
      '</div></section>' +

      '<section class="editorial-section editorial-kundali" id="kundali">' +
      '<div class="editorial-section-inner editorial-kundali-grid"><div class="editorial-kundali-copy editorial-reveal"><span class="editorial-label">Kundali Consultation</span><h2 class="editorial-title">Birth details,<br><em>thoughtfully</em><br>shared.</h2><p>यह अनुभाग जन्म विवरण से संपर्क और परामर्श की सुविधा देता है। पूर्ण कुंडली विश्लेषण जन्म विवरण और व्यक्तिगत चर्चा के बाद पंडित जी द्वारा किया जाता है।</p><div class="editorial-kundali-note">यह स्वचालित कुंडली या ग्रह गणना नहीं है। कोई भी परिणाम केवल परामर्श के लिए है।</div></div><div id="kundali-slot" class="editorial-reveal"></div></div></section>' +

      '<div id="dosh-slot"></div>' +
      '<div id="faq-slot"></div>' +

      '<section class="editorial-contact" id="booking">' +
      '<div class="editorial-contact-inner editorial-contact-grid"><div class="editorial-contact-copy editorial-reveal"><span class="editorial-label">Contact & Booking</span><h2>Begin your<br>spiritual<br>journey.</h2><p>पूजा की जानकारी, तिथि और तैयारी की पुष्टि के लिए सीधे संपर्क करें।</p>' +
      '<div class="editorial-contact-details"><a href="' + callHref + '">Call · +91 62650 66857</a><a href="' + whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे पूजा बुकिंग की जानकारी चाहिए।') + '" target="_blank" rel="noopener noreferrer">WhatsApp · Book a Consultation</a><a href="mailto:monuuguruujn@gmail.com">monuuguruujn@gmail.com</a><span>Ujjain, Madhya Pradesh</span></div></div>' +
      '<div id="contact-form-slot" class="editorial-reveal"></div></div></section>';

    return main;
  }

  function createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'editorial-footer';
    footer.innerHTML =
      '<div class="editorial-footer-inner"><div class="editorial-footer-top"><div><span class="editorial-label">Pandit Sourabh Ji</span><div class="editorial-footer-title">Vedic rituals.<br>Personal guidance.</div></div>' +
      '<div class="editorial-footer-links"><a href="#about">About</a><a href="#rituals">Puja Services</a><a href="#ujjain">Ujjain</a><a href="#journal">Journal</a><a href="gallery.html">Gallery</a><a href="kundali-vishleshan.html">Kundali</a><a href="privacy-policy.html">Privacy</a><a href="terms.html">Terms</a><a href="disclaimer.html">Disclaimer</a><a href="https://g.page/r/CQLc8jV0ei3mEAE/review" target="_blank" rel="noopener noreferrer">Google Reviews</a></div></div>' +
      '<div class="editorial-footer-bottom"><span>© 2026 Pandit Sourabh Ji · Ujjain</span><span>Vedic Puja · Astrology Guidance · Personal Sankalp</span></div></div>';
    return footer;
  }

  function moveLegacySections(main, oldMain) {
    oldMain.id = 'legacy-main';
    oldMain.hidden = true;
    oldMain.setAttribute('aria-hidden', 'true');

    const gallery = oldMain.querySelector('#gallery');
    const lightbox = oldMain.querySelector('#gallery-lightbox');
    const reviews = oldMain.querySelector('#reviews-section');
    const dosh = oldMain.querySelector('#dosh-checker');
    const faq = oldMain.querySelector('#faq');
    const legacyKundali = oldMain.querySelector('#kundali');
    const kundaliContainer = legacyKundali ? legacyKundali.querySelector('#kundali-container-box') : null;
    const onlineForm = document.querySelector('#online-puja-form');

    if (gallery) main.querySelector('#gallery-slot').appendChild(gallery);
    if (lightbox) main.querySelector('#gallery-slot').appendChild(lightbox);
    if (reviews) main.querySelector('#reviews-slot').appendChild(reviews);
    if (dosh) main.querySelector('#dosh-slot').appendChild(dosh);
    if (faq) main.querySelector('#faq-slot').appendChild(faq);
    if (kundaliContainer) {
      main.querySelector('#kundali-slot').appendChild(kundaliContainer);
      legacyKundali.id = 'legacy-kundali';
    }
    if (onlineForm) main.querySelector('#contact-form-slot').appendChild(onlineForm);

    oldMain.remove();
  }

  function prepareKundali() {
    const form = document.getElementById('kundaliForm');
    const inputCard = document.getElementById('kundali-input-card');
    const loadingCard = document.getElementById('kundali-loading-card');
    if (!form || !inputCard || !loadingCard) return;

    const heading = inputCard.querySelector('h3');
    const subtitle = inputCard.querySelector('p');
    const submitButton = form.querySelector('button[type="submit"]');
    if (heading) heading.textContent = 'Share Birth Details';
    if (subtitle) subtitle.textContent = 'For a personal Kundali consultation';
    if (submitButton) submitButton.textContent = 'Send Details on WhatsApp';

    loadingCard.innerHTML =
      '<h3>Preparing your details</h3>' +
      '<p>Birth details are being checked. A full Kundali analysis requires personal consultation with Pandit Ji.</p>';

    const resultCard = document.createElement('div');
    resultCard.id = 'kundali-consultation-result';
    resultCard.className = 'hidden';
    resultCard.innerHTML =
      '<h3>Details ready</h3>' +
      '<p>Send these details to Pandit Ji on WhatsApp for a personal Kundali consultation. This website does not generate planetary calculations or automatic predictions.</p>' +
      '<a class="editorial-cta" id="kundali-whatsapp-cta" href="' + whatsappHref + '" target="_blank" rel="noopener noreferrer">Contact on WhatsApp</a>';
    loadingCard.after(resultCard);

    window.submitKundaliForm = function (event) {
      event.preventDefault();
      const values = {
        name: document.getElementById('kundali-name').value.trim(),
        phone: document.getElementById('kundali-phone').value.trim(),
        email: document.getElementById('kundali-email').value.trim(),
        dob: document.getElementById('kundali-dob').value,
        tob: document.getElementById('kundali-tob').value,
        pob: document.getElementById('kundali-pob').value.trim(),
        gender: document.getElementById('kundali-gender').value
      };
      const error = document.getElementById('kundali-error-msg');
      const validPhone = /^[0-9+ -]{10,15}$/.test(values.phone);
      const valid = values.name && validPhone && values.dob && values.tob && values.pob && values.gender;

      if (!valid) {
        error.classList.remove('hidden');
        error.textContent = 'कृपया नाम, सही मोबाइल नंबर, जन्म तिथि, जन्म समय, जन्म स्थान और लिंग भरें।';
        return;
      }

      error.classList.add('hidden');
      inputCard.classList.add('hidden');
      loadingCard.classList.remove('hidden');

      const message =
        'नमस्ते पंडित सौरभ जी,\n' +
        'नाम: ' + values.name + '\n' +
        'मोबाइल: ' + values.phone + '\n' +
        (values.email ? 'ईमेल: ' + values.email + '\n' : '') +
        'जन्म तिथि: ' + values.dob + '\n' +
        'जन्म समय: ' + values.tob + '\n' +
        'जन्म स्थान: ' + values.pob + '\n' +
        'लिंग: ' + values.gender + '\n\n' +
        'कृपया कुंडली परामर्श और अगली प्रक्रिया बताएं।';

      document.getElementById('kundali-whatsapp-cta').href = whatsappUrl(message);

      window.setTimeout(function () {
        loadingCard.classList.add('hidden');
        resultCard.classList.remove('hidden');
      }, reducedMotion ? 0 : 650);
    };
  }

  function prepareAnalyzer() {
    const intro = document.getElementById('quiz-intro');
    const warning = document.querySelector('#quiz-result .bg-yellow-50');
    if (intro) {
      intro.querySelector('p').textContent = 'प्राथमिक लक्षण परीक्षण';
      const copy = intro.querySelectorAll('p')[1];
      if (copy) copy.textContent = 'नीचे दिए गए लक्षणों में से जो आपके लिए प्रासंगिक हों, उन्हें चुनें। यह परीक्षण कुंडली दोष का निदान नहीं करता।';
    }
    if (warning) {
      warning.innerHTML = '<strong>Important:</strong> This is a preliminary symptom indicator, not a diagnosis. A dosha can only be assessed after reviewing the complete Kundali and personal details.';
    }

    window.startDoshQuiz = function () {
      document.getElementById('quiz-intro').classList.add('hidden');
      document.getElementById('quiz-questionnaire').classList.remove('hidden');
    };

    window.resetDoshQuiz = function () {
      document.getElementById('quiz-intro').classList.remove('hidden');
      document.getElementById('quiz-questionnaire').classList.add('hidden');
      document.getElementById('quiz-result').classList.add('hidden');
      document.querySelectorAll('#quiz-questionnaire input[type="checkbox"]').forEach(function (checkbox) {
        checkbox.checked = false;
      });
    };

    window.calculateDoshResult = function () {
      const selected = document.querySelectorAll('#quiz-questionnaire input[type="checkbox"]:checked');
      if (!selected.length) {
        window.alert('कृपया कम से कम एक लक्षण चुनें।');
        return;
      }

      document.getElementById('result-title').textContent = 'प्राथमिक लक्षण संकेत';
      document.getElementById('result-dosh-type').textContent = 'यह एक निदान नहीं है';
      document.getElementById('result-description').textContent = 'यह निदान नहीं है। आपके चुने गए लक्षणों के आधार पर यह केवल एक सामान्य संकेत है। दोष की पुष्टि जन्म विवरण, कुंडली और व्यक्तिगत परामर्श के बाद ही संभव है।';
      document.getElementById('whatsapp-dosh-btn').href = whatsappUrl('नमस्ते पंडित सौरभ जी, मैंने वेबसाइट पर प्राथमिक लक्षण परीक्षण किया है। कृपया कुंडली देखकर सही मार्गदर्शन दें।');
      document.getElementById('quiz-questionnaire').classList.add('hidden');
      document.getElementById('quiz-result').classList.remove('hidden');
    };
  }

  function prepareContactForm() {
    const form = document.getElementById('online-puja-form');
    if (!form) return;
    const heading = form.querySelector('h3');
    const copy = form.querySelector('p');
    const submit = form.querySelector('button[type="submit"]');
    if (heading) heading.textContent = 'Consultation Request';
    if (copy) copy.textContent = 'नाम, जन्म विवरण और पूजा की आवश्यकता भेजें। पंडित जी उपलब्धता और अगली प्रक्रिया साझा करेंगे।';
    if (submit) submit.textContent = 'Send Consultation Request';
  }

  function prepareInteractions() {
    window.openLightbox = function (src) {
      if (!src || src.startsWith('data:')) return;
      const lightbox = document.getElementById('gallery-lightbox');
      const lightboxImg = document.getElementById('lightbox-img');
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function () {
      const lightbox = document.getElementById('gallery-lightbox');
      if (!lightbox) return;
      lightbox.classList.remove('flex');
      lightbox.classList.add('hidden');
      document.body.style.overflow = '';
    };

    window.moveGallery = function (direction) {
      const track = document.getElementById('gallery-track');
      if (!track) return;
      track.style.animation = 'none';
      const current = Number(track.dataset.galleryOffset || 0);
      const next = current + direction * 320;
      track.dataset.galleryOffset = String(next);
      track.style.transform = 'translateX(' + next + 'px)';
      window.setTimeout(function () {
        track.style.animation = '';
        track.style.transform = '';
        track.dataset.galleryOffset = '0';
      }, 1200);
    };

    window.toggleFaq = function (index) {
      const content = document.getElementById('faq-content-' + index);
      const icon = document.getElementById('faq-icon-' + index);
      if (!content) return;
      const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';

      document.querySelectorAll('.faq-content').forEach(function (item) {
        item.style.maxHeight = '0px';
        item.classList.add('max-h-0');
      });
      document.querySelectorAll('[id^="faq-icon-"]').forEach(function (item) {
        item.classList.remove('rotate-180');
      });

      if (!isOpen) {
        content.classList.remove('max-h-0');
        content.style.maxHeight = content.scrollHeight + 'px';
        if (icon) icon.classList.add('rotate-180');
      }
    };

    window.filterFaq = function (category, button) {
      document.querySelectorAll('.faq-filter-btn').forEach(function (item) {
        item.classList.remove('bg-primary', 'text-white', 'shadow-md');
        item.classList.add('bg-surface', 'text-on-surface-variant', 'border', 'border-outline-variant/40');
      });
      if (button) {
        button.classList.add('bg-primary', 'text-white', 'shadow-md');
        button.classList.remove('bg-surface', 'text-on-surface-variant', 'border', 'border-outline-variant/40');
      }
      document.querySelectorAll('.faq-item').forEach(function (item) {
        const categories = item.getAttribute('data-category') || '';
        item.style.display = category === 'all' || categories.includes(category) ? 'block' : 'none';
      });
    };

    window.openOnlinePujaModal = function () {
      const modal = document.getElementById('online-puja-modal');
      const content = document.getElementById('online-puja-modal-content');
      if (!modal || !content) return;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      window.setTimeout(function () {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
      }, 10);
      document.body.style.overflow = 'hidden';
    };

    window.closeOnlinePujaModal = function () {
      const modal = document.getElementById('online-puja-modal');
      const content = document.getElementById('online-puja-modal-content');
      if (!modal || !content) return;
      modal.classList.add('opacity-0');
      content.classList.add('scale-95');
      window.setTimeout(function () {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }, 300);
    };

    window.submitOnlinePujaForm = function (event) {
      event.preventDefault();
      const name = document.getElementById('op-name').value.trim();
      const gotra = document.getElementById('op-gotra').value.trim() || 'पता नहीं';
      const dob = document.getElementById('op-dob').value.trim() || 'नहीं दिया गया';
      const puja = document.getElementById('op-puja').value;
      const message = document.getElementById('op-message').value.trim() || 'शीघ्र संपर्क करें';
      const text = '*ऑनलाइन पूजा बुकिंग विवरण*\n' +
        '------------------------------------\n' +
        '*यजमान का नाम:* ' + name + '\n' +
        '*गोत्र:* ' + gotra + '\n' +
        '*जन्म विवरण / राशि:* ' + dob + '\n' +
        '*पूजा का प्रकार:* ' + puja + '\n' +
        '*संकल्प / संदेश:* ' + message;
      window.open(whatsappUrl(text), '_blank', 'noopener');
      document.getElementById('online-puja-form').reset();
    };
  }

  function setupRevealAnimations() {
    const elements = document.querySelectorAll('.editorial-reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(function (element) { element.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });

    elements.forEach(function (element) { observer.observe(element); });
  }

  function init() {
    const oldMain = document.querySelector('main');
    if (!oldMain || document.querySelector('#heritage-main')) return;

    const headerParts = createHeader();
    const main = createMain();
    const footer = createFooter();
    const floatingWhatsApp = document.createElement('a');
    floatingWhatsApp.className = 'editorial-floating-whatsapp';
    floatingWhatsApp.href = whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे पूजा बुकिंग की जानकारी चाहिए।');
    floatingWhatsApp.target = '_blank';
    floatingWhatsApp.rel = 'noopener noreferrer';
    floatingWhatsApp.innerHTML = '<span>WhatsApp</span><span>Booking</span>';

    oldMain.before(headerParts.header);
    oldMain.before(headerParts.drawer);
    oldMain.before(main);
    oldMain.after(footer);
    oldMain.after(floatingWhatsApp);

    moveLegacySections(main, oldMain);
    prepareKundali();
    prepareAnalyzer();
    prepareContactForm();
    prepareInteractions();
    setupRevealAnimations();

    document.body.classList.add('editorial-home-mode');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
