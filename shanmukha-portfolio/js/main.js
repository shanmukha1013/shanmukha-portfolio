/**
 * MSR Portfolio — Liquid Glass Application Controller
 * View routing, sliding pill indicators, About sub-navigation,
 * 8-project gallery filters & detail modal, Resume viewer modal, and EmailJS.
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

  initLoader();
  initTypingHeadline();
  const routerApi = initAppRouter();
  initAboutSubnav(routerApi);
  initSkillsFilter();
  initProjectFilters();
  initProjectModal();
  initResumeModal();
  initCopyEmail();
  initContactForm();

  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const delay = prefersReducedMotion.matches ? 80 : 460;
    window.setTimeout(() => {
      loader.classList.add('hidden');
    }, delay);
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

      let nextDelay = isDeleting ? 28 : 56;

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

    window.setTimeout(tick, 600);
  }

  function initAppRouter() {
    const viewport = document.getElementById('app-viewport');
    if (!viewport) return { onViewChange: () => {} };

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

      const notify = () => {
        viewChangeListeners.forEach((cb) => cb(targetId));
      };

      if (!animate || prefersReducedMotion.matches || !prevEl || prevEl === nextEl) {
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
        window.setTimeout(() => {
          prevEl.classList.remove(`is-leaving-${direction}`);
        }, 280),
        window.setTimeout(() => {
          nextEl.classList.remove(`is-entering-${direction}`);
        }, 440)
      );
    };

    switchView(currentView, { updateHash: false, animate: false });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-view], [data-view-target]');
      if (!trigger) return;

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

    return {
      onViewChange: (cb) => viewChangeListeners.push(cb)
    };
  }

  function initAboutSubnav(routerApi) {
    const subnav = document.getElementById('about-subnav');
    const indicator = document.getElementById('about-pill-indicator');
    const tabs = document.querySelectorAll('[data-about-tab]');
    const panels = document.querySelectorAll('[data-about-panel]');
    if (!subnav || !tabs.length || !panels.length) return;

    const positionSubIndicator = () => {
      if (subnav.getClientRects().length === 0) return;
      const activeTab = subnav.querySelector('.about-subnav-item.is-active');
      if (!activeTab || activeTab.offsetWidth <= 0) return;
      indicator.style.width = `${activeTab.offsetWidth}px`;
      indicator.style.transform = `translate3d(${activeTab.offsetLeft}px, 0, 0)`;
      indicator.classList.add('is-ready');
    };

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
          window.requestAnimationFrame(() => p.classList.add('is-active'));
        } else {
          p.classList.remove('is-active');
          p.setAttribute('hidden', '');
        }
      });

      window.requestAnimationFrame(positionSubIndicator);
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.aboutTab));
    });

    routerApi.onViewChange((viewId) => {
      if (viewId === 'about') {
        window.requestAnimationFrame(positionSubIndicator);
      }
    });

    window.addEventListener('resize', positionSubIndicator, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(positionSubIndicator).observe(subnav);
    }
    window.requestAnimationFrame(positionSubIndicator);
  }

  function initSkillsFilter() {
    const filterButtons = document.querySelectorAll('[data-skill-filter]');
    const panels = document.querySelectorAll('.skill-glass-panel[data-skill-cat]');
    if (!filterButtons.length || !panels.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.skillFilter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        panels.forEach((panel) => {
          const match = category === 'all' || panel.dataset.skillCat === category;
          panel.classList.toggle('is-hidden-cat', !match);
        });
      });
    });
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('[data-project-filter]');
    const cards = document.querySelectorAll('.project-gallery-card[data-project-cats]');
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.projectFilter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cards.forEach((card) => {
          const cats = (card.dataset.projectCats || '').split(/\s+/);
          const match = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-filtered-out', !match);
        });
      });
    });
  }

  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('project-modal-close');
    if (!modal || !closeBtn) return;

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

    const openModal = (projectId) => {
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

      actionsEl.innerHTML = `
        <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-glass-primary btn-sm">
          <span>${data.liveLabel || 'View Live'}</span> <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-glass-secondary btn-sm">
          <i class="devicon-github-original" aria-hidden="true"></i> <span>GitHub Repository</span>
        </a>
      `;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      closeBtn.focus();
    };

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    };

    document.addEventListener('click', (event) => {
      const openTrigger = event.target.closest('[data-open-project]');
      if (openTrigger) {
        event.preventDefault();
        openModal(openTrigger.dataset.openProject);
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
  }

  function initResumeModal() {
    const modal = document.getElementById('resume-modal');
    const closeBtn = document.getElementById('resume-modal-close');
    const frame = document.getElementById('resume-pdf-frame');
    if (!modal || !closeBtn) return;

    const openResume = () => {
      if (frame && frame.getAttribute('src') === 'about:blank' && frame.dataset.src) {
        frame.setAttribute('src', frame.dataset.src);
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      closeBtn.focus();
    };

    const closeResume = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    };

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-resume]');
      if (!trigger) return;
      event.preventDefault();
      openResume();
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
});
