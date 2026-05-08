/* ============================================
   JIC × GW Engineering Management — Ecosystem
   Interactive Functions
   ============================================ */

(function() {
  'use strict';

  // Language System
  const LANG_KEY = 'jic-gw-lang';
  const DEFAULT_LANG = 'en';

  function initLanguage() {
    const saved = localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
    setLanguage(saved, false);

    const toggles = document.querySelectorAll('.lang-toggle');
    toggles.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-lang') || DEFAULT_LANG;
        const next = current === 'en' ? 'ar' : 'en';
        setLanguage(next, true);
      });
    });
  }

  function setLanguage(lang, save) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      el.textContent = el.getAttribute('data-' + lang);
    });

    document.querySelectorAll('[data-en-html][data-ar-html]').forEach(el => {
      el.innerHTML = el.getAttribute('data-' + lang + '-html');
    });

    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.textContent = lang === 'en' ? 'AR / EN' : 'EN / AR';
    });

    if (save) localStorage.setItem(LANG_KEY, lang);
  }

  // Mobile Navigation
  function initMobileNav() {
    const btn = document.querySelector('.mobile-menu-btn');
    const drawer = document.querySelector('.mobile-drawer');
    const close = document.querySelector('.mobile-close');

    if (!btn || !drawer) return;

    btn.addEventListener('click', () => drawer.classList.add('open'));
    close?.addEventListener('click', () => drawer.classList.remove('open'));
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => drawer.classList.remove('open'));
    });
  }

  // Scroll Reveal
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  // Counter Animation
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1500;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(target * ease) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  // Typewriter Effect
  function initTypewriter() {
    const el = document.querySelector('.typewriter');
    if (!el) return;

    const enText = el.getAttribute('data-en') || '';
    const arText = el.getAttribute('data-ar') || '';
    const speed = 50;
    let i = 0;
    let currentText = '';

    function getText() {
      const lang = document.documentElement.getAttribute('data-lang') || 'en';
      return lang === 'ar' ? arText : enText;
    }

    function type() {
      const text = getText();
      if (i < text.length) {
        el.textContent = text.substring(0, i + 1);
        i++;
        setTimeout(type, speed + Math.random() * 30);
      }
    }

    setTimeout(type, 500);
  }

  // Tabs
  function initTabs() {
    document.querySelectorAll('.tab-nav').forEach(nav => {
      const buttons = nav.querySelectorAll('.tab-btn');
      const panels = nav.closest('.tabs-container')?.querySelectorAll('.tab-panel');
      if (!panels) return;

      buttons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('active'));
          panels.forEach(p => p.classList.remove('active'));
          btn.classList.add('active');
          if (panels[idx]) panels[idx].classList.add('active');
        });
      });
    });
  }

  // Accordion
  function initAccordion() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        const isOpen = item.classList.contains('open');

        // Close siblings if needed (optional)
        // item.parentElement.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));

        item.classList.toggle('open', !isOpen);
      });
    });
  }

  // Search / Filter
  function initSearch() {
    const searchInputs = document.querySelectorAll('.search-box[data-filter]');

    searchInputs.forEach(input => {
      const targetSelector = input.getAttribute('data-filter');
      const targets = document.querySelectorAll(targetSelector);

      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        targets.forEach(el => {
          const text = el.textContent.toLowerCase();
          el.style.display = text.includes(query) ? '' : 'none';
        });
      });
    });
  }

  // Animate bars on scroll
  function initBarCharts() {
    const bars = document.querySelectorAll('.bar-fill[data-height]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const h = bar.getAttribute('data-height');
          bar.style.height = h + '%';
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(b => observer.observe(b));
  }

  // Animate gauges on scroll
  function initGauges() {
    const gauges = document.querySelectorAll('.gauge-fill[data-percent]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const g = entry.target;
          const pct = parseFloat(g.getAttribute('data-percent'));
          const circumference = 2 * Math.PI * 40;
          const offset = circumference - (pct / 100) * circumference;
          g.style.strokeDasharray = circumference;
          g.style.strokeDashoffset = offset;
          observer.unobserve(g);
        }
      });
    }, { threshold: 0.5 });

    gauges.forEach(g => observer.observe(g));
  }

  // Animate funnel bars
  function initFunnel() {
    const bars = document.querySelectorAll('.funnel-bar[data-width]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const w = bar.getAttribute('data-width');
          bar.style.width = w + '%';
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(b => observer.observe(b));
  }

  // Active nav link based on current page
  function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  // Initialize all
  function init() {
    initLanguage();
    initMobileNav();
    initReveal();
    initCounters();
    initTypewriter();
    initTabs();
    initAccordion();
    initSearch();
    initBarCharts();
    initGauges();
    initFunnel();
    initActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
