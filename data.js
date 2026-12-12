/* Kantor Seed v2 — data.js
   SATU-SATUNYA pemilik konten. Semua tampilan (app.js, office3d.js) membaca
   dari window.KANTOR_V2. Untuk memperbarui kantor: ubah file ini saja.

   Semua angka & fakta di bawah ini nyata per 11 Des 2026 pagi:
   - konten-bank.json Kantor v1 (last_updated 10 Des 2026)
   - cek langsung saldo Flow 11 Des 04:47–05:33 WIB (otherxx.001 = 50 → 40 kredit setelah Klip 2 berhasil, → 30 setelah Klip 3 berhasil, 10 kredit per klip)
   - Klip 2 Ep 9: gagal audio 05:00 WIB, BERHASIL 05:14 WIB (10 kredit, terverifikasi dari file asli)
   - Klip 3 Ep 9: BERHASIL 05:33 WIB (10 kredit, terverifikasi dari file asli — visual cocok semua; 2 dialog kependekkan: "Semalam pulang bareng" & "Udah, sarapan dulu" hilang; menunggu keputusan Seed)
   Angka yang tidak bisa diverifikasi ditulis "belum tersedia" — tidak dikarang.
*/
window.KANTOR_V2 = {
  meta: {
    nama: "Kantor Seed v2",
    diperbarui: "13 Desember 2026, 06:32 WIB",
    sumber: "keadaan kerja nyata 13 Des 2026 pagi + data channel terakhir yang terverifikasi (disebut tanggalnya di tiap baris)",
    catatan: "Gratis. Tanpa server. Tanpa API key. Persetujuan Seed tetap lewat chat ke Dorry — bukan lewat tombol di halaman ini."
  },

  /* 9 agen. Field "nyata" = pemetaan JUJUR ke kerja Dorry/subagent yang
     memang sudah berjalan (brief Fase 3 di ~/workspace/kantor-seed/agen/).
     Ini bukan AI live palsu — Dorry yang bekerja, Seed yang menyetujui. */
  agents: [
    {
      id: "dorry", nama: "Dorry", peran: "CEO / Kepala Produksi",
      warna: "#0b6e4f", status: "bekerja", denyut: "13 Des 2026 06:32 WIB", ruangan: "kantor", posisi: [0, 0],
      chibi: { kulit: "#eab98c", rambut: "#23252b", baju: "#2b4c9b", aksesori: "dasi" },
      deskripsi: "Koordinator seluruh kantor. Satu-satunya yang berbicara langsung dengan Seed: membagi tugas ke agen, memeriksa hasil sebelum diteruskan, dan mengajukan draf/keputusan ke Seed.",
      nyata: "Dorry sendiri — asisten utama Seed. Membagi tugas, memeriksa hasil, melapor ke Seed. Bukan akun terpisah, bukan skrip otomatis.",
      tugasSaatIni: [
        { teks: "Kantor Seed v2 panel live — upgrade ala AgentVerse, satu akun (13 Des)", status: "berjalan" },
        { teks: "Klip 2 Ep 9 — Seed pilih coba lagi prompt sama; BERHASIL 05:14 WIB", status: "selesai" },
        { teks: "Kantor Seed v2 + chibi — LIVE 11 Des 05:43 WIB (seed949.github.io/kantor-seed-v2)", status: "selesai" }
      ],
      riwayat: "Memimpin Kantor Seed sejak 9 Des 2026 (Fase 1–5). Menolak klaim tanpa bukti visual; mengoreksi naskah Seed bila salah."
    },
    {
      id: "riset-naskah", nama: "Riset & Naskah", peran: "Penulis naskah, caption & prompt",
      warna: "#9a6a00", status: "bekerja", denyut: "13 Des 2026 05:48 WIB", ruangan: "kantor", posisi: [1, 0],
      chibi: { kulit: "#f2c89b", rambut: "#6b4226", baju: "#b03a5b", aksesori: "kacamata" },
      deskripsi: "Mencari ide & tren, menulis naskah drama, caption, utas, draf balasan, dan prompt Flow/gambar. Memverifikasi produk sebelum dipakai.",
      nyata: "Peran subagent Dorry — brief agen-riset-naskah.md (Fase 3, 9 Des 2026). Menulis naskah Ep 9 v5 (7 adegan, 15 klip) dan rencana skincare 7 hari @masbud94.",
      tugasSaatIni: [
        { teks: "Utas panduan Azarine @bujeel01 — tayang 13 Des 19:08 WIB (6 tulisan)", status: "berjalan" },
        { teks: "Novel Bab 1 — menunggu Seed pilih platform (Fizzo / HopWriter)", status: "draf" },
        { teks: "One-shot Baju Lebaran Ibu — menunggu tes Adegan 1 + pilihan ending", status: "draf" }
      ],
      riwayat: "Naskah Ep 9 v5 lolos audit 10 Des (15 prompt < 2.500 karakter, 1 insert tiap klip). Draf yang tidak tersimpan = hilang (pelajaran 9 Des)."
    },
    {
      id: "produksi", nama: "Produksi Video", peran: "Generate, rakit & QA per frame",
      warna: "#6a4fb3", status: "bekerja", denyut: "13 Des 2026 06:14 WIB", ruangan: "kantor", posisi: [2, 0],
      chibi: { kulit: "#e8b98a", rambut: "#23252b", baju: "#6a4fb3", aksesori: "topi" },
      deskripsi: "Mengubah naskah jadi gambar/video: generate klip Flow, rakit episode & video TikTok, QA per frame (karakter, latar, dialog, audio). Tidak pernah mengunggah ke akun publik.",
      nyata: "Peran subagent Dorry — brief agen-produksi.md (Fase 3). Generate Klip 1 Ep 9 v6c, terverifikasi 10,03 detik; QA frame per frame dari file asli.",
      tugasSaatIni: [
        { teks: "Mitos Blender Potong kuku malam hari — karakter disetujui Seed, video tes Kaggle", status: "berjalan" },
        { teks: "Ep 9 Klip 2 — BERHASIL 11 Des 05:14 WIB (10 kredit, 10,03 detik, 4 dialog terverifikasi)", status: "selesai" },
        { teks: "TikTok V7 @seed10270 — render hari ini (cron 09:38)", status: "berjalan" },
        { teks: "Adobe batch 9 Des — 18 file di-submit ke review", status: "selesai" }
      ],
      riwayat: "Klip 2 Ep 9: gagal audio 05:00 WIB, berhasil di percobaan ulang 05:14 WIB (10 kredit). Pelajaran: setelan 360p ada di panel pembuatan utama (kartu gambar → Animasikan), dan agen Flow harus disuruh eksplisit pakai 360p — kalau tidak, agen menawar 30 kredit. Kredit Flow dicek dulu sebelum generate; habis = berhenti."
    },
    {
      id: "posting", nama: "Posting & Jadwal", peran: "Kirim setelah Seed setujui + pantau",
      warna: "#0b6e4f", status: "menunggu", denyut: "13 Des 2026 06:23 WIB", ruangan: "kantor", posisi: [0, 1],
      chibi: { kulit: "#f6d3a7", rambut: "#e0b34a", baju: "#2e86c1", aksesori: "syal" },
      deskripsi: "Menyiapkan draf, mengajukan ke Seed, mengirim persis seperti yang disetujui, membaca balik hasil kiriman, dan mengecek komentar/balasan baru. Kena HTTP 429 = berhenti hari itu.",
      nyata: "Peran subagent Dorry — brief agen-posting-analitik.md (Fase 3) + cron Threads 08:00/09:31/12:00/20:00/21:00. Mengirim thread Dreamegg 10 Des 20:47 setelah Seed setuju.",
      tugasSaatIni: [
        { teks: "Azarine guide 13 Des 19:08 + Amazon skincare guide 14 Des 20:33 — butuh persetujuan Seed", status: "berjalan" },
        { teks: "Facebook Akun Receh Day 2 — foto siap, kirim 11 Des 19:00–20:00 (butuh persetujuan)", status: "antre" },
        { teks: "ZoyaLink 'Matahari Padam' — kirim 11 Des (run 09:31)", status: "antre" },
        { teks: "Pinterest pin harian — board Sleep Essentials (24 pin)", status: "berjalan" }
      ],
      riwayat: "Draf dulu, kirim hanya setelah persetujuan fresh Seed. Satu draf = satu persetujuan; persetujuan kemarin tidak berlaku hari ini."
    },
    {
      id: "riset-tren", nama: "Riset Tren & Peluang", peran: "Riset pasar, tren & lomba",
      warna: "#b45309", status: "bekerja", denyut: "13 Des 2026 06:27 WIB", ruangan: "rapat", posisi: [1, 1],
      chibi: { kulit: "#d9a066", rambut: "#23252b", baju: "#d94f30", aksesori: "jepit" },
      deskripsi: "Riset produk paling laku, tren konten, lomba/hackathon, dan peluang cuan gratis. Menandai mana yang layak digarap dan mana yang tiket lotre.",
      nyata: "Riset Dorry yang sudah berjalan: riset produk Amazon sebulan terakhir (10 Des), radar peluang-cuan di server Altare (poll 6 jam), studi kekalahan make.fun 16/16.",
      tugasSaatIni: [
        { teks: "DramaDesk — hackathon Open Agentic Web, tenggat 11 Jan 2027 23:00 WIB", status: "berjalan" },
        { teks: "Agensi: 6 listing live, 0 uses (cek 12 Des) — PromptBase/SkillHQ ditunda Seed", status: "berjalan" },
        { teks: "Survei harian Populix — cron 08:30 (konsumen saja, bukan B2B)", status: "berjalan" }
      ],
      riwayat: "Menemukan niche skincare/K-beauty $8–19 untuk misi 3 orderan Amazon. Make.fun 31 entri, 0 menang — pelajarannya dicatat, bukan diulang."
    },
    {
      id: "analitik", nama: "Analitik & Statistik", peran: "Angka channel, apa adanya",
      warna: "#5b6b7c", status: "bekerja", denyut: "13 Des 2026 06:23 WIB", ruangan: "kantor", posisi: [2, 1],
      chibi: { kulit: "#f2c89b", rambut: "#4a2f18", baju: "#8a5a2b", aksesori: "pita" },
      deskripsi: "Mencatat angka tiap channel dari sumber yang bisa dicek. Tidak mengarang angka — yang tidak bisa diambil ditulis 'belum tersedia'.",
      nyata: "statistik.json Kantor v1 (Threads insights 3–9 Des 2026) + cek manual tiap channel oleh Dorry. Laporan mingguan disiapkan dari data ini.",
      tugasSaatIni: [
        { teks: "@masbud.94: 455 views 5–11 Des, tren turun 275 → 34/hari (cek 13 Des)", status: "selesai" },
        { teks: "Adobe Stock: 16 diterima, 12 review, 20 ditolak, 0 unduhan", status: "berjalan" },
        { teks: "YouTube SeedTV ID: 37 subscriber, 8 video — Ep 9 belum tayang", status: "berjalan" }
      ],
      riwayat: "Menemukan diskrepansi Adobe (27 → 19 in review dalam sehari) dan mencatatnya, bukan menutupinya."
    },
    {
      id: "keuangan", nama: "Keuangan & Afiliasi", peran: "Cuan, komisi & toko Seed",
      warna: "#0b6e4f", status: "menunggu", denyut: "13 Des 2026 06:23 WIB", ruangan: "rapat", posisi: [0, 2],
      chibi: { kulit: "#e8b98a", rambut: "#23252b", baju: "#c9a227", aksesori: "dasi-kupu" },
      deskripsi: "Mengawasi penghasilan semua jalur: Amazon Associates, Shopee Affiliate, Lynk.id, ZoyaLink. Misi pertama: amankan akun Amazon — 3 orderan sebelum ~2 Jun 2027.",
      nyata: "Dikelola Dorry dari data nyata: screenshot Associates Seed (20 klik, 0 order, $0 — 10 Des 22:56), rotation-state.md Shopee, toko Lynk.id.",
      tugasSaatIni: [
        { teks: "Misi 3 orderan Amazon — 20 klik, 0 order (10 Des); distribusi jadi masalah utama", status: "berjalan" },
        { teks: "Lynk.id — verifikasi bank + rekening masih pending (butuh aksi Seed)", status: "antre" },
        { teks: "ZoyaLink — saldo $1,0030, penghasilan nyata $0,0030 (minimum tarik $10)", status: "berjalan" }
      ],
      riwayat: "Total penghasilan internet Seed per 10 Des: ~$0 kecuali ZoyaLink $0,0030. Tidak ada klaim penghasilan palsu di halaman ini."
    },
    {
      id: "support", nama: "Support & Komentar", peran: "Balasan & komentar masuk",
      warna: "#6a4fb3", status: "antre", denyut: "12 Des 2026", ruangan: "kantor", posisi: [1, 2],
      chibi: { kulit: "#f6d3a7", rambut: "#8a5a2b", baju: "#e06a9b", aksesori: "bando" },
      deskripsi: "Mengecek komentar/balasan baru di postingan Seed, menyiapkan draf follow-up, dan memastikan tidak ada komentar yang dibalas dua kali. Follow-up tetap butuh persetujuan Seed.",
      nyata: "Pengecekan komentar Dorry lewat Threads CLI (fetch-post-comments + activity-feed). Balasan @momsmakingmoves1 & @patriciaspurposellc terkirim 10 Des.",
      tugasSaatIni: [
        { teks: "Retry balasan @tria_fbr, @mujirachmatsaputra, @afleoni — kena 429, cek duplikat dulu", status: "antre" },
        { teks: "Cek komentar baru di postingan @bujeel01 & @masbud94 tiap run", status: "berjalan" }
      ],
      riwayat: "Balasan bersarang tidak muncul di fetch-post-comments — sekarang dicek juga lewat activity-feed (pelajaran dari @lovarinaaaaa & @nenk_eka93)."
    },
    {
      id: "arsip", nama: "Arsip & Knowledge Base", peran: "Ingatan kantor",
      warna: "#5b6b7c", status: "bekerja", denyut: "13 Des 2026 06:32 WIB", ruangan: "arsip", posisi: [2, 2],
      chibi: { kulit: "#eab98c", rambut: "#9aa3ad", baju: "#b07cc6", aksesori: "beanie" },
      deskripsi: "Menyimpan semua aturan, keputusan, dan catatan kerja Seed di satu tempat (bank konten, memori, skill). Yang tidak tersimpan = hilang.",
      nyata: "konten-bank.json (19 item), MEMORY.md + catatan harian, dan 208 skill terpasang — dirawat Dorry. Scan & upgrade 27 skill selesai 11 Des 04:09 WIB.",
      tugasSaatIni: [
        { teks: "Bank konten: 19 item — status ide → naskah → produksi → antre → terposting", status: "berjalan" },
        { teks: "Aturan Seed 10 Des (pengingat terus-menerus + saran harus tervalidasi) sudah dicatat permanen", status: "selesai" }
      ],
      riwayat: "Draf @rinna3112 (5 Des) hilang total karena tidak tersimpan — sejak itu semua draf wajib tersimpan lengkap hari itu juga."
    }
  ],

  /* Task board. Status: draf | antre | berjalan | menunggu | selesai | gagal.
     "menunggu" = menunggu persetujuan/keputusan Seed (lihat Approval Center). */
  tasks: [
    { id: "mitos-blender", judul: "Mitos Blender — Potong kuku malam hari", agen: "produksi", channel: "TikTok / YouTube Shorts", status: "berjalan", jadwal: "13 Des 2026", catatan: "Karakter chibi 3D disetujui Seed (pakai ini dulu). Video tes 5 detik dirender di Kaggle GPU; hasil + waktu render dilaporkan apa adanya.", link: "" },
    { id: "azarine-guide", judul: "Utas panduan Azarine @bujeel01 (6 tulisan)", agen: "posting", channel: "Threads — @bujeel01", status: "menunggu", jadwal: "13 Des 2026, 19:08 WIB", catatan: "Jatah tulis hari ini disimpan untuk utas ini; pagi + nimbrung dilewati. Kena 429 = lanjut besok pagi. Tetap butuh persetujuan fresh Seed.", link: "" },
    { id: "amazon-guide", judul: "Utas panduan skincare Amazon @masbud.94", agen: "posting", channel: "Threads — @masbud.94", status: "antre", jadwal: "14 Des 2026, 20:33 WIB", catatan: "Misi 3 orderan Amazon sebelum ~2 Jun 2027. Postingan jualan sendiri cuma 3–9 views — nimbrung + panduan panjang jadi andalan.", link: "" },
    { id: "capcut-template", judul: "CapCut template US — Still Here", agen: "produksi", channel: "CapCut — seed949", status: "menunggu", jadwal: "13 Des 2026", catatan: "Monetisasi kreator aktif. Slot teks pertama sudah dipasang Seed; tinggal durasi + slot kedua, lalu posting sebagai template dari akun Seed.", link: "" },
    { id: "philips-affiliate", judul: "TikTok affiliate Philips TAT1320 @jeruk.peres44", agen: "produksi", channel: "TikTok — @jeruk.peres44", status: "menunggu", jadwal: "Menunggu Seed generate di Flow", catatan: "5 adegan duduk, prompt siap salin, tanpa harga. Seed generate, Dorry edit + subtitle besar di atas, Seed upload + tautan Showcase.", link: "" },
    { id: "turing", judul: "Daftar Turing Illustrator + portofolio", agen: "riset-tren", channel: "Turing", status: "antre", jadwal: "14 Des 2026, 17:00 WIB (pengingat)", catatan: "Portofolio 12 karya + CV Inggris siap. Akun, verifikasi identitas, dan tes harus Seed sendiri. Gratis — kalau diminta bayar, berhenti.", link: "" },
    { id: "dramadesk", judul: "DramaDesk — hackathon Open Agentic Web", agen: "riset-tren", channel: "Hackathon — Devpost", status: "berjalan", jadwal: "Tenggat 11 Jan 2027, 23:00 WIB", catatan: "PR #198 sudah digabung ke repo resmi Cognizant (13 Des 01:56 WIB). Masih butuh Seed: daftar Devpost + video demo.", link: "https://seed949.github.io/dramadesk/" },
    { id: "ep9-selesai", judul: "Drama Ep 9 — tayang", agen: "produksi", channel: "YouTube — SeedTV ID", status: "selesai", jadwal: "11 Des 2026", catatan: "Episode selesai dirakit dan tayang. Playlist publik sempat 404 saat dicek 12 Des — verifikasi sebelum dipakai.", link: "https://youtube.com/shorts/CYsqHReCADA" },
    { id: "fb-receh", judul: "Facebook Akun Receh — mini-garden Reel + peringatan", agen: "posting", channel: "Facebook — Akun Receh", status: "menunggu", jadwal: "Challenge berakhir 20 Des 2026", catatan: "Reel mini-garden v2 tayang 12 Des. Facebook memperingatkan sebagian konten tidak direkomendasikan — Seed perlu laporkan alasan + label AI. Monetisasi 14/1.000.000 views.", link: "https://facebook.com/reel/4485722988424722/" },
    { id: "agensi-listing", judul: "Agensi — 6 listing live, 0 uses", agen: "keuangan", channel: "Agensi", status: "berjalan", jadwal: "Cek 12 Des 2026", catatan: "1 listing berbayar $8,99 + 5 gratis. Belum ada pemakai. PromptBase + SkillHQ ditunda atas keputusan Seed 13 Des.", link: "" },
    { id: "amazon-3-order", judul: "Misi 3 orderan Amazon (amankan akun)", agen: "keuangan", channel: "Amazon Associates", status: "berjalan", jadwal: "Tenggat ~2 Jun 2027", catatan: "20 klik, 0 order (10 Des). @masbud.94: 455 views 5–11 Des, tren turun. Seed perlu cek dashboard Associates untuk angka terbaru.", link: "" },
    { id: "seedcut-24", judul: "SeedCut Native 2.4 — menunggu tes HP Seed", agen: "produksi", channel: "Android — SeedCut", status: "menunggu", jadwal: "Menunggu Seed", catatan: "Install menimpa 2.3, jangan uninstall. Yang dicek: sambungan klip, scrub timeline, ekspor + audio.", link: "" },
    { id: "joy-peanuts", judul: "Joy Peanuts 0.2.0 — menunggu hasil install", agen: "produksi", channel: "Android — Peanuts", status: "menunggu", jadwal: "Menunggu Seed", catatan: "Install menimpa = update, save harusnya utuh. Backup save dulu, jangan uninstall.", link: "" },
    { id: "lynk-bank", judul: "Lynk.id — verifikasi bank", agen: "keuangan", channel: "Lynk.id", status: "antre", jadwal: "Menunggu Lynk.id", catatan: "Form lengkap (buku tabungan + KTP), status verifikasi berjalan. 9 produk, 0 penjualan karena trafik.", link: "https://lynk.id/tyaid" },
    { id: "survei-harian", judul: "Survei harian Populix + pengingat aplikasi survei", agen: "riset-tren", channel: "Survei", status: "berjalan", jadwal: "Tiap hari 08:30 WIB", catatan: "Opini = Seed, faktual = Dorry. Jangan mengarang jawaban.", link: "" },
    { id: "pinterest-harian", judul: "Pinterest — pin harian", agen: "posting", channel: "Pinterest — @multy0", status: "berjalan", jadwal: "Tiap hari ~08:30 WIB", catatan: "32 pin. Klik Amazon naik tapi penjualan masih 0 (data terakhir).", link: "https://id.pinterest.com/multy0/sleep-essentials/" },
    { id: "adobe-stock", judul: "Adobe Stock — submit ulang saat limit longgar", agen: "produksi", channel: "Adobe Stock", status: "antre", jadwal: "Menunggu limit", catatan: "16 diterima (10 Des), 0 unduhan. 7 aset tertahan limit submit + mawar/kamboja perlu submit ulang.", link: "" },
    { id: "kantor-panel-live", judul: "Kantor Seed v2 — panel live satu akun", agen: "dorry", channel: "GitHub Pages", status: "berjalan", jadwal: "13 Des 2026", catatan: "Panel live agen, broadcast catatan lokal, papan tugas klaim, ruangan, monitor. Tanpa multi-account, tanpa VPN/proxy.", link: "https://seed949.github.io/kantor-seed-v2/" }
  ],

  /* Approval Center — SEMUA status "menunggu". Tidak ada tombol aksi di halaman:
     persetujuan asli hanya lewat chat Seed → Dorry. Kartu di sini hanya daftar
     yang menunggu, lengkap dengan risikonya. */
  approvals: [
    { id: "ap-azarine", judul: "Utas panduan Azarine 13 Des 19:08 WIB", agen: "posting", status: "menunggu", diajukan: "13 Des 2026", aksi: "Setujui 6 tulisan utas panduan Azarine sebelum dikirim malam ini.", risiko: "Tulis publik; jatah tulis harian habis untuk utas ini. Kena 429 = lanjut besok.", catatan: "Tanpa harga, tanpa klaim pakai sendiri, klaim dari listing/brand." },
    { id: "ap-capcut", judul: "Posting template CapCut Still Here", agen: "produksi", status: "menunggu", diajukan: "12 Des 2026", aksi: "Selesaikan slot teks kedua + durasi, lalu posting sebagai template dari akun Seed.", risiko: "Musik hanya dari library resmi CapCut — jangan upload file lagu sendiri.", catatan: "Monetisasi kreator sudah aktif." },
    { id: "ap-philips", judul: "Generate 5 adegan Philips di Flow", agen: "produksi", status: "menunggu", diajukan: "13 Des 2026", aksi: "Seed generate 5 adegan dari prompt siap salin, kirim klip ke Dorry untuk diedit.", risiko: "Kredit Flow 10/klip di 360p — tolak tawaran 30 kredit.", catatan: "Tanpa harga di hook/VO/teks layar." },
    { id: "ap-turing", judul: "Daftar Turing 14 Des 17:00 WIB", agen: "riset-tren", status: "menunggu", diajukan: "12 Des 2026", aksi: "Seed daftar + verifikasi identitas + tes sendiri; Dorry pandu langkah demi langkah.", risiko: "Tes kemungkinan butuh laptop/desktop dan bahasa Inggris. Gratis — diminta bayar = berhenti.", catatan: "Portofolio + CV + draf jawaban sudah siap." },
    { id: "ap-devpost", judul: "Daftar Devpost + video demo hackathon", agen: "riset-tren", status: "menunggu", diajukan: "9 Des 2026", aksi: "Seed daftar Devpost + rekam video demo (Indonesia + subtitle Inggris).", risiko: "Tanpa pendaftaran, DramaDesk tidak bisa disubmit — tenggat 11 Jan 2027.", catatan: "PR #198 sudah digabung ke repo resmi Cognizant." },
    { id: "ap-fb-warning", judul: "Laporkan peringatan Facebook Akun Receh", agen: "posting", status: "menunggu", diajukan: "12 Des 2026", aksi: "Seed cek alasan peringatan + apakah label AI aktif, laporkan ke Dorry.", risiko: "Konten tidak direkomendasikan = jangkauan mati. Challenge monetisasi berakhir 20 Des.", catatan: "Keputusan kejar/tinggalkan monetisasi Facebook masih terbuka." }
  ],

  /* Knowledge Base — aturan & keputusan Seed yang mengikat semua agen. */
  kb: [
    { id: "kb-harga", aturan: "Jangan pernah tulis harga di Threads.", asal: "Aturan Seed — harga hanya referensi internal di rotation-state.md." },
    { id: "kb-link", aturan: "Jangan tulis 'link shopee' — pakai 'cek di sini', link di komen pertama.", asal: "Aturan Seed — berlaku @bujeel01 & @masbud94." },
    { id: "kb-jujur", aturan: "Jangan klaim 'aku pakai / aku beli / aku sudah coba' untuk produk affiliate — spek saja.", asal: "Aturan kejujuran Seed, 25 Nov 2026. Seed tidak pernah membeli/memakai produk yang dipromosikan." },
    { id: "kb-saran", aturan: "Saran ke orang lain harus asli dari ahlinya dan tervalidasi dulu — jangan ngarang, apalagi soal kesehatan/skincare. Tanpa klaim medis, tanpa janji hasil.", asal: "Aturan validasi saran Seed, 10 Des 2026 23:36 WIB." },
    { id: "kb-kamera", aturan: "Kamera 100% diam, tanpa zoom, hard cut antar wajah — di semua prompt video Flow.", asal: "Aturan Seed, 7 Des 2026: 'Eh jangan zoom ding, jadinya jelek'." },
    { id: "kb-adegan", aturan: "1 adegan = 1 momen utuh, 1 lokasi, tanpa lompat. 1 klip 10 detik = dialog penuh 10 detik. Klip lanjutan mulai dari frame terakhir klip sebelumnya. 1 extreme close-up insert per klip.", asal: "Aturan naskah & prompt drama Seed, 10 Des 2026 (gaya Zefan Raka)." },
    { id: "kb-setuju", aturan: "Publish/balas Threads dan upload ke akun publik SELALU butuh persetujuan fresh Seed — tiap kali, tanpa pengecualian.", asal: "Aturan tetap Seed. Persetujuan kemarin tidak berlaku hari ini." },
    { id: "kb-429", aturan: "Kena HTTP 429 = berhenti hari itu. Retry besok, setelah cek duplikat + keramaian.", asal: "Pelajaran Threads 8–9 Des 2026 — limit tulis ~5–8/24 jam bergulir." },
    { id: "kb-gmail", aturan: "Jangan pernah buka Gmail Seed — tanpa pengecualian, termasuk kode verifikasi.", asal: "Blokir email Seed. Seed membaca kode sendiri." },
    { id: "kb-bukti", aturan: "Jangan terima klaim 'sudah cocok/diverifikasi' tanpa cek visual sendiri (video/frame/file aslinya).", asal: "Pelajaran Ep 9, 9 Des 2026 — latar diklaim cocok padahal beda jauh." },
    { id: "kb-gratis", aturan: "Gratis dan tanpa rugi dulu. Pembayaran, deposit, atau fee apa pun butuh persetujuan Seed.", asal: "Garis Seed: 'yang penting gratis dan aku ga rugi'." },
    { id: "kb-ingatkan", aturan: "Kalau Seed lupa sesuatu atau belum membalas, ingatkan terus-menerus sampai dia balas.", asal: "Aturan pengingat Seed, 10 Des 2026 23:32 WIB." },
    { id: "kb-kredit", aturan: "Cek kredit Flow dulu sebelum generate. Habis = berhenti, lanjut setelah refresh.", asal: "Aturan Produksi — kuota 50 kredit/akun/hari, refresh mengembalikan ke 50." }
  ],

  /* Jadwal harian 11 Des 2026 (WIB). */
  jadwal: [
    { jam: "13 Des 19:08", kegiatan: "Utas panduan Azarine @bujeel01 (6 tulisan) — persetujuan fresh Seed", agen: "posting" },
    { jam: "14 Des 17:00", kegiatan: "Pengingat daftar Turing Illustrator (Seed daftar sendiri)", agen: "riset-tren" },
    { jam: "14 Des 20:33", kegiatan: "Utas panduan skincare Amazon @masbud.94 — persetujuan fresh Seed", agen: "posting" },
    { jam: "Tiap hari 08:30", kegiatan: "Cek survei Populix + ingatkan aplikasi survei", agen: "riset-tren" },
    { jam: "Tiap hari ~08:30", kegiatan: "Pin Pinterest harian", agen: "posting" },
    { jam: "Tiap pagi ~07:00", kegiatan: "Cek harian web & sosmed — masalah terbuka dilaporkan ulang sampai selesai", agen: "dorry" },
    { jam: "18 Des 19:00", kegiatan: "Tenggat make.fun Rego desk — pantau wave 2", agen: "riset-tren" },
    { jam: "20 Des", kegiatan: "Challenge monetisasi Facebook berakhir", agen: "posting" },
    { jam: "11 Jan 2027 23:00", kegiatan: "Tenggat hackathon DramaDesk (Devpost)", agen: "riset-tren" }
  ],

  /* Ringkasan channel — angka apa adanya, per 10–11 Des 2026. */
  channels: [
    { id: "youtube", nama: "YouTube — SeedTV ID", angka: "Ep 9 tayang 11 Des", catatan: "Serial Suamiku Selingkuh dengan Sepupuku Sendiri. Playlist publik sempat 404 (12 Des) — verifikasi sebelum dipakai.", link: "https://youtube.com/shorts/CYsqHReCADA" },
    { id: "threads-masbud", nama: "Threads — @masbud.94 (Amazon)", angka: "455 views (5–11 Des) · 20 klik Amazon · 0 order", catatan: "Tren views turun 275 → 34/hari. Postingan jualan 3–9 views; tanya-jawab nonjualan 71 views. Angka klik terakhir 10 Des.", link: "" },
    { id: "threads-bujeel", nama: "Threads — @bujeel01 (Shopee)", angka: "406 postingan · 1 follower (11 Des)", catatan: "Strategi baru: jualan tanggal ganjil 19:00, utas nonjualan harian, nimbrung utas besar.", link: "" },
    { id: "tiktok-jeruk", nama: "TikTok — @jeruk.peres44 (affiliate)", angka: "603 pengikut (12 Des)", catatan: "Showcase Philips TAT1320. Video 5 adegan menunggu generate Seed di Flow.", link: "" },
    { id: "facebook", nama: "Facebook — Akun Receh", angka: "Monetisasi 14/1.000.000 views (data terakhir)", catatan: "Mini-garden Reel tayang 12 Des; ada peringatan konten tidak direkomendasikan. Challenge berakhir 20 Des.", link: "https://facebook.com/reel/4485722988424722/" },
    { id: "pinterest", nama: "Pinterest — @multy0", angka: "32 pin", catatan: "Klik Amazon naik, penjualan masih 0 (data terakhir).", link: "https://id.pinterest.com/multy0/sleep-essentials/" },
    { id: "adobe", nama: "Adobe Stock", angka: "16 diterima · 0 unduhan (10 Des)", catatan: "7 aset tertahan limit submit; submit ulang saat limit longgar.", link: "" },
    { id: "lynk", nama: "Lynk.id — @tyaid", angka: "9 produk · 0 penjualan", catatan: "Verifikasi bank berjalan. Masalahnya trafik, bukan checkout.", link: "https://lynk.id/tyaid" },
    { id: "agensi", nama: "Agensi", angka: "6 listing live · 0 uses (12 Des)", catatan: "1 berbayar $8,99 + 5 gratis.", link: "" },
    { id: "capcut", nama: "CapCut — seed949", angka: "Kreator template, monetisasi aktif", catatan: "Template pertama Still Here belum terposting — menunggu penyelesaian slot teks.", link: "" }
  ],

  ruangan: [
    { id: "kantor", nama: "Kantor", lantai: "#d8dee6", latar: "#eef1f4", papan: "#0b6e4f", deskripsi: "Ruang kerja utama — semua agen di meja masing-masing." },
    { id: "rapat", nama: "Rapat", lantai: "#e6d8c8", latar: "#f6efe6", papan: "#b45309", deskripsi: "Ruang rapat — agen riset & keuangan disorot; keputusan tetap lewat chat Seed." },
    { id: "pantry", nama: "Pantry", lantai: "#d8e6d0", latar: "#eff6ea", papan: "#2e86c1", deskripsi: "Pantry — istirahat sebentar. Status agen tidak berubah hanya karena pindah ruangan." },
    { id: "arsip", nama: "Arsip", lantai: "#ddd6ea", latar: "#f1eef8", papan: "#6a4fb3", deskripsi: "Arsip & Knowledge Base — aturan, keputusan, dan catatan kerja Seed." }
  ],

  /* Kredit Flow — dicek langsung 11 Des 04:47–05:02 WIB. */
  flowKredit: [
    { email: "Akun Flow utama drama", saldo: "cek sebelum generate", refresh: "360p = 10 kredit/klip" },
    { email: "Akun Flow cadangan", saldo: "cek sebelum generate", refresh: "Tolak tawaran 30 kredit" }
  ],

  /* Kenapa lebih baik dari NexOffice — perbandingan jujur. */
  perbandingan: [
    { judul: "Harga", nexoffice: "Rp499.000 sekali bayar (promo dari Rp999.000) — plus biaya API key AI sendiri per token.", v2: "Rp0. Gratis. Tanpa API key, tanpa token, tanpa langganan." },
    { judul: "Server", nexoffice: "Install + rawat sendiri: Laravel 12, PHP 8.3+, MySQL di VPS.", v2: "Tanpa server. Halaman statis — dibuka dari HP, tidak ada yang dirawat." },
    { judul: "Cocok untuk", nexoffice: "Bisnis umum: CRM, toko, kursus online, CS WhatsApp, email marketing.", v2: "Khusus kerjaan konten Seed: drama, Threads, TikTok, Pinterest, Adobe, Lynk.id." },
    { judul: "Agen AI", nexoffice: "9 'karyawan AI' yang baru janji. Testimoninya diakui bukan testimoni asli di situsnya sendiri.", v2: "Dorry + subagent yang sudah bekerja nyata sejak 9 Des 2026 — brief Fase 3, log run, 19 item di bank konten." },
    { judul: "Aturan Seed", nexoffice: "Sistem umum — tidak tahu aturan Seed (tanpa harga, spek saja, persetujuan fresh).", v2: "Aturan Seed tertanam di Knowledge Base dan dijaga tiap agen." },
    { judul: "Kejujuran angka", nexoffice: "Klaim '90% lebih hemat token' tanpa bukti; testimoni contoh.", v2: "Angka apa adanya: Amazon 0 order, TikTok 3 follower, ZoyaLink $0,0030 — tidak dilebih-lebihkan." }
  ],

  /* Yang sengaja TIDAK ditiru dari NexOffice — dan kenapa. */
  tidakDitiru: [
    { fitur: "Toko produk digital + checkout (Duitku/QRIS)", alasan: "Seed sudah punya Lynk.id. Toko kedua = duplikasi, bukan nilai." },
    { fitur: "Kursus online / member area / LMS", alasan: "Seed tidak menjual kursus." },
    { fitur: "CS WhatsApp otomatis 24 jam", alasan: "Seed tidak punya pelanggan yang chat. Balasan otomatis tanpa persetujuan melanggar aturan Seed." },
    { fitur: "Email marketing / broadcast massal", alasan: "Seed tidak punya daftar email. Broadcast massal = risiko spam." },
    { fitur: "Dashboard iklan Meta", alasan: "Seed tidak beriklan — prinsipnya gratis dulu." },
    { fitur: "CRM & pipeline penjualan", alasan: "Tidak ada pelanggan. Yang ada audiens & pembaca — diganti ringkasan channel." },
    { fitur: "Avatar 3D bergerak murni hiasan", alasan: "Di v2, status avatar = status kerja nyata dari data, bukan animasi pura-pura sibuk." }
  ]
};
