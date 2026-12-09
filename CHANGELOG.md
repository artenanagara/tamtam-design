# Changelog: TamTam Therapy Centre Redesign

Format dan aturan: `~/Documents/AGENTS.md` bagian Changelog. Terbaru di atas.

## [Belum dirilis]

## 2026-12-09
### Ditambah (rilis)
- Repo GitHub `artenanagara/tamtam-design` (publik) + deploy Vercel `https://tamtam-design.vercel.app` (`/` → compare, `/v5`, `/v6`). `vercel.json` dan `.gitignore` ditambahkan.

### Diubah
- `compare.html`: lebar halaman menyesuaikan 6 kolom, judul mencantumkan v5 & v6.
- Hero v6 dibuat lebih ceria: latar gradasi peach → pink, sapaan tulisan tangan "Halo, Ayah & Bunda!" (matahari melambai), kata "anak" dan "potensi" berwarna, pelangi pastel yang terbuka di belakang tiga foto (lengkung, lingkaran, blob), gelembung "Bermain · Belajar · Tumbuh" yang mengambang, konfeti dan awan. Arsip sebelumnya: `directions/_archive/f-santai-v6-v2.html`.
- v6 Santai dibuat lebih fun tanpa kembali ke gaya stiker v5: doodle pastel (matahari, bintang kelip, hati, awan, bunga) yang bergoyang pelan di hero, pernyataan, testimoni, beasiswa, dan CTA; pita kata berjalan setelah hero ("Bermain · Belajar · Tumbuh …", ada tombol jeda); garis gelombang di bawah kata kunci; kartu angka berbentuk organik + ikon; kartu layanan berwarna-warni (peach, blush, butter, mint, lilac `#EEE6FA`) di pita krem; bingkai foto expert berbeda bentuk; nomor langkah & kekhawatiran memantul saat hover; CTA berkonfeti. Semua gerak mati saat reduced motion. Versi sebelumnya: `directions/_archive/f-santai-v6-v1.html`.

### Ditambah
- **v6 Santai** `docs/eksplorasi/directions/f-santai-v6.html`: versi fun yang lebih tenang dari v5 (permintaan user: "jangan kayak gitu, lebih santai"). Konten & interaksi B final. Palet pastel peach `#FFE9DC`, blush `#FCE4EC`, butter `#FFF3D6`, mint `#E6F4EC`, tombol oranye lembut `#FFA06B`, teks plum `#3A2A35`; Quicksand + Nunito, kata kunci pakai tulisan tangan Caveat. Tanpa garis tebal, bayangan padat, atau elemen miring; foto berbentuk blob/lengkung, gumpalan warna blur di latar, catatan kecil mengambang di hero, 4 langkah dihubungkan jalur putus-putus. Penggaris v5 tidak dipakai. Semua teks ≥4.5:1. Ditambahkan ke `compare.html`.
- **v5 Ceria** `docs/eksplorasi/directions/e-ceria-v5.html` (eksplorasi "fun"): konten & interaksi B final (`b-interaksi.js`) dengan gaya ceria oranye `#FF8A3D` + pink `#FF9BC6` + kuning `#FFD34D`, teks plum `#2A1630`, Fredoka + Nunito. Motif penggaris tinggi badan di hero (penanda naik ke "Hari ini"), pita ukur untuk angka, penggaris horizontal untuk 4 langkah. Tombol/kartu bergaya stiker (garis tebal + bayangan padat), foto polaroid, testimoni sebagai gelembung bicara, foto expert berbentuk lengkung, section sekolah magenta `#9E1F5C`. Dekorasi hanya bentuk (bintang/bunga), animasi mengambang mati saat reduced motion. Semua pasangan teks ≥5.0:1. Ditambahkan ke `compare.html`.

