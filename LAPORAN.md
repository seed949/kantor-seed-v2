# Laporan — Kantor Seed v2

**Tanggal:** 11 Desember 2026, ~05:15 WIB (dibangun) · ~05:35 WIB (chibi + deploy)
**Status:** SELESAI & LIVE — https://seed949.github.io/kantor-seed-v2/
**Repo:** https://github.com/seed949/kantor-seed-v2 (baru; v1 tidak disentuh)
**Lokasi lokal:** `~/workspace/kantor-seed-v2/`

## Update 11 Des 2026 ~05:35 WIB — karakter chibi + deploy GitHub Pages

**Permintaan Seed:** "Kalo di github buat lebih variatif, tambahkan karakter chibi."
- **Chibi:** avatar lama (kerucut + bola) diganti 9 karakter chibi dari primitif
  Three.js (kepala besar, rambut, badan kecil, lengan/kaki mungil, mata,
  pipi merona, satu aksesori khas per agen). Variasi di `data.js`
  (`chibi: {kulit, rambut, baju, aksesori}`), satu builder generik di
  `office3d.js` — desain diputuskan design-it-twice (lihat DESAIN.md).
  Warna baju ke-9 agen semua beda dan BUKAN hijau/oranye/abu (warna cincin
  status). Detail per agen: Dorry = dasi merah; Riset & Naskah = kacamata;
  Produksi Video = topi kuning; Posting & Jadwal = syal kuning;
  Riset Tren & Peluang = jepit rambut; Analitik & Statistik = pita;
  Keuangan & Afiliasi = dasi kupu-kupu; Support & Komentar = bando;
  Arsip & Knowledge Base = beanie.
- **Perbaikan yang ketemu saat verifikasi visual:** (1) meja putih polos
  menyatu dengan lantai sehingga "hilang" — diganti warna kayu muda
  `#d9b48a`; (2) tinggi kanvas CSS 340px tidak cocok dengan renderer 380px
  (gambar gepeng ~11%) — CSS disamakan ke 380px.
- **Deploy:** repo baru `seed949/kantor-seed-v2` (public), 9 file di-upload
  via GitHub REST API, Pages diaktifkan (branch `main`, path `/`),
  live https://seed949.github.io/kantor-seed-v2/ — terverifikasi HTTP 200
  + screenshot halaman live dilihat langsung (9 chibi di meja kayu, label
  kebaca, klik meja Dorry menampilkan detail agen — diuji via CDP).
- **Tes:** `python3 tests/test.py` hijau (termasuk cek chibi baru: tiap agen
  punya kulit/rambut/baju hex + aksesori dikenal, baju bukan warna cincin,
  9 aksesori & 9 warna baju semua beda) + `render-smoke.js` hijau.
- **Kalender:** penambahan tugas ini ke Space Jadwal Harian Dorry BELUM
  dilakukan — file kalender (`ts-spaces/jadwal-harian-dorry/`) dilarang
  diedit manual (AGENTS.md-nya); perubahan harus lewat builder artifact.
  Diteruskan ke Dorry utama dengan deskripsi edit yang persis.

## Yang dibangun

Aplikasi web statis "Kantor Seed v2" — tiruan NexOffice yang lebih baik buat Seed:
satu halaman, HP-first, tanpa server, tanpa API key, tanpa build step.

| Bagian | Isi |
|---|---|
| Kantor virtual 3D | Three.js isometrik (r149, disimpan lokal di `vendor/`) — 9 meja grid 3×3, kamera tetap, klik meja → detail agen. Cincin status = status kerja nyata. Fallback grid 2D bila 3D gagal dimuat |
| 9 agen | Dorry (CEO) + 8 peran, tiap kartu: deskripsi, **kerja nyata**, tugas saat ini, riwayat |
| Task board | 17 tugas nyata (dari konten-bank.json + keadaan 11 Des pagi), filter per status |
| Approval Center | 6 item menunggu Seed — daftar tunggu + risiko, **tanpa tombol aksi palsu** |
| Knowledge Base | 13 aturan Seed yang mengikat semua agen |
| Jadwal harian | 12 jadwal 11 Des 2026 (WIB) |
| Ringkasan channel | 10 channel + tabel kredit Flow (dicek langsung 11 Des 04:47–05:02 WIB) |
| Kenapa Lebih Baik | 6 baris perbandingan vs NexOffice + 7 hal yang sengaja tidak ditiru |

## Desain (lihat DESAIN.md)

Design-it-twice: **Desain A** (satu halaman, data-terpisah) dipilih;
**Desain B** (SPA multi-view + state localStorage + tombol Setujui) ditolak —
tombol Setujui palsu (klik tidak mengirim apa pun), state ganda yang menyimpang
dari bank konten, dan kompleksitas tanpa guna.

