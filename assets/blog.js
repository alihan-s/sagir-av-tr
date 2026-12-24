// Blog topic filter: shows the buttons, then hides rows of other topics. Without JS the full list stays visible.
const filter = document.querySelector('[data-blog-filter]');
if (filter) {
  const rows = document.querySelectorAll('.blog-row');
  filter.hidden = false;
  filter.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const other of filter.querySelectorAll('button')) other.setAttribute('aria-pressed', String(other === button));
    for (const row of rows) row.hidden = Boolean(button.dataset.filter) && row.dataset.category !== button.dataset.filter;
  });
}
