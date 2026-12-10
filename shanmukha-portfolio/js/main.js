/**
 * MSR Portfolio — Liquid Glass Application Controller
 * Spring view routing, liquid segmented indicators, FLIP filters,
 * iOS sheet modals, pointer-driven glass physics, ambient water, and EmailJS.
 */
document.addEventListener('DOMContentLoaded', () => {
  const VIEW_ORDER = ['hero', 'about', 'skills', 'projects', 'journey', 'contact'];
  const VIEW_ALIASES = { home: 'hero' };
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const PROJECT_DETAILS = {
    forreal: {
      title: 'ForReal',
      subtitle: 'Social Debate & Discussion Platform',
      category: 'Full-Stack Development',
      tagline: 'Structured real-time debates',
      description:
        'A social debate platform built to enable users to create discussions around real-world topics, present opposing viewpoints, and participate in structured debates.',
      problem:
        'Traditional social feeds encourage noise and superficial scrolling instead of structured, evidence-backed conversations around opposing viewpoints.',
      built:
        'Built and launched a real-time social debate platform supporting 50+ live users with customizable debate sides, live voting, threaded discussions, and Socket.IO notifications.',
      highlights: [
        '50+ live users participating in structured topic debates.',
        'Customizable debate sides with live voting and stance tracking.',
        'Evidence-backed arguments and threaded nested discussions.',
        'Real-time messaging and notifications powered by Socket.IO and JWT auth.'
      ],
      tech: ['JavaScript', 'React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
      liveUrl: 'https://for-real-eight.vercel.app/',
      liveLabel: 'View Live',
      githubUrl: 'https://github.com/shanmukha1013/ForReal',
      note: ''
    },
    sidekick: {
      title: 'Sidekick',
      subtitle: 'Two-Sided Part-Time Job Marketplace',
      category: 'Full-Stack / Marketplace',
      tagline: 'Unified seeker & employer workflows',
      description:
        'A marketplace connecting job seekers and employers through a unified platform for discovering opportunities, publishing paid tasks, and managing the hiring lifecycle.',
      problem:
        'Local part-time work and short-term hiring often rely on fragmented boards with no structured application tracking or location-aware discovery.',
      built:
        'Engineered a two-sided marketplace with unified seeker and employer accounts, geospatial map discovery, skill-based recommendations, and application-scoped messaging.',
      highlights: [
        'Unified seeker and employer accounts within a structured hiring lifecycle.',
        'Location-based job discovery using interactive Leaflet maps, OpenStreetMap, and geospatial search.',
        'Skill-based job recommendations, application tracking, and employer hiring pipelines.',
        'Application-scoped messaging backed by Next.js, TypeScript, and Python FastAPI.'
      ],
      tech: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'MongoDB', 'JWT', 'Leaflet', 'OpenStreetMap'],
      liveUrl: 'https://sidekick-sand-eight.vercel.app/',
      liveLabel: 'View Live',
      githubUrl: 'https://github.com/shanmukha1013/sidekick',
      note: ''
    },
    'wisein-rag': {
      title: 'WiseIN RAG Chatbot',
      subtitle: 'AI-Powered RAG Customer Support Chatbot',
      category: 'Applied AI / Hybrid RAG',
      tagline: '80-topic KB · 3,716 indexed chunks',
      description:
        'An AI-powered customer support system developed using a structured 80-topic WiseIN knowledge base and hybrid retrieval architecture.',
      problem:
        'Users needed fast, accurate, source-grounded answers about WiseIN features and workflows without waiting on manual support triage.',
      built:
        'Engineered a hybrid retrieval pipeline (local ONNX embeddings + BM25 + Reciprocal Rank Fusion), streaming Groq LLM responses with automatic model failover, and a JWT-protected admin console.',
      highlights: [
        '80-topic WiseIN knowledge base with 3,716 indexed chunks.',
        'Hybrid retrieval combining local ONNX embeddings, BM25 keyword search, and Reciprocal Rank Fusion (RRF).',
        'Streaming Groq LLM integration with automatic model failover, conversation history, and source references.',
        'JWT-protected admin console for analytics, transcript review, support-ticket tracking, and live KB publishing.'
      ],
      tech: ['Python', 'FastAPI', 'Groq API', 'RAG', 'ONNX Runtime', 'BM25', 'NumPy', 'SQLAlchemy', 'PostgreSQL', 'JavaScript'],
      liveUrl: 'https://wisein-ai-chatbot.vercel.app/',
      liveLabel: 'View Live',
      githubUrl: 'https://github.com/shanmukha1013/wisein-ai-chatbot',
      note: ''
    },
    'wisein-eas': {
      title: 'WiseIN Email Automation System',
      subtitle: 'Bulk Email Automation & Campaign Management System (EAS)',
      category: 'Full-Stack / Backend Infrastructure',
      tagline: '~5.6s benchmark for 5,000 recipients',
      description:
        'A backend-driven email automation platform designed to support recipient segmentation, personalized campaigns, scheduling, and reliable email dispatch.',
      problem:
        'Bulk outreach needed dependable queuing, duplicate prevention, quota awareness, and unsubscribe handling rather than brittle one-off scripts.',
      built:
        'Built a PostgreSQL-backed job queue with crash recovery and exponential retries alongside an admin Campaign Studio with CSV import, segmentation, live previews, and Brevo webhook analytics.',
      highlights: [
        'PostgreSQL-backed job queue with recipient validation, duplicate prevention, quota-aware dispatch, exponential retries, and crash recovery.',
        'Benchmarked campaign processing at 5,000 recipients in approximately 5.6 seconds.',
        'Admin Campaign Studio supporting CSV imports, recipient segmentation, personalized composition, live previews, and scheduling.',
        'Delivery analytics with Brevo webhooks and automated unsubscribe/suppression handling.'
      ],
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Brevo API', 'Jinja2', 'Docker', 'JavaScript', 'HTML', 'CSS', 'Pytest'],
      liveUrl: 'https://wisein-email-automation.onrender.com',
      liveLabel: 'View Live',
      githubUrl: 'https://github.com/marellashanmukhareddy/wisein-email-automation',
      note: ''
    },
    flexy: {
      title: 'Flexy',
      subtitle: 'Every collectible has a story. Every collector deserves a marketplace.',
      category: 'Full-Stack / Marketplace / Auction Platform',
      tagline: 'Collectibles marketplace & live bids',
      description:
        'Flexy is a modern collectibles marketplace designed to bring buyers, sellers and collectors together through a unified digital platform where users discover collectibles, list items, manage profiles and interact in real time.',
      problem:
        'Collectors often rely on scattered forums or generic classifieds that lack dedicated item showcase workflows and real-time auction communication.',
      built:
        'Developed a multi-page frontend in HTML, CSS, and Vanilla JavaScript paired with a Node.js / Express 5 backend, Socket.IO real-time bids and messaging, MongoDB/Mongoose persistence, and Argon2id + JWT/HttpOnly cookie authentication.',
      highlights: [
        'Collectibles marketplace with image item listings, buy/sell workflows, and user profiles.',
        'Live bidding, auction interactions, and direct messaging over Socket.IO.',
        'Argon2id password hashing with JWT access tokens and HttpOnly refresh-token cookies.',
        'Deployed across Vercel (static frontend) and Render (API and Socket.IO server).'
      ],
      tech: ['HTML', 'CSS', 'Vanilla JavaScript', 'Socket.IO Client', 'Node.js', 'Express 5', 'Socket.IO', 'MongoDB', 'Mongoose', 'Argon2id', 'JWT', 'HttpOnly Cookies', 'Vercel', 'Render'],
      liveUrl: 'https://flexy-peach.vercel.app/',
      liveLabel: 'View Live',
      githubUrl: 'https://github.com/shanmukha1013/Flexy',
      note: ''
    },
    startpunch: {
      title: 'StartPunch',
      subtitle: 'Build the right startup. Not just a startup.',
      category: 'Applied AI / Startup Intelligence / SaaS',
      tagline: 'Ideas deserve evidence',
      description:
        'StartPunch is an AI-powered startup intelligence and validation platform built for founders, entrepreneurs and people exploring new business ideas. Users describe an idea, answer structured follow-up questions and receive an evidence-grounded validation report.',
      problem:
        'Early-stage founders often spend months building before testing market assumptions, checking real launch/shutdown evidence, or mapping competitors.',
      built:
        'Engineered a Vanilla JS ES Modules frontend and FastAPI + SQLAlchemy Core backend integrating Google Gemini API, BM25 + semantic embeddings hybrid retrieval, scikit-learn classification, a 13-dimension rubric, 35-section cited reports, and a founder workspace.',
      highlights: [
        'Structured idea intake with adaptive follow-up questions and sector/business-model classification.',
        'Hybrid retrieval (BM25 + semantic embeddings + Reciprocal Rank Fusion) grounded in product launches and shutdowns.',
        'Transparent 13-dimension evaluation rubric, 35-section cited reports, SWOT analysis, and risk/opportunity assessment.',
        'Founder workspace with validation experiment tracking, competitor watchlists, founder communities, and report exports.'
      ],
      tech: ['HTML', 'CSS', 'Vanilla JavaScript', 'ES Modules', 'Python', 'FastAPI', 'SQLAlchemy Core', 'SQLite', 'PostgreSQL', 'Google Gemini API', 'BM25', 'Semantic Embeddings', 'Reciprocal Rank Fusion', 'scikit-learn', 'NumPy', 'Vercel'],
      liveUrl: 'https://start-punch.vercel.app/',
      liveLabel: 'View Live',
      githubUrl: 'https://github.com/shanmukha1013/StartPunch',
      note: 'Note: The 13-dimension score is a structured evaluation rubric, not a guaranteed prediction of startup success. Market sizes and costs are estimates, not verified facts.'
    },
    smokex: {
      title: 'SMOKE X',
      subtitle: 'Turning Ideas Into Products.',
      category: 'Personal Technology Ecosystem / Freelance Development',
      tagline: 'Personal technology ecosystem',
      description:
        'SMOKE X is my personal technology ecosystem — a central platform bringing together my digital products, engineering work, experiments and independent development services from idea through deployment.',
      problem:
        'Needed a cohesive home to unify independent product experiments, full-stack & Applied AI engineering showcases, and direct project inquiries.',
      built:
        'Designed and engineered an interactive Next.js 16 + React 19 + TypeScript platform styled with Tailwind CSS v4, enhanced with Three.js and GSAP motion, and connected to Resend for project inquiries where configured.',
      highlights: [
        'Personal technology ecosystem uniting products, engineering case work, and experiments.',
        'Highlights capabilities across full-stack apps, applied AI, RAG chatbots, APIs, and workflow automation.',
        'Interactive 3D/motion presentation using Three.js and GSAP.',
        'Honest inquiry workflow powered by Resend when configured (offering email fallback otherwise).'
      ],
      tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Three.js', 'GSAP', 'Resend'],
      liveUrl: 'https://smoke-x.vercel.app/',
      liveLabel: 'Explore SMOKE X',
      githubUrl: 'https://github.com/shanmukha1013/SmokeX',
      note: 'SMOKE X is my personal technology ecosystem and showcases my independent software development services.'
    },
    primeh2o: {
      title: 'PRIME H2O',
      subtitle: 'Pure by Nature. Healthy for Life.',
      category: 'Freelance Development / Business Website / E-Commerce',
      tagline: 'Client digital ordering platform',
      description:
        'PRIME H2O is a business website and digital ordering platform developed as a freelance project for a packaged drinking water brand, connecting customer bottle orders and custom-label requests with an administrative management dashboard.',
      problem:
        'The packaged drinking water business needed a digital storefront for mixed-size bottle ordering, custom-label requests, instant order confirmations, and an owner dashboard.',
      built:
        'Delivered a React 18 + TypeScript + Vite 6 storefront and admin dashboard connected to a Node.js + Express 5 + PostgreSQL API with JWT/session admin auth, Brevo email, and Meta WhatsApp Business Cloud API confirmations.',
      highlights: [
        'Product showcase for 250 ml, 500 ml, and 1000 ml bottles with mixed-size online ordering and delivery address collection.',
        'Custom-label bottle studio and customer inquiry form.',
        'Automated order confirmations via Meta WhatsApp Business Cloud API and Brevo Email.',
        'Admin dashboard for order confirmation, status updates, and product pricing management.'
      ],
      tech: ['React 18', 'TypeScript', 'Vite 6', 'Tailwind CSS 3', 'Framer Motion', 'Lucide React', 'Node.js', 'Express 5', 'PostgreSQL', 'pg', 'JWT', 'Brevo Email', 'WhatsApp Business Cloud API', 'Vercel', 'Render'],
      liveUrl: 'https://primeh2o.vercel.app/',
      liveLabel: 'Visit Live Website',
      githubUrl: 'https://github.com/shanmukha1013/PrimeH2O',
      note: 'Developed as an independent freelance/client project for a packaged drinking water brand.'
    }
  };

  /* ======================================================================
     MOTION ENGINE — shared helpers
     ====================================================================== */
  const reduceMotion = () => prefersReducedMotion.matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const SUPPORTS_LINEAR = window.CSS && CSS.supports && CSS.supports('transition-timing-function', 'linear(0, 1)');
  const SPRING_EASE = SUPPORTS_LINEAR
    ? 'linear(0.0002, 0.0162, 0.053, 0.1, 0.1604, 0.2268, 0.296, 0.3602, 0.4284, 0.4938, 0.5556, 0.6087, 0.6619, 0.7101, 0.7536, 0.7923, 0.8241, 0.8544, 0.8808, 0.9035, 0.9216, 0.9383, 0.9524, 0.9642, 0.9739, 0.9812, 0.9877, 0.9929, 0.9969, 0.9999, 1.0022, 1.004, 1.0052, 1.0059, 1.0063, 1.0065, 1.0065, 1.0063, 1.006, 1.0056, 1.0052, 1.0048, 1.0044, 1.0039, 1.0035, 1.0031, 1.0027, 1.0023, 1)'
    : 'cubic-bezier(0.22, 1, 0.36, 1)';
  const BOUNCY_EASE = SUPPORTS_LINEAR
    ? 'linear(0.0002, 0.0308, 0.1082, 0.2098, 0.3353, 0.46, 0.5907, 0.7061, 0.8158, 0.9045, 0.9818, 1.0386, 1.0827, 1.1102, 1.1261, 1.1321, 1.1297, 1.1207, 1.108, 1.0918, 1.0754, 1.058, 1.0425, 1.0275, 1.0153, 1.0051, 0.9966, 0.9905, 0.9862, 0.9837, 0.9826, 0.9827, 0.9837, 0.9853, 0.9873, 0.9895, 0.9918, 0.9939, 0.9958, 0.9976, 0.999, 1.0002, 1.0011, 1.0017, 1.0021, 1.0023, 1.0023, 1.0022, 1)'
    : 'cubic-bezier(0.34, 1.56, 0.64, 1)';

  /**
   * Liquid droplet indicator: stretches to cover both the old and the new
   * segment, then springs into place — like the iOS 26 tab bar.
   */
  function liquidMove(indicator, left, width, instant) {
    if (!indicator || !(width > 0)) return;
    const prevLeft = parseFloat(indicator.dataset.left);
    const prevWidth = parseFloat(indicator.dataset.width);
    indicator.dataset.left = String(left);
    indicator.dataset.width = String(width);
    window.clearTimeout(indicator._stretchTimer);

    const apply = (l, w) => {
      indicator.style.width = `${w}px`;
      indicator.style.transform = `translate3d(${l}px, 0, 0)`;
    };

    if (instant || reduceMotion() || !indicator.classList.contains('is-ready') || Number.isNaN(prevLeft)) {
      indicator.classList.remove('is-stretching');
      indicator.style.transition = 'none';
      apply(left, width);
      void indicator.offsetWidth;
      indicator.style.transition = '';
      indicator.classList.add('is-ready');
      return;
    }

    if (Math.abs(prevLeft - left) < 1 && Math.abs(prevWidth - width) < 1) {
      apply(left, width);
      return;
    }

    const unionLeft = Math.min(prevLeft, left);
    const unionRight = Math.max(prevLeft + prevWidth, left + width);
    indicator.classList.add('is-stretching');
    apply(unionLeft, unionRight - unionLeft);
    indicator._stretchTimer = window.setTimeout(() => {
      indicator.classList.remove('is-stretching');
      apply(left, width);
    }, 150);
  }

  function placeIndicator(root, indicator, activeSelector, instant) {
    if (!root || !indicator) return;
    if (root.getClientRects().length === 0) return;
    const active = root.querySelector(activeSelector);
    if (!active || active.offsetWidth <= 0) return;
    liquidMove(indicator, active.offsetLeft, active.offsetWidth, instant);
  }

  /** FLIP-animated filtering for grids. */
  function flipFilter(items, shouldShow, hiddenClass, state) {
    const list = Array.from(items);
    if (state.pending) {
      window.clearTimeout(state.pending.timer);
      state.pending.finish();
      state.pending = null;
    }
    list.forEach((el) => el.getAnimations().forEach((a) => { if (a.id === 'flip') a.cancel(); }));

    const applyFinal = () => list.forEach((el) => el.classList.toggle(hiddenClass, !shouldShow(el)));

    if (reduceMotion() || typeof list[0]?.animate !== 'function') {
      applyFinal();
      return;
    }

    const leaving = list.filter((el) => !el.classList.contains(hiddenClass) && !shouldShow(el));

    const phaseTwo = () => {
      const first = new Map();
      list.forEach((el) => {
        if (!el.classList.contains(hiddenClass) && shouldShow(el)) first.set(el, el.getBoundingClientRect());
      });
      const entering = list.filter((el) => el.classList.contains(hiddenClass) && shouldShow(el));
      applyFinal();

      first.forEach((rect, el) => {
        const last = el.getBoundingClientRect();
        const dx = rect.left - last.left;
        const dy = rect.top - last.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        const a = el.animate(
          [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
          { duration: 700, easing: SPRING_EASE }
        );
        a.id = 'flip';
      });

      entering.forEach((el, i) => {
        el.classList.add('in');
        const a = el.animate(
          [
            { opacity: 0, transform: 'translateY(18px) scale(0.94)' },
            { opacity: 1, transform: 'none' }
          ],
          { duration: 750, delay: 60 + i * 55, easing: SPRING_EASE, fill: 'backwards' }
        );
        a.id = 'flip';
      });
    };

    if (!leaving.length) {
      phaseTwo();
      return;
    }

    leaving.forEach((el) => {
      const a = el.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.92)' }],
        { duration: 180, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }
      );
      a.id = 'flip';
    });

    const finish = () => {
      leaving.forEach((el) => el.getAnimations().forEach((a) => { if (a.id === 'flip') a.cancel(); }));
      phaseTwo();
    };
    state.pending = { finish, timer: window.setTimeout(() => { state.pending = null; finish(); }, 170) };
  }

  /** Converts a filter bar into an iOS segmented control with a liquid indicator. */
  function makeSegmented(bar, buttonSelector) {
    if (!bar) return null;
    const indicator = document.createElement('span');
    indicator.className = 'seg-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    bar.insertBefore(indicator, bar.firstChild);
    const sync = (instant) => placeIndicator(bar, indicator, `${buttonSelector}.is-active`, instant);
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => sync(true)).observe(bar);
    window.addEventListener('resize', () => sync(true), { passive: true });
    return sync;
  }

  /* ======================================================================
     REVEAL CHOREOGRAPHY
     ====================================================================== */
  const REVEAL_MAP = {
    hero: ['.hero-intro-row', '.hero-title', '.hero-typing-container', '.hero-bio-card', '.hero-cta', '.hero-visual-column'],
    about: ['.view-header', '.about-subnav', '.about-stage'],
    skills: ['.view-header', '.skills-filter-bar', '.skill-glass-panel'],
    projects: ['.view-header', '.projects-filter-bar', '.project-gallery-card'],
    journey: ['.view-header', '.journey-track-heading', '.journey-experience-card', '.glass-timeline-item'],
    contact: ['.view-header', '.contact-glass-row', '.contact-form-column', '.footer-v4']
  };

  const revealObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        visible.forEach((el, i) => {
          el.style.setProperty('--rv-delay', `${Math.min(i, 9) * 65}ms`);
          el.classList.add('in');
          revealObserver.unobserve(el);
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -3% 0px' })
    : null;

  function prepareReveal() {
    Object.entries(REVEAL_MAP).forEach(([id, selectors]) => {
      const view = document.querySelector(`.app-view[data-view="${id}"]`);
      if (!view) return;
      const items = Array.from(view.querySelectorAll(selectors.join(',')));
      items.forEach((el) => el.classList.add('rv'));
      view._rvItems = items;
    });

    document.querySelectorAll('.hero-typing-container').forEach((el) => el.classList.add('rv-fade'));

    document.querySelectorAll('.skill-glass-panel').forEach((panel) => {
      panel.querySelectorAll('.skill-chip').forEach((chip, i) => chip.style.setProperty('--ci', i));
    });
  }

  function revealView(view) {
    if (!view || !view._rvItems) return;
    if (!revealObserver || reduceMotion()) {
      view._rvItems.forEach((el) => el.classList.add('in'));
      return;
    }
    view._rvItems.forEach((el) => {
      el.classList.remove('in');
      revealObserver.unobserve(el);
      revealObserver.observe(el);
    });
  }

  function animateIndicatorsInstant() {
    document.querySelectorAll('.nav-pill-indicator, .mobile-dock-indicator, .about-pill-indicator, .seg-indicator')
      .forEach((ind) => ind.classList.remove('is-stretching'));
  }

  /* ======================================================================
     LOADER — app launch
     ====================================================================== */
  function initLoader(onDone) {
    const loader = document.getElementById('loader');
    const body = document.body;
    const started = performance.now();

    const finish = () => {
      if (loader) loader.classList.add('hidden');
      if (body.classList.contains('is-launching')) {
        body.classList.remove('is-launching');
        body.classList.add('is-launched');
      }
      onDone();
      if (loader) window.setTimeout(() => loader.remove(), 1000);
    };

    if (!loader) {
      finish();
      return;
    }

    const minDuration = reduceMotion() ? 60 : 1150;
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => window.setTimeout(r, 1600))]).then(() => {
      window.setTimeout(finish, Math.max(0, minDuration - (performance.now() - started)));
    });
  }

  function initTypingHeadline() {
    const typingEl = document.getElementById('typing-text');
    if (!typingEl) return;

    const phrases = [
      'Building Full-Stack Applications',
      'Developing Applied AI Solutions',
      'Engineering Intelligent Software',
      'Turning Ideas Into Products'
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

      let nextDelay = isDeleting ? 28 : 46 + Math.random() * 38;

      if (!isDeleting && charIndex === currentPhrase.length) {
        nextDelay = 2100;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        nextDelay = 420;
      }

      window.setTimeout(tick, nextDelay);
    };

    window.setTimeout(tick, 1500);
  }

  /* ======================================================================
     APP ROUTER — spring view transitions
     ====================================================================== */
  function initAppRouter() {
    const viewport = document.getElementById('app-viewport');
    const noop = { onViewChange: () => {}, current: () => null, revealCurrent: () => {} };
    if (!viewport) return noop;

    const viewElements = new Map();
    VIEW_ORDER.forEach((id) => {
      const el = viewport.querySelector(`.app-view[data-view="${id}"]`);
      if (el) viewElements.set(id, el);
    });

    const desktopNav = document.getElementById('desktop-nav');
    const desktopIndicator = document.getElementById('nav-pill-indicator');
    const mobileDock = document.getElementById('mobile-dock');
    const mobileIndicator = document.getElementById('mobile-dock-indicator');
    const viewChangeListeners = [];

    let currentView = normalizeViewId(window.location.hash.replace('#', '')) || 'hero';
    let transitionTimers = [];
    let launched = false;

    const clearTransitionClasses = (el) => {
      el.classList.remove('is-entering-next', 'is-entering-prev', 'is-leaving-next', 'is-leaving-prev');
    };

    const clearPendingTimers = () => {
      transitionTimers.forEach((id) => window.clearTimeout(id));
      transitionTimers = [];
    };

    const syncIndicators = (instant) => {
      placeIndicator(desktopNav, desktopIndicator, '.app-nav-item.is-active', instant);
      placeIndicator(mobileDock, mobileIndicator, '.mobile-dock-item.is-active', instant);
    };

    const syncNavigationUI = (viewId, instant) => {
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
      window.requestAnimationFrame(() => syncIndicators(instant));
    };

    const switchView = (rawTarget, { updateHash = true, animate = true } = {}) => {
      const targetId = normalizeViewId(rawTarget);
      if (!targetId || !viewElements.has(targetId)) return;

      const nextEl = viewElements.get(targetId);

      if (targetId === currentView && animate) {
        const scrollArea = nextEl.querySelector('.app-view-scroll');
        if (scrollArea && scrollArea.scrollTop > 0) {
          scrollArea.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
        }
        return;
      }

      const prevId = currentView;
      const prevEl = viewElements.get(prevId);
      const direction = VIEW_ORDER.indexOf(targetId) >= VIEW_ORDER.indexOf(prevId) ? 'next' : 'prev';

      clearPendingTimers();
      viewElements.forEach((el) => clearTransitionClasses(el));

      const nextScroll = nextEl.querySelector('.app-view-scroll');
      if (nextScroll) nextScroll.scrollTop = 0;
      document.body.classList.remove('is-scrolling-down', 'is-scrolled');

      currentView = targetId;
      syncNavigationUI(targetId, !animate);

      if (updateHash) {
        const nextHash = `#${targetId}`;
        if (window.location.hash !== nextHash) {
          history.pushState({ view: targetId }, '', nextHash);
        }
      }

      if (launched) revealView(nextEl);

      const notify = () => viewChangeListeners.forEach((cb) => cb(targetId));

      if (!animate || reduceMotion() || !prevEl || prevEl === nextEl) {
        viewElements.forEach((el, id) => {
          const active = id === targetId;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        notify();
        return;
      }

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
      notify();

      transitionTimers.push(
        window.setTimeout(() => prevEl.classList.remove(`is-leaving-${direction}`), 340),
        window.setTimeout(() => nextEl.classList.remove(`is-entering-${direction}`), 720)
      );
    };

    switchView(currentView, { updateHash: false, animate: false });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-view], [data-view-target]');
      if (!trigger || trigger.classList.contains('app-view')) return;

      const target = trigger.dataset.view || trigger.dataset.viewTarget;
      if (!target) return;

      event.preventDefault();
      switchView(target, { updateHash: true, animate: true });
    });

    window.addEventListener('hashchange', () => {
      const hashTarget = normalizeViewId(window.location.hash.replace('#', '')) || 'hero';
      switchView(hashTarget, { updateHash: false, animate: true });
    });

    document.addEventListener('keydown', (event) => {
      const anyModalOpen = document.querySelector('.project-modal-backdrop.is-open');
      if (anyModalOpen) return;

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

    const resync = () => syncIndicators(true);
    window.addEventListener('resize', resync, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      const navObserver = new ResizeObserver(resync);
      if (desktopNav) navObserver.observe(desktopNav);
      if (mobileDock) navObserver.observe(mobileDock);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(resync);
    }

    function normalizeViewId(raw) {
      if (!raw) return null;
      const cleaned = raw.toLowerCase().trim();
      const resolved = VIEW_ALIASES[cleaned] || cleaned;
      return VIEW_ORDER.includes(resolved) ? resolved : null;
    }

    return {
      onViewChange: (cb) => viewChangeListeners.push(cb),
      current: () => viewElements.get(currentView),
      revealCurrent: () => {
        launched = true;
        revealView(viewElements.get(currentView));
      }
    };
  }

  function initAboutSubnav(routerApi) {
    const subnav = document.getElementById('about-subnav');
    const indicator = document.getElementById('about-pill-indicator');
    const tabs = document.querySelectorAll('[data-about-tab]');
    const panels = document.querySelectorAll('[data-about-panel]');
    if (!subnav || !tabs.length || !panels.length) return;

    const positionSubIndicator = (instant) => placeIndicator(subnav, indicator, '.about-subnav-item.is-active', instant);

    const activateTab = (tabName) => {
      tabs.forEach((t) => {
        const match = t.dataset.aboutTab === tabName;
        t.classList.toggle('is-active', match);
        t.setAttribute('aria-selected', match ? 'true' : 'false');
      });

      panels.forEach((p) => {
        const match = p.dataset.aboutPanel === tabName;
        if (match) {
          p.removeAttribute('hidden');
          p.classList.remove('is-active');
          window.requestAnimationFrame(() => p.classList.add('is-active'));
        } else {
          p.classList.remove('is-active');
          p.setAttribute('hidden', '');
        }
      });

      window.requestAnimationFrame(() => positionSubIndicator(false));
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.aboutTab));
    });

    routerApi.onViewChange((viewId) => {
      if (viewId === 'about') window.requestAnimationFrame(() => positionSubIndicator(true));
    });

    window.addEventListener('resize', () => positionSubIndicator(true), { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => positionSubIndicator(true)).observe(subnav);
    }
    window.requestAnimationFrame(() => positionSubIndicator(true));
  }

  function initSkillsFilter() {
    const filterButtons = document.querySelectorAll('[data-skill-filter]');
    const panels = document.querySelectorAll('.skill-glass-panel[data-skill-cat]');
    if (!filterButtons.length || !panels.length) return;

    const sync = makeSegmented(document.querySelector('.skills-filter-bar'), '.skill-filter-btn');
    const state = {};
    if (sync) window.requestAnimationFrame(() => sync(true));

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.skillFilter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        if (sync) sync(false);

        flipFilter(
          panels,
          (panel) => category === 'all' || panel.dataset.skillCat === category,
          'is-hidden-cat',
          state
        );
      });
    });
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('[data-project-filter]');
    const cards = document.querySelectorAll('.project-gallery-card[data-project-cats]');
    if (!filterButtons.length || !cards.length) return;

    const sync = makeSegmented(document.getElementById('projects-filter-bar'), '.project-filter-btn');
    const state = {};
    if (sync) window.requestAnimationFrame(() => sync(true));

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.projectFilter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        if (sync) sync(false);

        flipFilter(
          cards,
          (card) => {
            const cats = (card.dataset.projectCats || '').split(/\s+/);
            return filter === 'all' || cats.includes(filter);
          },
          'is-filtered-out',
          state
        );
      });
    });
  }

  /* ======================================================================
     SHEETS — open from the tapped element, push the app back (iOS)
     ====================================================================== */
  const sheetStack = [];

  function presentSheet(backdrop, sheet, trigger) {
    const isBottomSheet = window.matchMedia('(max-width: 960px)').matches;
    if (!isBottomSheet && trigger && trigger.getBoundingClientRect) {
      const r = trigger.getBoundingClientRect();
      const ox = r.left + r.width / 2 - sheet.offsetLeft;
      const oy = r.top + r.height / 2 - sheet.offsetTop;
      sheet.style.setProperty('--ox', `${Math.round(ox)}px`);
      sheet.style.setProperty('--oy', `${Math.round(oy)}px`);
    } else {
      sheet.style.removeProperty('--ox');
      sheet.style.removeProperty('--oy');
    }
    sheet.style.setProperty('--drag-y', '0px');
    sheet.scrollTop = 0;
    backdrop._returnFocus = trigger || document.activeElement;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    if (!sheetStack.includes(backdrop)) sheetStack.push(backdrop);
  }

  function dismissSheet(backdrop) {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    const idx = sheetStack.indexOf(backdrop);
    if (idx > -1) sheetStack.splice(idx, 1);
    if (!sheetStack.length) document.body.classList.remove('sheet-open');
    const back = backdrop._returnFocus;
    if (back && typeof back.focus === 'function' && document.contains(back)) {
      back.focus({ preventScroll: true });
    }
  }

  function enableSheetDrag(sheet, close) {
    if (!sheet || sheet.querySelector('.sheet-grabber')) return;
    const grabber = document.createElement('div');
    grabber.className = 'sheet-grabber';
    grabber.setAttribute('aria-hidden', 'true');
    sheet.insertBefore(grabber, sheet.firstChild);

    let startY = 0;
    let dy = 0;
    let lastY = 0;
    let lastT = 0;
    let velocity = 0;
    let dragging = false;

    grabber.addEventListener('pointerdown', (e) => {
      dragging = true;
      startY = e.clientY;
      lastY = e.clientY;
      lastT = performance.now();
      dy = 0;
      velocity = 0;
      sheet.classList.add('is-dragging');
      grabber.setPointerCapture(e.pointerId);
    });

    grabber.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const raw = e.clientY - startY;
      dy = raw > 0 ? raw : raw / 4;
      const now = performance.now();
      velocity = (e.clientY - lastY) / Math.max(1, now - lastT);
      lastY = e.clientY;
      lastT = now;
      sheet.style.setProperty('--drag-y', `${dy}px`);
    });

    const end = () => {
      if (!dragging) return;
      dragging = false;
      sheet.classList.remove('is-dragging');
      const shouldClose = dy > 110 || velocity > 0.55;
      sheet.style.setProperty('--drag-y', '0px');
      if (shouldClose) close();
    };

    grabber.addEventListener('pointerup', end);
    grabber.addEventListener('pointercancel', end);
  }

  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('project-modal-close');
    if (!modal || !closeBtn) return;
    const sheet = modal.querySelector('.project-modal-sheet');

    const catEl = document.getElementById('modal-project-category');
    const tagEl = document.getElementById('modal-project-tagline-badge');
    const titleEl = document.getElementById('modal-project-title');
    const subtitleEl = document.getElementById('modal-project-subtitle');
    const descEl = document.getElementById('modal-project-desc');
    const problemEl = document.getElementById('modal-project-problem');
    const builtEl = document.getElementById('modal-project-built');
    const highlightsEl = document.getElementById('modal-project-highlights');
    const noteEl = document.getElementById('modal-project-note');
    const techEl = document.getElementById('modal-project-tech');
    const actionsEl = document.getElementById('modal-project-actions');

    const openModal = (projectId, trigger) => {
      const data = PROJECT_DETAILS[projectId];
      if (!data) return;

      catEl.textContent = data.category;
      tagEl.textContent = data.tagline;
      titleEl.textContent = data.title;
      subtitleEl.textContent = data.subtitle;
      descEl.textContent = data.description;
      problemEl.textContent = data.problem;
      builtEl.textContent = data.built;

      highlightsEl.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        highlightsEl.appendChild(li);
      });

      if (data.note) {
        noteEl.textContent = data.note;
        noteEl.removeAttribute('hidden');
      } else {
        noteEl.textContent = '';
        noteEl.setAttribute('hidden', '');
      }

      techEl.innerHTML = '';
      data.tech.forEach((t) => {
        const span = document.createElement('span');
        span.textContent = t;
        techEl.appendChild(span);
      });
      decorateTechChips(techEl);

      actionsEl.innerHTML = `
        <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-glass-primary btn-sm">
          <span>${data.liveLabel || 'View Live'}</span> <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-glass-secondary btn-sm">
          <i class="devicon-github-original" aria-hidden="true"></i> <span>GitHub Repository</span>
        </a>
      `;

      const origin = trigger ? (trigger.closest('.project-gallery-card') || trigger) : null;
      presentSheet(modal, sheet, origin);
      closeBtn.focus({ preventScroll: true });
    };

    const closeModal = () => dismissSheet(modal);

    document.addEventListener('click', (event) => {
      const openTrigger = event.target.closest('[data-open-project]');
      if (openTrigger) {
        event.preventDefault();
        openModal(openTrigger.dataset.openProject, openTrigger);
      }
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    enableSheetDrag(sheet, closeModal);
  }

  function initResumeModal() {
    const modal = document.getElementById('resume-modal');
    const closeBtn = document.getElementById('resume-modal-close');
    const frame = document.getElementById('resume-pdf-frame');
    if (!modal || !closeBtn) return;
    const sheet = modal.querySelector('.resume-modal-sheet');

    const openResume = (trigger) => {
      const pdfUrl = frame && frame.dataset.src ? frame.dataset.src.split('#')[0] : './Marella_Shanmukha_Reddy_Resume.pdf';
      if (window.matchMedia('(max-width: 640px)').matches || navigator.pdfViewerEnabled === false) {
        window.open(pdfUrl, '_blank', 'noopener');
        return;
      }
      if (frame && frame.getAttribute('src') === 'about:blank' && frame.dataset.src) {
        frame.setAttribute('src', frame.dataset.src);
      }
      presentSheet(modal, sheet, trigger);
      closeBtn.focus({ preventScroll: true });
    };

    const closeResume = () => dismissSheet(modal);

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-resume]');
      if (!trigger) return;
      event.preventDefault();
      openResume(trigger);
    });

    closeBtn.addEventListener('click', closeResume);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeResume();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeResume();
      }
    });

    enableSheetDrag(sheet, closeResume);
  }

  /* ======================================================================
     POINTER PHYSICS — specular light, tilt, magnetism, ripples
     ====================================================================== */
  function initPointerFX() {
    const GLOW_SELECTOR = '.liquid-glass, .btn-glass, .logo, .app-nav-pill, .mobile-dock';
    let pending = null;
    let frame = 0;

    const process = () => {
      frame = 0;
      const e = pending;
      if (!e) return;
      let el = e.target instanceof Element ? e.target : null;
      while (el && el !== document.body) {
        if (el.matches(GLOW_SELECTOR)) {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
          el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
        }
        el = el.parentElement;
      }
    };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pending = e;
      if (!frame) frame = window.requestAnimationFrame(process);
    }, { passive: true });

    if (!finePointer.matches || reduceMotion()) return;

    // 3D tilt
    const bindTilt = (el) => {
      let raf = 0;
      el.addEventListener('pointerenter', () => el.classList.add('is-tilting'));
      el.addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          const r = el.getBoundingClientRect();
          const tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
          el.style.setProperty('--tx', tx.toFixed(3));
          el.style.setProperty('--ty', ty.toFixed(3));
        });
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('is-tilting');
        el.style.setProperty('--tx', '0');
        el.style.setProperty('--ty', '0');
      });
    };
    document.querySelectorAll('.project-gallery-card').forEach(bindTilt);

    // Magnetic buttons
    const bindMagnet = (el, strength) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.setProperty('--mag-x', `${(dx * strength).toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${(dy * strength * 1.4).toFixed(2)}px`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    };
    document.querySelectorAll('.hero-cta .btn-glass, .nav-actions .btn-glass, .freelance-actions .btn-glass, .form-submit-glass')
      .forEach((el) => bindMagnet(el, 0.16));
  }

  function initRipples() {
    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const btn = e.target.closest('.btn-glass');
      if (btn) {
        const r = btn.getBoundingClientRect();
        const dot = document.createElement('span');
        dot.className = 'press-ripple';
        dot.style.left = `${e.clientX - r.left}px`;
        dot.style.top = `${e.clientY - r.top}px`;
        dot.style.setProperty('--ripple-scale', String(Math.ceil((Math.max(r.width, r.height) * 2.4) / 12)));
        btn.appendChild(dot);
        dot.addEventListener('animationend', () => dot.remove(), { once: true });
        return;
      }

      if (reduceMotion()) return;
      const interactive = e.target.closest('a, button, input, textarea, select, label, iframe, .liquid-glass, .logo, .app-nav-pill, .mobile-dock, .project-modal-backdrop');
      if (interactive) return;
      [0, 1].forEach((i) => {
        const ring = document.createElement('span');
        ring.className = i ? 'water-ripple is-echo' : 'water-ripple';
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
        document.body.appendChild(ring);
        window.setTimeout(() => ring.remove(), 1200);
      });
    }, { passive: true });
  }

  /* ======================================================================
     AMBIENT WATER — light pool follows the pointer, pools drift in parallax
     ====================================================================== */
  function initAmbient() {
    const light = document.querySelector('.ambient-light');
    const field = document.querySelector('.ambient-field');
    if (!light || !field || !finePointer.matches || reduceMotion()) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let x = targetX;
    let y = targetY;
    let running = false;

    const loop = () => {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      light.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      const px = ((x / window.innerWidth) - 0.5) * -28;
      const py = ((y / window.innerHeight) - 0.5) * -20;
      field.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.4) {
        window.requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      document.documentElement.classList.add('has-pointer');
      if (!running) {
        running = true;
        window.requestAnimationFrame(loop);
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => document.documentElement.classList.remove('has-pointer'));
  }

  /* ======================================================================
     SCROLL STATES — dock condenses while reading, expands on scroll up
     ====================================================================== */
  function initScrollStates() {
    let lastTop = 0;
    let ticking = false;
    document.addEventListener('scroll', (e) => {
      const el = e.target;
      if (!(el instanceof Element) || !el.classList.contains('app-view-scroll')) return;
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const top = el.scrollTop;
        const delta = top - lastTop;
        if (top > 60 && delta > 3) document.body.classList.add('is-scrolling-down');
        else if (delta < -3 || top <= 60) document.body.classList.remove('is-scrolling-down');
        document.body.classList.toggle('is-scrolled', top > 6);
        lastTop = top;
      });
    }, { capture: true, passive: true });
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copyEmail;
      if (!email) return;

      const labelSpan = copyBtn.querySelector('span');
      const iconEl = copyBtn.querySelector('i');
      const originalText = labelSpan ? labelSpan.textContent : 'Copy';

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }

        if (labelSpan) labelSpan.textContent = 'Copied!';
        if (iconEl) iconEl.className = 'fas fa-check';
        copyBtn.classList.add('is-copied');

        window.setTimeout(() => {
          if (labelSpan) labelSpan.textContent = originalText;
          if (iconEl) iconEl.className = 'fas fa-copy';
          copyBtn.classList.remove('is-copied');
        }, 2000);
      } catch (err) {
        console.error('Copy email failed:', err);
      }
    });
  }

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

  /* ======================================================================
     OFFICIAL TECHNOLOGY LOGOS for tech capsules
     ====================================================================== */
  const TECH_LOGOS = [
    [/^react/i, 'devicon-react-original colored'],
    [/^next\.?js/i, 'devicon-nextjs-plain'],
    [/^node\.?js/i, 'devicon-nodejs-plain colored'],
    [/^express/i, 'devicon-express-original'],
    [/^mongodb/i, 'devicon-mongodb-plain colored'],
    [/^mongoose/i, 'devicon-mongoose-original colored'],
    [/^socket\.io/i, 'devicon-socketio-original'],
    [/^tailwind/i, 'devicon-tailwindcss-original colored'],
    [/^typescript/i, 'devicon-typescript-plain colored'],
    [/^python/i, 'devicon-python-plain colored'],
    [/^fastapi/i, 'devicon-fastapi-plain colored'],
    [/^postgresql|^pg$/i, 'devicon-postgresql-plain colored'],
    [/^sqlalchemy/i, 'devicon-sqlalchemy-plain colored'],
    [/^sqlite/i, 'devicon-sqlite-plain colored'],
    [/^docker/i, 'devicon-docker-plain colored'],
    [/javascript|^es modules/i, 'devicon-javascript-plain colored'],
    [/^three\.js/i, 'devicon-threejs-original'],
    [/^vite/i, 'devicon-vitejs-plain colored'],
    [/^html/i, 'devicon-html5-plain colored'],
    [/^css$/i, 'devicon-css3-plain colored'],
    [/^vercel/i, 'devicon-vercel-original'],
    [/^numpy/i, 'devicon-numpy-plain colored'],
    [/^scikit-learn/i, 'devicon-scikitlearn-plain colored'],
    [/^pytest/i, 'devicon-pytest-plain colored'],
    [/^framer motion/i, 'devicon-framermotion-original'],
    [/^redis/i, 'devicon-redis-plain colored'],
    [/^supabase/i, 'devicon-supabase-plain colored'],
    [/whatsapp/i, 'fab fa-whatsapp tech-whatsapp'],
    [/^google gemini|^gemini/i, 'fab fa-google tech-google']
  ];

  function decorateTechChips(root) {
    (root || document).querySelectorAll('.project-tech-chips span').forEach((chip) => {
      if (chip.dataset.logo) return;
      chip.dataset.logo = '1';
      const name = chip.textContent.trim();
      const match = TECH_LOGOS.find(([re]) => re.test(name));
      if (!match) return;
      const icon = document.createElement('i');
      icon.className = match[1];
      icon.setAttribute('aria-hidden', 'true');
      chip.insertBefore(icon, chip.firstChild);
    });
  }

  /* ======================================================================
     BOOT
     ====================================================================== */
  document.documentElement.classList.add('js-motion');
  prepareReveal();
  const routerApi = initAppRouter();
  initLoader(() => routerApi.revealCurrent());
  initTypingHeadline();
  initAboutSubnav(routerApi);
  initSkillsFilter();
  initProjectFilters();
  initProjectModal();
  initResumeModal();
  initCopyEmail();
  initContactForm();
  initPointerFX();
  initRipples();
  initAmbient();
  initScrollStates();
  decorateTechChips();
});
