# Referensi Template — Framer & Webflow

Tanggal: 2026-12-05. Hanya referensi pola; tidak ada yang dibeli/di-remix.

> **Metode:** font, warna, radius **diukur dari HTML/CSS demo**. Hero semua 8 demo **dicek visual di Chrome (desktop 1440px, 5 Des)**. **Tampilan mobile belum dicek** (jendela tidak bisa di-resize).

## Hasil cek visual (ringkas)

| Template | Kesan visual | Skor kecocokan |
|---|---|---|
| **Milestones** | Krem + serif hijau tua, foto anak hangat, penggaris tumbuh kembang, akordeon layanan. Tenang & kredibel | ★★★★★ |
| **The Practice** | Blush-krem, nav pill, serif italic sebagai aksen, kartu pastel. Hangat tapi agak "lifestyle dewasa" | ★★★★ |
| **Nestling** | Hero foto keluarga di rumah full-bleed, judul putih + kata emas, nav pill, CTA plum, ticker kredensial. Hangat, tapi teks putih di atas foto berisiko kontras | ★★★★ |
| **Paedia** | Foto dokter-anak, sans bold, tombol kuning. Rapi tapi generik "klinik" | ★★★ (struktur) |
| **Mindbricks** | Off-white, serif tipis Marcellus, foto remaja dokumenter. Elegan, terlalu tipis untuk AA | ★★★ (struktur) |
| **Mentora** | Sage-abu pucat, hero kontras sangat rendah (teks hijau muda di abu) | ★★ |
| **PeaceMind** | Foto danau berkabut, teks putih tipis di atas foto, nuansa wellness/spa — tidak cocok | ★ |
| **Bloomtalk** | Krem + navy, outline tebal, stiker, highlight biru — playful/ramai. Konten saja | ★★ (konten) |

## Framer

