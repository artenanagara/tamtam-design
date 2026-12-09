# Audit Situs Lama — tamtam.co.id

Tanggal: 2026-12-05 · Sumber: isi halaman Beranda & Kontak + HTML beranda (dibaca lewat fetch/curl, **bukan** inspeksi visual di browser).

## Teknis (terukur dari HTML)
- WordPress dengan **Divi + Elementor** sekaligus; folder upload `/konten/uploads/`.
- HTML beranda 176 KB, **57 tag `<script>`**.
- Font: Inter, Mukta Malar. Warna dominan: coral `#ea797b` (36×), `#888888`, `#333333`, merah `#e50914`, hijau WA `#25d366`.
- Heading: 1 h1, 20 h2, 29 h3, 17 h4, 1 h5.

## Temuan

| # | Temuan | Kategori | Prioritas |
|---|---|---|---|
| A1 | Coral `#ea797b` di putih = **2.8:1**; abu `#888` = **3.5:1** → gagal AA teks | Aksesibilitas | Tinggi |
| A2 | Hierarki heading melompat (h2 → h4), label "Layanan Kami" diulang 4× | Aksesibilitas | Tinggi |
| A3 | Ikon WA & Maps tanpa label teks; alt foto Anastasia tercopy dari Adzillah | Aksesibilitas | Sedang |
| A4 | Form kontak pakai captcha matematika; label kemungkinan hanya placeholder `[perlu cek]` | Aksesibilitas | Sedang |
| U1 | Semua layanan berupa anchor di beranda — tidak ada halaman per terapi/cabang | IA / SEO | Tinggi |
| U2 | CTA tidak konsisten: Booking Jadwal, Konsultasi Sekarang (→ #lokasi), Hubungi Kami ×4, Daftar Sekarang | UX | Tinggi |
| U3 | Tidak ada halaman Tentang Kami; visi-misi di beranda | IA | Sedang |
| U4 | Semarang hanya di halaman Kontak, tanpa nomor telepon | Konten | Tinggi |
| U5 | Banyak teks HURUF KAPITAL & paragraf panjang | Keterbacaan | Sedang |
| U6 | Logo klien diduplikasi (carousel), teks aneh "Lokasi Kami NPNM Anti Bentrok" | Kualitas | Rendah |
| U7 | Typo: "Theraphy" (nama file logo), "Silahkan" | Kualitas | Rendah |

## Yang dipertahankan
- Foto asli (bukan stok), nada hangat ("terasa seperti di rumah, bukan klinik").
- Bukti sosial: testimoni orang tua & kepala sekolah, logo klien, berita kerja sama sekolah.
- Blog aktif (artikel ABA, terapi wicara).
- Info harga awal ("mulai dari Rp 500.000/anak").

## Konten saat ini (inventaris)
- **Layanan:** Konsultasi (wawancara orang tua, observasi anak) · Terapi (ABA, Okupasi, Sensori Integrasi, Wicara, Remedial) · Edukasi (Pelatihan Guru, Pelatihan Orang Tua) · Layanan Psikologi (asesmen kesiapan sekolah, tes IQ) · Beasiswa Terapi.
- **Cabang:** Puri (Jakarta Barat), Sukabumi, Garut, Semarang.
- **Para Expert:** Rezki Achyana (Founder, Analis Perilaku Klinis) · Puti Miftahul Hasanah (Direktur, Terapis Wicara — gelar jadi **S.Tr.Kes**) · Azka Ghaisani Nabila · Gracillia Putri · Adzillah Izmi Syahidah · Anastasia Tiara Putri (Psikolog Klinis) · **Raras (Psikolog, Semarang) — baru, [perlu data]**.