## Yang sengaja TIDAK ditiru dari NexOffice

Toko digital + checkout, kursus/LMS, CS WhatsApp otomatis, email marketing,
dashboard iklan Meta, CRM — semuanya tidak relevan dengan kerjaan konten Seed
atau melanggar aturan Seed (balasan otomatis tanpa persetujuan). Detail di
DESAIN.md dan di halaman perbandingan.

## Pemetaan agen → kerja Dorry yang nyata

| Agen v2 | Kerja nyata |
|---|---|
| Dorry (CEO) | Dorry sendiri — bagi tugas, periksa hasil, lapor ke Seed |
| Riset & Naskah | Subagent Dorry, brief Fase 3 (Ep 9 v5, rencana skincare 7 hari) |
| Produksi Video | Subagent Dorry, brief Fase 3 (Klip 1 v6c terverifikasi; Klip 2 gagal audio) |
| Posting & Jadwal | Subagent Dorry, brief Fase 3 + cron Threads (Dreamegg terkirim 10 Des 20:47) |
| Riset Tren & Peluang | Riset Dorry (produk Amazon, radar peluang Altare, studi kalah make.fun) |
| Analitik & Statistik | statistik.json + cek manual tiap channel |
| Keuangan & Afiliasi | Data nyata: Associates 20 klik/0 order/$0, rotation Shopee, Lynk.id, ZoyaLink |
| Support & Komentar | Cek komentar Dorry via Threads CLI (balasan @momsmakingmoves1 dkk.) |
| Arsip & Knowledge Base | konten-bank.json (19 item), MEMORY.md, 208 skill |

## Verifikasi (semua hijau)

- `python3 tests/test.py` → **200 PASS, 0 FAIL — SEMUA TES HIJAU**
  (file lengkap, tanpa teks pengisi, sintaks JS valid, struktur data benar,
  anchor + referensi lokal valid, tanpa state palsu, tanpa rahasia,
  HTTP 200 semua file utama di server lokal)
- `node tests/render-smoke.js` → **RENDER SMOKE HIJAU** (11 cek: semua bagian
  terisi, fallback 2D tampil saat Three.js tidak ada)
- HTTP lokal manual: `index.html` 200
- `~/workspace/kantor-seed/` (v1) tidak disentuh — `git status` bersih

## Caveat jujur — yang BELUM terverifikasi

- **Tampilan 3D belum dilihat di browser sungguhan.** Lingkungan ini tidak
  punya headless browser; jalur WebGL Three.js hanya terverifikasi lewat
  sintaks + smoke test jalur fallback-nya. **Sebelum ditunjukkan ke Seed,
  buka dulu di browser nyata** (HP Seed / browser utama) dan cek: kantor 3D
  muncul, klik meja menampilkan detail agen, dan fallback 2D muncul bila
  Three.js diblokir.
- Data di `data.js` adalah potret 11 Des 2026 pagi. Saldo Flow, status tugas,
  dan angka channel akan menua — perbarui `data.js` secara berkala
  (atau sambungkan ke konten-bank.json bila Seed mau).

## Masih butuh keputusan Seed

1. **Deploy ke GitHub Pages atau tidak?** (Repo baru `seed949/kantor-seed-v2`
   atau ganti v1? Saran: repo baru, v1 tetap jalan sampai v2 disetujui.)
2. **Data hidup atau potret?** Perbarui `data.js` manual tiap pagi, atau
   Dorry yang sinkronkan dari konten-bank.json tiap run?
3. **Klip 2 Ep 9** (menunggu di Approval Center) — keputusan terpisah, sudah
   diajukan ke Seed: coba lagi prompt sama vs generate senyap + dubbing.

## Update 13 Des 2026 — Panel live satu akun

Monitor, Panel Live Agen (9 agen, status/tugas/denyut), Broadcast catatan
lokal + log aktivitas, Papan Tugas klaim→kerja→menunggu approval (lokal),
Ruangan Kantor/Rapat/Pantry/Arsip (mengubah 3D), data diperbarui ke
13 Des 2026 (mitos Blender, Azarine 13 Des 19:08, Amazon guide 14 Des,
CapCut, Philips, Turing 14 Des 17:00). Email dihapus dari data publik.
Tes: tests/test.py hijau + render-smoke hijau + interaksi CDP terbukti
(broadcast, klaim, ganti ruangan) + screenshot visual dicek.
Batasan jujur: broadcast/klaim hanya catatan lokal di browser, tidak
terkirim ke Dorry; status agen adalah potret data 13 Des, bukan live feed.
