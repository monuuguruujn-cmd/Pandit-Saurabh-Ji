
(function () {
  'use strict';

  if (window.__heritageHomeInitialized) return;
  window.__heritageHomeInitialized = true;

  const PHONE = '916265066857';
  const CALL_HREF = 'tel:+916265066857';
  const WHATSAPP_HREF = 'https://wa.me/' + PHONE;
  const EMAIL = 'monuuguruujn@gmail.com';
  const GOOGLE_REVIEW_URL = 'https://g.page/r/CQLc8jV0ei3mEAE/review';

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const services = [
    {
      number: '01',
      title: 'Kaal Sarp Dosh Puja',
      hindi: 'कालसर्प दोष पूजा',
      description: 'राहु-केतु से जुड़े पारंपरिक शांति अनुष्ठान की जानकारी और व्यक्तिगत बुकिंग सहायता।',
      link: 'kaal-sarp-dosh-puja.html',
      image: 'photo/kaal.png',
      alt: 'कालसर्प दोष पूजा'
    },
    {
      number: '02',
      title: 'Mangal Dosh Bhat Puja',
      hindi: 'मंगल दोष भात पूजा',
      description: 'मंगलनाथ मंदिर से जुड़ी भात पूजा, तैयारी और बुकिंग प्रक्रिया की जानकारी।',
      link: 'pujas.html',
      image: 'photo/mangalbhat.png',
      alt: 'मंगल दोष भात पूजा'
    },
    {
      number: '03',
      title: 'Navgrah Shanti',
      hindi: 'नवग्रह शांति',
      description: 'नौ ग्रहों से जुड़ी वैदिक पूजा और मंत्र जाप की जानकारी।',
      link: 'pujas.html',
      image: 'photo/navgahre.png',
      alt: 'नवग्रह शांति पूजा'
    },
    {
      number: '04',
      title: 'Rudrabhishek',
      hindi: 'रुद्राभिषेक',
      description: 'महाकालेश्वर से जुड़ी शिव आराधना और अभिषेक की जानकारी।',
      link: 'rudrabhishek.html',
      image: 'photo/rudra.png',
      alt: 'रुद्राभिषेक पूजा'
    }
  ];

  function whatsappUrl(message) {
    return WHATSAPP_HREF + '?text=' + encodeURIComponent(message);
  }

  function bookingMessage(serviceName) {
    return 'नमस्ते पंडित सौरभ जी, मुझे ' +
      serviceName +
      ' की जानकारी और बुकिंग चाहिए।';
  }

  function createHeader() {
    const header = document.createElement('header');
    header.className = 'heritage-header';

    header.innerHTML = `
      <div class="heritage-header-inner">
        <a class="heritage-brand" href="index.html" aria-label="Pandit Sourabh Ji Home">
          <span class="heritage-brand-symbol">ॐ</span>
          <span class="heritage-brand-text">
            <strong>PANDIT SOURABH JI</strong>
            <small>UJJAIN · VEDIC TRADITIONS</small>
          </span>
        </a>

        <nav class="heritage-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">Our Story</a>
          <a href="#rituals">Puja Services</a>
          <a href="#ujjain">Ujjain</a>
          <a href="#journal">Journal</a>
        </nav>

        <div class="heritage-header-actions">
          <a class="heritage-header-book" href="#booking">
            <span>Book a Puja</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            class="heritage-menu-button"
            type="button"
            aria-label="Open navigation"
            aria-expanded="false"
            aria-controls="heritage-mobile-drawer">
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    `;

    const drawer = document.createElement('aside');
    drawer.id = 'heritage-mobile-drawer';
    drawer.className = 'heritage-drawer';
    drawer.setAttribute('aria-label', 'Mobile navigation');
    drawer.setAttribute('aria-hidden', 'true');

    drawer.innerHTML = `
      <div class="heritage-drawer-top">
        <span class="heritage-drawer-brand">PANDIT SOURABH JI</span>
        <button class="heritage-drawer-close" type="button" aria-label="Close navigation">×</button>
      </div>

      <nav>
        <a href="#home"><span>01</span> Home</a>
        <a href="#about"><span>02</span> Our Story</a>
        <a href="#rituals"><span>03</span> Puja Services</a>
        <a href="#ujjain"><span>04</span> Ujjain</a>
        <a href="#journey"><span>05</span> Our Approach</a>
        <a href="#gallery-slot"><span>06</span> Gallery</a>
        <a href="#reviews-slot"><span>07</span> Reviews</a>
        <a href="#journal"><span>08</span> Journal</a>
        <a href="#kundali"><span>09</span> Kundali</a>
        <a href="#faq-slot"><span>10</span> FAQ</a>
        <a href="#booking"><span>11</span> Contact</a>
      </nav>

      <a class="heritage-drawer-contact" href="${CALL_HREF}">
        Call +91 62650 66857
      </a>
    `;

    const menuButton = header.querySelector('.heritage-menu-button');
    const closeButton = drawer.querySelector('.heritage-drawer-close');

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuButton.setAttribute('aria-expanded', 'true');
      document.body.classList.add('heritage-menu-open');
      closeButton.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('heritage-menu-open');
      menuButton.focus();
    }

    menuButton.addEventListener('click', openDrawer);
    closeButton.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('nav a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    drawer.addEventListener('click', function (event) {
      if (event.target === drawer) closeDrawer();
    });

    function updateHeader() {
      header.classList.toggle('is-scrolled', window.scrollY > 35);
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    return { header: header, drawer: drawer };
  }

  function createHero() {
    return `
      <section class="heritage-hero" id="home">
        <div class="heritage-hero-grain" aria-hidden="true"></div>

        <div class="heritage-hero-inner">
          <div class="heritage-hero-content heritage-reveal">
            <div class="heritage-eyebrow">
              <span class="heritage-eyebrow-line"></span>
              UJJAIN · MADHYA PRADESH
            </div>

            <p class="heritage-hero-overline">A LEGACY OF FAITH & TRADITION</p>

            <h1>
              Where faith<br>
              meets <em>tradition.</em>
            </h1>

            <p class="heritage-hero-hindi">
              उज्जैन की पावन धरती पर वैदिक परंपराओं का अनुभव।
            </p>

            <p class="heritage-hero-description">
              Traditional Vedic ceremonies and personalized puja guidance,
              rooted in the spiritual heritage of Ujjain.
            </p>

            <div class="heritage-hero-actions">
              <a href="#rituals" class="heritage-button heritage-button-primary">
                Explore Puja Services <span>↗</span>
              </a>

              <a href="#booking" class="heritage-button heritage-button-text">
                Speak with Pandit Ji <span>→</span>
              </a>
            </div>

            <div class="heritage-hero-footer">
              <span>VEDIC RITUALS</span>
              <span class="heritage-footer-dot"></span>
              <span>PERSONAL GUIDANCE</span>
              <span class="heritage-footer-dot"></span>
              <span>UJ​​JAIN</span>
            </div>
          </div>

          <div class="heritage-hero-visual heritage-reveal">
            <div class="heritage-hero-image-main heritage-parallax">
              <img
                src="photo/hero.png"
                alt="उज्जैन की वैदिक परंपरा और मंदिर का दृश्य"
                width="1200"
                height="900"
                fetchpriority="high">
            </div>

            <div class="heritage-hero-image-small">
              <img
                src="gallery-2.webp"
                alt="मंगलनाथ मंदिर से जुड़ी पूजा"
                width="540"
                height="680"
                loading="lazy">
            </div>

            <div class="heritage-hero-stamp" aria-hidden="true">
              <span>ॐ</span>
              <small>THE SACRED CITY</small>
              <strong>UJJAIN</strong>
            </div>

            <div class="heritage-hero-caption">
              <span>01 / 04</span>
              <span>ANCIENT WISDOM · TIMELESS FAITH</span>
            </div>
          </div>
        </div>

        <a class="heritage-scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <i></i>
        </a>
      </section>
    `;
  }

  function createAbout() {
    return `
      <section class="heritage-about heritage-section" id="about">
        <div class="heritage-container heritage-about-grid">

          <div class="heritage-about-visual heritage-reveal">
            <div class="heritage-about-image">
              <img
                src="pandit-ji.webp"
                alt="पंडित सौरभ जी"
                width="720"
                height="900"
                loading="lazy">
            </div>

            <div class="heritage-about-image-caption">
              <span>PERSONAL GUIDANCE</span>
              <strong>Rooted in tradition.</strong>
            </div>

            <div class="heritage-about-number">01</div>
          </div>

          <div class="heritage-about-content heritage-reveal">
            <span class="heritage-section-label">A PERSONAL APPROACH</span>

            <h2 class="heritage-heading">
              Faith,<br>
              guided by<br>
              <em>tradition.</em>
            </h2>

            <div class="heritage-heading-rule"></div>

            <p class="heritage-about-lead">
              पूजा केवल एक विधि नहीं, बल्कि श्रद्धा और परंपरा से जुड़ा
              व्यक्तिगत अनुभव है।
            </p>

            <p>
              पंडित सौरभ जी उज्जैन में वैदिक पूजा, मंत्र जाप और ज्योतिष
              परामर्श से जुड़ी व्यक्तिगत सेवा प्रदान करते हैं। हर अनुष्ठान
              का स्वरूप नाम, गोत्र, जन्म विवरण, तिथि और पारंपरिक विधि के
              अनुसार चर्चा करके तय किया जाता है।
            </p>

            <p>
              पूजा से पहले स्थान, सामग्री, अपेक्षित समय और प्रक्रिया की
              जानकारी सीधे साझा की जाती है। संपर्क के लिए फोन या WhatsApp
              का उपयोग किया जा सकता है।
            </p>

            <div class="heritage-about-values">
              <div>
                <span>01</span>
                <strong>Personal Consultation</strong>
              </div>
              <div>
                <span>02</span>
                <strong>Traditional Guidance</strong>
              </div>
              <div>
                <span>03</span>
                <strong>Ujjain Based Service</strong>
              </div>
            </div>

            <a href="#booking" class="heritage-inline-link">
              Connect with Pandit Ji <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function createServices() {
    const cards = services.map(function (service, index) {
      const whatsapp = whatsappUrl(bookingMessage(service.alt));

      return `
        <article class="heritage-service-card heritage-reveal heritage-service-${index + 1}">
          <a href="${service.link}" class="heritage-service-image">
            <img
              src="${service.image}"
              alt="${service.alt}"
              width="900"
              height="1100"
              loading="lazy">
            <span class="heritage-service-image-number">${service.number}</span>
            <span class="heritage-service-image-arrow">↗</span>
          </a>

          <div class="heritage-service-copy">
            <span class="heritage-service-category">VEDIC RITUAL · ${service.number}</span>
            <h3>
              ${service.title}
              <span>${service.hindi}</span>
            </h3>
            <p>${service.description}</p>

            <div class="heritage-service-actions">
              <a href="${service.link}" class="heritage-inline-link">
                Discover Ritual <span>→</span>
              </a>
              <a href="${whatsapp}" target="_blank" rel="noopener noreferrer"
                class="heritage-service-whatsapp" aria-label="Book ${service.title} on WhatsApp">
                WhatsApp ↗
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="heritage-services heritage-section" id="rituals">
        <div class="heritage-container">

          <div class="heritage-services-heading heritage-reveal">
            <div>
              <span class="heritage-section-label">OUR SIGNATURE SERVICES</span>
              <h2 class="heritage-heading">
                Sacred rituals.<br>
                <em>Meaningful moments.</em>
              </h2>
            </div>

            <div class="heritage-services-intro">
              <span class="heritage-decorative-om">ॐ</span>
              <p>
                उज्जैन की प्रमुख वैदिक पूजा सेवाओं की जानकारी, तैयारी और
                व्यक्तिगत बुकिंग सहायता।
              </p>
              <a href="pujas.html" class="heritage-inline-link">
                Explore All Services <span>↗</span>
              </a>
            </div>
          </div>

          <div class="heritage-services-grid">
            ${cards}
          </div>

          <div class="heritage-services-bottom heritage-reveal">
            <span>HAVE A SPECIFIC PUJA IN MIND?</span>
            <a href="${whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे पूजा के बारे में जानकारी चाहिए।')}"
              target="_blank" rel="noopener noreferrer">
              Discuss Your Requirements <span>↗</span>
            </a>
          </div>

        </div>
      </section>
    `;
  }

  function createFeatured() {
    return `
      <section class="heritage-featured" id="mangalnath">
        <div class="heritage-featured-image">
          <div class="heritage-featured-image-overlay"></div>
        </div>

        <div class="heritage-featured-content heritage-reveal">
          <span class="heritage-section-label">A FEATURED RITUAL · UJJAIN</span>

          <span class="heritage-featured-symbol">॥ ॐ ॥</span>

          <h2>
            Mangal Dosh<br>
            <em>Bhat Puja</em>
          </h2>

          <p class="heritage-featured-hindi">
            मंगलनाथ मंदिर से जुड़ी पारंपरिक भात पूजा।
          </p>

          <p>
            मंगल ग्रह से जुड़ी पारंपरिक भात पूजा की जानकारी मंगलनाथ मंदिर
            के संदर्भ में दी जाती है। पूजा का स्वरूप जन्म विवरण, आवश्यकता
            और उपलब्ध तिथि के अनुसार व्यक्तिगत रूप से तय किया जाता है।
          </p>

          <div class="heritage-featured-details">
            <div>
              <span>LOCATION</span>
              <strong>मंगलनाथ मंदिर, उज्जैन</strong>
            </div>
            <div>
              <span>PREPARATION</span>
              <strong>नाम, गोत्र और जन्म विवरण</strong>
            </div>
            <div>
              <span>BOOKING</span>
              <strong>Direct phone or WhatsApp</strong>
            </div>
          </div>

          <a href="${whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे मंगल दोष भात पूजा की जानकारी और बुकिंग चाहिए।')}"
            target="_blank" rel="noopener noreferrer"
            class="heritage-button heritage-button-gold">
            Enquire About This Puja <span>↗</span>
          </a>
        </div>
      </section>
    `;
  }

  function createUjjain() {
    return `
      <section class="heritage-ujjain heritage-section" id="ujjain">
        <div class="heritage-container">

          <div class="heritage-ujjain-heading heritage-reveal">
            <span class="heritage-section-label">THE CITY OF MAHAKAL</span>
            <h2 class="heritage-heading">
              A city steeped<br>
              in <em>sacred history.</em>
            </h2>
            <p>
              महाकालेश्वर, मंगलनाथ और पवित्र शिप्रा तट उज्जैन की
              आध्यात्मिक और सांस्कृतिक विरासत के प्रमुख प्रतीक हैं।
            </p>
          </div>

          <div class="heritage-ujjain-gallery">
            <figure class="heritage-ujjain-main heritage-reveal">
              <img
                src="photo/c.png"
                alt="उज्जैन की आध्यात्मिक धरोहर"
                width="900"
                height="1100"
                loading="lazy">
              <figcaption>
                <span>01 / UJJAIN</span>
                <strong>A timeless spiritual heritage</strong>
              </figcaption>
            </figure>

            <div class="heritage-ujjain-side">
              <figure class="heritage-ujjain-side-image heritage-reveal">
                <img
                  src="gallery-4.webp"
                  alt="उज्जैन में वैदिक पूजा"
                  width="700"
                  height="500"
                  loading="lazy">
                <figcaption>VEDIC TRADITIONS</figcaption>
              </figure>

              <figure class="heritage-ujjain-side-image heritage-reveal">
                <img
                  src="gallery-6.webp"
                  alt="उज्जैन के वैदिक अनुष्ठान"
                  width="700"
                  height="500"
                  loading="lazy">
                <figcaption>RITUALS & FAITH</figcaption>
              </figure>
            </div>
          </div>

          <div class="heritage-ujjain-bottom heritage-reveal">
            <span>UJJAIN · MADHYA PRADESH · INDIA</span>
            <a href="#booking">Plan Your Consultation <span>↗</span></a>
          </div>

        </div>
      </section>
    `;
  }

  function createJourney() {
    const steps = [
      ['01', 'Consultation', 'संपर्क करें', 'फोन या WhatsApp पर पंडित जी से सीधा संपर्क करें।'],
      ['02', 'Requirements', 'विवरण साझा करें', 'नाम, गोत्र, जन्म विवरण और पूजा की आवश्यकता बताएं।'],
      ['03', 'Confirmation', 'तिथि और विधि', 'उपलब्ध तिथि, स्थान और पूजा की प्रक्रिया की पुष्टि करें।'],
      ['04', 'Arrangements', 'पूजा की तैयारी', 'तय विधि, सामग्री और व्यवस्था की जानकारी प्राप्त करें।']
    ];

    return `
      <section class="heritage-journey heritage-section" id="journey">
        <div class="heritage-container">

          <div class="heritage-journey-heading heritage-reveal">
            <span class="heritage-section-label">A SIMPLE & CLEAR PROCESS</span>
            <h2 class="heritage-heading">
              From intention<br>
              to <em>ritual.</em>
            </h2>
            <p>संपर्क से पूजा की तैयारी तक का सरल और पारदर्शी क्रम।</p>
          </div>

          <div class="heritage-journey-grid">
            ${steps.map(function (step) {
              return `
                <article class="heritage-journey-step heritage-reveal">
                  <span class="heritage-journey-number">${step[0]}</span>
                  <span class="heritage-journey-en">${step[1]}</span>
                  <h3>${step[2]}</h3>
                  <p>${step[3]}</p>
                  <span class="heritage-journey-arrow">↗</span>
                </article>
              `;
            }).join('')}
          </div>

        </div>
      </section>
    `;
  }

  function createJournal() {
    return `
      <section class="heritage-journal heritage-section" id="journal">
        <div class="heritage-container">

          <div class="heritage-journal-heading heritage-reveal">
            <div>
              <span class="heritage-section-label">THE VEDIC JOURNAL</span>
              <h2 class="heritage-heading">
                Knowledge of<br>
                <em>tradition.</em>
              </h2>
            </div>
            <p>
              पूजा विधि, उज्जैन की परंपरा और तैयारी से जुड़ी उपयोगी जानकारी।
            </p>
          </div>

          <div class="heritage-journal-grid">
            <a class="heritage-journal-feature heritage-reveal"
              href="importance-of-ujjain.html">
              <span class="heritage-journal-tag">UJ​​JAIN · HERITAGE</span>
              <div>
                <span>FEATURED ARTICLE</span>
                <h3>उज्जैन का आध्यात्मिक महत्व</h3>
                <span class="heritage-journal-read">Read Article ↗</span>
              </div>
            </a>

            <div class="heritage-journal-side">
              <a class="heritage-journal-card heritage-reveal"
                href="resources/guides/mangal-dosh-puja-cost.html">
                <span>01 · PRACTICAL GUIDE</span>
                <h3>मंगल दोष पूजा की तैयारी</h3>
                <span>Explore Guide ↗</span>
              </a>

              <a class="heritage-journal-card heritage-reveal"
                href="resources/comparisons/mangal-vs-angarak-dosh.html">
                <span>02 · KNOWLEDGE</span>
                <h3>मंगल दोष बनाम अंगारक दोष</h3>
                <span>Read Comparison ↗</span>
              </a>
            </div>
          </div>

        </div>
      </section>
    `;
  }

  function createKundali() {
    return `
      <section class="heritage-kundali heritage-section" id="kundali">
        <div class="heritage-container heritage-kundali-grid">
          <div class="heritage-kundali-content heritage-reveal">
            <span class="heritage-section-label">PERSONAL KUNDALI CONSULTATION</span>
            <h2 class="heritage-heading">
              Your birth details.<br>
              <em>A personal conversation.</em>
            </h2>
            <p>
              जन्म विवरण के आधार पर व्यक्तिगत कुंडली परामर्श के लिए
              अपनी जानकारी साझा करें।
            </p>
            <div class="heritage-kundali-note">
              यह स्वचालित कुंडली या ग्रह गणना नहीं है। पूर्ण विश्लेषण
              व्यक्तिगत चर्चा के बाद किया जाता है।
            </div>
          </div>

          <div id="kundali-slot" class="heritage-kundali-form heritage-reveal"></div>
        </div>
      </section>
    `;
  }

  function createContact() {
    return `
      <section class="heritage-contact" id="booking">
        <div class="heritage-contact-pattern" aria-hidden="true"></div>

        <div class="heritage-container heritage-contact-grid">
          <div class="heritage-contact-content heritage-reveal">
            <span class="heritage-section-label">LET'S BEGIN A CONVERSATION</span>

            <span class="heritage-contact-om">ॐ</span>

            <h2>
              Begin with<br>
              <em>faith.</em>
            </h2>

            <p>
              पूजा की जानकारी, तिथि और तैयारी की पुष्टि के लिए सीधे संपर्क करें।
            </p>

            <div class="heritage-contact-links">
              <a href="${CALL_HREF}">
                <span>PHONE</span>
                <strong>+91 62650 66857</strong>
                <i>↗</i>
              </a>

              <a href="${whatsappUrl('नमस्ते पंडित सौरभ जी, मुझे पूजा बुकिंग की जानकारी चाहिए।')}"
                target="_blank" rel="noopener noreferrer">
                <span>WHATSAPP</span>
                <strong>Book a Consultation</strong>
                <i>↗</i>
              </a>

              <a href="mailto:${EMAIL}">
                <span>EMAIL</span>
                <strong>${EMAIL}</strong>
                <i>↗</i>
              </a>

              <div>
                <span>LOCATION</span>
                <strong>Ujjain, Madhya Pradesh</strong>
              </div>
            </div>
          </div>

          <div id="contact-form-slot" class="heritage-contact-form heritage-reveal"></div>
        </div>
      </section>
    `;
  }

  function createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'heritage-footer';

    footer.innerHTML = `
      <div class="heritage-container">
        <div class="heritage-footer-top">
          <div class="heritage-footer-brand">
            <span class="heritage-footer-om">ॐ</span>
            <span class="heritage-section-label">PANDIT SOURABH JI · UJJAIN</span>
            <h2>Tradition.<br><em>Faith. Guidance.</em></h2>
            <p>Vedic rituals and personal guidance in Ujjain.</p>
          </div>

          <div class="heritage-footer-navigation">
            <div>
              <span>EXPLORE</span>
              <a href="#home">Home</a>
              <a href="#about">Our Story</a>
              <a href="#rituals">Puja Services</a>
              <a href="#ujjain">Ujjain</a>
              <a href="#journal">Journal</a>
            </div>

            <div>
              <span>RESOURCES</span>
              <a href="gallery.html">Gallery</a>
              <a href="kundali-vishleshan.html">Kundali</a>
              <a href="#faq-slot">FAQ</a>
              <a href="#reviews-slot">Reviews</a>
              <a href="${GOOGLE_REVIEW_URL}" target="_blank" rel="noopener noreferrer">Google Reviews ↗</a>
            </div>

            <div>
              <span>INFORMATION</span>
              <a href="privacy-policy.html">Privacy Policy</a>
              <a href="terms.html">Terms</a>
              <a href="disclaimer.html">Disclaimer</a>
              <a href="${CALL_HREF}">Contact</a>
            </div>
          </div>
        </div>

        <div class="heritage-footer-bottom">
          <span>© ${new Date().getFullYear()} Pandit Sourabh Ji · Ujjain</span>
          <span>VEDIC PUJA · ASTROLOGY GUIDANCE · PERSONAL SANKALP</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </div>
    `;

    return footer;
  }

  function createMain() {
    const main = document.createElement('main');
    main.id = 'heritage-main';
    main.className = 'heritage-main';

    main.innerHTML = [
      createHero(),
      createAbout(),
      createServices(),
      createFeatured(),
      createUjjain(),
      createJourney(),

      '<section class="heritage-legacy-section" id="gallery-slot"></section>',
      '<section class="heritage-legacy-section" id="reviews-slot"></section>',

      createJournal(),
      createKundali(),

      '<section class="heritage-legacy-section" id="dosh-slot"></section>',
      '<section class="heritage-legacy-section" id="faq-slot"></section>',

      createContact()
    ].join('');

    return main;
  }

  function createFloatingWhatsApp() {
    const link = document.createElement('a');
    link.className = 'heritage-floating-whatsapp';
    link.href = whatsappUrl(
      'नमस्ते पंडित सौरभ जी, मुझे पूजा बुकिंग की जानकारी चाहिए।'
    );
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Book your puja on WhatsApp');

    link.innerHTML = `
      <span class="heritage-whatsapp-icon" aria-hidden="true">◉</span>
      <span class="heritage-whatsapp-label">WhatsApp Booking</span>
    `;

    return link;
  }

  function moveLegacySections(main, oldMain) {
    const gallery = oldMain.querySelector('#gallery');
    const lightbox = oldMain.querySelector('#gallery-lightbox');
    const reviews = oldMain.querySelector('#reviews-section');
    const dosh = oldMain.querySelector('#dosh-checker');
    const faq = oldMain.querySelector('#faq');
    const legacyKundali = oldMain.querySelector('#kundali');
    const kundaliContainer = legacyKundali
      ? legacyKundali.querySelector('#kundali-container-box')
      : null;

    const onlineForm = document.querySelector('#online-puja-form');

    const gallerySlot = main.querySelector('#gallery-slot');
    const reviewsSlot = main.querySelector('#reviews-slot');
    const doshSlot = main.querySelector('#dosh-slot');
    const faqSlot = main.querySelector('#faq-slot');
    const kundaliSlot = main.querySelector('#kundali-slot');
    const contactSlot = main.querySelector('#contact-form-slot');

    if (gallery && gallerySlot) {
      gallerySlot.appendChild(gallery);
    }

    if (lightbox && gallerySlot) {
      gallerySlot.appendChild(lightbox);
    }

    if (reviews && reviewsSlot) {
      reviewsSlot.appendChild(reviews);
    }

    if (dosh && doshSlot) {
      doshSlot.appendChild(dosh);
    }

    if (faq && faqSlot) {
      faqSlot.appendChild(faq);
    }

    if (kundaliContainer && kundaliSlot) {
      kundaliSlot.appendChild(kundaliContainer);
      legacyKundali.id = 'legacy-kundali';
    }

    if (onlineForm && contactSlot) {
      contactSlot.appendChild(onlineForm);
    }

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
    if (subtitle) {
      subtitle.textContent = 'For a personal Kundali consultation';
    }
    if (submitButton) {
      submitButton.textContent = 'Send Details on WhatsApp';
    }

    loadingCard.innerHTML = `
      <h3>Preparing your consultation details</h3>
      <p>
        Your information is ready to be shared with Pandit Ji.
        A full Kundali analysis requires personal consultation.
      </p>
    `;

    let resultCard = document.getElementById(
      'kundali-consultation-result'
    );

    if (!resultCard) {
      resultCard = document.createElement('div');
      resultCard.id = 'kundali-consultation-result';
      resultCard.className = 'hidden heritage-kundali-result';

      resultCard.innerHTML = `
        <h3>Details ready</h3>
        <p>
          Send these details to Pandit Ji on WhatsApp for a personal
          Kundali consultation. This website does not generate
          planetary calculations or automatic predictions.
        </p>
        <a class="heritage-button heritage-button-primary"
          id="kundali-whatsapp-cta"
          href="${WHATSAPP_HREF}"
          target="_blank"
          rel="noopener noreferrer">
          Contact on WhatsApp ↗
        </a>
      `;

      loadingCard.after(resultCard);
    }

    window.submitKundaliForm = function (event) {
      if (event) event.preventDefault();

      function value(id) {
        const element = document.getElementById(id);
        return element ? element.value.trim() : '';
      }

      const values = {
        name: value('kundali-name'),
        phone: value('kundali-phone'),
        email: value('kundali-email'),
        dob: value('kundali-dob'),
        tob: value('kundali-tob'),
        pob: value('kundali-pob'),
        gender: value('kundali-gender')
      };

      const error = document.getElementById('kundali-error-msg');

      const validPhone = /^[0-9+ -]{10,15}$/.test(values.phone);
      const valid = values.name &&
        validPhone &&
        values.dob &&
        values.tob &&
        values.pob &&
        values.gender;

      if (!valid) {
        if (error) {
          error.classList.remove('hidden');
          error.textContent =
            'कृपया नाम, सही मोबाइल नंबर, जन्म तिथि, जन्म समय, जन्म स्थान और लिंग भरें।';
        }
        return;
      }

      if (error) error.classList.add('hidden');

      inputCard.classList.add('hidden');
      loadingCard.classList.remove('hidden');
      resultCard.classList.add('hidden');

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

      const cta = document.getElementById('kundali-whatsapp-cta');
      if (cta) cta.href = whatsappUrl(message);

      window.setTimeout(function () {
        loadingCard.classList.add('hidden');
        resultCard.classList.remove('hidden');
      }, reducedMotion ? 0 : 500);
    };
  }

  function prepareAnalyzer() {
    const intro = document.getElementById('quiz-intro');
    const warning = document.querySelector('#quiz-result .bg-yellow-50');

    if (intro) {
      const paragraphs = intro.querySelectorAll('p');

      if (paragraphs[0]) {
        paragraphs[0].textContent = 'प्राथमिक लक्षण परीक्षण';
      }

      if (paragraphs[1]) {
        paragraphs[1].textContent =
          'नीचे दिए गए लक्षणों में से जो आपके लिए प्रासंगिक हों, उन्हें चुनें। यह परीक्षण कुंडली दोष का निदान नहीं करता।';
      }
    }

    if (warning) {
      warning.innerHTML =
        '<strong>Important:</strong> This is a preliminary symptom indicator, not a diagnosis. A dosha can only be assessed after reviewing the complete Kundali and personal details.';
    }

    window.startDoshQuiz = function () {
      const introElement = document.getElementById('quiz-intro');
      const questionnaire = document.getElementById('quiz-questionnaire');

      if (introElement) introElement.classList.add('hidden');
      if (questionnaire) questionnaire.classList.remove('hidden');
    };

    window.resetDoshQuiz = function () {
      const introElement = document.getElementById('quiz-intro');
      const questionnaire = document.getElementById('quiz-questionnaire');
      const result = document.getElementById('quiz-result');

      if (introElement) introElement.classList.remove('hidden');
      if (questionnaire) questionnaire.classList.add('hidden');
      if (result) result.classList.add('hidden');

      document.querySelectorAll(
        '#quiz-questionnaire input[type="checkbox"]'
      ).forEach(function (checkbox) {
        checkbox.checked = false;
      });
    };

    window.calculateDoshResult = function () {
      const selected = document.querySelectorAll(
        '#quiz-questionnaire input[type="checkbox"]:checked'
      );

      if (!selected.length) {
        window.alert('कृपया कम से कम एक लक्षण चुनें।');
        return;
      }

      const title = document.getElementById('result-title');
      const type = document.getElementById('result-dosh-type');
      const description = document.getElementById('result-description');
      const whatsappButton = document.getElementById('whatsapp-dosh-btn');
      const questionnaire = document.getElementById('quiz-questionnaire');
      const result = document.getElementById('quiz-result');

      if (title) title.textContent = 'प्राथमिक लक्षण संकेत';
      if (type) type.textContent = 'यह एक निदान नहीं है';

      if (description) {
        description.textContent =
          'यह निदान नहीं है। आपके चुने गए लक्षणों के आधार पर यह केवल एक सामान्य संकेत है। दोष की पुष्टि जन्म विवरण, कुंडली और व्यक्तिगत परामर्श के बाद ही संभव है।';
      }

      if (whatsappButton) {
        whatsappButton.href = whatsappUrl(
          'नमस्ते पंडित सौरभ जी, मैंने वेबसाइट पर प्राथमिक लक्षण परीक्षण किया है। कृपया कुंडली देखकर सही मार्गदर्शन दें।'
        );
      }

      if (questionnaire) questionnaire.classList.add('hidden');
      if (result) result.classList.remove('hidden');
    };
  }

  function prepareContactForm() {
    const form = document.getElementById('online-puja-form');
    if (!form) return;

    const heading = form.querySelector('h3');
    const copy = form.querySelector('p');
    const submit = form.querySelector('button[type="submit"]');

    if (heading) heading.textContent = 'Consultation Request';

    if (copy) {
      copy.textContent =
        'नाम, जन्म विवरण और पूजा की आवश्यकता भेजें। पंडित जी उपलब्धता और अगली प्रक्रिया साझा करेंगे।';
    }

    if (submit) {
      submit.textContent = 'Send Consultation Request';
    }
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

      const gallery = track.closest('#gallery') || track.parentElement;
      const amount = Math.max(240, Math.min(380, gallery.clientWidth * 0.7));

      track.scrollBy({
        left: Number(direction) * amount,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    };

    window.toggleFaq = function (index) {
      const content = document.getElementById('faq-content-' + index);
      const icon = document.getElementById('faq-icon-' + index);

      if (!content) return;

      const isOpen =
        content.style.maxHeight &&
        content.style.maxHeight !== '0px';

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
        item.classList.add(
          'bg-surface',
          'text-on-surface-variant',
          'border',
          'border-outline-variant/40'
        );
      });

      if (button) {
        button.classList.add('bg-primary', 'text-white', 'shadow-md');
        button.classList.remove(
          'bg-surface',
          'text-on-surface-variant',
          'border',
          'border-outline-variant/40'
        );
      }

      document.querySelectorAll('.faq-item').forEach(function (item) {
        const categories = item.getAttribute('data-category') || '';
        item.style.display =
          category === 'all' || categories.includes(category)
            ? 'block'
            : 'none';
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
      }, reducedMotion ? 0 : 300);
    };

    window.submitOnlinePujaForm = function (event) {
      if (event) event.preventDefault();

      function value(id) {
        const element = document.getElementById(id);
        return element ? element.value.trim() : '';
      }

      const name = value('op-name');
      const gotra = value('op-gotra') || 'पता नहीं';
      const dob = value('op-dob') || 'नहीं दिया गया';
      const puja = value('op-puja');
      const message = value('op-message') || 'शीघ्र संपर्क करें';

      if (!name || !puja) {
        window.alert('कृपया नाम और पूजा का प्रकार भरें।');
        return;
      }

      const text =
        '*ऑनलाइन पूजा बुकिंग विवरण*\n' +
        '------------------------------------\n' +
        '*यजमान का नाम:* ' + name + '\n' +
        '*गोत्र:* ' + gotra + '\n' +
        '*जन्म विवरण / राशि:* ' + dob + '\n' +
        '*पूजा का प्रकार:* ' + puja + '\n' +
        '*संकल्प / संदेश:* ' + message;

      const form = document.getElementById('online-puja-form');

      if (form) form.reset();

      window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
    };

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        window.closeLightbox();
        window.closeOnlinePujaModal();
      }
    });
  }

  function setupRevealAnimations(root) {
    const scope = root || document;
    const elements = scope.querySelectorAll('.heritage-reveal');

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(function (element) {
        element.classList.add('is-visible');
      });
      return;
    }

    if (window.__heritageRevealObserver) {
      elements.forEach(function (element) {
        if (!element.classList.contains('is-visible')) {
          window.__heritageRevealObserver.observe(element);
        }
      });
      return;
    }

    window.__heritageRevealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px'
      }
    );

    elements.forEach(function (element) {
      window.__heritageRevealObserver.observe(element);
    });
  }

  function setupImageEffects() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    const images = document.querySelectorAll(
      '.heritage-service-image img, .heritage-ujjain-gallery img'
    );

    const observer = new IntersectionObserver(
      function (entries, currentObserver) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('heritage-image-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    images.forEach(function (img) {
      observer.observe(img);
    });
  }

  function setupParallax() {
    const visual = document.querySelector('.heritage-parallax');
    if (!visual || reducedMotion) return;

    let ticking = false;

    function update() {
      const rect = visual.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (rect.bottom > 0 && rect.top < viewportHeight) {
        const progress = (viewportHeight - rect.top) /
          (viewportHeight + rect.height);

        const offset = (progress - 0.5) * 24;
        visual.style.setProperty('--parallax-y', offset.toFixed(2) + 'px');
      }

      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  function setupSmoothAnchors() {
    document.addEventListener('click', function (event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });

      if (history.replaceState) {
        history.replaceState(null, '', targetId);
      }
    });
  }

  function setupLegacyReveals(main) {
    const legacy = main.querySelectorAll(
      '#gallery-slot > *, #reviews-slot > *, #dosh-slot > *, #faq-slot > *, #kundali-slot > *, #contact-form-slot > *'
    );

    legacy.forEach(function (element) {
      element.classList.add('heritage-legacy-reveal');
    });
  }

  function init() {
    const oldMain = document.querySelector('main');

    if (!oldMain || document.querySelector('#heritage-main')) {
      window.__heritageHomeInitialized = false;
      return;
    }

    const headerParts = createHeader();
    const main = createMain();
    const footer = createFooter();
    const floatingWhatsApp = createFloatingWhatsApp();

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

    setupLegacyReveals(main);
    setupRevealAnimations(document);
    setupImageEffects();
    setupParallax();
    setupSmoothAnchors();

    document.body.classList.add('heritage-home-mode');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
