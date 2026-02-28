document.addEventListener('DOMContentLoaded', () => {

  // ===== BEACH FILTERS (hub page) =====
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

});
