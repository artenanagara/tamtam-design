/* TamTam — interaksi section Sekolah untuk arah A & C (tab pelatihan + "Lihat semua" topik). Tanpa dependency. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // tab pelatihan (pola WAI-ARIA tabs, panah kiri/kanan)
  $$('[role="tablist"][data-train-tabs]').forEach(list => {
    const tabs = $$('[role="tab"]', list);
    const select = t => tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        select(n); n.focus();
      });
    });
  });

  // 6 topik tampil, sisanya lewat "Lihat semua"
  $$('.topics-more').forEach(btn => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    const list = $('#' + btn.getAttribute('aria-controls'));
    $$('li.is-extra', list).forEach(li => (li.hidden = open));
    btn.setAttribute('aria-expanded', String(!open));
    btn.firstChild.textContent = open ? `Lihat semua ${btn.dataset.total} topik ` : 'Tampilkan lebih sedikit ';
    if (!open) { const first = $('li.is-extra', list); first.tabIndex = -1; first.focus(); }
  }));
})();
