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
    diperbarui: "11 Desember 2026, 05:44 WIB",
    sumber: "konten-bank.json (10 Des 2026) + cek langsung 11 Des 2026 pagi (Klip 3 terverifikasi 05:36 WIB)",
    catatan: "Gratis. Tanpa server. Tanpa API key. Persetujuan Seed tetap lewat chat ke Dorry — bukan lewat tombol di halaman ini."
  },

  /* 9 agen. Field "nyata" = pemetaan JUJUR ke kerja Dorry/subagent yang
     memang sudah berjalan (brief Fase 3 di ~/workspace/kantor-seed/agen/).
     Ini bukan AI live palsu — Dorry yang bekerja, Seed yang menyetujui. */
  agents: [
    {
      id: "dorry", nama: "Dorry", peran: "CEO / Kepala Produksi",
      warna: "#0b6e4f", status: "bekerja", posisi: [0, 0],
      chibi: { kulit: "#eab98c", rambut: "#23252b", baju: "#2b4c9b", aksesori: "dasi" },
      deskripsi: "Koordinator seluruh kantor. Satu-satunya yang berbicara langsung dengan Seed: membagi tugas ke agen, memeriksa hasil sebelum diteruskan, dan mengajukan draf/keputusan ke Seed.",
      nyata: "Dorry sendiri — asisten utama Seed. Membagi tugas, memeriksa hasil, melapor ke Seed. Bukan akun terpisah, bukan skrip otomatis.",
      tugasSaatIni: [
        { teks: "Klip 3 Ep 9 — Seed pilih bagi 2 klip (3a + 3b); 3a siap generate", status: "berjalan" },
        { teks: "Klip 2 Ep 9 — Seed pilih coba lagi prompt sama; BERHASIL 05:14 WIB", status: "selesai" },
        { teks: "Kantor Seed v2 + chibi — LIVE 11 Des 05:43 WIB (seed949.github.io/kantor-seed-v2)", status: "selesai" }
      ],
      riwayat: "Memimpin Kantor Seed sejak 9 Des 2026 (Fase 1–5). Menolak klaim tanpa bukti visual; mengoreksi naskah Seed bila salah."
    },
    {
      id: "riset-naskah", nama: "Riset & Naskah", peran: "Penulis naskah, caption & prompt",
      warna: "#9a6a00", status: "bekerja", posisi: [1, 0],
      chibi: { kulit: "#f2c89b", rambut: "#6b4226", baju: "#b03a5b", aksesori: "kacamata" },
      deskripsi: "Mencari ide & tren, menulis naskah drama, caption, utas, draf balasan, dan prompt Flow/gambar. Memverifikasi produk sebelum dipakai.",
      nyata: "Peran subagent Dorry — brief agen-riset-naskah.md (Fase 3, 9 Des 2026). Menulis naskah Ep 9 v5 (7 adegan, 15 klip) dan rencana skincare 7 hari @masbud94.",
      tugasSaatIni: [
        { teks: "Rencana skincare 7 hari @masbud94 (11–17 Des) — hari 1 berjalan", status: "berjalan" },
        { teks: "Novel Bab 1 — menunggu Seed pilih platform (Fizzo / HopWriter)", status: "draf" },
        { teks: "One-shot Baju Lebaran Ibu — menunggu tes Adegan 1 + pilihan ending", status: "draf" }
      ],
      riwayat: "Naskah Ep 9 v5 lolos audit 10 Des (15 prompt < 2.500 karakter, 1 insert tiap klip). Draf yang tidak tersimpan = hilang (pelajaran 9 Des)."
    },
    {
      id: "produksi", nama: "Produksi Video", peran: "Generate, rakit & QA per frame",
      warna: "#6a4fb3", status: "bekerja", posisi: [2, 0],
      chibi: { kulit: "#e8b98a", rambut: "#23252b", baju: "#6a4fb3", aksesori: "topi" },
      deskripsi: "Mengubah naskah jadi gambar/video: generate klip Flow, rakit episode & video TikTok, QA per frame (karakter, latar, dialog, audio). Tidak pernah mengunggah ke akun publik.",
      nyata: "Peran subagent Dorry — brief agen-produksi.md (Fase 3). Generate Klip 1 Ep 9 v6c, terverifikasi 10,03 detik; QA frame per frame dari file asli.",
      tugasSaatIni: [
        { teks: "Ep 9 Klip 3a — siap generate (10 kredit); 3b antre setelah 3a dicek", status: "berjalan" },
        { teks: "Ep 9 Klip 2 — BERHASIL 11 Des 05:14 WIB (10 kredit, 10,03 detik, 4 dialog terverifikasi)", status: "selesai" },
        { teks: "TikTok V7 @seed10270 — render hari ini (cron 09:38)", status: "berjalan" },
        { teks: "Adobe batch 9 Des — 18 file di-submit ke review", status: "selesai" }
      ],
      riwayat: "Klip 2 Ep 9: gagal audio 05:00 WIB, berhasil di percobaan ulang 05:14 WIB (10 kredit). Pelajaran: setelan 360p ada di panel pembuatan utama (kartu gambar → Animasikan), dan agen Flow harus disuruh eksplisit pakai 360p — kalau tidak, agen menawar 30 kredit. Kredit Flow dicek dulu sebelum generate; habis = berhenti."
    },
    {
      id: "posting", nama: "Posting & Jadwal", peran: "Kirim setelah Seed setujui + pantau",
      warna: "#0b6e4f", status: "bekerja", posisi: [0, 1],
      chibi: { kulit: "#f6d3a7", rambut: "#e0b34a", baju: "#2e86c1", aksesori: "syal" },
      deskripsi: "Menyiapkan draf, mengajukan ke Seed, mengirim persis seperti yang disetujui, membaca balik hasil kiriman, dan mengecek komentar/balasan baru. Kena HTTP 429 = berhenti hari itu.",
      nyata: "Peran subagent Dorry — brief agen-posting-analitik.md (Fase 3) + cron Threads 08:00/09:31/12:00/20:00/21:00. Mengirim thread Dreamegg 10 Des 20:47 setelah Seed setuju.",
      tugasSaatIni: [
        { teks: "Threads @masbud94 skincare hari 1 — 08:00 post, 09:00 reply, 20:00 thread, 21:00 reply", status: "berjalan" },
        { teks: "Facebook Akun Receh Day 2 — foto siap, kirim 11 Des 19:00–20:00 (butuh persetujuan)", status: "antre" },
        { teks: "ZoyaLink 'Matahari Padam' — kirim 11 Des (run 09:31)", status: "antre" },
        { teks: "Pinterest pin harian — board Sleep Essentials (24 pin)", status: "berjalan" }
      ],
      riwayat: "Draf dulu, kirim hanya setelah persetujuan fresh Seed. Satu draf = satu persetujuan; persetujuan kemarin tidak berlaku hari ini."
    },
    {
      id: "riset-tren", nama: "Riset Tren & Peluang", peran: "Riset pasar, tren & lomba",
      warna: "#b45309", status: "bekerja", posisi: [1, 1],
      chibi: { kulit: "#d9a066", rambut: "#23252b", baju: "#d94f30", aksesori: "jepit" },
      deskripsi: "Riset produk paling laku, tren konten, lomba/hackathon, dan peluang cuan gratis. Menandai mana yang layak digarap dan mana yang tiket lotre.",
      nyata: "Riset Dorry yang sudah berjalan: riset produk Amazon sebulan terakhir (10 Des), radar peluang-cuan di server Altare (poll 6 jam), studi kekalahan make.fun 16/16.",
      tugasSaatIni: [
        { teks: "DramaDesk — hackathon Open Agentic Web, tenggat 11 Jan 2027 23:00 WIB", status: "berjalan" },
        { teks: "Agensi 'Pre Token Value Radar' — submit retry tiap 4 jam (9x gagal 'Session expired')", status: "berjalan" },
        { teks: "Survei harian Populix — cron 08:30 (konsumen saja, bukan B2B)", status: "berjalan" }
      ],
      riwayat: "Menemukan niche skincare/K-beauty $8–19 untuk misi 3 orderan Amazon. Make.fun 31 entri, 0 menang — pelajarannya dicatat, bukan diulang."
    },
    {
      id: "analitik", nama: "Analitik & Statistik", peran: "Angka channel, apa adanya",
      warna: "#5b6b7c", status: "bekerja", posisi: [2, 1],
      chibi: { kulit: "#f2c89b", rambut: "#4a2f18", baju: "#8a5a2b", aksesori: "pita" },
      deskripsi: "Mencatat angka tiap channel dari sumber yang bisa dicek. Tidak mengarang angka — yang tidak bisa diambil ditulis 'belum tersedia'.",
      nyata: "statistik.json Kantor v1 (Threads insights 3–9 Des 2026) + cek manual tiap channel oleh Dorry. Laporan mingguan disiapkan dari data ini.",
      tugasSaatIni: [
        { teks: "Threads @bujeel01: 1.220 views, 3–9 Des — @masbud94: 365 views", status: "selesai" },
        { teks: "Adobe Stock: 16 diterima, 12 review, 20 ditolak, 0 unduhan", status: "berjalan" },
        { teks: "YouTube SeedTV ID: 37 subscriber, 8 video — Ep 9 belum tayang", status: "berjalan" }
      ],
      riwayat: "Menemukan diskrepansi Adobe (27 → 19 in review dalam sehari) dan mencatatnya, bukan menutupinya."
    },
    {
      id: "keuangan", nama: "Keuangan & Afiliasi", peran: "Cuan, komisi & toko Seed",
      warna: "#0b6e4f", status: "bekerja", posisi: [0, 2],
      chibi: { kulit: "#e8b98a", rambut: "#23252b", baju: "#c9a227", aksesori: "dasi-kupu" },
      deskripsi: "Mengawasi penghasilan semua jalur: Amazon Associates, Shopee Affiliate, Lynk.id, ZoyaLink. Misi pertama: amankan akun Amazon — 3 orderan sebelum ~2 Jun 2027.",
      nyata: "Dikelola Dorry dari data nyata: screenshot Associates Seed (20 klik, 0 order, $0 — 10 Des 22:56), rotation-state.md Shopee, toko Lynk.id.",
      tugasSaatIni: [
        { teks: "Misi 3 orderan Amazon — skincare $8–19, tenggat ~2 Jun 2027 (20 klik, 0 order, $0)", status: "berjalan" },
        { teks: "Lynk.id — verifikasi bank + rekening masih pending (butuh aksi Seed)", status: "antre" },
        { teks: "ZoyaLink — saldo $1,0030, penghasilan nyata $0,0030 (minimum tarik $10)", status: "berjalan" }
      ],
      riwayat: "Total penghasilan internet Seed per 10 Des: ~$0 kecuali ZoyaLink $0,0030. Tidak ada klaim penghasilan palsu di halaman ini."
    },
    {
      id: "support", nama: "Support & Komentar", peran: "Balasan & komentar masuk",
      warna: "#6a4fb3", status: "antre", posisi: [1, 2],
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
      warna: "#5b6b7c", status: "bekerja", posisi: [2, 2],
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
    { id: "ep9-klip3", judul: "Ep 9 Klip 3 — dibagi jadi 3a + 3b (v1 tidak dipakai)", agen: "produksi", channel: "YouTube — SeedTV ID", status: "selesai", jadwal: "11 Des 2026", catatan: "V1 berhasil 11 Des 05:33 WIB (10 kredit, saldo 40→30) tapi 2 dialog kependekkan. Seed 05:46: bagi jadi 2 klip. File v1 disimpan (ep9-klip3-v1.mp4), tidak dipakai untuk episode.", link: "https://www.youtube.com/playlist?list=PLETZ1NB67X6A" },
    { id: "ep9-klip3a", judul: "Ep 9 Klip 3a — Fajar masuk, Nadia bertanya", agen: "produksi", channel: "YouTube — SeedTV ID", status: "berjalan", jadwal: "11 Des 2026", catatan: "Prompt baru (2.340 karakter, 1 insert jari Nadia di cangkir). Mulai dari frame terakhir Klip 2. Generate 10 kredit — cek frame + transkrip dulu sebelum 3b.", link: "https://www.youtube.com/playlist?list=PLETZ1NB67X6A" },
    { id: "ep9-klip3b", judul: "Ep 9 Klip 3b — Nadia menekan, Fajar menghindar", agen: "produksi", channel: "YouTube — SeedTV ID", status: "antre", jadwal: "11 Des 2026", catatan: "Prompt baru (1.850 karakter, insert tarik kerah). Mulai dari frame terakhir 3a. Generate 10 kredit setelah 3a disetujui.", link: "https://www.youtube.com/playlist?list=PLETZ1NB67X6A" },
    { id: "ep9-klip2", judul: "Ep 9 Klip 2 — selesai & terverifikasi", agen: "produksi", channel: "YouTube — SeedTV ID", status: "selesai", jadwal: "11 Des 2026", catatan: "Berhasil 11 Des 05:14 WIB, Omni Flash 360p, 10 kredit (saldo 50→40). Durasi 10,03 detik, 4 dialog lengkap terverifikasi dari file asli (frame + transkrip). Frame terakhir disimpan untuk Klip 3.", link: "https://www.youtube.com/playlist?list=PLETZ1NB67X6A" },
    { id: "ep9-klip1", judul: "Ep 9 Klip 1 v6c — selesai & terverifikasi", agen: "produksi", channel: "YouTube — SeedTV ID", status: "selesai", jadwal: "10 Des 2026", catatan: "Durasi 10,03 detik, dicek dari file asli (frame + audio). Seed: 'Ok' 10 Des 17:58 WIB.", link: "https://www.youtube.com/playlist?list=PLETZ1NB67X6A" },
    { id: "tiktok-v7", judul: "TikTok V7 'Gimana kalau' — @seed10270", agen: "produksi", channel: "TikTok — @seed10270", status: "berjalan", jadwal: "11 Des 2026, 09:38 WIB", catatan: "1 video/hari. Narasi Sulafat (TTSMP3). V5 1 view, V6 0 view saat dicek 10 Des.", link: "" },
    { id: "threads-skincare-h1", judul: "Threads @masbud94 — skincare hari 1", agen: "posting", channel: "Threads — @masbud.94", status: "berjalan", jadwal: "11 Des 2026", catatan: "08:00 post kulit kering → 09:00 reply eos → 20:00 thread eos → 21:00 reply Mighty Patch. Tiap kirim butuh persetujuan fresh.", link: "https://www.threads.com/@masbud.94/post/DgwIvLSExyb" },
    { id: "fb-hari2", judul: "Facebook Akun Receh — foto AI Day 2", agen: "posting", channel: "Facebook — Akun Receh", status: "antre", jadwal: "11 Des 2026, 19:00–20:00 WIB", catatan: "Day 1 (kabin salju) live 10 Des 21:43. Day 2 butuh persetujuan foto dulu. Visibilitas dari akun lain belum terverifikasi.", link: "https://www.facebook.com/1497552973439451_122114591229553784" },
    { id: "zoyalink-matahari", judul: "ZoyaLink — 'Matahari Padam'", agen: "posting", channel: "ZoyaLink — @other-xxx", status: "antre", jadwal: "11 Des 2026, 09:31 WIB", catatan: "Teks 300+ karakter, tanpa link luar. Antrean: Bulan Jatuh (9 Des, terlewat) → Gravitasi Hilang (10 Des) → Matahari Padam (11 Des).", link: "" },
    { id: "agensi-radar", judul: "Agensi — submit 'Pre Token Value Radar'", agen: "riset-tren", channel: "Agensi", status: "berjalan", jadwal: "Retry tiap 4 jam", catatan: "9x gagal 'Session expired'. Harga $8,99. Draf utuh, login Seed Gamer aktif. Retry otomatis sampai berhasil — job hapus diri setelah sukses.", link: "" },
    { id: "dramadesk", judul: "DramaDesk — hackathon Open Agentic Web", agen: "riset-tren", channel: "Hackathon — Devpost", status: "berjalan", jadwal: "Tenggat 11 Jan 2027, 23:00 WIB", catatan: "Juara 1 $5.000 tunai + $1.500 kredit Otari. Masih butuh Seed: daftar Devpost + video demo (Seed tampil, Indonesia + subtitle Inggris).", link: "https://seed949.github.io/dramadesk/" },
    { id: "retry-balasan", judul: "Retry 3 balasan @bujeel01 (429)", agen: "support", channel: "Threads — @bujeel01", status: "antre", jadwal: "11 Des 2026", catatan: "@tria_fbr, @mujirachmatsaputra, @afleoni — disetujui 10 Des tapi kena HTTP 429. Retry: cek duplikat + keramaian dulu, persetujuan fresh.", link: "" },
    { id: "adobe-batch", judul: "Adobe Stock — batch 9 Des (18 file)", agen: "produksi", channel: "Adobe Stock — Multy 01", status: "selesai", jadwal: "9 Des 2026", catatan: "Di-submit ke review. Status 10 Des: 16 diterima, 12 review, 20 ditolak, 0 unduhan.", link: "" },
    { id: "survei-harian", judul: "Survei harian Populix", agen: "riset-tren", channel: "Survei", status: "berjalan", jadwal: "Tiap hari 08:30 WIB", catatan: "Konsumen saja, bukan B2B. Opini = Seed, faktual = Dorry. Jangan mengarang jawaban.", link: "" },
    { id: "pinterest-harian", judul: "Pinterest — pin harian", agen: "posting", channel: "Pinterest — @multy0", status: "berjalan", jadwal: "Tiap hari ~08:37 WIB", catatan: "Board Sleep Essentials: 24 pin. Link Amazon terverifikasi, disclosure dicantumkan.", link: "https://id.pinterest.com/multy0/sleep-essentials/" },
    { id: "novel-bab1", judul: "Novel Bab 1 — 'Suamiku Selingkuh…'", agen: "riset-naskah", channel: "Web novel", status: "draf", jadwal: "Menunggu Seed", catatan: "Bab 1 selesai ditulis, belum diunggah, belum ada akun penulis. Seed pilih dulu: Fizzo, HopWriter non-eksklusif, atau lainnya.", link: "" },
    { id: "baju-lebaran", judul: "One-shot 'Baju Lebaran Ibu' (60 detik)", agen: "riset-naskah", channel: "YouTube — SeedTV ID", status: "draf", jadwal: "Menunggu Seed", catatan: "Naskah + 6 prompt Flow selesai (1.670–2.125 karakter). Menunggu: tes Adegan 1 + pilihan ending (tatap kamera vs kartu hitam).", link: "" },
    { id: "lynk-bank", judul: "Lynk.id — verifikasi bank & rekening", agen: "keuangan", channel: "Lynk.id", status: "antre", jadwal: "Menunggu Seed", catatan: "9 produk (7 berbayar, 2 gratis). Tanpa verifikasi bank, penjualan berbayar tidak bisa cair.", link: "https://lynk.id/tyaid" },
    { id: "amazon-3-order", judul: "Misi 3 orderan Amazon (amankan akun)", agen: "keuangan", channel: "Amazon Associates", status: "berjalan", jadwal: "Tenggat ~2 Jun 2027", catatan: "20 klik, 0 order, $0 (10 Des 22:56). Niche: skincare/K-beauty $8–19. Bukan barang haram, bukan barang terlarang negara.", link: "https://seed949.github.io/bridge-amazon/" },
    { id: "makefun-radar", judul: "Make.fun — Token Radar (dibiarkan)", agen: "riset-tren", channel: "Make.fun", status: "selesai", jadwal: "Hasil 28 Des 2026", catatan: "16/16 bounty kalah 10 Des ($0, 31 entri). Token Radar dibiarkan apa adanya — tanpa resubmit kosmetik.", link: "" }
  ],

  /* Approval Center — SEMUA status "menunggu". Tidak ada tombol aksi di halaman:
     persetujuan asli hanya lewat chat Seed → Dorry. Kartu di sini hanya daftar
     yang menunggu, lengkap dengan risikonya. */
  approvals: [
    { id: "ap-klip3", judul: "Ep 9 Klip 3 — dibagi 2 klip (3a + 3b)", agen: "produksi", status: "selesai", diajukan: "11 Des 2026, 05:36 WIB", aksi: "Seed 05:46 pilih bagi jadi 2 klip. Generate Klip 3a dulu (10 kredit), cek, baru 3b.", risiko: "Total 20 kredit untuk 2 klip (saldo 30 → 10).", catatan: "Prompt 3a (2.340 karakter) + 3b (1.850 karakter) sudah ditulis di ep9-prompts-v5.md; Adegan 1 jadi 4 klip, episode jadi 16 klip." },
    { id: "ap-klip2", judul: "Ep 9 Klip 2 — pilih metode generate", agen: "produksi", status: "selesai", diajukan: "11 Des 2026, 05:02 WIB", aksi: "Seed pilih coba lagi prompt sama — BERHASIL 05:14 WIB, 10 kredit.", risiko: "10 kredit per percobaan bila berhasil. Audio Flow sudah 2x gagal untuk klip seperti ini.", catatan: "Kredit otherxx.001: 40 (refresh harian 14:02 WIB)." },
    { id: "ap-fb-hari2", judul: "Foto AI Facebook Akun Receh — Day 2", agen: "posting", status: "menunggu", diajukan: "11 Des 2026", aksi: "Setujui foto + caption Day 2, kirim 11 Des 19:00–20:00 WIB.", risiko: "Tampil ke publik (audiens US-only). Tidak bisa dihapus lewat API bila salah.", catatan: "Day 1 live 10 Des 21:43 — visibilitas dari akun lain belum terverifikasi." },
    { id: "ap-threads-h1", judul: "Draf Threads skincare hari 1 — @masbud94", agen: "posting", status: "menunggu", diajukan: "11 Des 2026", aksi: "Setujui tiap draf sebelum dikirim: 08:00 post, 09:00 reply, 20:00 thread, 21:00 reply.", risiko: "Tulis publik berbahasa Inggris. Limit ~5–8 write/24 jam — kena 429 = berhenti hari itu.", catatan: "Tanpa harga di postingan. Disclosure Amazon di komentar link." },
    { id: "ap-retry-balasan", judul: "Retry 3 balasan @bujeel01", agen: "support", status: "menunggu", diajukan: "10 Des 2026 (ditunda 429)", aksi: "Setujui retry @tria_fbr, @mujirachmatsaputra, @afleoni — setelah cek duplikat + keramaian.", risiko: "Balasan duplikat atau tenggelam di utas yang sudah dibanjiri affiliate.", catatan: "Draf lengkap tersimpan di rotation-state.md." },
    { id: "ap-devpost", judul: "Daftar Devpost + video demo hackathon", agen: "riset-tren", status: "menunggu", diajukan: "9 Des 2026", aksi: "Seed daftar Devpost (kredit Otari 100 pendaftar pertama) + rekam video demo: Seed tampil, Bahasa Indonesia + subtitle Inggris.", risiko: "Tanpa pendaftaran, DramaDesk tidak bisa disubmit — tenggat 11 Jan 2027.", catatan: "DramaDesk live: seed949.github.io/dramadesk/." },
    { id: "ap-zoyalink", judul: "Kirim ZoyaLink 'Matahari Padam'", agen: "posting", status: "menunggu", diajukan: "11 Des 2026", aksi: "Setujui teks 'Matahari Padam' (300+ karakter, tanpa link luar), kirim 11 Des.", risiko: "Kecil — teks saja. Penghasilan nyata sejauh ini $0,0030.", catatan: "Minimum penarikan $10; periode berikut 20–22 Des 2026." }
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
    { jam: "08:00", kegiatan: "Post @masbud94 — skincare Inggris (kulit kering musim dingin)", agen: "posting" },
    { jam: "08:30", kegiatan: "Cek survei harian (Populix — konsumen saja)", agen: "riset-tren" },
    { jam: "08:37", kegiatan: "Pin Pinterest harian — board Sleep Essentials", agen: "posting" },
    { jam: "09:00", kegiatan: "Reply-selling @masbud94 — kulit kering → eos", agen: "posting" },
    { jam: "09:31", kegiatan: "ZoyaLink 'Matahari Padam' + utas pagi @bujeel01 (masalah hidup)", agen: "posting" },
    { jam: "09:38", kegiatan: "TikTok V7 @seed10270 — render & siapkan (upload manual Seed)", agen: "produksi" },
    { jam: "12:00", kegiatan: "Like 6 akun skincare US (@masbud94)", agen: "posting" },
    { jam: "13:00", kegiatan: "Postingan jualan @bujeel01 (rotasi produk Shopee)", agen: "posting" },
    { jam: "14:30", kegiatan: "Produksi drama harian — Ep 9 (cek kredit dulu)", agen: "produksi" },
    { jam: "19:00", kegiatan: "Postingan jualan @bujeel01 + foto Facebook Akun Receh Day 2", agen: "posting" },
    { jam: "20:00", kegiatan: "Thread jualan @masbud94 — eos", agen: "posting" },
    { jam: "21:00", kegiatan: "Reply-selling @masbud94 — jerawat → Mighty Patch (opsional, korban pertama bila 429)", agen: "posting" }
  ],

  /* Ringkasan channel — angka apa adanya, per 10–11 Des 2026. */
  channels: [
    { id: "youtube", nama: "YouTube — SeedTV ID", angka: "37 subscriber · 8 video", catatan: "Ep 1–8 tayang. Ep 9 produksi (Klip 1, 2 & 3 selesai terverifikasi; Klip 3 menunggu keputusan Seed — 2 dialog kependekkan; Klip 4 berikutnya).", link: "https://www.youtube.com/playlist?list=PLETZ1NB67X6A" },
    { id: "tiktok", nama: "TikTok — @seed10270", angka: "3 followers · 15 likes · 6 video", catatan: "1 video 'Gimana kalau' per hari. V5 1 view, V6 0 view saat dicek 10 Des.", link: "" },
    { id: "threads-bujeel", nama: "Threads — @bujeel01 (Shopee)", angka: "1 follower · 1.220 views (3–9 Des)", catatan: "Utas pagi + 2 jualan/hari. Limit tulis ~4/24 jam bergulir.", link: "https://www.threads.com/@bujeel01/post/DgwHPCQk6VL" },
    { id: "threads-masbud", nama: "Threads — @masbud94 (Amazon)", angka: "0 follower · 365 views (3–9 Des)", catatan: "Misi skincare: 20 klik Amazon, 0 order, $0 (10 Des 22:56).", link: "https://www.threads.com/@masbud.94/post/DgwIvLSExyb" },
    { id: "facebook", nama: "Facebook — Akun Receh", angka: "0 follower · monetisasi 14/1.000.000 views", catatan: "US-only. Foto AI harian 19:00–20:00 WIB. Day 1 live 10 Des.", link: "https://www.facebook.com/1497552973439451_122114591229553784" },
    { id: "pinterest", nama: "Pinterest — @multy0", angka: "24 pin — board Sleep Essentials", catatan: "Pin harian ~08:37 WIB. Link Amazon terverifikasi + disclosure.", link: "https://id.pinterest.com/multy0/sleep-essentials/" },
    { id: "adobe", nama: "Adobe Stock — Multy 01", angka: "16 diterima · 12 review · 20 ditolak · 0 unduhan", catatan: "Strategi baru: PNG/SVG, tema variatif — bukan fokus lokal Indonesia.", link: "" },
    { id: "lynk", nama: "Lynk.id — @tyaid", angka: "9 produk (7 berbayar, 2 gratis)", catatan: "Verifikasi bank + rekening masih pending — penjualan berbayar belum bisa cair.", link: "https://lynk.id/tyaid" },
    { id: "zoyalink", nama: "ZoyaLink — @other-xxx", angka: "Saldo $1,0030 · penghasilan $0,0030", catatan: "Minimum tarik $10; periode berikut 20–22 Des 2026. Masih tahap uji: apakah benar membayar.", link: "" },
    { id: "hackathon", nama: "Hackathon — DramaDesk", angka: "Tenggat 11 Jan 2027, 23:00 WIB", catatan: "Juara 1 $5.000 tunai + $1.500 kredit Otari. Butuh daftar Devpost + video demo Seed.", link: "https://seed949.github.io/dramadesk/" }
  ],

  /* Kredit Flow — dicek langsung 11 Des 04:47–05:02 WIB. */
  flowKredit: [
    { email: "otherxx.001@gmail.com (SeedTV ID)", saldo: 30, refresh: "Harian 14:02 WIB" },
    { email: "otherxxx.003@gmail.com", saldo: 10, refresh: "Harian 10:32 WIB" },
    { email: "otherxxx.002@gmail.com", saldo: 0, refresh: "Harian 14:21 WIB" },
    { email: "multy.user01@gmail.com", saldo: "belum terbaca", refresh: "Butuh login manual" },
    { email: "zeed.gamer01@gmail.com", saldo: "belum terbaca", refresh: "Butuh login manual" },
    { email: "seed.gamer001@gmail.com", saldo: "belum terbaca", refresh: "Password tersimpan kedaluwarsa — Seed perlu update" }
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
