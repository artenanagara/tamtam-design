# TamTam Therapy Centre: aturan agent

Redesign website tamtam.co.id untuk orang tua anak berkebutuhan khusus dan sekolah/lembaga.

**Baca dulu:** `~/Documents/AGENTS.md` (aturan umum, privasi, changelog) dan `docs/decisions.md`.

## Konteks project

| | |
|---|---|
| Status | eksplorasi selesai — B final dipilih (D7); berikutnya PRD |
| Situs lama | https://tamtam.co.id (WordPress, Divi + Elementor) |
| Alur kerja | skill `alur-desain` (folder: kolom "Project tanpa template") |
| Dokumen penting | `docs/brief.md`, `docs/decisions.md`, `docs/riset/` |
| Prototipe | `prototype/` — HTML ramah Figma (skill `html-to-figma`) |

## Aturan

- **WCAG 2.2 AA wajib** untuk semua screen (kontras, heading, label, fokus, reduced motion).
- **Hanya foto asli TamTam** (`assets/foto/`); jangan pakai foto stok atau gambar AI untuk orang/anak.
- Data expert, gelar, alamat, dan nomor WA cabang hanya dari klien; jangan mengarang. Yang belum ada tulis `[perlu data]`.
- Foto anak & data klien bersifat rahasia: jangan dikirim ke layanan luar.
- Template Framer/Webflow hanya referensi pola; jangan menyalin kode, copy, atau media template.
- Jangan commit, push, atau deploy tanpa diminta.
- Setiap sesi yang mengubah dokumen/desain menambah entri di `CHANGELOG.md`.
