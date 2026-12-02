(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const header = document.getElementById('top-header');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');

  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalScope = document.getElementById('modalScope');
  const modalResults = document.getElementById('modalResults');
  const modalLink = document.getElementById('modalLink');

  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  let lastFocusedTrigger = null;

  /* ------------------------------------------------------------------------
     1. Sticky Header Elevation & Active Section Tracking
     ------------------------------------------------------------------------ */
  function updateHeaderOnScroll() {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    const scrollPosition = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  /* ------------------------------------------------------------------------
     2. Responsive Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setMobileMenuState(isOpen) {
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    mobileMenu.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenuState(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuState(false));
  });

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Animations (with Reduced-Motion Support)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Project Details Modal (Editable Data Map)
     ------------------------------------------------------------------------ */
  const projectData = {
    1: {
      category: 'Project 01 · Research | Economics',
      title: 'FINANCIAL ANALYSIS OF SHIVALIK RASAYAN LTD vs DHANUKA AGRITECH LTD.',
      description:
        'Studied the financial performance of two companies in the agrochemical sector. Analysed liquidity, profitability and solvency ratios.',
      scope:
        'Comparative ratio analysis across liquidity, profitability, and solvency metrics within the agrochemical sector.',
      results:
        '[Editable Slot — Add your key ratio findings, comparative insights, and conclusions here.]',
      link:
        '[Editable Slot — Attach PDF report (e.g., assets/shivalik-vs-dhanuka.pdf), Excel workbook, or presentation link here.]'
    },
    2: {
      category: 'Project 02 · Marketing | Branding',
      title: 'UNIBRAND TO BRAND',
      description:
        'A product branding project focused on transforming an unbranded product into a marketable brand through brand identity, positioning and marketing strategies.',
      scope:
        'Brand identity creation, market positioning strategy, and structured marketing rollout plan.',
      results:
        '[Editable Slot — Add branding deliverables, target positioning summary, or visual mockups here.]',
      link:
        '[Editable Slot — Attach brand deck or case study link here.]'
    },
    3: {
      category: 'Project 03 · Marketing | Affiliate',
      title: 'GUPPY MOMS AFFILIATE MARKETING',
      description:
        'An affiliate marketing project focused on promoting Guppy Moms through brand communication and promotional marketing activities.',
      scope:
        'Promotional campaign execution and audience-focused brand communication.',
      results:
        '[Editable Slot — Add campaign summary, learnings, and promotional collateral here.]',
      link:
        '[Editable Slot — Attach project summary or promotional material link here.]'
    },
    4: {
      category: 'Project 04 · Upcoming / Editable Slot',
      title: 'UPCOMING FINANCE OR ANALYTICS PROJECT',
      description:
        'This fourth card is structured as a ready-to-edit placeholder so you can add a corporate finance, Power BI, or Tableau project without changing the layout.',
      scope: '[Editable Slot — Define project domain and analytical tools used.]',
      results: '[Editable Slot — Add key project insights and outcomes.]',
      link: '[Editable Slot — Add dashboard link or downloadable report.]'
    }
  };

  function openProjectModal(projectId, triggerEl) {
    const data = projectData[projectId];
    if (!data) return;

    lastFocusedTrigger = triggerEl;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalScope.textContent = data.scope;
    modalResults.textContent = data.results;
    modalLink.textContent = data.link;

    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-project]').forEach((button) => {
    button.addEventListener('click', () => {
      openProjectModal(button.getAttribute('data-project'), button);
    });
  });

  modalClose.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (mobileMenu.classList.contains('is-open')) {
        setMobileMenuState(false);
        navToggle.focus();
      }
      if (projectModal.classList.contains('is-open')) {
        closeProjectModal();
      }
    }
  });

  /* ------------------------------------------------------------------------
     5. Contact Form Validation & Preview Feedback
     ------------------------------------------------------------------------ */
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formFeedback.textContent =
        'Please complete all required fields with a valid email address.';
      formFeedback.classList.add('is-visible');
      return;
    }

    const senderName = document.getElementById('senderName').value.trim();
    formFeedback.textContent =
      `Thank you, ${senderName}. Your message is ready—connect this form to your email endpoint (such as Formspree or EmailJS) to receive live submissions.`;
    formFeedback.classList.add('is-visible');
    contactForm.reset();
  });
})();