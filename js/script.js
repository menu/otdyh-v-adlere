document.addEventListener('DOMContentLoaded', () => {

  // ===== MOBILE BURGER MENU =====
  const burger = document.querySelector('.header__burger');
  let mobileNav = document.querySelector('.mobile-nav');

  if (!mobileNav) {
    mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    const stickyLinks = document.querySelectorAll('.sticky-nav__link');
    stickyLinks.forEach(link => {
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = link.textContent;
      mobileNav.appendChild(a);
    });
    document.body.appendChild(mobileNav);
  }

  if (burger) {
    burger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Close mobile nav on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ===== STICKY NAV ACTIVE STATE =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sticky-nav__link');

  const observerOptions = {
    rootMargin: '-120px 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // Auto-scroll sticky nav to active link
  const stickyNavList = document.querySelector('.sticky-nav__list');
  if (stickyNavList) {
    const scrollToActive = () => {
      const activeLink = stickyNavList.querySelector('.sticky-nav__link.active');
      if (activeLink) {
        const listRect = stickyNavList.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        const scrollLeft = linkRect.left - listRect.left - listRect.width / 2 + linkRect.width / 2;
        stickyNavList.scrollBy({ left: scrollLeft, behavior: 'smooth' });
      }
    };
    const navObserver = new MutationObserver(scrollToActive);
    navLinks.forEach(link => {
      navObserver.observe(link, { attributes: true, attributeFilter: ['class'] });
    });
  }

  // ===== BEACH FILTERS =====
  const beachFilters = document.querySelectorAll('.beach-filter');
  const beachCards = document.querySelectorAll('.beach-card');

  beachFilters.forEach(filter => {
    filter.addEventListener('click', () => {
      const value = filter.dataset.filter;

      beachFilters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');

      beachCards.forEach(card => {
        if (value === 'all') {
          card.classList.remove('hidden');
        } else {
          const tags = card.dataset.tags || '';
          card.classList.toggle('hidden', !tags.includes(value));
        }
      });
    });
  });

  // ===== ACCOMMODATION TABS =====
  const accTabs = document.querySelectorAll('.accommodation-tab');
  const accPanels = document.querySelectorAll('.accommodation-panel');

  accTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      accTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      accPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === `panel-${target}`);
      });
    });
  });

  // ===== SEASON TABS =====
  const seasonTabs = document.querySelectorAll('.season-tab');
  const seasonPanels = document.querySelectorAll('.season-panel');

  seasonTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.season;

      seasonTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      seasonPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === `season-${target}`);
      });
    });
  });

  // ===== SMOOTH SCROLL for all anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== FADE-IN ANIMATION on scroll =====
  const fadeElements = document.querySelectorAll(
    '.feature-card, .district-card, .attraction-card, .beach-card, .kid-card, .food-card, .health-card, .excursion-card, .crosslink-card'
  );

  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animation within visible group
        const siblings = entry.target.parentElement.querySelectorAll(
          '.feature-card, .district-card, .attraction-card, .beach-card, .kid-card, .food-card, .health-card, .excursion-card, .crosslink-card'
        );
        let delay = 0;
        siblings.forEach((sib, i) => {
          if (sib === entry.target) delay = i * 60;
        });

        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, delay);

        fadeObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

  fadeElements.forEach(el => fadeObserver.observe(el));

});
