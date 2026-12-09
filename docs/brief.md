# Brief Redesign — TamTam Therapy Centre

**Situs:** tamtam.co.id · **Lingkup:** redesign penuh · **Tanggal:** 5 Des 2026

## 1. Tujuan
- Orang tua cepat paham layanan, percaya, lalu **booking konsultasi** di cabang terdekat.
- Sekolah/lembaga menemukan jalur khusus untuk **kerja sama & pelatihan guru**.
- Situs memenuhi **WCAG 2.2 AA**.

## 2. Audiens
| Audiens | Kebutuhan utama |
|---|---|
| Orang tua ABK (utama) | Rasa aman, kejelasan layanan & biaya, terapis kredibel, cabang terdekat, kontak WA cepat |
| Sekolah / lembaga (B2B) | Program pelatihan guru & shadow teacher, bukti kerja sama, kontak kemitraan |
| Calon terapis | Info karier |

## 3. Arah Visual — "Warm & Calm Humanist"
- Hangat seperti rumah, kredibel seperti klinik; rendah stimulasi (tanpa auto-carousel, gerak minimal).
- Latar off-white hangat; coral tetap identitas, **teks/tombol pakai coral gelap ±`#B4474A`** (lolos AA); 1 warna sekunder tenang (sage/teal gelap).
- Sans humanis (mis. Plus Jakarta Sans), body ≥ 16–18px, tanpa HURUF KAPITAL penuh.
- **Foto asli TamTam** (dari Kak Nisa) — tanpa foto stok.

## 4. Information Architecture

```
Beranda
├── Layanan
│   ├── Konsultasi & Asesmen
│   ├── Terapi
│   │   ├── ABA (Applied Behavior Analysis)
│   │   ├── Terapi Wicara
│   │   ├── Terapi Okupasi
│   │   ├── Terapi Sensori Integrasi
│   │   └── Terapi Remedial
│   ├── Layanan Psikologi (Asesmen Kesiapan Sekolah, Tes IQ)
│   └── Pelatihan Orang Tua
├── Untuk Sekolah & Lembaga
│   ├── Pelatihan Guru & Shadow Teacher
│   ├── Kemitraan Sekolah Inklusi
│   └── Klien & Studi Kasus
├── Tentang Kami
│   ├── Visi & Misi · Pendekatan (Holistik + ABA)
│   └── Para Expert
├── Lokasi
│   ├── Puri (Jakarta Barat)
│   ├── Sukabumi
│   ├── Garut
│   └── Semarang  ← baru
├── Beasiswa Terapi
├── Artikel (Blog + Siaran Pers digabung, dengan filter)
├── Karier
└── Kontak
CTA global: [Booking Konsultasi] → pilih cabang → form / WhatsApp cabang
```

### Navigasi utama
`Layanan ▾` · `Untuk Sekolah` · `Tentang Kami` · `Lokasi ▾` · `Artikel` · **[Booking Konsultasi]**
Footer: semua cabang (alamat, WA, peta), Beasiswa, Karier, Kontak, email.

### Urutan section Beranda
1. **Hero** — value proposition + foto asli + CTA Booking & "Lihat Layanan"
2. **Untuk siapa** — 2 jalur: Orang Tua / Sekolah & Lembaga
3. **Layanan** — kartu ringkas → halaman detail masing-masing
4. **Pendekatan kami** — Holistik (10 area perkembangan) + Kurikulum ABA + Kolaborasi Keluarga
5. **Alur memulai** — Konsultasi → Asesmen → Program → Evaluasi (+ "mulai dari Rp 500.000")
6. **Para Expert** — cuplikan → Tentang Kami
7. **Testimoni** orang tua & sekolah + logo klien (statis)
8. **Lokasi** — 4 kartu cabang (foto, alamat, WA, peta)
9. **Artikel terbaru**
10. **CTA penutup** + footer

### Template halaman
| Template | Isi |
|---|---|
| Detail Layanan | Untuk siapa, tanda-tanda anak butuh terapi, proses, durasi/frekuensi, terapis terkait, FAQ, CTA |
| Detail Cabang | Foto ruang, alamat + peta, jam buka, terapis di cabang, layanan tersedia, WA, CTA |
| Profil Expert | Foto, nama + gelar, peran, keahlian, cabang |
| Artikel | Kategori, waktu baca, artikel terkait, CTA konsultasi |

## 5. Konten yang perlu diupdate / ditunggu
- [ ] **Cabang Semarang** (Jl. Plampitan No. 80) — foto & nomor kontak dari **Bu Puti** *(batas: Sabtu, terakhir di Semarang)*
- [ ] **Raras, Psikolog (Semarang)** → tambah ke Para Expert — data & foto dari **Bu Puti**
- [ ] Gelar **Puti Miftahul Hasanah**: `Amd. Kes.` → **`S.Tr.Kes`**
- [ ] **Foto asli** TamTam (ruang, sesi, tim, tiap cabang) dari **Kak Nisa**

## 6. Syarat Aksesibilitas (WCAG 2.2 AA)
- Kontras teks ≥ 4.5:1 (coral `#ea797b` saat ini hanya 2.8:1 — tidak dipakai untuk teks).
- Satu H1 per halaman, heading berurutan; landmark (`header/nav/main/footer`).
- Semua ikon tautan (WA, peta) punya label teks; alt text foto benar per orang.
- Form: label terlihat, pesan error jelas, tanpa captcha matematika.
- Navigasi keyboard + fokus terlihat; target sentuh ≥ 24px; hormati `prefers-reduced-motion`.

## 7. Referensi
Lihat [`riset/referensi-template.md`](riset/referensi-template.md). Arah sementara: visual The Practice (Framer) + Nestling (Webflow), struktur IA Paedia + Mindbricks, lokasi Mentora.
Audit situs lama: [`riset/audit-situs-lama.md`](riset/audit-situs-lama.md).
