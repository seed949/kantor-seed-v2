# Desain Kantor Seed v2 — Design-it-twice

**Tanggal:** 11 Desember 2026
**Tujuan:** tiruan NexOffice yang LEBIH BAIK buat Seed — khusus kerjaan konten,
gratis, tanpa server, agennya sudah bekerja nyata (Dorry + subagent).

## Desain A — Satu halaman, data-terpisah (DIPILIH)

- **Struktur:** satu `index.html` + `data.js` + `app.js` + `office3d.js` + `style.css`.
- `data.js` = satu-satunya pemilik konten (9 agen, tugas, persetujuan, aturan KB,
  jadwal, channel). Semua tampilan membaca dari sini; ubah data tanpa sentuh kode.
- `app.js` = pemilik render DOM (kartu agen, task board, approval center, KB,
  jadwal, channel, perbandingan). `office3d.js` = pemilik render kantor 3D.
- **Navigasi:** sticky anchor nav di atas (Kantor · Agen · Tugas · Persetujuan ·
  Aturan · Jadwal · Channel · Kenapa Lebih Baik). Satu halaman panjang, scroll.
- **Kantor 3D:** Three.js (CDN ter-pin `three@0.160.0`) — 9 meja grid 3×3,
  kamera isometrik TETAP (tanpa zoom/putar otomatis), klik meja → panel detail agen.
  Warna status meja = status kerja nyata dari `data.js`. Bila Three.js/WebGL gagal
  dimuat → fallback grid 2D dari data yang sama (bukan halaman kosong).
- **Interaktivitas jujur:** filter tampilan saja (task board bisa difilter per
  status/agen; klik agen di 3D hanya menampilkan detail). TIDAK ADA tombol
  "Setujui/Kirim" yang pura-pura bertindak — persetujuan asli hanya lewat chat
  ke Dorry, dan itu ditulis eksplisit di tiap kartu persetujuan.
- **HP-first:** max-width 860px (pola v1 yang sudah terbukti), dark/light mode
  otomatis, tanpa build step, tanpa server.

## Desain B — SPA multi-view + state lokal (DITOLAK)

- **Struktur:** tab navigasi (Kantor / Agen / Tugas / Persetujuan / Arsip /
  Bandingkan), tiap tab satu view; state (status tugas, persetujuan) disimpan di
  `localStorage`; tombol "Setujui" / "Tolak" mengubah state di halaman.
- **Kelebihan:** terasa seperti aplikasi NexOffice; view terfokus; interaktif.
- **Alasan ditolak:**
  1. **Tidak jujur.** Tombol "Setujui" di halaman tidak melakukan apa pun di
     dunia nyata — persetujuan Seed yang sah hanya lewat chat ke Dorry.
     Tombol yang mengubah status lokal jadi "Disetujui" adalah kebohongan
     visual dan melanggar aturan Seed (persetujuan fresh tiap kirim).
  2. **State ganda.** `localStorage` akan menyimpang dari sumber kebenaran
     (`konten-bank.json` + log run). Dua sumber yang drift = data bohong.
  3. **Kompleksitas tanpa guna.** Router tab + state management + sinkronisasi
     = permukaan bug lebih besar, demi "rasa aplikasi" yang tidak Seed butuhkan.
     Seed buka dari HP: satu halaman scroll lebih cepat dipahami daripada 7 tab.
  4. **Tidak menambah kemampuan nyata.** Semua fitur B bisa dicapai A dengan
     filter tampilan + anchor nav, tanpa state palsu.

## Perbandingan dengan kriteria konkret

| Kriteria | A — satu halaman | B — SPA + state |
|---|---|---|
| Kejujuran (tanpa aksi palsu) | ✅ view-only, persetujuan eksplisit lewat chat | ❌ tombol Setujui palsu |
| Satu sumber kebenaran | ✅ `data.js` saja | ❌ `data.js` + `localStorage` |
| HP-first, cepat dimuat | ✅ tanpa build, tanpa router | ⚠️ JS lebih berat |
| Mudah dirawat Dorry | ✅ ubah `data.js` saja | ⚠️ ubah data + state + view |
| Rasa "kantor virtual" | ✅ 3D isometrik + status nyata | ✅ 3D + tab (sedikit lebih app-like) |
| Cocok dengan cara kerja nyata | ✅ baca `konten-bank.json` sebagai sumber | ❌ state lokal lepas dari bank konten |

**Keputusan:** Desain A. Satu hal yang dipinjam dari B: navigasi anchor yang
jelas di atas halaman (fokus per bagian tanpa pindah halaman).

## Karakter chibi di kantor 3D (11 Des 2026, 05:32 WIB)

**Permintaan Seed:** "Kalo di github buat lebih variatif, tambahkan karakter chibi."
Avatar lama (kerucut badan + bola kepala, satu warna) diganti karakter chibi
dari primitif Three.js — tanpa gambar eksternal, file standalone tetap jalan
offline. Anatomi chibi: kepala besar, rambut, badan kecil, lengan + kaki mungil,
mata, dan satu aksesori per agen. Status kerja TETAP dibaca dari cincin di
lantai (hijau/oranye/abu dari `data.js`), bukan dari karakter — kejujuran
v2 tidak berubah: chibi itu representasi visual, bukan animasi pura-pura sibuk.

### Desain A — Satu builder generik + spesifikasi di data.js (DIPILIH)

