# Eksplorasi: TamTam — Beranda

> Tahap 2 (skill `eksplorasi`). Bandingkan di `compare.html`. Riset formal (`insights.md`) dilewati atas permintaan user; arah merujuk temuan audit (`riset/audit-situs-lama.md`: A1–A4, U1–U7) dan referensi template (`riset/referensi-template.md`).
> Foto memakai foto asli yang sudah ada di tamtam.co.id (ditautkan, tidak diunduh) — sementara sampai foto baru dari Kak Nisa masuk.

| | Arah A | Arah B | Arah C |
|---|---|---|---|
| Nama | Soft Sage Clinical | Warm Editorial | Plum Nurture |
| Ide (1 kalimat) | Mulai dari kekhawatiran orang tua, lalu arahkan ke layanan yang tepat | Bangun kepercayaan lewat cerita: pendekatan, suara orang tua, wajah expert | Langsung ke tindakan: pilih cabang + kebutuhan, lanjut WhatsApp cabang |
| Menjawab temuan | U1, U2, A1 | U3, U5 | U2, U4, jalur B2B |
| Hipotesis | Orang tua yang cemas lebih cepat menemukan layanan bila mulai dari gejala yang mereka kenali, bukan nama terapi | Orang tua butuh percaya dulu sebelum menghubungi; cerita + wajah membangun kepercayaan | Banyak orang tua sudah siap menghubungi; mengurangi langkah ke WhatsApp menaikkan konsultasi |
| Struktur / IA | Hero → Kekhawatiran → Layanan (akordeon) → 4 langkah + harga → Expert → Testimoni + logo → Lokasi (daftar) → Artikel | Hero tipografis + galeri → Pernyataan → Pendekatan 01–04 → Kutipan besar → Layanan (kartu foto) → Expert → Untuk Sekolah → Lokasi → CTA | Hero foto + widget booking → Kredensial → 2 jalur audiens → Program per usia → Cabang → Expert → Testimoni → FAQ |
| Interaksi | Kartu kekhawatiran → halaman layanan; akordeon layanan | Gulir membaca; animasi minimal | Form 2 pilihan → WhatsApp cabang; tab usia; FAQ |
| Nada visual | Klinis-hangat, tenang; Fraunces + Figtree; krem/hijau tua/sage, coral sebagai aksen | Editorial, lembut; Instrument Serif italic + Plus Jakarta Sans; blush/ink/coral | Ramah, berani; Parkinsans + Figtree; krem/plum/sage/lavender |
| Ciri khas | Penggaris tumbuh kembang di hero | Kata kunci serif italic di heading besar | Widget booking di hero |
| Trade-off | Coral brand jadi aksen kecil (identitas berkurang) | Halaman panjang; CTA lebih jarang | Plum menggeser identitas coral; terasa lebih "komersial" |
| Risiko | Pemetaan kekhawatiran → terapi bisa dianggap diagnosis → perlu disclaimer "keputusan lewat konsultasi" | Serif italic tipis di ukuran kecil mengganggu keterbacaan; jangan dipakai untuk body | Teks putih di atas foto: kontras bergantung overlay; widget di mobile memanjangkan hero |
| File | `directions/a-soft-sage.html` | `directions/b-warm-editorial.html` | `directions/c-plum-nurture.html` |

## Kontras (WCAG AA) — warna teks utama
| Arah | Teks utama / latar | Rasio (perkiraan) |
|---|---|---|
| A | `#17302A` / `#F6F1E7` | ≈ 12:1 |
| A | `#3F554E` (sekunder) / `#F6F1E7` | ≈ 7:1 |
| B | `#221B18` / `#FAF2EC` | ≈ 15:1 |
| B | `#A8423F` (coral gelap) / `#FAF2EC` | ≈ 5.5:1 |
| C | `#5E1F35` / `#F3ECE1` | ≈ 10:1 |
Coral asli `#EA797B` hanya dipakai sebagai titik/aksen dekoratif.

