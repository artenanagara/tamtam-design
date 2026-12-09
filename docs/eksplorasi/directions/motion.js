/* TamTam — motion layer untuk eksplorasi (tanpa dependency).
   Atribut: data-reveal, data-stagger, data-split, data-scrub, data-parallax, data-wipe,
   data-expand, data-scale-scroll, data-drop, data-lift, data-magnetic, data-underline,
   data-marquee, data-ruler, data-progress.
   Animasi aktif hanya bila prefers-reduced-motion tidak diset dan user tidak mematikannya. */
(function () {
  const html = document.documentElement;
  const KEY = 'tamtam-motion';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const isOn = () => !reduce.matches && localStorage.getItem(KEY) !== 'off';
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function apply() {
    html.classList.toggle('m', isOn());
    if (!isOn()) $$('[style*="--"]').forEach(el => { el.style.removeProperty('--px-y'); el.style.removeProperty('--s'); el.style.removeProperty('--o'); });
    if (!isOn()) $$('[data-magnetic]').forEach(el => (el.style.transform = ''));
    const t = document.querySelector('.m-toggle');
    if (t) { t.textContent = isOn() ? 'Matikan animasi' : 'Nyalakan animasi'; t.setAttribute('aria-pressed', String(!isOn())); t.disabled = reduce.matches; if (reduce.matches) t.textContent = 'Animasi mati (pengaturan sistem)'; }
  }

  /* ---------- persiapan DOM (berjalan sekali, juga tanpa animasi) ---------- */
  function splitWords(el, wrapClass, innerClass) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    let i = 0;
    nodes.forEach(node => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span'); w.className = wrapClass;
        if (innerClass) { const wi = document.createElement('span'); wi.className = innerClass; wi.textContent = p; wi.style.setProperty('--m-delay', (i * 45) + 'ms'); w.appendChild(wi); }
        else { w.textContent = p; }
        frag.appendChild(w); i++;
      });
      node.replaceWith(frag);
    });
  }
  $$('[data-split]').forEach(el => splitWords(el, 'm-w', 'm-wi'));
  $$('[data-scrub]').forEach(el => splitWords(el, 'm-sw', null));

  $$('[data-stagger]').forEach(parent => {
    const step = parseInt(parent.dataset.stagger || '90', 10);
    Array.from(parent.children).forEach((c, i) => { if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', parent.dataset.staggerType || ''); c.style.setProperty('--m-delay', (i * step) + 'ms'); });
  });

  // bungkus gambar agar parallax / wipe / zoom tidak keluar dari bentuknya
  $$('img[data-parallax], img[data-wipe], [data-lift] img').forEach(img => {
    if (img.parentElement.classList.contains('m-img')) return;
    const cs = getComputedStyle(img);
    const w = document.createElement('span'); w.className = 'm-img';
    w.style.borderRadius = cs.borderRadius; w.style.width = img.offsetWidth + 'px'; w.style.height = img.offsetHeight + 'px';
    w.style.alignSelf = cs.alignSelf;
    ['parallax', 'wipe'].forEach(k => { if (img.dataset[k] !== undefined) { w.dataset[k] = img.dataset[k]; delete img.dataset[k]; } });
    if (img.style.getPropertyValue('--m-delay')) w.style.setProperty('--m-delay', img.style.getPropertyValue('--m-delay'));
    if (!img.offsetWidth) { w.style.width = '100%'; w.style.height = img.getAttribute('height') ? img.getAttribute('height') + 'px' : 'auto'; } // gambar di panel tertutup
    img.style.borderRadius = '0';
    img.replaceWith(w); w.appendChild(img);
  });
  $$('[data-wipe-stagger]').forEach(p => $$('.m-img[data-wipe]', p).forEach((w, i) => w.style.setProperty('--m-delay', (i * 140) + 'ms')));

  // marquee + tombol jeda
  $$('[data-marquee]').forEach(el => {
    const items = Array.from(el.children);
    const wrap = document.createElement('div'); wrap.className = 'm-marquee';
    const vp = document.createElement('div'); vp.className = 'm-marquee-viewport';
    const track = document.createElement('div'); track.className = 'm-marquee-track';
    if (el.dataset.marquee) track.style.setProperty('--m-marquee-dur', el.dataset.marquee);
    items.forEach(n => track.appendChild(n));
    items.forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); if (c.tagName === 'IMG') c.alt = ''; track.appendChild(c); });
    vp.appendChild(track);
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'm-pause'; btn.setAttribute('aria-label', 'Jeda gerakan');
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
    btn.addEventListener('click', () => { const p = wrap.classList.toggle('is-paused'); btn.setAttribute('aria-label', p ? 'Lanjutkan gerakan' : 'Jeda gerakan'); btn.innerHTML = p ? '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" fill="currentColor"/></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'; });
    vp.addEventListener('mouseenter', () => wrap.classList.add('is-hover'));
    wrap.appendChild(vp); wrap.appendChild(btn);
    el.innerHTML = ''; el.style.display = 'block'; el.appendChild(wrap);
  });

  // progress bar & toggle
  if (document.body.hasAttribute('data-progress')) { const p = document.createElement('div'); p.className = 'm-progress'; p.setAttribute('aria-hidden', 'true'); p.setAttribute('data-figma-ignore', ''); document.body.appendChild(p); }
  const tg = document.createElement('button'); tg.type = 'button'; tg.className = 'm-toggle'; tg.setAttribute('data-figma-ignore', '');
  tg.addEventListener('click', () => { localStorage.setItem(KEY, isOn() ? 'off' : 'on'); apply(); if (isOn()) observeAll(); });
  document.body.appendChild(tg);

  /* ---------- reveal saat masuk viewport ---------- */
  let io;
  function observeAll() {
    if (io) io.disconnect();
    io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    $$('[data-reveal]:not(.is-in), [data-split]:not(.is-in), .m-img[data-wipe]:not(.is-in), [data-expand]:not(.is-in)').forEach(el => io.observe(el));
    requestAnimationFrame(() => $$('[data-drop]').forEach(el => el.classList.add('is-in')));
    // pengaman: bila observer tidak terpicu (mis. di iframe berskala), munculkan yang sudah ada di layar
    setTimeout(() => {
      const vh = window.innerHeight;
      $$('[data-reveal]:not(.is-in), [data-split]:not(.is-in), .m-img[data-wipe]:not(.is-in), [data-expand]:not(.is-in)').forEach(el => {
        const r = el.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) el.classList.add('is-in');
      });
    }, 1500);
  }

  /* ---------- penggaris tumbuh kembang ---------- */
  $$('[data-ruler]').forEach(r => {
    const marks = Array.from(r.children);
    const target = marks.findIndex(m => m.classList.contains('is-now'));
    if (target < 0 || !isOn()) return;
    marks.forEach(m => m.classList.remove('is-now'));
    let i = marks.length - 1; marks[i].classList.add('is-now');
    setTimeout(function step() {
      if (i <= target) return;
      marks[i].classList.remove('is-now'); i--; marks[i].classList.add('is-now');
      setTimeout(step, 520);
    }, 900);
  });

  /* ---------- efek yang mengikuti scroll ---------- */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let ticking = false;
  function onScroll() {
    ticking = false; if (!isOn()) return;
    const vh = window.innerHeight;
    $$('.m-img[data-parallax]').forEach(w => {
      const r = w.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const amt = parseFloat(w.dataset.parallax || '0.12');
      const c = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      w.firstElementChild.style.setProperty('--px-y', (c * amt * -100).toFixed(1) + 'px');
    });
    $$('[data-scale-scroll]').forEach(el => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.7), 0, 1);
      el.style.setProperty('--s', (0.86 + 0.14 * p).toFixed(4));
    });
    $$('[data-scrub]').forEach(el => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      const words = el.querySelectorAll('.m-sw'); const n = words.length;
      words.forEach((w, i) => w.style.setProperty('--o', clamp(p * n * 1.15 - i, 0.18, 1).toFixed(3)));
    });
    const bar = document.querySelector('.m-progress');
    if (bar) bar.style.transform = 'scaleX(' + (window.scrollY / (document.documentElement.scrollHeight - vh)).toFixed(4) + ')';
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- tombol magnetik ---------- */
  if (finePointer) $$('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => { if (!isOn()) return; const r = el.getBoundingClientRect(); el.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 14}px, ${((e.clientY - r.top) / r.height - .5) * 12}px)`; });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });

  reduce.addEventListener('change', () => { apply(); if (isOn()) observeAll(); });
  apply();
  if (isOn()) { observeAll(); onScroll(); } else { $$('[data-reveal],[data-split],.m-img[data-wipe],[data-expand],[data-drop]').forEach(el => el.classList.add('is-in')); }
})();
