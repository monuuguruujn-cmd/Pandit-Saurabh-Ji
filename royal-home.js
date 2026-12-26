(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createRoyalHomepage() {
    const oldMain = document.querySelector('main');
    if (!oldMain || document.querySelector('#royal-main')) return;

    oldMain.id = 'legacy-main';
    oldMain.hidden = true;
    oldMain.setAttribute('aria-hidden', 'true');

    const header = document.createElement('header');
    header.className = 'royal-header';
    header.innerHTML =
      '<div class="royal-header-inner">' +
      '<a class="royal-brand" href="index.html" aria-label="Pandit Saurabh Ji home">' +
      '<span class="royal-brand-mark">ॐ</span>' +
      '<span class="royal-brand-copy"><span class="royal-brand-name">पंडित सौरभ जी</span><span class="royal-brand-kicker">उज्जैन · वैदिक अनुष्ठान</span></span>' +
      '</a>' +
      '<nav class="royal-nav" aria-label="मुख्य नेविगेशन">' +
      '<a href="#heritage">परिचय</a><a href="#rituals">पूजा सेवाएं</a><a href="#journey">पूजा प्रक्रिया</a><a href="gallery.html">गैलरी</a><a href="#knowledge">ज्ञान</a><a href="#booking">संपर्क</a>' +
      '</nav>' +
      '<div class="royal-header-actions"><a class="royal-cta magnetic" href="tel:+916265066857">पूजा बुक करें</a>' +
      '<button class="royal-menu-button" type="button" aria-label="मेन्यू खोलें">☰</button></div>' +
      '</div>';

    const progress = document.createElement('div');
    progress.className = 'royal-progress';

    const drawer = document.createElement('div');
    drawer.className = 'royal-mobile-drawer';
    drawer.innerHTML =
      '<button class="royal-mobile-close" type="button" aria-label="मेन्यू बंद करें">×</button>' +
      '<nav aria-label="मोबाइल नेविगेशन"><a href="#heritage">परिचय</a><a href="#rituals">पूजा सेवाएं</a><a href="#journey">पूजा प्रक्रिया</a><a href="gallery.html">गैलरी</a><a href="#knowledge">ज्ञान</a><a href="#booking">संपर्क</a></nav>';

    const main = document.createElement('main');
    main.id = 'royal-main';
    main.className = 'royal-main';
    main.innerHTML =
      '<section class="royal-hero" id="royal-hero">' +
      '<div class="royal-hero-media"></div><div class="royal-hero-sacred"></div>' +
      '<div class="royal-hero-inner">' +
      '<div class="royal-hero-kicker royal-mask">उज्जैन · वैदिक पूजा एवं ज्योतिष</div>' +
      '<h1 class="royal-hero-title">आध्यात्म की <em>गहराई</em><br>जीवन की दिशा</h1>' +
      '<p class="royal-hero-copy">उज्जैन के पवित्र वातावरण में वैदिक संकल्प, शास्त्र सम्मत पूजा और व्यक्तिगत मार्गदर्शन के लिए पंडित सौरभ जी से सीधे संपर्क करें।</p>' +
      '<div class="royal-hero-actions"><a class="royal-cta magnetic" href="tel:+916265066857">पूजा बुक करें →</a><a class="royal-cta royal-cta-outline magnetic" href="#rituals">पूजा सेवाएं देखें</a></div>' +
      '</div><div class="royal-scroll-note">Scroll to discover</div></section>' +

      '<section class="royal-section royal-story" id="heritage">' +
      '<div class="royal-section-inner royal-story-grid">' +
      '<div class="royal-story-visual royal-reveal"><div class="royal-story-image"></div><div class="royal-story-frame">ॐ</div></div>' +
      '<div class="royal-story-copy royal-reveal"><span class="royal-label">एक वैदिक विरासत</span><h2 class="royal-title">परंपरा का <em>संकल्प,</em><br>व्यक्ति का मार्गदर्शन</h2>' +
      '<p>पंडित सौरभ जी उज्जैन में वैदिक पूजा, मंत्र जाप और ज्योतिष परामर्श से जुड़ी व्यक्तिगत सेवा प्रदान करते हैं। प्रत्येक अनुष्ठान का स्वरूप नाम, गोत्र, जन्म विवरण, तिथि और पारंपरिक विधि के अनुसार चर्चा करके तय किया जाता है।</p>' +
      '<div class="royal-story-stats"><div class="royal-story-stat"><strong data-count="15">15+</strong><span>वर्षों का अनुभव</span></div><div class="royal-story-stat"><strong data-count="500">500+</strong><span>पूजा सेवाएं</span></div><div class="royal-story-stat"><strong data-count="1">1:1</strong><span>व्यक्तिगत संकल्प</span></div></div></div>' +
      '</div></section>' +

      '<section class="royal-section royal-philosophy">' +
      '<div class="royal-section-inner"><span class="royal-label">पवित्र दर्शन</span><h2 class="royal-title royal-reveal">पूजा केवल कर्म नहीं—<em>यह श्रद्धा,</em><br>संकल्प और शांति का मार्ग है।</h2>' +
      '<div class="royal-philosophy-grid"><article class="royal-philosophy-card royal-reveal"><span>01</span><h3>श्रद्धा</h3><p>हर अनुष्ठान का आधार मन की पवित्रता और आस्था का सच्चा भाव है।</p></article><article class="royal-philosophy-card royal-reveal"><span>02</span><h3>विधि</h3><p>नाम, गोत्र और व्यक्तिगत परिस्थिति के अनुसार परंपरागत पूजा-विधि की स्पष्टता।</p></article><article class="royal-philosophy-card royal-reveal"><span>03</span><h3>मार्गदर्शन</h3><p>पूजा से पहले तिथि, सामग्री, स्थान और अपेक्षित प्रक्रिया की सीधी जानकारी।</p></article></div></div></section>' +

      '<section class="royal-section royal-rituals" id="rituals">' +
      '<div class="royal-section-inner"><div class="royal-rituals-head"><div><span class="royal-label">Featured Rituals</span><h2 class="royal-title">चयनित <em>अनुष्ठान</em></h2></div><p>उज्जैन की प्रमुख वैदिक पूजा सेवाओं की जानकारी और व्यक्तिगत बुकिंग सहायता।</p></div>' +
      '<div class="royal-ritual-grid">' +
      '<a class="royal-ritual-card royal-reveal" href="kaal-sarp-dosh-puja.html"><span class="royal-ritual-number">01 · Kaal Sarp</span><h3>कालसर्प दोष पूजा</h3><p>राहु-केतु से जुड़े पारंपरिक शांति अनुष्ठान की जानकारी।</p></a>' +
      '<a class="royal-ritual-card royal-reveal" href="mangal-dosh-puja.html"><span class="royal-ritual-number">02 · Mangal</span><h3>मंगल दोष पूजा</h3><p>मंगलनाथ मंदिर से जुड़ी भात पूजा और संकल्प की जानकारी।</p></a>' +
      '<a class="royal-ritual-card royal-reveal" href="rudrabhishek.html"><span class="royal-ritual-number">03 · Rudrabhishek</span><h3>रुद्राभिषेक</h3><p>महाकालेश्वर से जुड़ी शिव आराधना और अभिषेक की सेवा।</p></a>' +
      '<a class="royal-ritual-card royal-reveal" href="mahamrityunjay-jaap.html"><span class="royal-ritual-number">04 · Jaap</span><h3>महामृत्युंजय जाप</h3><p>मंत्र जाप और शांति अनुष्ठान से जुड़ी पारंपरिक सेवा।</p></a>' +
      '<a class="royal-ritual-card royal-reveal" href="navgrah-shanti-puja.html"><span class="royal-ritual-number">05 · Navgrah</span><h3>नवग्रह शांति</h3><p>नौ ग्रहों से जुड़ी पूजा और मंत्र जाप की जानकारी।</p></a>' +
      '</div></div></section>' +

      '<section class="royal-section royal-experience">' +
      '<div class="royal-section-inner royal-experience-grid"><div><span class="royal-label">Experience & Trust</span><h2 class="royal-title">उज्जैन में<br><em>सीधा संपर्क</em></h2></div><div><p class="royal-experience-copy">पूजा की आवश्यक जानकारी, तिथि, स्थान और विधि की पुष्टि सीधे बातचीत में की जा सकती है। बुकिंग से पहले सभी विवरण स्पष्ट रूप से साझा किए जाते हैं।</p><div class="royal-experience-stats"><div class="royal-experience-stat"><strong>15+</strong><span>वर्षों का अनुभव</span></div><div class="royal-experience-stat"><strong>500+</strong><span>पूजा सेवाएं</span></div><div class="royal-experience-stat"><strong>1:1</strong><span>व्यक्तिगत संकल्प</span></div></div></div></div></section>' +

      '<section class="royal-section royal-journey" id="journey">' +
      '<div class="royal-section-inner"><div class="royal-journey-head"><div><span class="royal-label">The Sacred Journey</span><h2 class="royal-title">पूजा की <em>प्रक्रिया</em></h2></div><p>संपर्क से पूजा पूर्ण होने तक का सरल और पारदर्शी क्रम।</p></div>' +
      '<div class="royal-journey-list">' +
      '<article class="royal-journey-step royal-reveal"><strong>01</strong><h3>पूजा का चयन</h3><p>अपनी आवश्यकता के अनुसार पूजा सेवा और उपलब्धता की जानकारी लें।</p></article>' +
      '<article class="royal-journey-step royal-reveal"><strong>02</strong><h3>विवरण साझा करें</h3><p>नाम, गोत्र, जन्म विवरण और उपलब्ध तिथि की जानकारी दें।</p></article>' +
      '<article class="royal-journey-step royal-reveal"><strong>03</strong><h3>विधि की पुष्टि</h3><p>स्थान, सामग्री, संकल्प और अपेक्षित समय की पुष्टि करें।</p></article>' +
      '<article class="royal-journey-step royal-reveal"><strong>04</strong><h3>अनुष्ठान संपन्न</h3><p>पंडित जी द्वारा तय विधि से पूजा और आवश्यक मार्गदर्शन प्राप्त करें।</p></article>' +
      '</div></div></section>' +

      '<section class="royal-section royal-gallery" id="gallery">' +
      '<div class="royal-gallery-track">' +
      ['gallery-1','gallery-2','gallery-3','gallery-4','gallery-5','gallery-6','gallery-7','gallery-8','gallery-9'].map(function (name) {
        return '<figure class="royal-gallery-item"><img src="' + name + '.webp" alt="उज्जैन वैदिक पूजा झलक" loading="lazy"></figure>';
      }).join('') +
      '</div></section>' +

      '<section class="royal-section royal-testimonials">' +
      '<div class="royal-section-inner"><span class="royal-label">Devotee Stories</span><h2 class="royal-title">यजमानों के <em>अनुभव</em></h2>' +
      '<div class="royal-testimonial-layout"><article class="royal-testimonial-main royal-reveal"><blockquote>“जय श्री महाकाल। सौरभ शर्मा जी ने काफी अच्छे से पूजा की...”</blockquote><cite>Google Review · Raghuveer Singh Rajput</cite></article>' +
      '<div class="royal-testimonial-side"><article>“Jai Shree Mahakal pandit ji bahut acha lga puja krwa kr”<strong>Abhishek Mewada</strong></article><article>“Bahut achha laga pandit ji aap se pujjan kara ke. Jay shree mahakal pandit ji”<strong>Sumit Chaubey</strong></article></div></div></div></section>' +

      '<section class="royal-section royal-knowledge" id="knowledge">' +
      '<div class="royal-section-inner"><span class="royal-label">Sacred Knowledge</span><h2 class="royal-title">ज्ञान की <em>दिशा</em></h2><div class="royal-knowledge-grid">' +
      '<a class="royal-knowledge-feature royal-reveal" href="importance-of-ujjain.html"><span class="royal-label">Ujjain · Heritage</span><h3>उज्जैन का आध्यात्मिक महत्व</h3><p>महाकाल, मंगलनाथ और पवित्र शिप्रा तट से जुड़ी वैदिक परंपरा का परिचय।</p></a>' +
      '<div class="royal-knowledge-side"><a class="royal-knowledge-card royal-reveal" href="resources/guides/mangal-dosh-puja-cost.html"><span class="royal-label">Guide</span><h3>मंगल दोष पूजा मार्गदर्शिका</h3><p>पूजा की प्रक्रिया, समय और बुकिंग से जुड़ी उपयोगी जानकारी।</p></a><a class="royal-knowledge-card royal-reveal" href="resources/comparisons/mangal-vs-angarak-dosh.html"><span class="royal-label">Comparison</span><h3>मंगल दोष बनाम अंगारक दोष</h3><p>पारंपरिक ज्योतिषीय अवधारणाओं का सरल तुलनात्मक अध्ययन।</p></a></div>' +
      '</div></div></section>' +

      '<section class="royal-booking" id="booking"><div class="royal-booking-inner"><div><span class="royal-label">Begin Your Journey</span><h2>एक पवित्र<br>संकल्प से शुरू करें।</h2></div>' +
      '<form class="royal-booking-form" id="royal-booking-form"><label for="royal-name">आपका नाम</label><input id="royal-name" name="name" required autocomplete="name"><label for="royal-phone">मोबाइल नंबर</label><input id="royal-phone" name="phone" required autocomplete="tel"><label for="royal-puja">पूजा सेवा</label><select id="royal-puja" name="puja"><option>कालसर्प दोष पूजा</option><option>मंगल दोष पूजा</option><option>रुद्राभिषेक</option><option>महामृत्युंजय जाप</option><option>नवग्रह शांति</option><option>अन्य पूजा जानकारी</option></select><label for="royal-message">संदेश</label><textarea id="royal-message" name="message" rows="3"></textarea><button class="royal-cta magnetic" type="submit">WhatsApp पर भेजें →</button></form>' +
      '</div></section>';

    const footer = document.createElement('footer');
    footer.className = 'royal-footer';
    footer.innerHTML =
      '<div class="royal-footer-inner"><div class="royal-footer-top"><div><span class="royal-label">Pandit Saurabh Ji</span><div class="royal-footer-title">पवित्रता में<br>विश्वास।</div></div><div class="royal-footer-links"><a href="pujas.html">पूजा सेवाएं</a><a href="importance-of-ujjain.html">उज्जैन</a><a href="privacy-policy.html">गोपनीयता</a><a href="terms.html">शर्तें</a><a href="disclaimer.html">अस्वीकरण</a><a href="tel:+916265066857">कॉल करें</a></div></div><div class="royal-footer-bottom"><span>© 2026 पंडित सौरभ जी · उज्जैन</span><span>वैदिक पूजा · ज्योतिष परामर्श · व्यक्तिगत संकल्प</span></div></div>';

    oldMain.before(header);
    oldMain.before(progress);
    oldMain.before(drawer);
    oldMain.before(main);
    oldMain.after(footer);

    document.body.classList.add('royal-home-mode');

    const menuButton = header.querySelector('.royal-menu-button');
    const closeButton = drawer.querySelector('.royal-mobile-close');
    menuButton.addEventListener('click', function () { drawer.classList.add('is-open'); });
    closeButton.addEventListener('click', function () { drawer.classList.remove('is-open'); });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { drawer.classList.remove('is-open'); });
    });

    const form = main.querySelector('#royal-booking-form');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = main.querySelector('#royal-name').value.trim();
      const phone = main.querySelector('#royal-phone').value.trim();
      const puja = main.querySelector('#royal-puja').value;
      const message = main.querySelector('#royal-message').value.trim();
      const text = 'नमस्ते पंडित सौरभ जी,\\nनाम: ' + name + '\\nमोबाइल: ' + phone + '\\nपूजा: ' + puja + (message ? '\\nसंदेश: ' + message : '');
      window.open('https://wa.me/916265066857?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });

    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 30);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progressValue = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      progress.style.transform = 'scaleX(' + progressValue + ')';
    }, { passive: true });

    setupAnimations(main);
  }

  function setupAnimations(main) {
    const heroMedia = main.querySelector('.royal-hero-media');
    const heroTitle = main.querySelector('.royal-hero-title');
    const heroCopy = main.querySelector('.royal-hero-copy');
    const heroActions = main.querySelector('.royal-hero-actions');

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.royal-header', { y: -40, opacity: 0, duration: .8 })
        .from(heroMedia, { scale: 1.18, opacity: 0, duration: 1.4 }, '-=.45')
        .from('.royal-hero-kicker', { y: 18, opacity: 0, duration: .7 }, '-=.8')
        .from(heroTitle, { yPercent: 100, opacity: 0, duration: 1.1 }, '-=.55')
        .from(heroCopy, { y: 18, opacity: 0, duration: .7 }, '-=.5')
        .from(heroActions, { y: 18, opacity: 0, duration: .7 }, '-=.45');

      window.gsap.utils.toArray('.royal-reveal').forEach(function (element) {
        window.gsap.from(element, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });

      window.gsap.to(heroMedia, {
        yPercent: 12,
        scale: 1.16,
        ease: 'none',
        scrollTrigger: { trigger: '.royal-hero', start: 'top top', end: 'bottom top', scrub: true }
      });

      window.gsap.to('.royal-gallery-track', {
        xPercent: -42,
        ease: 'none',
        scrollTrigger: { trigger: '.royal-gallery', start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    } else {
      main.querySelectorAll('.royal-reveal').forEach(function (element) {
        element.style.opacity = '1';
        element.style.transform = 'none';
      });
    }

    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'royal-cursor';
    document.body.appendChild(cursor);
    document.addEventListener('pointermove', function (event) {
      cursor.style.left = event.clientX + 'px';
      cursor.style.top = event.clientY + 'px';
    }, { passive: true });
    document.querySelectorAll('a, button, input, select, textarea').forEach(function (element) {
      element.addEventListener('mouseenter', function () { cursor.classList.add('is-active'); });
      element.addEventListener('mouseleave', function () { cursor.classList.remove('is-active'); });
    });

    document.querySelectorAll('.magnetic').forEach(function (element) {
      element.addEventListener('pointermove', function (event) {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        element.style.transform = 'translate(' + x * .12 + 'px,' + y * .12 + 'px)';
      });
      element.addEventListener('pointerleave', function () { element.style.transform = ''; });
    });
  }

  function init() {
    createRoyalHomepage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