## Rekomendasi
**Arah A sebagai dasar**, digabung:
- dari **C**: widget booking per cabang (di hero atau di bagian Lokasi) dan dua jalur audiens Orang Tua / Sekolah;
- dari **B**: blok "Untuk Sekolah & Lembaga" berlatar gelap dan pernyataan pendekatan bernomor.

Alasan: A paling langsung menjawab masalah terbesar situs lama (U1 layanan tersembunyi, U2 CTA membingungkan) dengan nada paling tenang untuk orang tua yang cemas, dan paletnya paling aman untuk AA. Yang perlu diputuskan: seberapa besar peran **coral** sebagai warna identitas.

## Keputusan
User memilih **B** sebagai dasar dengan bagian dari A dan C → **v4** (`directions/d-gabungan-v4.html`). Lihat `decisions.md` D5.

## Animasi (D6)
File bersama: `directions/motion.css` + `directions/motion.js` (tanpa library). Semua efek berbasis atribut `data-*`.

| Efek | A | B | C | v4 |
|---|---|---|---|---|
| Header turun + bilah progres baca | ✓ | ✓ | ✓ | ✓ |
| Judul per kata dengan mask (`data-split`) | H1 | H1, H2, kutipan | — | H1, H2, kutipan |
| Fade-up / stagger kartu | lembut | ✓ | pop (scale) | ✓ |
| Foto wipe dari bawah (`data-wipe`) | hero | galeri hero (berurutan) | — | galeri hero |
| Galeri membesar saat scroll | — | ✓ | — | ✓ |
| Teks terbaca saat scroll (`data-scrub`) | — | pernyataan | — | pernyataan |
| Parallax foto | layanan | pendekatan, sekolah | — | pendekatan, sekolah |
| Hero melebar (clip expand) | — | — | ✓ | — |
| Penggaris tumbuh kembang bergerak | ✓ | — | — | — |
| Marquee + tombol jeda | logo mitra | — | kredensial | — |
| Kartu terangkat + zoom foto saat hover | ✓ | ✓ | ✓ | ✓ |
| Tombol magnetik (pointer mouse saja) | CTA header | CTA | CTA | CTA |
| Akordeon/FAQ membuka halus | ✓ | — | ✓ | ✓ |

Aksesibilitas: semua mati otomatis bila `prefers-reduced-motion: reduce`; tombol "Matikan animasi" (disimpan di localStorage); konten tetap terlihat tanpa JS; tanpa scroll-jacking/smooth-scroll paksa dan tanpa custom cursor.
Catatan Figma: capture dengan animasi dimatikan (tombol) agar semua elemen di posisi akhir.

## v4 — konten lengkap & interaksi (5 Des 2026)
File: `directions/d-gabungan-v4.html` + `directions/v4-interaksi.js` (data konten + interaksi).

| Interaksi | Perilaku |
|---|---|
| Menu Layanan (mega menu) | Tombol `aria-expanded`, tutup dengan Esc/klik luar; item membuka detail layanan |
| Form booking | Pilih cabang + kebutuhan + usia → membuka WhatsApp cabang dengan pesan terisi. Semarang: tombol nonaktif + info "nomor menyusul" |
| Booking melayang | Muncul setelah form booking lewat dari layar |
| Kartu kekhawatiran | Membuka panel arahan awal → "Konsultasikan ini" (isi form otomatis) / "Pelajari layanannya" (dialog) |
| Area holistik | "+4 lainnya" menampilkan 10 area lengkap |
| Testimoni | Carousel manual 4 testimoni asli (tanpa autoplay), tombol + titik |
| Layanan | Kartu → dialog detail (cocok untuk, yang dilatih, ditangani oleh, alur, CTA) |
| Para Expert | Filter Semua / Analis & Terapis / Psikolog (7 orang, termasuk Raras) |
| Pelatihan | Tab Guru (10 topik) / Orang Tua (7 topik), panah kiri-kanan |
| Lokasi | Pilih cabang → peta Google, alamat, telepon, WA, petunjuk arah, "Booking di cabang ini" |
| FAQ | 6 pertanyaan dengan jawaban |

