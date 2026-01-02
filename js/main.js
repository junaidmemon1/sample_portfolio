/**
 * main.js
 * Entry point — initializes miscellaneous site-wide features:
 *   - Lazy-loaded images with fade-in
 *   - External link safety attributes
 *   - Keyboard accessibility improvements
 *   - Active nav link on load from URL hash
 *   - Performance: defer non-critical work with IdleCallback
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    // ── 1. Ensure all external links open safely ────────────
    document.querySelectorAll('a[href^="http"]').forEach(function (link) {
      // Don't override links that already set target
      if (!link.hasAttribute('target')) {
        link.setAttribute('target', '_blank');
      }
      // Always add rel for security (prevent tab-napping)
      const rel = link.getAttribute('rel') || '';
      if (!rel.includes('noopener')) {
        link.setAttribute('rel', (rel + ' noopener noreferrer').trim());
      }
    });

    // ── 2. Keyboard: Tab trap for mobile menu ───────────────
    // (Trap focus inside mobile menu when open)
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
      mobileMenu.addEventListener('keydown', function (e) {
        if (!mobileMenu.classList.contains('open')) return;
        const focusable = mobileMenu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last  = focusable[focusable.length - 1];

        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      });
    }

    // ── 3. Skip to main content link (accessibility) ────────
    // Dynamically inject a skip link as the very first focusable element
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = [
      'position:fixed',
      'top:-100px',
      'left:16px',
      'z-index:99999',
      'background:var(--accent)',
      'color:#fff',
      'padding:8px 16px',
      'border-radius:0 0 8px 8px',
      'font-size:14px',
      'font-weight:500',
      'text-decoration:none',
      'transition:top 0.2s ease',
      'outline:none'
    ].join(';');

    skipLink.addEventListener('focus', function () {
      skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', function () {
      skipLink.style.top = '-100px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // ── 4. Handle URL hash on load ──────────────────────────
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(function () {
          const top = target.getBoundingClientRect().top + window.scrollY - 64;
          window.scrollTo({ top, behavior: 'smooth' });
        }, 400);
      }
    }

    // ── 5. Defer non-critical work ──────────────────────────
    function nonCriticalInit() {
      // Add tabindex to project mockups so keyboard users can "view" them
      document.querySelectorAll('.project-mockup').forEach(function (mockup, i) {
        mockup.setAttribute('tabindex', '0');
        mockup.setAttribute('role', 'img');
        // aria-label is already on the parent article
      });

      // Warn if localStorage is unavailable (private mode)
      try {
        localStorage.getItem('test');
      } catch (e) {
        console.info('[portfolio] localStorage unavailable — theme preference will not persist.');
      }

      // Log portfolio info for curious developers 🙂
      console.log(
        '%c Alex Rivera Portfolio ',
        'background:#6C63FF;color:#fff;font-size:14px;font-weight:700;padding:6px 12px;border-radius:4px;'
      );
      console.log(
        '%c Built with vanilla HTML/CSS/JS — no frameworks, no build tools.\n View the source: github.com/alexrivera/portfolio',
        'color:#8A8FA8;font-size:12px;'
      );
    }

    // Use requestIdleCallback if available, else setTimeout
    if ('requestIdleCallback' in window) {
      requestIdleCallback(nonCriticalInit, { timeout: 2000 });
    } else {
      setTimeout(nonCriticalInit, 1000);
    }

  }); // end DOMContentLoaded

})();