| Template | Harga | Listing | Demo | Peran untuk TamTam |
|---|---|---|---|---|
| **The Practice** | Gratis | [listing](https://www.framer.com/marketplace/templates/the-practice/) | [demo](https://thepractice.framer.website/) | **Arah visual utama** |
| **Milestones** | Gratis | [listing](https://www.framer.com/marketplace/templates/milestones/) | [demo](https://milestones-pediatrics.framer.website/) | **Arah visual + nuansa anak/orang tua** |
| **Mindbricks** | Gratis | [listing](https://www.framer.com/marketplace/templates/mindbricks/) | [demo](https://mindbricks.framer.website/) | Struktur CMS Expert ↔ Layanan |
| **Bloomtalk** | $49 | [listing](https://www.framer.com/marketplace/templates/bloomtalk/) | [demo](https://numerous-colors-149306.framer.app/) | Pola konten konversi (gaya visual **tidak** dipakai) |

### The Practice
- **Dicek visual (Chrome, 1440px, 5 Des):** latar blush-krem, nav pill melayang + CTA gelap "Book a consult", heading sans besar dengan kata kunci *serif italic*, label pill kecil ("About the practice"), kartu pendekatan bernomor 01/02 berwarna pastel (biru/lime), foto hangat golden-hour. Animasi reveal blur saat scroll → wajib dimatikan saat `prefers-reduced-motion`. Teks abu di kartu pastel terlihat kontras rendah.
- Font Instrument Serif (heading) + Switzer (body); krem `#fbf6ee`, ink `#141711`; radius kartu 22–28px, pill 100px. Foto ruang terapi bercahaya, tanaman, sofa.
- **Pinjam:** strip prinsip ("Evidence-based, never clinical"), tag penenang ("Tanpa rujukan", "Konsultasi awal"), alur 4 langkah "Mulai pelan-pelan", catatan darurat di dekat form, **halaman Aksesibilitas**, pola halaman lokasi "Cara ke sini / Ruang kami" → diulang per cabang.

### Milestones
- **Dicek visual (Chrome, 1440px, 5 Des):** **paling pas untuk TamTam.** Hero split: serif hijau tua besar "Every inch of growing up, looked after." + foto anak tersenyum full-bleed radius besar + **penggaris tinggi badan** sebagai elemen ilustratif. CTA pill hijau tua. Daftar layanan berupa akordeon bergaris dengan meta di kanan ("Speech, sleep, big feelings"); kartu jadwal mengambang di atas foto. Tenang, banyak ruang, kontras teks baik.
- Fraunces (serif) + Figtree (body) + Caveat (aksen tulisan tangan); krem `#fbf6ea`, hijau tua `#17302a`, sage `#e4ebdd`, kuning lembut `#f4cd5c`. Listing mengklaim keyboard-friendly, focus terlihat, reduced motion.
- **Pinjam:** palet krem–hijau tua–sage (cocok untuk AA), **jadwal interaktif per usia → "Tahap perkembangan anak per usia"**, FAQ suara orang tua, halaman "Mulai di Sini" untuk orang tua baru.

### Mindbricks
- Marcellus + Inter; off-white `#fffdf5`, olive `#2b3522`, peach `#fedac2`.
- **Pinjam:** relasi CMS Layanan ↔ Expert (halaman Terapi Wicara menampilkan terapis wicara), baris gelar di kartu expert, koleksi & halaman Testimoni.

### Bloomtalk (konten saja)
- IA hampir sama dengan TamTam (terapi wicara & okupasi anak), tapi visual ramai/playful.
- **Pinjam:** **kuis skrining tumbuh kembang singkat → CTA konsultasi**, penjelasan asesmen, poin kepercayaan ("orang tua ikut di ruang terapi", "laporan tertulis berkala"), cerita orang tua dengan usia anak, FAQ "tanda anak perlu terapi".

### Kandidat lain (tidak dipilih)
- TherapyCare — [listing](https://www.framer.com/marketplace/templates/therapycare/): beranda dibuka tabel harga, fokus konseling dewasa.
- Littlesteps — [listing](https://www.framer.com/marketplace/templates/littlesteps/): pediatri medis, gaya kekanakan, gambar AI. Font body **Atkinson Hyperlegible** layak dipertimbangkan untuk keterbacaan.

## Webflow

| Template | Harga | Listing | Demo | Peran untuk TamTam |
|---|---|---|---|---|
| **Nestling** | $79 | [listing](https://webflow.com/templates/html/nestling-website-template) | [demo](https://nestling-wbs.webflow.io/) | **Arah visual utama + section kepercayaan orang tua** |
| **Paedia** | $59 | [listing](https://webflow.com/templates/html/paedia-website-template) | [demo](https://paedia-wbs.webflow.io/) | **Struktur IA klinik anak** (listing menyebut terapi wicara & okupasi) |
| **Mentora** | $79 | [listing](https://webflow.com/templates/html/mentora-website-template) | [demo](https://mentora-128.webflow.io/home-1) | Halaman Lokasi & Appointment, CMS Program |
| **PeaceMind** | $59 | [listing](https://webflow.com/templates/html/peacemind-website-template) | [demo](https://peacemind-wbs.webflow.io/) | Logika palet (navy + krem + 1 aksen hangat), hero → form booking |

### Nestling
- Krem `#f0e9dd`/`#ede3d2`, plum `#5e1f35` (10.1:1 di krem ✅), teks coklat tua `#2a1620`, sage `#a9c4a0`, lavender `#b5aee6`, emas `#d4a24a` (2.3:1 ❌ dekoratif saja). Parkinsans + Inter; tombol pill, kartu radius 20–30px.
- Section: hero + blok booking cepat → layanan → "Every family, every stage" → keamanan & verifikasi → layanan per usia → 3 langkah → profil caregiver → testimoni → FAQ orang tua → CTA.
- **Pinjam:** section keamanan/verifikasi → **kredensial & sertifikasi terapis**; "per usia" → **program per usia/kebutuhan**; 3 langkah mulai; FAQ orang tua; layout detail profil (pengalaman, bahasa, spesialisasi). Buang bagian harga & marketplace.

### Paedia
- Aubergine `#3c1c34`, kuning `#fad119`, amber `#feb533` (1.8:1 ❌). Inter Tight + Inter. Kuning terlalu ramai → ganti sand hangat.
- Halaman: About, Services, Team (CMS + detail), Case Studies (CMS), Events (CMS), Stories, Blog, FAQ, Contact.
- **Pinjam:** **CMS Events → pelatihan guru & workshop sekolah**; **case study dengan hasil → cerita kemajuan anak** (anonim, dengan izin); Team + detail; pita statistik; CTA "Jadwalkan dengan expert kami".

### Mentora
- Teal tua `#103739` (11.3:1 ✅), sage `#719475` (3.4:1 ❌ perlu digelapkan). Funnel Sans + Lato. Nuansa klinis dingin, lebih "kesehatan mental dewasa".
- **Pinjam:** CMS Sessions → **koleksi Program** (ABA, Wicara, OT, SI, Psikologi); halaman Lokasi (diperluas ke 4 cabang); halaman Appointments; success stories + detail.

### PeaceMind
- Off-white hangat `#fdf6ee`, navy `#294865` (8.9:1 ✅), coral `#f08e80` (2.4:1 ❌ aksen saja). Poppins. Template paling tipis (tanpa CMS tim; demo masih ada sisa copy optik).
- **Pinjam:** section split hero → form booking, trio "Kenapa kami", pita logo mitra (sekolah/lembaga). Logika warnanya dekat dengan TamTam: **basis gelap + krem + coral sebagai aksen**.

### Kandidat lain (tidak dipilih)
- Rainbow ($79) — struktur klinik anak lengkap (Doctors CMS, jam kerja), tapi cyan 2.0:1 & terasa dingin.
- InHarmony ($49) — pasangan DM Serif Display + DM Sans bagus; terlalu sedikit halaman, konten dewasa.
- Mindix, Growthway, Kidocare (gaya daycare playful), Curewell, Therapia, Therapix, Mindlz, Mendwell, Psychology — konten dewasa / gaya tidak cocok.

## Celah yang tidak ditutup template mana pun
- Grid **4 cabang** (foto, alamat, jam, peta, WA & booking per cabang).
- Jalur **Sekolah & Lembaga** (pelatihan guru, shadow teacher, kemitraan inklusi).

## Pola umum
- **Semua kandidat** punya minimal 1 warna aksen yang gagal AA untuk teks → aksen hanya dekoratif, teks pakai warna gelap (≥ 4.5:1). Sama dengan masalah coral TamTam (D4).
- **Tidak ada** yang punya koleksi multi-cabang → buat CMS **Cabang** sendiri: alamat, peta, jam, WA, layanan tersedia, expert di cabang.

## Arah sementara (bahan tahap eksplorasi)
| Aspek | Sumber |
|---|---|
| Visual / tone | **The Practice** (Framer) + **Nestling** (Webflow); palet krem–hijau tua dari **Milestones** sebagai alternatif |
| Struktur IA & CMS | **Paedia** (Team, Events, Case Studies) + **Mindbricks** (relasi Layanan ↔ Expert) |
| Lokasi & booking | **Mentora** (Location, Appointments) → diperluas 4 cabang; split hero → form dari **PeaceMind** |
| Konten konversi | **Bloomtalk** (kuis skrining, tanda anak perlu terapi), dibuat tenang |

Kandidat 3 arah eksplorasi:
1. **Warm Editorial** — krem + ink + coral gelap, serif heading (The Practice).
2. **Soft Sage Clinical** — krem + hijau tua + sage (Milestones / Mentora).
3. **Plum Nurture** — krem + plum + sage, sans bulat (Nestling).