Konten asli dari situs lama: visi-misi, 10 area holistik, deskripsi konsultasi & ABA & psikologi, 17 topik pelatihan, 4 testimoni, 3 kegiatan, 9 logo mitra, alamat & nomor cabang, 4 artikel.

**Perlu ditinjau klien (draf):**
- Deskripsi Terapi Wicara, Okupasi, Sensori Integrasi, Remedial di dialog layanan (ditandai "Copy draf" di UI).
- Jawaban FAQ "orang tua dilibatkan" dan "frekuensi terapi" (disusun dari pendekatan & judul artikel, bukan kebijakan tertulis).
- Kalimat "Situs ini dirancang mengikuti WCAG 2.2 AA" di footer — pasang hanya setelah audit akhir.
- Nomor WA & foto cabang Semarang, foto & gelar lengkap Raras (dari Bu Puti).

## B final — dirapikan (5 Des 2026, D7)

File: `directions/b-warm-editorial.html` + `b-interaksi.js` (B lama: `directions/_archive/b-warm-editorial-v1.html`).

| Perubahan dari v4 | Alasan |
|---|---|
| Booking jadi kalimat: "Saya ingin konsultasi di [cabang] untuk anak usia [..] tentang [kebutuhan]" | Lebih editorial, satu fokus, ID form sama |
| Kartu audiens → dua tautan di hero | Kurangi blok, hero tetap tenang |
| Kekhawatiran jadi daftar `<details>` bernomor (tanpa panel JS) | Native, ramah keyboard & screen reader |
| Pita konsultasi dihapus; 4 langkah jadi timeline tipis | Kurangi pengulangan CTA |
| Nomor seksi 01–11 di pill; latar dikurangi (biru, butter, ink, blush) | Ritme editorial yang konsisten |
| **Pendekatan Kami interaktif**: prinsip 01–04 accordion (`aria-expanded`), hover menggeser warna nomor & panah, foto kiri berganti sesuai prinsip; chip 10 area = tombol `aria-pressed`, hover/fokus menampilkan arti area | Permintaan user ("bisa diklik sama hover") |

Copy draf baru (perlu ditinjau klien): deskripsi singkat 10 area perkembangan, ringkasan tiap prinsip (02–04 memakai copy situs lama yang dipadatkan).

## B final — premium korporat (D8)

| Elemen | Sebelum | Sesudah |
|---|---|---|
| Font | Plus Jakarta Sans + Instrument Serif besar | Inter Tight (judul) + Inter (teks); serif italic hanya aksen coral |
| Warna | blush, butter, biru, sage | netral hangat + putih, tint biru hanya di kartu Pendekatan, ink untuk Sekolah & CTA |
| Bentuk | radius 28, tombol pil | radius 20/14/10, tombol 10px, garis rambut |
| Header | pil melayang | top bar gelap + header putih penuh (blur) |
| Hero | tengah | rata kiri, teks pendamping di kanan, baris 4 angka |
| Penanda seksi | pil bernomor | eyebrow "01 —" huruf kecil-kapital + garis bawah judul seksi |
| Nomor (kekhawatiran, prinsip, langkah) | serif italic besar | angka tabular kecil coral / kotak 40px |

Angka di hero diambil dari konten yang ada (4 cabang, 6 layanan, 7 expert termasuk Raras, 17 topik pelatihan); tidak ada klaim tahun/jumlah anak karena belum ada data.

## A & C — premium korporat (D9)

| Arah | Font | Warna utama | Catatan |
|---|---|---|---|
| A Soft Sage | Geist (semua) | ink hijau `#13261F`, sage `#E5EBE3`, coral `#B4474A` | 4 langkah jadi satu panel bersekat, kartu kekhawatiran dengan garis pemisah ke layanan, fakta hero bersekat |
| C Plum Nurture | Manrope (semua) | aubergine `#5E1F35`/`#2E0F1B`, emas `#D4A24A` (aksen) | hero 1200px radius 20, kartu booking bayangan, panel program usia bersekat, FAQ bergaris |

Konten dan struktur A/C tidak berubah; hanya perlakuan visual. Semua pasangan teks ≥4.87:1.
