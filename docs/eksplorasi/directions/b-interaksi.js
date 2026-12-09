/* TamTam B final — data konten + interaksi (tanpa dependency).
   Sumber data: situs tamtam.co.id (Des 2026). Copy bertanda DRAF perlu ditinjau klien. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const IMG = 'https://tamtam.co.id/konten/uploads/';

  /* ---------------- data ---------------- */
  const BRANCHES = {
    puri: { name: 'Puri, Jakarta Barat', short: 'Puri', wa: '6281313222148', phone: '0813-1322-2148', address: 'Jl. Pulau Panjang VI Blok M7 No.28, Kembangan Utara, Kembangan, Jakarta Barat' },
    sukabumi: { name: 'Sukabumi', short: 'Sukabumi', wa: '6285211552548', phone: '0852-1155-2548', address: 'Jl. Surya Kencana No. 95, Selabatu, Cikole, Kota Sukabumi' },
    garut: { name: 'Garut', short: 'Garut', wa: '6281220633311', phone: '0812-2063-3311', address: 'Ruko Intan Business Center (IBC) Blok C No. 27-28, Jl. Pramuka, Pakuwon, Garut Kota' },
    semarang: { name: 'Semarang', short: 'Semarang', wa: null, phone: null, address: 'Jl. Plampitan No. 80, Bangun Harjo, Semarang Tengah, Kota Semarang' }
  };

  const SERVICES = {
    konsultasi: { title: 'Konsultasi & Asesmen', img: '2026/03/Wawancara-dan-Observasi-Terintegrasi-Anak-The-TamTam-Therapy-Centre.webp',
      lead: 'Program wawancara yang terintegrasi dengan proses observasi anak, sehingga prioritas program lebih tepat sasaran.',
      who: ['Orang tua yang baru mulai mencari tahu kebutuhan anak', 'Anak yang belum pernah diasesmen', 'Lembaga yang ingin memetakan kebutuhan siswa'],
      what: ['Wawancara orang tua', 'Observasi anak', 'Rekomendasi prioritas program'],
      by: 'Psikolog anak, analis perilaku klinis, dan terapis wicara', price: 'Mulai Rp 500.000 / anak (nilai khusus untuk lembaga/instansi pendidikan)' },
    aba: { title: 'Applied Behavior Analysis (ABA)', img: '2026/03/Terapi-Applied-Behavior-Analysis-ABA-untuk-Anak-The-TamTam-Therapy-Centre.webp',
      lead: 'Metode terapi yang efektif untuk membangun keterampilan dan mengoptimalkan potensi anak berkebutuhan khusus, terutama Autism Spectrum Disorder (ASD).',
      who: ['Anak dengan ASD', 'Anak yang sering tantrum atau sulit mengikuti instruksi', 'Anak yang perlu membangun kemandirian'],
      what: ['Kepatuhan & mengikuti instruksi', 'Komunikasi fungsional', 'Kemandirian sehari-hari', 'Keterampilan sosial'],
      by: 'Analis perilaku klinis dan terapis' },
    wicara: { title: 'Terapi Wicara', img: '2026/03/Terapi-Wicara-Anak-untuk-Komunikasi-dan-Bahasa-di-The-TamTam-Therapy-Centre-Jakarta.webp', draft: true,
      lead: 'Membantu anak memahami dan menggunakan bahasa untuk berkomunikasi, dari kata pertama hingga percakapan.',
      who: ['Anak yang terlambat bicara', 'Anak dengan artikulasi kurang jelas', 'Anak yang kesulitan memahami instruksi'],
      what: ['Bahasa reseptif & ekspresif', 'Artikulasi', 'Komunikasi dua arah', 'Oral motor'],
      by: 'Terapis wicara' },
    okupasi: { title: 'Terapi Okupasi', img: '2026/03/Terapi-Okupasi-Anak-untuk-Kemandirian-Sehari-hari-di-The-TamTam-Therapy-Centre.webp', draft: true,
      lead: 'Melatih keterampilan motorik dan aktivitas sehari-hari agar anak makin mandiri di rumah dan sekolah.',
      who: ['Anak yang belum bisa makan atau berpakaian sendiri', 'Anak dengan motorik halus/kasar yang tertinggal', 'Anak yang kesulitan memegang alat tulis'],
      what: ['Motorik halus & kasar', 'Bina diri (makan, berpakaian, toilet)', 'Koordinasi', 'Kesiapan menulis'],
      by: 'Terapis okupasi' },
    sensori: { title: 'Terapi Sensori Integrasi', img: '2026/03/Kegiatan-Terapi-Sensori-Integrasi-Anak-di-The-TamTam-Therapy-Centre.webp', draft: true,
      lead: 'Membantu anak mengolah dan merespons rangsang sensorik — suara, sentuhan, dan gerak — dengan lebih nyaman.',
      who: ['Anak yang sangat sensitif atau justru kurang responsif terhadap rangsang', 'Anak yang sulit tenang atau terus bergerak', 'Anak yang menghindari tekstur tertentu'],
      what: ['Regulasi diri', 'Keseimbangan & kesadaran tubuh', 'Toleransi terhadap rangsang', 'Atensi'],
      by: 'Terapis sensori integrasi' },
    remedial: { title: 'Terapi Remedial', img: '2026/03/Terapi-Remedial-untuk-Anak-dengan-Kesulitan-Belajar-di-The-TamTam-Therapy-Centre.webp', draft: true,
      lead: 'Pendampingan belajar terstruktur untuk anak dengan kesulitan membaca, menulis, dan berhitung.',
      who: ['Anak dengan kesulitan belajar', 'Anak yang tertinggal di kelas', 'Anak dengan disleksia atau diskalkulia (setelah asesmen)'],
      what: ['Membaca', 'Menulis', 'Berhitung', 'Strategi belajar'],
      by: 'Terapis remedial' },
    psikologi: { title: 'Layanan Psikologi', img: '2026/03/Asesmen-Kesiapan-Sekolah-Tes-IQ-Anak-di-The-TamTam-Therapy-Centre.webp',
      lead: 'Asesmen kesiapan sekolah dan tes IQ anak untuk membantu orang tua memahami kebutuhan perkembangan serta potensi akademis anak secara tepat.',
      who: ['Anak yang akan masuk TK/SD', 'Orang tua yang ingin memahami potensi anak', 'Sekolah yang menyiapkan tahun ajaran baru'],
      what: ['Asesmen kesiapan sekolah', 'Tes IQ anak', 'Laporan & rekomendasi untuk orang tua dan guru'],
      by: 'Psikolog klinis' }
  };

  const TESTIMONIALS = [
    { q: 'Saya senang TamTam memberi kesan aman dan nyaman untuk anak saya, sehingga dia senang melewati setiap sesi.', n: 'Bunda Ghitami', r: 'Orang tua' },
    { q: 'Sejak 3 bulan bergabung bersama TamTam, banyak perubahan anak saya yang saya lihat, seperti aktivitas motoriknya saat membuka dan menutup pintu.', n: 'Bunda Umar', r: 'Orang tua · sebelumnya terapi di rumah sakit' },
    { q: 'Terapis dan admin menyampaikan informasi dengan singkat dan mudah dimengerti orang tua.', n: 'Bunda Muthia Khanza', r: 'Orang tua' },
    { q: 'Terima kasih atas kolaborasi asesmen dan observasi kesiapan perkembangan anak sekolah menuju tahun ajaran baru 2025/2026.', n: 'Azmy Fitriyani, S.Pd., Dipl.Montessori', r: 'Kepala Sekolah TK PGRI An-Nahl Sukabumi' }
  ];

  /* ---------------- util ---------------- */
  const reduce = () => !document.documentElement.classList.contains('m');
  const scrollToEl = el => el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
  const live = $('#live');
  const announce = msg => { live.textContent = ''; setTimeout(() => (live.textContent = msg), 50); };

  /* ---------------- menu Layanan ---------------- */
  const megaBtn = $('#mega-btn'), mega = $('#mega');
  const closeMega = () => { megaBtn.setAttribute('aria-expanded', 'false'); mega.hidden = true; };
  megaBtn.addEventListener('click', () => { const open = megaBtn.getAttribute('aria-expanded') === 'true'; megaBtn.setAttribute('aria-expanded', String(!open)); mega.hidden = open; if (!open) $('a', mega).focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mega.hidden) { closeMega(); megaBtn.focus(); } });
  document.addEventListener('click', e => { if (!mega.hidden && !mega.contains(e.target) && e.target !== megaBtn && !megaBtn.contains(e.target)) closeMega(); });
  $$('a', mega).forEach(a => a.addEventListener('click', closeMega));

  /* ---------------- booking → WhatsApp (tanpa form; cabang dipilih di bagian Lokasi) ---------------- */
  let currentBranch = 'puri';
  function bookWA(needLabel, branchKey) {
    const key = branchKey || currentBranch, b = BRANCHES[key];
    if (!b.wa) { scrollToEl($('#lokasi')); announce('Nomor WhatsApp cabang Semarang segera tersedia. Silakan pilih cabang lain.'); return; }
    const msg = `Halo TamTam ${b.short}, saya ingin konsultasi untuk anak saya${needLabel ? '. Kebutuhan: ' + needLabel : ''}. Mohon info jadwal konsultasi. Terima kasih.`;
    window.open(`https://wa.me/${b.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }
  $$('[data-prefill]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); bookWA(el.dataset.prefill || null, el.dataset.branch || null); }));

  /* ---------------- booking melayang: muncul setelah hero ---------------- */
  const sticky = $('#sticky-book');
  new IntersectionObserver(([en]) => sticky.classList.toggle('is-shown', !en.isIntersecting && en.boundingClientRect.top < 0)).observe($('.hero-gallery'));

  /* ---------------- pendekatan: prinsip (accordion) ---------------- */
  const pBtns = $$('.principle-btn');
  const aPhoto = $('#appr-photo'), aCap = $('#appr-cap'), aCapNum = $('#appr-cap-num');
  function swapPhoto(btn) {
    const src = IMG + btn.dataset.photo; if (aPhoto.src === src) return;
    const go = () => { aPhoto.src = src; aPhoto.alt = btn.dataset.alt; aPhoto.classList.remove('is-fading'); };
    if (document.documentElement.classList.contains('m')) { aPhoto.classList.add('is-fading'); setTimeout(go, 250); } else go();
    aCap.textContent = btn.dataset.cap; aCapNum.textContent = btn.querySelector('.principle-num').textContent;
  }
  pBtns.forEach(btn => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    pBtns.forEach(b => { b.setAttribute('aria-expanded', 'false'); $('#' + b.getAttribute('aria-controls')).hidden = true; });
    if (!open) { btn.setAttribute('aria-expanded', 'true'); $('#' + btn.getAttribute('aria-controls')).hidden = false; swapPhoto(btn); }
  }));

  /* ---------------- pendekatan: chip area ---------------- */
  const chips = $$('.chip[data-desc]'), areaDesc = $('#area-desc span');
  const AREA_HINT = areaDesc.textContent;
  const showArea = c => { areaDesc.innerHTML = `<strong>${c.textContent}</strong> — ${c.dataset.desc}.`; };
  const restoreArea = () => { const on = chips.find(c => c.getAttribute('aria-pressed') === 'true'); if (on) showArea(on); else areaDesc.textContent = AREA_HINT; };
  chips.forEach(c => {
    c.addEventListener('click', () => {
      const was = c.getAttribute('aria-pressed') === 'true';
      chips.forEach(x => x.setAttribute('aria-pressed', 'false'));
      c.setAttribute('aria-pressed', String(!was)); restoreArea();
    });
    c.addEventListener('pointerenter', () => showArea(c));
    c.addEventListener('focus', () => showArea(c));
    c.addEventListener('pointerleave', restoreArea);
    c.addEventListener('blur', restoreArea);
  });
  const areaBtn = $('#area-toggle');
  areaBtn.addEventListener('click', () => {
    const open = areaBtn.getAttribute('aria-expanded') === 'true';
    $$('.chip.is-extra').forEach(a => (a.hidden = open));
    areaBtn.setAttribute('aria-expanded', String(!open));
    areaBtn.textContent = open ? '+4 lainnya' : 'Lebih sedikit';
    if (!open) $('.chip.is-extra').focus();
  });

  /* topik pelatihan: 6 tampil, sisanya lewat "Lihat semua" */
  $$('.topics-more').forEach(btn => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true', list = $('#' + btn.getAttribute('aria-controls'));
    $$('li.is-extra', list).forEach(li => (li.hidden = open));
    btn.setAttribute('aria-expanded', String(!open));
    btn.firstChild.textContent = open ? `Lihat semua ${btn.dataset.total} topik ` : 'Tampilkan lebih sedikit ';
    if (!open) $('li.is-extra', list).setAttribute('tabindex', '-1'), $('li.is-extra', list).focus();
  }));

  /* tautan yang membuka tab pelatihan tertentu */
  $$('[data-open-tab]').forEach(a => a.addEventListener('click', () => { const t = $('#' + a.dataset.openTab); if (t) t.click(); }));

  /* ---------------- testimoni (tanpa autoplay) ---------------- */
  let ti = 0;
  const tq = $('#t-quote'), tn = $('#t-name'), tr = $('#t-role'), tc = $('#t-count'), dots = $('#t-dots');
  TESTIMONIALS.forEach((t, i) => { const d = document.createElement('button'); d.type = 'button'; d.className = 't-dot'; d.setAttribute('aria-label', `Testimoni ${i + 1}: ${t.n}`); d.addEventListener('click', () => showT(i)); dots.appendChild(d); });
  function showT(i) {
    ti = (i + TESTIMONIALS.length) % TESTIMONIALS.length; const t = TESTIMONIALS[ti];
    const fig = $('#t-figure'); fig.classList.remove('is-swap'); void fig.offsetWidth; fig.classList.add('is-swap');
    tq.textContent = `“${t.q}”`; tn.textContent = t.n; tr.textContent = t.r; tc.textContent = `${ti + 1} / ${TESTIMONIALS.length}`;
    $$('.t-dot', dots).forEach((d, k) => d.setAttribute('aria-current', k === ti ? 'true' : 'false'));
  }
  $('#t-prev').addEventListener('click', () => showT(ti - 1));
  $('#t-next').addEventListener('click', () => showT(ti + 1));
  showT(0);

  /* ---------------- dialog layanan ---------------- */
  const dlg = $('#svc-dialog'); let lastTrigger = null;
  function openService(key, trigger) {
    const s = SERVICES[key]; if (!s) return; lastTrigger = trigger || null;
    $('#d-img').src = IMG + s.img; $('#d-title').textContent = s.title; $('#d-lead').textContent = s.lead;
    $('#d-who').innerHTML = s.who.map(x => `<li>${x}</li>`).join('');
    $('#d-what').innerHTML = s.what.map(x => `<span class="area">${x}</span>`).join('');
    $('#d-by').textContent = s.by;
    $('#d-price').hidden = !s.price; $('#d-price').textContent = s.price || '';
    $('#d-draft').hidden = !s.draft;
    $('#d-book').dataset.prefill = key === 'psikologi' ? 'Asesmen Kesiapan Sekolah / Tes IQ' : key === 'konsultasi' ? 'Belum tahu, ingin konsultasi dulu' : key === 'aba' ? 'Terapi ABA' : key === 'sensori' ? 'Sensori Integrasi' : s.title;
    dlg.showModal();
  }
  $$('[data-svc]').forEach(el => { if (el.id === 'cp-more') return; el.addEventListener('click', e => { e.preventDefault(); openService(el.dataset.svc, el); }); });
  $('#d-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });
  $('#d-book').addEventListener('click', e => { dlg.close(); bookWA(e.currentTarget.dataset.prefill); });

  /* ---------------- filter expert ---------------- */
  $$('.filter-btn').forEach(b => b.addEventListener('click', () => {
    $$('.filter-btn').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true');
    const f = b.dataset.filter; let n = 0;
    $$('.exp').forEach(c => { const show = f === 'all' || c.dataset.group === f; c.hidden = !show; if (show) { n++; c.classList.add('is-in'); } });
    announce(`${n} expert ditampilkan.`);
  }));

  /* ---------------- tab pelatihan ---------------- */
  const tabs = $$('[role="tab"]', $('#train-tabs'));
  function selectTab(t) { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; selectTab(n); n.focus(); } });
  });

  /* ---------------- lokasi + peta ---------------- */
  const map = $('#map'), mapName = $('#map-name'), mapAddr = $('#map-addr'), mapWa = $('#map-wa'), mapPhone = $('#map-phone'), mapDir = $('#map-dir'), mapBook = $('#map-book');
  function selectBranch(key) {
    const b = BRANCHES[key];
    $$('.loc').forEach(l => l.setAttribute('aria-pressed', String(l.dataset.branch === key)));
    const q = encodeURIComponent('TamTam Therapy Centre ' + b.address);
    map.src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`; map.title = 'Peta lokasi TamTam ' + b.short;
    mapName.textContent = 'TamTam ' + b.name; mapAddr.textContent = b.address;
    mapDir.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
    if (b.wa) { mapWa.hidden = false; mapWa.href = `https://wa.me/${b.wa}`; mapPhone.textContent = b.phone; }
    else { mapWa.hidden = true; mapPhone.textContent = 'Nomor menyusul'; }
    mapBook.dataset.branch = key; currentBranch = key;
  }
  $$('.loc').forEach(l => l.addEventListener('click', () => selectBranch(l.dataset.branch)));
  selectBranch('puri');
})();
