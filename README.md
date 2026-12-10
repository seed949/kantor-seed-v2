# Kantor Seed v2

Kantor virtual untuk kerjaan konten Seed — tiruan NexOffice yang LEBIH BAIK:
gratis (tanpa Rp499.000), tanpa server/VPS, tanpa API key, dan agennya sudah
bekerja nyata (Dorry + subagent), bukan janji.

## Cara membuka (lokal)

```bash
cd ~/workspace/kantor-seed-v2
python3 -m http.server 8000
# buka http://localhost:8000 di browser/HP
```

Bisa juga dibuka langsung sebagai file (`index.html`), tapi disarankan lewat
HTTP lokal agar `data.js` selalu termuat bersih.

**Live di GitHub Pages:** https://seed949.github.io/kantor-seed-v2/
(repo: https://github.com/seed949/kantor-seed-v2).
Kantor v1 yang live tetap di https://seed949.github.io/kantor-seed/ dan
tidak disentuh oleh proyek ini.

## Struktur file

| File | Pemilik | Isi |
|---|---|---|
| `index.html` | Struktur | Kerangka halaman + 8 bagian |
| `data.js` | **Konten** | Satu-satunya sumber kebenaran: 9 agen, 17 tugas, 6 persetujuan, 13 aturan KB, jadwal, 10 channel, kredit Flow, perbandingan |
| `app.js` | Render DOM | Membaca `data.js`, menggambar semua bagian. Tanpa state palsu (tanpa localStorage) |
| `office3d.js` | Render 3D | Kantor isometrik Three.js — 9 karakter chibi (kepala besar, aksesori khas per agen, variasi dari `data.js`) + fallback grid 2D bila 3D gagal |
| `style.css` | Tampilan | HP-first, max-width 860px, mode gelap/terang otomatis |
| `vendor/three.min.js` | Three.js r149 (MIT) | Disimpan lokal — halaman jalan tanpa internet |
| `DESAIN.md` | Desain | Design-it-twice: Desain A dipilih, Desain B ditolak + alasan |
| `tests/test.py` | Tes | Validasi otomatis (lihat bawah) |

## Cara memperbarui

Ubah **hanya `data.js`** — semua tampilan membaca dari sana. Contoh:
tambah tugas baru → tambah satu objek di `tasks`; ubah saldo Flow →
ubah `flowKredit`. Jangan tulis kata sandi, token, OTP, atau kode apa pun
di file ini (repo/folder ini bisa dibagikan).

## Kejujuran yang dijaga

- **Agen = peran nyata.** Tiap agen memetakan ke kerja Dorry/subagent yang
  memang berjalan (brief Fase 3 di `~/workspace/kantor-seed/agen/`).
  Field `nyata` di tiap agen menjelaskan pemetaan itu.
- **Persetujuan lewat chat.** Tidak ada tombol "Setujui/Kirim" di halaman —
  klik di sini tidak mengirim apa pun. Persetujuan asli hanya lewat chat
  Seed → Dorry, dan tiap kartu persetujuan menulis risikonya.
- **Angka apa adanya.** Amazon 0 order, TikTok 3 follower, ZoyaLink $0,0030
  — tidak dilebih-lebihkan. Yang belum terverifikasi ditulis "belum tersedia".

## Tes

```bash
python3 tests/test.py
```

Tes memeriksa: semua file ada; tanpa teks pengisi atau penanda belum selesai;
(`node --check`); struktur `data.js` (9 agen, status valid, agen dikenal,
≥10 tugas, ≥4 persetujuan, ≥8 aturan KB, ≥7 channel); anchor internal punya
target; referensi file lokal ada; tanpa state palsu (`localStorage`);
Three.js lokal ada; tanpa rahasia; semua file utama HTTP 200 di server lokal.
