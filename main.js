/* ==========================================================================
   TRANSITOUR CARGO — main.js
   i18n switching, nav behavior, scroll reveals, counters.
   ========================================================================== */

(function () {
  const SUPPORTED_LANGS = ['ro', 'es', 'en'];
  const DEFAULT_LANG = 'ro';

  function getStoredLang() {
    try {
      const stored = localStorage.getItem('transitour_lang');
      if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
    } catch (e) { /* localStorage unavailable */ }
    const nav = (navigator.language || '').slice(0, 2).toLowerCase();
    if (SUPPORTED_LANGS.includes(nav)) return nav;
    return DEFAULT_LANG;
  }

  function setStoredLang(lang) {
    try { localStorage.setItem('transitour_lang', lang); } catch (e) { /* ignore */ }
  }

  function applyTranslations(lang) {
    const dict = (window.TRANSLATIONS && window.TRANSLATIONS[lang]) || {};
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('.lang-switch button').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  function initLangSwitch() {
    const lang = getStoredLang();
    applyTranslations(lang);

    document.querySelectorAll('.lang-switch button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const newLang = btn.getAttribute('data-lang');
        setStoredLang(newLang);
        applyTranslations(newLang);
      });
    });
  }

  function initNav() {
    const toggle = document.querySelector('.nav-toggle');
    const panel = document.querySelector('.nav-mobile-panel');
    if (toggle && panel) {
      toggle.addEventListener('click', () => {
        panel.classList.toggle('open');
      });
      panel.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => panel.classList.remove('open'));
      });
    }

    // mark active nav link based on current page
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .nav-mobile-panel a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  function initReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || items.length === 0) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => observer.observe(el));
  }

  function initRouteDraw() {
    document.querySelectorAll('.route-path').forEach((path) => {
      path.classList.add('drawing');
    });
  }

  function initCounters() {
    const nodes = document.querySelectorAll('[data-count]');
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.getAttribute('data-count'));
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1400;
          const start = performance.now();
          function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(target * eased);
            el.textContent = val.toLocaleString('en-US') + suffix;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    nodes.forEach((el) => observer.observe(el));
  }

  function initNavShrink() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      nav.style.borderBottomColor = window.scrollY > 12 ? 'var(--panel-border)' : 'transparent';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLangSwitch();
    initNav();
    initReveals();
    initRouteDraw();
    initCounters();
    initNavShrink();
  });
})();
