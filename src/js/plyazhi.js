document.addEventListener('DOMContentLoaded', () => {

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

});