- **Struktur:** satu fungsi `buatChibi(THREE, agen)` di `office3d.js` yang
  merakit chibi dari primitif (bola/kotak/tabungan/torus). Variasi tiap agen
  disimpan sebagai `chibi: {kulit, rambut, baju, aksesori}` di `data.js`
  (pemilik konten yang sama), dengan fallback ke `warna` agen bila kosong.
- **Variasi per agen:** warna kulit, warna rambut, warna baju, dan satu aksesori
  (dasi, kacamata, topi, syal, jepit, pita, dasi kupu-kupu, bando, beanie).
  Warna baju sengaja BUKAN hijau/oranye/abu — tiga warna itu milik cincin
  status dan tidak boleh rancu dengan status kerja.
- **Kriteria:** satu sumber kebenaran (`data.js` tetap pemilik konten);
  variasi terlihat di data (ubah warna/aksesori tanpa sentuh kode 3D);
  tanpa repetisi (satu builder, bukan sembilan fungsi); framing kamera
  (setengah-tinggi 6.2, kanvas 380) dan label nama adaptif tidak diubah;
  fallback 2D dan klik meja → detail agen tidak berubah.

### Desain B — Sembilan fungsi builder hardcoded per agen (DITOLAK)

- **Struktur:** `buatDorry()`, `buatRiset()`, `buatProduksi()`, … — tiap agen
  satu fungsi di `office3d.js` yang merakit chibinya sendiri.
- **Kelebihan:** tiap karakter bisa sangat khusus; tidak perlu struktur data baru.
- **Alasan ditolak:**
  1. **Repetisi.** Sembilan fungsi yang 80%-nya identik (kepala, badan, mata,
     lengan, kaki) = red flag "repetition" Clairvoyance. Perbaiki satu bug
     anatomi = perbaiki sembilan tempat.
  2. **Variasi tersembunyi di kode.** Warna dan aksesori agen jadi tersebar di
     `office3d.js`, bukan di `data.js` — melanggar "satu sumber kebenaran"
     yang sudah diputuskan di Desain A v2.
  3. **Sulit dirawat Dorry.** Ganti warna baju satu agen = edit kode 3D,
     bukan edit satu baris data.
  4. **Tidak menambah kemampuan nyata.** Semua yang B bisa, A bisa — dengan
     satu builder + data. Perbedaan visual antar agen tetap tercapai lewat
     `chibi` di `data.js`.

**Keputusan:** Desain A. Satu hal yang dipinjam dari B: aksesori tiap agen
tetap dibuat khusus per agen (bukan aksesori generik yang sama semua) —
kekhususan itu ditaruh di `data.js` sebagai nilai `aksesori`, bukan di kode.

## Yang sengaja TIDAK ditiru dari NexOffice (dicatat di sini + di halaman)

1. **Toko produk digital + checkout + Duitku/QRIS** — Seed sudah punya Lynk.id.
   Toko kedua = duplikasi, bukan nilai.
2. **Kursus online / member area / LMS** — Seed tidak menjual kursus.
3. **CS WhatsApp otomatis 24 jam** — Seed tidak punya pelanggan yang chat;
   balasan otomatis tanpa persetujuan melanggar aturan Seed.
4. **Email marketing / broadcast massal** — Seed tidak punya daftar email.
5. **Dashboard iklan Meta** — Seed tidak beriklan (prinsip: gratis dulu).
6. **CRM & pipeline penjualan** — tidak ada pelanggan; diganti ringkasan channel
   (audiens & pembaca adalah "pelanggan" Seed).
7. **Avatar 3D bergerak murni hiasan** — di v2, warna/status avatar = status kerja
   nyata dari data, bukan animasi pura-pura sibuk.

## Panel live satu akun (13 Des 2026, referensi AgentVerse)

**Permintaan Seed:** kantor 3D multi-agen dengan panel live ala postingan
Trisna Suntara — tapi SATU akun, tanpa multi-account, tanpa VPN/proxy.

### Desain A — Panel live + catatan lokal jujur (DIPILIH)
- Monitor, Panel Live Agen (status/tugas/denyut dari data.js), ruangan
  (Kantor/Rapat/Pantry/Arsip mengubah warna 3D + sorot agen), broadcast dan
  status klaim tugas sebagai **catatan lokal** (localStorage, berlabel jelas
  tidak terkirim ke Dorry). Persetujuan tetap lewat chat — tidak ada tombol
  Setujui palsu. Ini membalik sebagian keputusan Desain B lama secara sadar:
  state lokal boleh ada HANYA bila dilabeli catatan lokal dan tidak mengaku
  sebagai kebenaran/persetujuan.
- Kriteria: jujur, satu akun, HP-first, data.js tetap sumber kebenaran.

### Desain B — Multi-account + VPN/proxy ala AgentVerse (DITOLAK)
- Menjalankan banyak akun Muse sekaligus untuk mengakali batas akun:
  rawan akun Seed kena masalah, butuh memegang banyak login. Ditolak Seed
  dan Dorry. Tampilan panel live-nya saja yang ditiru, bukan caranya.

**Red-flags scan:** tidak ada pass-through baru; renderMonitor/PanelLive/
Broadcast/Log/Ruangan masing-masing satu pemilik di app.js; gantiRuangan
satu pemilik di office3d.js; duplikasi ringkasan vs monitor dihapus.
