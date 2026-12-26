(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('premium-js');

  function addPageLoader() {
    if (document.querySelector('.premium-loader')) return;

    const loader = document.createElement('div');
    loader.className = 'premium-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-label', 'पृष्ठ लोड हो रहा है');
    loader.innerHTML =
      '<div class="premium-loader-content">' +
      '<div class="premium-loader-arch" aria-hidden="true">' +
      '<span class="premium-loader-crown">✦</span>' +
      '<span class="premium-loader-pillar premium-loader-pillar-left"></span>' +
      '<span class="premium-loader-pillar premium-loader-pillar-right"></span>' +
      '<span class="premium-loader-mandala"></span>' +
      '<span class="premium-loader-sun"></span>' +
      '<span class="premium-loader-om">ॐ</span>' +
      '<span class="premium-loader-flame premium-loader-flame-left"></span>' +
      '<span class="premium-loader-flame premium-loader-flame-right"></span>' +
      '</div>' +
      '<div class="premium-loader-copy">' +
      '<div class="premium-loader-kicker">उज्जैन · वैदिक अनुष्ठान</div>' +
      '<div class="premium-loader-title">पंडित सौरभ जी</div>' +
      '<div class="premium-loader-subtitle">पवित्रता का मार्ग</div>' +
      '</div>' +
      '<div class="premium-loader-progress" aria-hidden="true"><span></span></div>' +
      '<div class="premium-loader-status">आशीर्वाद की तैयारी हो रही है…</div>' +
      '</div>';

    document.body.appendChild(loader);

    let finished = false;
    function finishLoading() {
      if (finished) return;
      finished = true;
      loader.classList.add('is-leaving');
      window.setTimeout(function () {
        loader.remove();
      }, reducedMotion ? 0 : 600);
    }

    if (document.readyState === 'complete') {
      window.setTimeout(finishLoading, reducedMotion ? 0 : 550);
    } else {
      window.addEventListener('load', function () {
        window.setTimeout(finishLoading, reducedMotion ? 0 : 550);
      }, { once: true });
    }

    window.setTimeout(finishLoading, 2800);
  }

  function addAnnouncement() {
    if (document.querySelector('.premium-announcement')) return;

    const announcement = document.createElement('div');
    announcement.className = 'premium-announcement';
    announcement.setAttribute('role', 'note');
    announcement.innerHTML =
      '<span>✦ उज्जैन में वैदिक पूजा बुकिंग &nbsp;•&nbsp; सीधे पंडित जी से संपर्क करें &nbsp;•&nbsp; ' +
      '<a href="tel:+916265066857">+91 62650 66857</a></span>';

    const body = document.body;
    body.insertBefore(announcement, body.firstChild);
  }

  function addBackToTop() {
    if (document.querySelector('.premium-back-to-top')) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'premium-back-to-top';
    button.setAttribute('aria-label', 'पृष्ठ के शीर्ष पर जाएं');
    button.innerHTML = '<span aria-hidden="true">↑</span>';
    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
    document.body.appendChild(button);

    function updateVisibility() {
      button.classList.toggle('is-visible', window.scrollY > 520);
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
  }

  function updateHeader() {
    document.documentElement.classList.toggle('premium-scrolled', window.scrollY > 12);
  }

  function setupReveals() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    const candidates = document.querySelectorAll(
      'main section, main article, main details, main [class*="card"], main [class*="ritual-card"], main [class*="service-card"]'
    );

    const revealTargets = Array.from(candidates).filter(function (element) {
      if (element.closest('.premium-announcement')) return false;
      if (element.matches('.hero, [id="Hero-Section"], [id="hero"]')) return false;
      return true;
    });

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

    revealTargets.forEach(function (element, index) {
      element.classList.add('premium-reveal');
      element.style.setProperty('--premium-delay', (index % 4) * 70 + 'ms');
      observer.observe(element);
    });
  }

  function setupDetails() {
    document.querySelectorAll('details').forEach(function (details) {
      details.addEventListener('toggle', function () {
        if (!details.open) return;
        const container = details.parentElement;
        if (!container) return;
        container.querySelectorAll(':scope > details[open]').forEach(function (other) {
          if (other !== details) other.open = false;
        });
      });
    });
  }

  function setupNavDropdowns() {
    document.querySelectorAll('nav a').forEach(function (link) {
      if (link.closest('#mobile-menu, #mobile-navigation, .mobile-menu')) return;
      const nav = link.closest('nav');
      if (nav && /breadcrumb/i.test(nav.getAttribute('aria-label') || '')) return;
      if (link.dataset.premiumDropdown === 'true') return;

      const href = link.getAttribute('href') || '';
      if (!href.endsWith('pujas.html') && href !== '#pujas') return;
      if (link.closest('.premium-nav-dropdown')) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'premium-nav-dropdown';
      link.dataset.premiumDropdown = 'true';
      link.setAttribute('aria-haspopup', 'true');
      link.setAttribute('aria-expanded', 'false');

      const menu = document.createElement('div');
      menu.className = 'premium-nav-dropdown-menu';
      menu.setAttribute('role', 'menu');

      const links = [
        ['कालसर्प दोष पूजा', 'kaal-sarp-dosh-puja.html'],
        ['मंगल दोष पूजा', 'mangal-dosh-puja.html'],
        ['नवग्रह शांति पूजा', 'navgrah-shanti-puja.html'],
        ['महामृत्युंजय जाप', 'mahamrityunjay-jaap.html'],
        ['रुद्राभिषेक पूजा', 'rudrabhishek.html'],
        ['पितृ दोष शांति पूजा', 'pitri-dosh-puja.html']
      ];

      links.forEach(function (item) {
        const child = document.createElement('a');
        child.href = new URL(item[1], link.href).href;
        child.textContent = item[0];
        child.setAttribute('role', 'menuitem');
        menu.appendChild(child);
      });

      link.parentNode.insertBefore(wrapper, link);
      wrapper.appendChild(link);
      wrapper.appendChild(menu);

      wrapper.addEventListener('mouseenter', function () {
        link.setAttribute('aria-expanded', 'true');
      });
      wrapper.addEventListener('mouseleave', function () {
        link.setAttribute('aria-expanded', 'false');
      });
      link.addEventListener('focus', function () {
        link.setAttribute('aria-expanded', 'true');
      });
    });
  }

  function setupCounters() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    const counterElements = Array.from(document.querySelectorAll('span, p, strong')).filter(function (element) {
      return /^(\d+)([+%])\s*(.+)$/.test((element.textContent || '').trim());
    });

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const match = (element.textContent || '').trim().match(/^(\d+)([+%])\s*(.+)$/);
        if (!match) return;

        const target = Number(match[1]);
        const suffix = match[2];
        const label = match[3];
        const start = performance.now();
        const duration = 900;

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = Math.round(target * eased) + suffix + ' ' + label;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.unobserve(element);
      });
    }, { threshold: 0.4 });

    counterElements.forEach(function (element) {
      observer.observe(element);
    });
  }

  function setupParallax() {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

    const hero = document.querySelector('#Hero-Section, main > section:first-of-type');
    if (!hero) return;

    hero.addEventListener('pointermove', function (event) {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
      hero.style.setProperty('--premium-parallax-x', x.toFixed(2) + 'px');
      hero.style.setProperty('--premium-parallax-y', y.toFixed(2) + 'px');
    }, { passive: true });

    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--premium-parallax-x', '0px');
      hero.style.setProperty('--premium-parallax-y', '0px');
    });
  }

  function init() {
    addPageLoader();
    addAnnouncement();
    addBackToTop();
    updateHeader();
    setupReveals();
    setupDetails();
    setupParallax();
    setupNavDropdowns();
    setupCounters();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
