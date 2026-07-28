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

  function splitLineWords(line, lineIdx) {
    const text = line.textContent;
    line.textContent = '';
    text.split(' ').filter(Boolean).forEach((word, i) => {
      const span = document.createElement('span');
      span.textContent = word + '\u00A0';
      span.style.animationDelay = `${0.15 + lineIdx * 0.12 + i * 0.06}s`;
      line.appendChild(span);
    });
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

    document.querySelectorAll('.word-line').forEach((line, idx) => splitLineWords(line, idx));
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

  function initCursorGlow() {
    if (window.matchMedia('(hover: none)').matches) return;
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    let raf = null;
    window.addEventListener('mousemove', (e) => {
      glow.classList.add('active');
      if (raf) return;
      raf = requestAnimationFrame(() => {
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        raf = null;
      });
    });
    window.addEventListener('mouseleave', () => glow.classList.remove('active'));
  }

  function initPanelTilt() {
    const panel = document.querySelector('.hero-panel');
    if (!panel || window.matchMedia('(hover: none)').matches) return;
    panel.addEventListener('mousemove', (e) => {
      const rect = panel.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      panel.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateZ(0)`;
    });
    panel.addEventListener('mouseleave', () => {
      panel.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  function initCardSpotlight() {
    if (window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLangSwitch();
    initNav();
    initReveals();
    initRouteDraw();
    initCounters();
    initNavShrink();
    initCursorGlow();
    initPanelTilt();
    initCardSpotlight();
  });
})();
