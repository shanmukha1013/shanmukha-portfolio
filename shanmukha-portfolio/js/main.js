/**
 * MSR Portfolio — Phase 1 iOS-Inspired Application Controller
 * Modular view switching, sliding pill indicators, typing animation, and EmailJS contact flow.
 */
document.addEventListener('DOMContentLoaded', () => {
  const VIEW_ORDER = ['hero', 'about', 'skills', 'projects', 'journey', 'contact'];
  const VIEW_ALIASES = { home: 'hero' };
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  initLoader();
  initTypingHeadline();
  initAppRouter();
  initContactForm();

  /**
   * Dismisses the boot loader briskly once initial DOM is ready.
   */
  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const delay = prefersReducedMotion.matches ? 100 : 550;
    window.setTimeout(() => {
      loader.classList.add('hidden');
    }, delay);
  }

  /**
   * Runs the hero typing headline effect while respecting reduced-motion settings.
   */
  function initTypingHeadline() {
    const typingEl = document.getElementById('typing-text');
    if (!typingEl) return;

    const phrases = [
      'Building Production AI Systems',
      'Designing ML Infrastructure',
      'Engineering Intelligent Products',
      'Creating AI-Powered Applications',
      'Building Software That Scales'
    ];

    if (prefersReducedMotion.matches) {
      typingEl.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];
      charIndex += isDeleting ? -1 : 1;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      let nextDelay = isDeleting ? 30 : 60;

      if (!isDeleting && charIndex === currentPhrase.length) {
        nextDelay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        nextDelay = 450;
      }

      window.setTimeout(tick, nextDelay);
    };

    window.setTimeout(tick, 700);
  }

  /**
   * Initializes the viewport-locked application view switcher and sliding indicators.
   */
  function initAppRouter() {
    const viewport = document.getElementById('app-viewport');
    if (!viewport) return;

    const viewElements = new Map();
    VIEW_ORDER.forEach((id) => {
      const el = viewport.querySelector(`.app-view[data-view="${id}"]`);
      if (el) viewElements.set(id, el);
    });

    const desktopNav = document.getElementById('desktop-nav');
    const desktopIndicator = document.getElementById('nav-pill-indicator');
    const mobileDock = document.getElementById('mobile-dock');
    const mobileIndicator = document.getElementById('mobile-dock-indicator');

    let currentView = normalizeViewId(window.location.hash.replace('#', '')) || 'hero';
    let transitionTimers = [];

    const clearTransitionClasses = (el) => {
      el.classList.remove(
        'is-entering-next',
        'is-entering-prev',
        'is-leaving-next',
        'is-leaving-prev'
      );
    };

    const clearPendingTimers = () => {
      transitionTimers.forEach((id) => window.clearTimeout(id));
      transitionTimers = [];
    };

    const positionIndicator = (navRoot, indicatorEl, activeSelector) => {
      if (!navRoot || !indicatorEl) return;
      if (navRoot.getClientRects().length === 0 || window.getComputedStyle(navRoot).display === 'none') {
        return;
      }

      const activeItem = navRoot.querySelector(activeSelector);
      if (!activeItem) return;

      const left = activeItem.offsetLeft;
      const width = activeItem.offsetWidth;
      if (width <= 0) return;

      indicatorEl.style.width = `${width}px`;
      indicatorEl.style.transform = `translate3d(${left}px, 0, 0)`;
      indicatorEl.classList.add('is-ready');
    };

    const syncNavigationUI = (viewId) => {
      const updateGroup = (root, itemSelector) => {
        if (!root) return;
        root.querySelectorAll(itemSelector).forEach((item) => {
          const isMatch = item.dataset.view === viewId;
          item.classList.toggle('is-active', isMatch);
          if (isMatch) {
            item.setAttribute('aria-current', 'page');
          } else {
            item.removeAttribute('aria-current');
          }
        });
      };

      updateGroup(desktopNav, '.app-nav-item');
      updateGroup(mobileDock, '.mobile-dock-item');

      window.requestAnimationFrame(() => {
        positionIndicator(desktopNav, desktopIndicator, '.app-nav-item.is-active');
        positionIndicator(mobileDock, mobileIndicator, '.mobile-dock-item.is-active');
      });
    };

    const switchView = (rawTarget, { updateHash = true, animate = true } = {}) => {
      const targetId = normalizeViewId(rawTarget);
      if (!targetId || !viewElements.has(targetId)) return;

      const nextEl = viewElements.get(targetId);

      // Tapping the already-active tab smoothly scrolls its internal container back to top (iOS pattern)
      if (targetId === currentView && animate) {
        const scrollArea = nextEl.querySelector('.app-view-scroll');
        if (scrollArea && scrollArea.scrollTop > 0) {
          scrollArea.scrollTo({
            top: 0,
            behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
          });
        }
        return;
      }

      const prevId = currentView;
      const prevEl = viewElements.get(prevId);
      const prevIndex = VIEW_ORDER.indexOf(prevId);
      const nextIndex = VIEW_ORDER.indexOf(targetId);
      const direction = nextIndex >= prevIndex ? 'next' : 'prev';

      clearPendingTimers();
      viewElements.forEach((el) => clearTransitionClasses(el));

      // Reset incoming view scroll position before revealing
      const nextScroll = nextEl.querySelector('.app-view-scroll');
      if (nextScroll) nextScroll.scrollTop = 0;

      currentView = targetId;
      syncNavigationUI(targetId);

      if (updateHash) {
        const nextHash = `#${targetId}`;
        if (window.location.hash !== nextHash) {
          history.pushState({ view: targetId }, '', nextHash);
        }
      }

      if (!animate || prefersReducedMotion.matches || !prevEl || prevEl === nextEl) {
        viewElements.forEach((el, id) => {
          const active = id === targetId;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        return;
      }

      // Ensure only prev and next are visible during transition
      viewElements.forEach((el, id) => {
        if (id !== prevId && id !== targetId) {
          el.classList.remove('is-active');
          el.setAttribute('aria-hidden', 'true');
        }
      });

      prevEl.classList.remove('is-active');
      prevEl.setAttribute('aria-hidden', 'true');
      prevEl.classList.add(`is-leaving-${direction}`);

      nextEl.classList.add('is-active', `is-entering-${direction}`);
      nextEl.setAttribute('aria-hidden', 'false');

      transitionTimers.push(
        window.setTimeout(() => {
          prevEl.classList.remove(`is-leaving-${direction}`);
        }, 280),
        window.setTimeout(() => {
          nextEl.classList.remove(`is-entering-${direction}`);
        }, 440)
      );
    };

    // Initial render without entrance transition flicker
    switchView(currentView, { updateHash: false, animate: false });

    // Delegate clicks on all navigation triggers
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-view], [data-view-target]');
      if (!trigger) return;

      const target = trigger.dataset.view || trigger.dataset.viewTarget;
      if (!target) return;

      event.preventDefault();
      switchView(target, { updateHash: true, animate: true });
    });

    // Browser Back / Forward support
    window.addEventListener('hashchange', () => {
      const hashTarget = normalizeViewId(window.location.hash.replace('#', '')) || 'hero';
      switchView(hashTarget, { updateHash: false, animate: true });
    });

    // Keyboard navigation between views (ArrowLeft / ArrowRight)
    document.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target.isContentEditable) {
        return;
      }

      const idx = VIEW_ORDER.indexOf(currentView);
      const nextIdx = event.key === 'ArrowRight'
        ? Math.min(VIEW_ORDER.length - 1, idx + 1)
        : Math.max(0, idx - 1);

      if (nextIdx !== idx) {
        event.preventDefault();
        switchView(VIEW_ORDER[nextIdx], { updateHash: true, animate: true });
      }
    });

    // Keep sliding pill indicators aligned on resize, breakpoint shifts, & font load
    const resyncIndicators = () => {
      positionIndicator(desktopNav, desktopIndicator, '.app-nav-item.is-active');
      positionIndicator(mobileDock, mobileIndicator, '.mobile-dock-item.is-active');
    };

    window.addEventListener('resize', resyncIndicators, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      const navObserver = new ResizeObserver(resyncIndicators);
      if (desktopNav) navObserver.observe(desktopNav);
      if (mobileDock) navObserver.observe(mobileDock);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(resyncIndicators);
    }

    function normalizeViewId(raw) {
      if (!raw) return null;
      const cleaned = raw.toLowerCase().trim();
      const resolved = VIEW_ALIASES[cleaned] || cleaned;
      return VIEW_ORDER.includes(resolved) ? resolved : null;
    }
  }

  /**
   * Preserves existing EmailJS contact form submission and success state behavior.
   */
  function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    if (!contactForm) return;

    const SERVICE_ID = 'service_psr9uf4';
    const TEMPLATE_ID = 'template_m6msppf';
    const PUBLIC_KEY = 'T63nYj8AlpCx_ivmJ';

    function setFormLoading(isLoading) {
      const btn = contactForm.querySelector('button[type="submit"]');
      if (!btn) return;

      if (isLoading) {
        btn.disabled = true;
        if (!btn.dataset.originalText) {
          btn.dataset.originalText = btn.innerHTML;
        }
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      } else {
        btn.disabled = false;
        if (btn.dataset.originalText) {
          btn.innerHTML = btn.dataset.originalText;
          btn.dataset.originalText = '';
        }
      }
    }

    function showMessage(text, type) {
      if (!formMessage) return;
      formMessage.textContent = text;
      formMessage.className =
        'form-message' +
        (type === 'success' ? ' success' : type === 'error' ? ' error' : '');
    }

    async function initEmailJS() {
      if (!window.emailjs) {
        console.error('[EmailJS] window.emailjs not found');
        return false;
      }

      try {
        window.emailjs.init(PUBLIC_KEY);
        return true;
      } catch (err) {
        console.error('[EmailJS] init error:', err);
        return false;
      }
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value?.trim() || '';
      const email = document.getElementById('email')?.value?.trim() || '';
      const subject = document.getElementById('subject')?.value?.trim() || '';
      const message = document.getElementById('message')?.value?.trim() || '';

      if (!name || !email || !subject || !message) {
        showMessage('Please fill out all fields.', 'error');
        return;
      }

      const ready = await initEmailJS();
      if (!ready) {
        showMessage('Failed to send message. Please try again.', 'error');
        return;
      }

      setFormLoading(true);
      showMessage('', '');

      try {
        await window.emailjs.send(SERVICE_ID, TEMPLATE_ID, {
          from_name: name,
          from_email: email,
          subject: subject,
          message: message
        });

        contactForm.reset();

        const successCard = document.getElementById('success-card');
        if (successCard) {
          contactForm.style.transition = 'opacity 0.4s ease';
          contactForm.style.opacity = '0';
          window.setTimeout(() => {
            contactForm.style.display = 'none';
            successCard.style.display = 'flex';
            void successCard.offsetWidth;
            successCard.style.opacity = '1';
          }, 400);
        } else {
          showMessage('Message sent successfully. I will get back to you soon.', 'success');
          window.setTimeout(() => {
            showMessage('', '');
          }, 5000);
        }
      } catch (err) {
        console.error('[EmailJS] send error:', err);
        showMessage('Failed to send message. Please try again.', 'error');
      } finally {
        setFormLoading(false);
      }
    });
  }
});