## 2026-12-05
### Diubah (lanjutan)
- A & C: ditambah section Sekolah ringkas seperti B (tab Guru/Orang tua, 6 topik + "Lihat semua", foto, 3 kegiatan; C juga panel logo mitra) dengan warna masing-masing; interaksi di `directions/sekolah-interaksi.js`. Menu "Untuk Sekolah" kini menuju section ini. Arsip: `_archive/a-soft-sage-v3.html`, `_archive/c-plum-nurture-v2.html`.
- B: tiap tab pelatihan menampilkan 6 topik; sisanya lewat tombol "Lihat semua N topik" (aria-expanded, fokus ke topik pertama yang baru muncul).
- B: topik pelatihan di section Sekolah jadi daftar 2 kolom polos (titik kecil + garis tipis), bukan chip berbingkai.
- B: section Sekolah diringkas ±separuh tinggi: 2 kolom (judul, deskripsi, tab + topik kecil, CTA | foto setinggi kolom), lalu 3 kegiatan sebagai kartu ringkas sebaris dan panel logo. Arsip: `_archive/b-warm-editorial-v4.html`.
- A/B/C: teks tombol selalu satu baris (`white-space:nowrap`); kolom kanan hero B dilebarkan 400 → 440px agar dua tombol muat sebaris.
- B: form booking kalimat dihapus; booking lewat bagian Lokasi → WhatsApp cabang (D10). Foto Pendekatan hanya berganti saat prinsip diklik (bukan hover). Hover kartu artikel & layanan diganti: foto membesar di dalam bingkai + judul coral + panah (tanpa kartu terangkat/bayangan). Logo mitra jadi satu panel 9 kolom bersekat (tanpa ruang kosong), grayscale → berwarna saat hover. Arsip: `_archive/b-warm-editorial-v3.html`.
- A: penggaris tumbuh kembang dibuat ulang jadi penggaris tinggi badan (strip kuning, skala 60–140 cm, garis ukur, penanda coral naik ke "Hari ini", label tahap di atas foto). Arsip: `_archive/a-soft-sage-v2.html`.

### Diperbaiki
- Foto dengan efek wipe (hero A & B) bisa tidak pernah muncul: `clip-path` dipindah dari pembungkus yang dipantau IntersectionObserver ke `<img>`; `motion.js` diberi pengaman yang memunculkan elemen di layar setelah 1,5 detik, dan pembungkus gambar di panel tertutup tidak lagi berlebar 0.

### Diubah
- Arah A dan C dibuat premium-korporat (D9): A memakai Geist + hijau klinis, C memakai Manrope + aubergine/emas; top bar, header penuh, radius kecil, kartu berbingkai. Versi lama di `directions/_archive/{a-soft-sage,c-plum-nurture}-v1.html`.
- B final dibuat lebih premium-korporat (D8): Inter Tight + Inter, palet netral, radius lebih kecil, top bar & header penuh, hero rata kiri + baris angka, eyebrow bernomor dengan garis, kartu layanan & harga, CTA gelap. Versi sebelumnya diarsip di `directions/_archive/b-warm-editorial-v2.html`.

### Ditambah
- **B final** `directions/b-warm-editorial.html` + `b-interaksi.js`: konten & interaksi v4 dalam gaya editorial rapi (booking kalimat, daftar kekhawatiran bernomor, timeline, nomor seksi 01–11). Pendekatan Kami interaktif: prinsip 01–04 accordion + foto berganti, chip 10 area dengan hover/klik + deskripsi (draf). B lama diarsip di `directions/_archive/b-warm-editorial-v1.html`; keputusan D7.
- v4 konten lengkap + interaktif (`v4-interaksi.js`): mega menu, booking → WhatsApp per cabang, panel kekhawatiran, dialog layanan, carousel testimoni, filter expert, tab pelatihan, peta cabang, visi-misi, beasiswa, FAQ, artikel, footer lengkap.
- v4 Beranda `directions/d-gabungan-v4.html` (basis B + bagian A & C), ditambahkan ke `compare.html`; keputusan D5.
- Lapisan animasi `directions/motion.css` + `motion.js` di keempat versi (reduced-motion, tombol matikan, jeda marquee); keputusan D6.
- Eksplorasi Beranda 3 arah: `docs/eksplorasi/directions/{a-soft-sage,b-warm-editorial,c-plum-nurture}.html`, `compare.html`, `explore.md` (rekomendasi: A + widget booking C + blok sekolah B).
- Project dibuat: struktur folder, README, AGENTS.
- `docs/brief.md`: brief + Information Architecture v1.
- `docs/riset/audit-situs-lama.md`: audit UX/aksesibilitas tamtam.co.id.
- `docs/riset/referensi-template.md`: kurasi template Framer & Webflow (8 shortlist) + 3 kandidat arah eksplorasi.
- `docs/decisions.md`: keputusan awal D1–D4.
