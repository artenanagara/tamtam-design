# Keputusan

Sumber kebenaran untuk project ini. Agent wajib membaca file ini sebelum membuat atau mengubah prototype. Keputusan yang diganti tidak dihapus: coret dan tulis penggantinya.

| # | Tanggal | Keputusan | Alasan | Berlaku untuk |
|---|---|---|---|---|
| D1 | 2026-12-05 | Redesign penuh (IA, visual, konten), bukan restyle | Struktur lama: semua layanan di 1 halaman, CTA tidak konsisten, 2 page builder | Seluruh situs |
| D2 | 2026-12-05 | Target aksesibilitas WCAG 2.2 AA | Permintaan klien | Seluruh situs |
| D3 | 2026-12-05 | Hanya foto asli TamTam (dari Kak Nisa) | Permintaan klien; kepercayaan orang tua | Semua gambar |
| ~~D4~~ | 2026-12-05 | ~~Arah awal "Warm & Calm Humanist"; coral teks/tombol digelapkan ±`#B4474A` | Audiens orang tua cemas + kredibilitas klinis; coral lama `#ea797b` kontras 2.8:1 | Eksplorasi (bisa berubah setelah tahap eksplorasi)~~ → diganti D5 |
| D5 | 2026-12-05 | Arah terpilih **v4**: basis **B Warm Editorial** (Instrument Serif italic + Plus Jakarta Sans; blush `#FAF2EC`, ink `#221B18`, coral gelap `#A8423F` untuk teks, coral `#EA797B` hanya aksen). Diambil dari **A**: kartu "Apa yang Ayah/Bunda khawatirkan?" + 4 langkah & harga. Dari **C**: form booking per cabang, 2 jalur audiens (Orang Tua / Sekolah), tombol WA & rute di kartu cabang, FAQ | Pilihan user; B paling hangat & kredibel, A/C menutup celah alur kebutuhan → layanan dan konversi per cabang | Seluruh situs (`docs/eksplorasi/directions/d-gabungan-v4.html`) |
| D6 | 2026-12-05 | Animasi tingkat Awwwards lewat `motion.js`/`motion.css` bersama; **wajib mati** saat `prefers-reduced-motion`, ada tombol "Matikan animasi", marquee punya tombol jeda (WCAG 2.2.2), tanpa scroll-jacking & tanpa custom cursor | Permintaan user + audiens anak dengan sensitivitas sensorik | Semua halaman |
| D7 | 2026-12-05 | **B final** (`directions/b-warm-editorial.html` + `b-interaksi.js`) jadi basis desain: konten & interaksi v4 dalam gaya editorial yang lebih rapi — booking sebagai kalimat, kekhawatiran sebagai daftar bernomor, timeline 4 langkah, nomor seksi 01–11, latar dikurangi. Prinsip Pendekatan Kami bisa diklik (accordion + ganti foto) dan chip 10 area bisa di-hover/klik (deskripsi singkat, **draf**). v4 diarsipkan sebagai referensi | User: "fokus yang b", "rapikan yang b", "ini bisa diklik sama hover" | Beranda; PRD berikutnya merujuk B final |
| D8 | 2026-12-05 | B final diarahkan ke **premium, modern, korporat**: font Inter Tight (judul) + Inter (teks), Instrument Serif italic hanya aksen coral di judul; palet netral hangat (`#F7F5F2` halaman, `#FFFFFF` permukaan, `#EFEBE6` subtle, `#EDF0F4` tint, ink `#1C1917`, teks sekunder `#57514C`), coral `#A8423F` tetap; radius 6/10/14/20, tombol 10px; top bar + header putih penuh; hero rata kiri + baris angka (4 cabang, 6 layanan, 7 expert, 17 topik); CTA penutup gelap. Semua pasangan teks ≥5.0:1 | User: "rapikan agar lebih premium modern korporat" | Beranda B final; mengganti token font/warna D5 |
| D9 | 2026-12-05 | Perlakuan premium-korporat (D8) juga diterapkan ke arah **A** dan **C**, dengan identitas warna masing-masing: A = Geist + hijau klinis `#13261F` + coral `#B4474A`; C = Manrope + aubergine `#5E1F35`/`#2E0F1B` + emas. Sama-sama: top bar, header putih penuh, radius 6–20, tombol 8–10px, eyebrow bergaris, kartu berbingkai + bayangan saat hover. Konten & struktur A/C tidak diubah | User: "yang A dan C juga" | Arah A & C (pembanding) |
| D10 | 2026-12-05 | Form booking kalimat di B **dihapus**. Semua "Booking Konsultasi" mengarah ke bagian **Lokasi** (pilih cabang → "Booking di cabang ini" membuka WhatsApp cabang dengan pesan terisi); tombol "Konsultasikan ini" langsung membuka WA cabang yang sedang dipilih (default Puri; Semarang → diarahkan ke Lokasi sampai nomor ada) | Permintaan user ("hapus ini") | Beranda B |

## Istilah baku

| Konsep | Dipakai | Jangan pakai |
|---|---|---|
| CTA utama | Booking Konsultasi | Booking Jadwal, Daftar Sekarang, Hubungi Kami (sebagai CTA utama) |
| Tim terapis & psikolog | Para Expert | Tim, Staff |
| Anak berkebutuhan khusus | anak berkebutuhan khusus (ABK) | anak cacat, anak tidak normal |
| Cabang | Cabang / TamTam {Kota} | Outlet |
