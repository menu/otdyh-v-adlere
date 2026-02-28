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

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ===== STICKY NAV ACTIVE STATE =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sticky-nav__link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-120px 0px -60% 0px',
    threshold: 0
  });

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

  // ===== COMPARISON TABLE FILTERS =====
  const tableFilters = document.querySelectorAll('[data-tfilter]');
  const tableRows = document.querySelectorAll('.bp-comparison-table tbody tr');

  tableFilters.forEach(filter => {
    filter.addEventListener('click', () => {
      const value = filter.dataset.tfilter;

      tableFilters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');

      tableRows.forEach(row => {
        if (value === 'all') {
          row.classList.remove('hidden');
          return;
        }

        let show = false;
        if (value === 'free') {
          show = row.dataset.tpaid === 'free';
        } else if (value === 'pesok') {
          show = row.dataset.ttype === 'pesok';
        } else if (value === 'kids') {
          show = (row.dataset.taudience || '').includes('kids');
        } else if (value === 'quiet') {
          show = (row.dataset.taudience || '').includes('quiet');
        }

        row.classList.toggle('hidden', !show);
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
    '.bp-card, .bp-overview-card, .bp-tip-card, .bp-kids-card, .bp-price-card, .bp-sand-card, .crosslink-card'
  );

  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = entry.target.parentElement.querySelectorAll(
          '.bp-card, .bp-overview-card, .bp-tip-card, .bp-kids-card, .bp-price-card, .bp-sand-card, .crosslink-card'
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
