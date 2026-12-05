/**
 * MSR Portfolio — Liquid Glass Application Controller
 * Handles view routing, sliding pill indicators, headline animation,
 * skills category filtering, project detail sheet, copy email, and EmailJS.
 */
document.addEventListener('DOMContentLoaded', () => {
  const VIEW_ORDER = ['hero', 'about', 'skills', 'projects', 'journey', 'contact'];
  const VIEW_ALIASES = { home: 'hero' };
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const PROJECT_DETAILS = {
    forreal: {
      title: 'ForReal',
      subtitle: 'Social Debate & Discussion Platform',
      domain: 'Social Debate Platform',
      metric: '50+ Live Users',
      description:
        'A social debate platform built to enable users to create discussions around real-world topics, present opposing viewpoints, and participate in structured debates.',
      highlights: [
        'Built and launched a social debate platform with 50+ live users for structured real-world discussions.',
        'Developed an interactive debate experience with customizable debate sides and live voting.',
        'Implemented evidence-backed arguments and threaded discussions.',
        'Added real-time messaging and notifications using Socket.IO and JWT authentication.'
      ],
      tech: ['JavaScript', 'React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
      liveUrl: 'https://for-real-eight.vercel.app/',
      githubUrl: 'https://github.com/shanmukha1013/ForReal'
    },
    sidekick: {
      title: 'Sidekick',
      subtitle: 'Two-Sided Part-Time Job Marketplace',
      domain: 'Two-Sided Marketplace',
      metric: 'Geospatial Search',
      description:
        'A marketplace connecting job seekers and employers through a unified platform for discovering opportunities, publishing paid tasks, and managing the hiring lifecycle.',
      highlights: [
        'Engineered unified seeker and employer accounts supporting task publishing, applications, and complete hiring workflows.',
        'Implemented location-based job discovery using interactive Leaflet maps, OpenStreetMap, geolocation, and geospatial search.',
        'Built skill-based job recommendations, application tracking, and employer hiring pipelines.',
        'Integrated application-scoped messaging with Next.js frontend and Python FastAPI backend.'
      ],
      tech: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'MongoDB', 'JWT', 'Leaflet', 'OpenStreetMap'],
      liveUrl: 'https://sidekick-sand-eight.vercel.app/',
      githubUrl: 'https://github.com/shanmukha1013/sidekick'
    },
    'wisein-rag': {
      title: 'WiseIN RAG Chatbot',
      subtitle: 'AI-Powered RAG Customer Support Chatbot',
      domain: 'Applied AI & Hybrid RAG',
      metric: '3,716 Indexed Chunks',
      description:
        'An AI-powered customer support system developed using an 80-topic WiseIN knowledge base and hybrid retrieval architecture.',
      highlights: [
        'Engineered hybrid retrieval across an 80-topic WiseIN knowledge base (3,716 indexed chunks).',
        'Combined local ONNX-based embeddings, BM25 keyword search, and Reciprocal Rank Fusion (RRF) for context-aware retrieval.',
        'Built streaming Groq LLM responses with automatic model failover, conversation history, and source references.',
        'Developed a JWT-protected admin console for analytics, transcript review, support-ticket tracking, and live knowledge-base publishing.'
      ],
      tech: ['Python', 'FastAPI', 'Groq API', 'RAG', 'ONNX Runtime', 'BM25', 'NumPy', 'SQLAlchemy', 'PostgreSQL', 'JavaScript'],
      liveUrl: 'https://wisein-ai-chatbot.vercel.app/',
      githubUrl: 'https://github.com/shanmukha1013/wisein-ai-chatbot'
    },
    'wisein-eas': {
      title: 'WiseIN Email Automation System',
      subtitle: 'Bulk Email Automation & Campaign Management System (EAS)',
      domain: 'Campaign Infrastructure',
      metric: '~5.6s / 5,000 Recipients',
      description:
        'A backend-driven email automation platform designed to support recipient segmentation, personalized campaigns, scheduling, and reliable email dispatch.',
      highlights: [
        'Engineered a PostgreSQL-backed job queue with recipient validation, duplicate prevention, quota-aware dispatch, exponential retry, and crash recovery.',
        'Benchmarked bulk campaign processing at 5,000 recipients in approximately 5.6 seconds.',
        'Built an admin Campaign Studio supporting CSV imports, recipient segmentation into groups, personalized composition, live previews, and scheduling.',
        'Integrated Brevo webhooks for sending progress, delivery analytics, and automated unsubscribe/suppression handling.'
      ],
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Brevo API', 'Jinja2', 'Docker', 'JavaScript', 'HTML', 'CSS', 'Pytest'],
      liveUrl: 'https://wisein-email-automation.onrender.com',
      githubUrl: 'https://github.com/marellashanmukhareddy/wisein-email-automation'
    }
  };

  initLoader();
  initTypingHeadline();
  initAppRouter();
  initSkillsFilter();
  initProjectModal();
  initCopyEmail();
  initContactForm();

  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const delay = prefersReducedMotion.matches ? 80 : 480;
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

    window.setTimeout(tick, 620);
  }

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

      if (!animate || prefersReducedMotion.matches || !prevEl || prevEl === nextEl) {
        viewElements.forEach((el, id) => {
          const active = id === targetId;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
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
      const modal = document.getElementById('project-modal');
      if (modal && modal.classList.contains('is-open')) return;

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

  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('project-modal-close');
    if (!modal || !closeBtn) return;

    const domainEl = document.getElementById('modal-project-domain');
    const metricEl = document.getElementById('modal-project-metric');
    const titleEl = document.getElementById('modal-project-title');
    const subtitleEl = document.getElementById('modal-project-subtitle');
    const descEl = document.getElementById('modal-project-desc');
    const highlightsEl = document.getElementById('modal-project-highlights');
    const techEl = document.getElementById('modal-project-tech');
    const actionsEl = document.getElementById('modal-project-actions');

    const openModal = (projectId) => {
      const data = PROJECT_DETAILS[projectId];
      if (!data) return;

      domainEl.textContent = data.domain;
      metricEl.textContent = data.metric;
      titleEl.textContent = data.title;
      subtitleEl.textContent = data.subtitle;
      descEl.textContent = data.description;

      highlightsEl.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        highlightsEl.appendChild(li);
      });

      techEl.innerHTML = '';
      data.tech.forEach((t) => {
        const span = document.createElement('span');
        span.textContent = t;
        techEl.appendChild(span);
      });

      actionsEl.innerHTML = `
        <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-glass-primary">
          <span>Live Application</span> <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-glass btn-glass-secondary">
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
