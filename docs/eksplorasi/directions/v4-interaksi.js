/* TamTam v4 — data konten + interaksi (tanpa dependency).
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

  const CONCERNS = {
    bicara: { svc: 'wicara', text: 'Keterlambatan bicara bisa punya banyak penyebab. Terapis wicara akan menilai pemahaman bahasa, cara anak mengungkapkan keinginan, dan kejelasan bicaranya.' },
    tantrum: { svc: 'aba', text: 'Tantrum dan sulit fokus sering punya pola. Analis perilaku membantu mengenali pemicunya dan mengajarkan cara baru yang lebih efektif bagi anak.' },
    mandiri: { svc: 'okupasi', text: 'Terapi okupasi melatih motorik dan bina diri — makan, berpakaian, ke toilet — langkah demi langkah sesuai kesiapan anak.' },
    sensorik: { svc: 'sensori', text: 'Reaksi berlebihan pada suara atau sentuhan bisa berkaitan dengan cara anak mengolah sensorik. Sensori integrasi membantu anak merasa lebih nyaman.' },
    belajar: { svc: 'remedial', text: 'Kesulitan membaca dan menulis perlu dipetakan dulu. Terapi remedial memberi pendampingan belajar yang terstruktur dan sabar.' },
    sekolah: { svc: 'psikologi', text: 'Asesmen kesiapan sekolah melihat kemampuan kognitif, sosial-emosional, dan kemandirian anak, lalu memberi rekomendasi untuk orang tua dan guru.' }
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

  /* ---------------- booking → WhatsApp ---------------- */
  const form = $('#booking'), fCabang = $('#f-cabang'), fNeed = $('#f-kebutuhan'), fAge = $('#f-usia'), bNote = $('#booking-note'), bBtn = $('#booking-submit');
  function syncBooking() {
    const b = BRANCHES[fCabang.value];
    if (!b.wa) { bBtn.disabled = true; bNote.textContent = 'Nomor WhatsApp cabang Semarang segera tersedia. Sementara, hubungi cabang lain atau email thetamtam.official@gmail.com.'; }
    else { bBtn.disabled = false; bNote.textContent = `Akan membuka WhatsApp TamTam ${b.short} (${b.phone}) dengan pesan yang sudah terisi.`; }
  }
  fCabang.addEventListener('change', syncBooking); syncBooking();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const b = BRANCHES[fCabang.value]; if (!b.wa) return;
    const need = fNeed.value, age = fAge.value.trim();
    const msg = `Halo TamTam ${b.short}, saya ingin konsultasi untuk anak saya${age ? ' (usia ' + age + ')' : ''}. Kebutuhan: ${need}. Mohon info jadwal konsultasi. Terima kasih.`;
    window.open(`https://wa.me/${b.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
  function prefill(needLabel, branchKey) {
    if (needLabel) { const opt = Array.from(fNeed.options).find(o => o.value === needLabel); if (opt) fNeed.value = opt.value; }
    if (branchKey) { fCabang.value = branchKey; syncBooking(); }
    scrollToEl(form); setTimeout(() => fCabang.focus({ preventScroll: true }), reduce() ? 0 : 600);
    announce('Formulir booking sudah diisi: ' + fNeed.value + (branchKey ? ', cabang ' + BRANCHES[branchKey].short : '') + '.');
  }
  $$('[data-prefill]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); prefill(el.dataset.prefill || null, el.dataset.branch || null); }));

  /* ---------------- booking melayang ---------------- */
  const sticky = $('#sticky-book');
  new IntersectionObserver(([en]) => sticky.classList.toggle('is-shown', !en.isIntersecting && en.boundingClientRect.top < 0)).observe(form);

  /* ---------------- kartu kekhawatiran ---------------- */
  const cPanel = $('#concern-panel');
  $$('.concern').forEach(btn => btn.addEventListener('click', () => {
    const was = btn.getAttribute('aria-expanded') === 'true';
    $$('.concern').forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (was) { cPanel.hidden = true; return; }
    btn.setAttribute('aria-expanded', 'true');
    const c = CONCERNS[btn.dataset.concern], s = SERVICES[c.svc];
    $('#cp-title', cPanel).textContent = s.title;
    $('#cp-text', cPanel).textContent = c.text;
    $('#cp-img', cPanel).src = IMG + s.img; $('#cp-img', cPanel).alt = '';
    $('#cp-more', cPanel).dataset.svc = c.svc;
    $('#cp-book', cPanel).dataset.prefill = s.title === 'Layanan Psikologi' ? 'Asesmen Kesiapan Sekolah / Tes IQ' : s.title.replace('Terapi Sensori Integrasi', 'Sensori Integrasi').replace('Applied Behavior Analysis (ABA)', 'Terapi ABA');
    cPanel.hidden = false;
    cPanel.focus({ preventScroll: true });
  }));
  $('#cp-close').addEventListener('click', () => { cPanel.hidden = true; const open = $('.concern[aria-expanded="true"]'); if (open) { open.setAttribute('aria-expanded', 'false'); open.focus(); } });
  $('#cp-book').addEventListener('click', e => prefill(e.currentTarget.dataset.prefill));
  $('#cp-more').addEventListener('click', e => openService(e.currentTarget.dataset.svc, e.currentTarget));

  /* ---------------- area holistik ---------------- */
  const areaBtn = $('#area-toggle');
  areaBtn.addEventListener('click', () => {
    const open = areaBtn.getAttribute('aria-expanded') === 'true';
    $$('.area.is-extra').forEach(a => (a.hidden = open));
    areaBtn.setAttribute('aria-expanded', String(!open));
    areaBtn.textContent = open ? '+4 lainnya' : 'Tampilkan lebih sedikit';
  });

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
  $('#d-book').addEventListener('click', e => { dlg.close(); prefill(e.currentTarget.dataset.prefill); });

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
    mapBook.dataset.branch = key;
  }
  $$('.loc').forEach(l => l.addEventListener('click', () => selectBranch(l.dataset.branch)));
  selectBranch('puri');
})();
