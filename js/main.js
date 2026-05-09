/* ============================================
   JIC × GW Engineering Management — Ecosystem
   Interactive Functions v2.0
   NASA/McKinsey-Level Polish
   ============================================ */

(function() {
  'use strict';

  const LANG_KEY = 'jic-gw-lang';
  const DEFAULT_LANG = 'en';

  /* ============================================
     LANGUAGE SYSTEM WITH CROSS-FADE
     ============================================ */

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
    const root = document.documentElement;
    const previousLang = root.getAttribute('data-lang') || DEFAULT_LANG;
    if (previousLang === lang) return;

    // Cross-fade effect
    document.body.classList.add('lang-fade', 'fading');

    setTimeout(() => {
      root.setAttribute('data-lang', lang);
      root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      root.setAttribute('lang', lang);

      document.querySelectorAll('[data-en][data-ar]').forEach(el => {
        const text = el.getAttribute('data-' + lang);
        if (text) el.textContent = text;
      });

      document.querySelectorAll('[data-en-html][data-ar-html]').forEach(el => {
        const html = el.getAttribute('data-' + lang + '-html');
        if (html) el.innerHTML = html;
      });

      document.querySelectorAll('.lang-toggle').forEach(btn => {
        btn.textContent = lang === 'en' ? 'AR / EN' : 'EN / AR';
        btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Arabic' : 'Switch to English');
      });

      // Restart typewriter with new text
      restartTypewriter();

      document.body.classList.remove('fading');
      setTimeout(() => document.body.classList.remove('lang-fade'), 200);
    }, 100);

    if (save) localStorage.setItem(LANG_KEY, lang);
  }

  /* ============================================
     MOBILE NAVIGATION WITH FOCUS TRAP
     ============================================ */

  function initMobileNav() {
    const btn = document.querySelector('.mobile-menu-btn');
    const drawer = document.querySelector('.mobile-drawer');
    const close = document.querySelector('.mobile-close');

    if (!btn || !drawer) return;

    let lastFocusedElement = null;

    function openDrawer() {
      lastFocusedElement = document.activeElement;
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      // Focus first link
      const firstLink = drawer.querySelector('a');
      if (firstLink) firstLink.focus();
      document.addEventListener('keydown', trapFocus);
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      document.removeEventListener('keydown', trapFocus);
      document.body.style.overflow = '';
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    function trapFocus(e) {
      if (e.key !== 'Tab') return;
      const focusable = drawer.querySelectorAll('a, button');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    btn.addEventListener('click', openDrawer);
    close?.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeDrawer);
    });

    // Close on backdrop click
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  /* ============================================
     SCROLL REVEAL WITH INTERSECTIONOBSERVER
     ============================================ */

  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  /* ============================================
     COUNTER ANIMATIONS WITH EASEOUTEXPO
     ============================================ */

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = easeOutExpo(progress);
          el.textContent = Math.floor(target * ease) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  /* ============================================
     TYPEWRITER EFFECT WITH CURSOR & GLITCH
     ============================================ */

  let typewriterInterval = null;
  let typewriterElement = null;

  function initTypewriter() {
    const el = document.querySelector('.typewriter');
    if (!el) return;
    typewriterElement = el;

    const enText = el.getAttribute('data-en') || '';
    const arText = el.getAttribute('data-ar') || '';
    const speed = 35; // faster typing
    let i = 0;

    // Add cursor element
    let cursor = el.querySelector('.typewriter-cursor');
    if (!cursor) {
      cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      el.appendChild(cursor);
    }

    function getText() {
      const lang = document.documentElement.getAttribute('data-lang') || 'en';
      return lang === 'ar' ? arText : enText;
    }

    function type() {
      const text = getText();
      if (i < text.length) {
        // Occasional glitch character
        if (Math.random() < 0.03 && i > 5) {
          const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
          const glitchChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
          el.childNodes[0].textContent = text.substring(0, i) + glitchChar;
          setTimeout(() => {
            el.childNodes[0].textContent = text.substring(0, i + 1);
          }, 60);
        } else {
          el.childNodes[0].textContent = text.substring(0, i + 1);
        }
        i++;
        typewriterInterval = setTimeout(type, speed + Math.random() * 20);
      } else {
        // Add CRT flicker class briefly on completion
        el.classList.add('crt-flicker');
        setTimeout(() => el.classList.remove('crt-flicker'), 300);
      }
    }

    // Initialize text node
    el.textContent = '';
    el.appendChild(document.createTextNode(''));
    const cursorEl = document.createElement('span');
    cursorEl.className = 'typewriter-cursor';
    el.appendChild(cursorEl);

    setTimeout(type, 600);
  }

  function restartTypewriter() {
    if (!typewriterElement) return;
    clearTimeout(typewriterInterval);
    typewriterElement.textContent = '';
    typewriterElement.appendChild(document.createTextNode(''));
    const cursorEl = document.createElement('span');
    cursorEl.className = 'typewriter-cursor';
    typewriterElement.appendChild(cursorEl);
    // Restart after a brief delay
    setTimeout(() => {
      let i = 0;
      const speed = 35;
      const enText = typewriterElement.getAttribute('data-en') || '';
      const arText = typewriterElement.getAttribute('data-ar') || '';

      function getText() {
        const lang = document.documentElement.getAttribute('data-lang') || 'en';
        return lang === 'ar' ? arText : enText;
      }

      function type() {
        const text = getText();
        if (i < text.length) {
          typewriterElement.childNodes[0].textContent = text.substring(0, i + 1);
          i++;
          typewriterInterval = setTimeout(type, speed + Math.random() * 20);
        }
      }
      type();
    }, 300);
  }

  /* ============================================
     TAB SYSTEM WITH SLIDING INDICATOR
     ============================================ */

  function initTabs() {
    document.querySelectorAll('.tabs-container').forEach(container => {
      const nav = container.querySelector('.tab-nav');
      if (!nav) return;

      const buttons = nav.querySelectorAll('.tab-btn');
      const panels = container.querySelectorAll('.tab-panel');
      if (!panels.length) return;

      // Create sliding indicator
      let indicator = nav.querySelector('.tab-indicator');
      if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'tab-indicator';
        nav.appendChild(indicator);
      }

      function moveIndicator(btn) {
        indicator.style.width = btn.offsetWidth + 'px';
        indicator.style.left = btn.offsetLeft + 'px';
      }

      // Position indicator on active tab initially
      const activeBtn = nav.querySelector('.tab-btn.active');
      if (activeBtn) {
        // Wait for layout
        requestAnimationFrame(() => moveIndicator(activeBtn));
      }

      buttons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          panels.forEach(p => {
            p.classList.remove('active');
            p.setAttribute('aria-hidden', 'true');
          });

          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
          moveIndicator(btn);

          if (panels[idx]) {
            panels[idx].classList.add('active');
            panels[idx].setAttribute('aria-hidden', 'false');
          }
        });
      });

      // Update on resize
      window.addEventListener('resize', () => {
        const current = nav.querySelector('.tab-btn.active');
        if (current) moveIndicator(current);
      });
    });
  }

  /* ============================================
     ACCORDION WITH ARIA STATES
     ============================================ */

  function initAccordion() {
    document.querySelectorAll('.accordion-item').forEach(item => {
      const header = item.querySelector('.accordion-header');
      const body = item.querySelector('.accordion-body');
      if (!header || !body) return;

      // Set initial ARIA states
      const isOpen = item.classList.contains('open');
      header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      body.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

      header.addEventListener('click', () => {
        const open = item.classList.contains('open');
        item.classList.toggle('open', !open);
        header.setAttribute('aria-expanded', !open ? 'true' : 'false');
        body.setAttribute('aria-hidden', !open ? 'false' : 'true');
      });

      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          header.click();
        }
      });
    });
  }

  /* ============================================
     SEARCH / FILTER WITH DEBOUNCE & HIGHLIGHT
     ============================================ */

  function debounce(fn, ms) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  function initSearch() {
    const searchInputs = document.querySelectorAll('.search-box[data-filter]');

    searchInputs.forEach(input => {
      const targetSelector = input.getAttribute('data-filter');
      const targets = document.querySelectorAll(targetSelector);

      const doSearch = (e) => {
        const query = e.target.value.toLowerCase().trim();

        targets.forEach(el => {
          const text = el.textContent.toLowerCase();
          const match = text.includes(query);
          el.style.display = match ? '' : 'none';

          // Highlight matches
          if (match && query.length > 1) {
            highlightText(el, query);
          } else {
            removeHighlights(el);
          }
        });
      };

      input.addEventListener('input', debounce(doSearch, 150));
    });
  }

  function highlightText(element, query) {
    removeHighlights(element);
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.classList && node.parentElement.classList.contains('search-highlight')) continue;
      nodes.push(node);
    }

    nodes.forEach(node => {
      const text = node.textContent;
      const lower = text.toLowerCase();
      const idx = lower.indexOf(query);
      if (idx === -1) return;

      const span = document.createElement('span');
      span.className = 'search-highlight';
      span.textContent = text.substring(idx, idx + query.length);

      const before = document.createTextNode(text.substring(0, idx));
      const after = document.createTextNode(text.substring(idx + query.length));

      const parent = node.parentNode;
      parent.insertBefore(before, node);
      parent.insertBefore(span, node);
      parent.insertBefore(after, node);
      parent.removeChild(node);
    });
  }

  function removeHighlights(element) {
    element.querySelectorAll('.search-highlight').forEach(span => {
      const parent = span.parentNode;
      parent.insertBefore(document.createTextNode(span.textContent), span);
      parent.removeChild(span);
      parent.normalize();
    });
  }

  /* ============================================
     BAR CHART ANIMATIONS ON SCROLL
     ============================================ */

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

  /* ============================================
     GAUGE ANIMATIONS ON SCROLL
     ============================================ */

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

  /* ============================================
     FUNNEL ANIMATIONS WITH STEP GLOW
     ============================================ */

  function initFunnel() {
    const bars = document.querySelectorAll('.funnel-bar[data-width]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const w = bar.getAttribute('data-width');

          // Staggered activation with glow
          setTimeout(() => {
            bar.style.width = w + '%';
            bar.classList.add('glow-active');
            setTimeout(() => bar.classList.remove('glow-active'), 800);
          }, index * 150);

          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(b => observer.observe(b));
  }

  /* ============================================
     SCROLL-TO-TOP BUTTON
     ============================================ */

  function initScrollToTop() {
    const btn = document.querySelector('.scroll-to-top');
    if (!btn) return;

    const toggle = () => {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', debounce(toggle, 100));
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================
     LAZY LOADING IMAGES
     ============================================ */

  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('loading' in HTMLImageElement.prototype) return; // Native lazy loading supported

    // Fallback for browsers without native lazy loading
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.getAttribute('data-src');
          if (src) img.src = src;
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => observer.observe(img));
  }

  /* ============================================
     ACTIVE NAV LINK
     ============================================ */

  function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ============================================
     GLITCH EFFECT ON KEY HEADINGS
     ============================================ */

  function initGlitchEffect() {
    const headings = document.querySelectorAll('.glitch');
    headings.forEach(el => {
      if (!el.getAttribute('data-text')) {
        el.setAttribute('data-text', el.textContent);
      }

      // Random glitch every 8-15 seconds
      const scheduleGlitch = () => {
        const delay = 8000 + Math.random() * 7000;
        setTimeout(() => {
          el.classList.add('active');
          setTimeout(() => el.classList.remove('active'), 300);
          scheduleGlitch();
        }, delay);
      };
      scheduleGlitch();
    });
  }

  /* ============================================
     CONTENT CARD EXPAND
     ============================================ */

  function initExpandCards() {
    document.querySelectorAll('[data-expand]').forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('expanded');
        const expanded = card.classList.contains('expanded');
        card.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      });
    });
  }

  /* ============================================
     INITIALIZE ALL
     ============================================ */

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
    initScrollToTop();
    initLazyLoading();
    initActiveNav();
    initGlitchEffect();
    initExpandCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
