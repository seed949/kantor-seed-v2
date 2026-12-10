/* Kantor Seed v2 — app.js
   Pemilik render DOM. Membaca SEMUA konten dari window.KANTOR_V2 (data.js).
   TIDAK menyimpan state apa pun (tanpa localStorage/sessionStorage):
   filter & pilihan agen hanya mengubah TAMPILAN, bukan kebenaran data.
   Persetujuan asli hanya lewat chat Seed → Dorry — halaman ini tidak
   punya tombol aksi yang pura-pura menyetujui/mengirim. */
(function () {
  "use strict";

  var STATUS_LABEL = {
    bekerja: "Bekerja", menunggu: "Menunggu Seed", idle: "Idle",
    antre: "Antre", berjalan: "Berjalan", draf: "Draf",
    selesai: "Selesai", gagal: "Gagal"
  };
  var TASK_STATUSES = ["berjalan", "menunggu", "antre", "draf", "selesai", "gagal"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function badge(status) {
    return '<span class="badge st-' + esc(status) + '"><span class="dot st-' + esc(status) + '"></span>'
      + esc(STATUS_LABEL[status] || status) + "</span>";
  }
  function agentName(id) {
    var d = window.KANTOR_V2;
    for (var i = 0; i < d.agents.length; i++) {
      if (d.agents[i].id === id) return d.agents[i].nama;
    }
    return id;
  }
  function linkHtml(url, label) {
    if (!url) return "";
    return '<a class="link-btn" href="' + esc(url) + '" target="_blank" rel="noopener">'
      + esc(label || "Buka") + " ↗</a>";
  }
  /* Satu-satunya tempat yang membangun kartu — semua render bagian memakai ini. */
  function kartu(isi, ekstraCls, idAttr) {
    return '<div class="card' + (ekstraCls ? " " + esc(ekstraCls) : "") + '"'
      + (idAttr ? ' id="' + esc(idAttr) + '"' : "") + ">" + isi + "</div>";
  }

  var filterTugas = "semua";
  var agenTerpilih = null;

  function renderRingkasan(d) {
    var el = document.getElementById("ringkasan");
    var hitung = {};
    d.tasks.forEach(function (t) { hitung[t.status] = (hitung[t.status] || 0) + 1; });
    var agenBekerja = d.agents.filter(function (a) { return a.status === "bekerja"; }).length;
    var h = "<div class='grid'>";
    h += '<div class="stat st-bekerja"><div class="num">' + agenBekerja + " / " + d.agents.length
      + '</div><div class="lbl">Agen sedang bekerja</div></div>';
    h += '<div class="stat st-menunggu"><div class="num">' + d.approvals.length
      + '</div><div class="lbl">Menunggu persetujuan Seed</div></div>';
    h += '<div class="stat st-berjalan"><div class="num">' + (hitung.berjalan || 0)
      + '</div><div class="lbl">Tugas sedang berjalan</div></div>';
    h += '<div class="stat st-antre"><div class="num">' + (hitung.antre || 0)
      + '</div><div class="lbl">Tugas antre</div></div>';
    h += '<div class="stat st-menunggu"><div class="num">' + (hitung.menunggu || 0)
      + '</div><div class="lbl">Tugas menunggu Seed</div></div>';
    h += '<div class="stat st-selesai"><div class="num">' + (hitung.selesai || 0)
      + '</div><div class="lbl">Tugas selesai</div></div>';
    h += "</div>";
    h += '<p class="kecil" style="color:var(--muted); font-size:.9rem; margin-top:10px">Terakhir diperbarui: <b>'
      + esc(d.meta.diperbarui) + "</b> · Sumber: " + esc(d.meta.sumber) + "</p>";
    el.innerHTML = h;
  }

  function renderAgen(d) {
    var el = document.getElementById("daftar-agen");
    var h = "";
    d.agents.forEach(function (a) {
      var isi = "<h3>" + esc(a.nama) + " — " + esc(a.peran) + "</h3>"
        + badge(a.status)
        + "<p>" + esc(a.deskripsi) + "</p>"
        + "<p><b>Kerja nyata:</b> " + esc(a.nyata) + "</p>"
        + "<p><b>Sedang dikerjakan:</b></p><ul class='bersih'>";
      a.tugasSaatIni.forEach(function (t) {
        isi += "<li>" + badge(t.status) + " " + esc(t.teks) + "</li>";
      });
      isi += "</ul><p class='kecil'>" + esc(a.riwayat) + "</p>";
      h += kartu(isi, agenTerpilih === a.id ? "agen-terpilih" : "", "agen-" + a.id);
    });
    el.innerHTML = h;
  }

  function renderTugas(d) {
    var el = document.getElementById("daftar-tugas");
    var daftar = d.tasks.filter(function (t) {
      return filterTugas === "semua" || t.status === filterTugas;
    });
    if (!daftar.length) {
      el.innerHTML = '<p style="color:var(--muted)">Tidak ada tugas dengan status ini.</p>';
      return;
    }
    var h = "";
    daftar.forEach(function (t) {
      h += kartu("<h3>" + esc(t.judul) + "</h3>"
        + badge(t.status)
        + '<span class="badge">' + esc(agentName(t.agen)) + "</span>"
        + '<span class="badge">' + esc(t.channel) + "</span>"
        + '<p class="kecil">Jadwal: <b>' + esc(t.jadwal) + "</b></p>"
        + "<p>" + esc(t.catatan) + "</p>"
        + linkHtml(t.link, "Buka"));
    });
    el.innerHTML = h;
    var bar = document.getElementById("filter-tugas");
    bar.innerHTML = '<button type="button" data-f="semua" class="' + (filterTugas === "semua" ? "aktif" : "") + '">Semua</button>'
      + TASK_STATUSES.map(function (s) {
          return '<button type="button" data-f="' + s + '" class="' + (filterTugas === s ? "aktif" : "") + '">'
            + esc(STATUS_LABEL[s]) + "</button>";
        }).join("");
    bar.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        filterTugas = b.getAttribute("data-f");
        renderTugas(window.KANTOR_V2);
      });
    });
  }

  function renderPersetujuan(d) {
    var el = document.getElementById("daftar-persetujuan");
    var h = '<div class="warn"><b>Perhatian — ini daftar tunggu, bukan tombol aksi.</b><br>'
      + "Persetujuan asli hanya lewat chat Seed → Dorry. "
      + "Tidak ada tombol 'Setujui' di halaman ini, karena klik di sini tidak mengirim apa pun "
      + "dan tidak boleh dianggap sebagai persetujuan. "
      + "Seed membalas di chat, Dorry yang mengeksekusi.</div>";
    d.approvals.forEach(function (p) {
      h += kartu("<h3>" + esc(p.judul) + "</h3>"
        + badge(p.status)
        + '<span class="badge">' + esc(agentName(p.agen)) + "</span>"
        + '<p class="kecil">Diajukan: <b>' + esc(p.diajukan) + "</b></p>"
        + "<p><b>Yang diminta:</b> " + esc(p.aksi) + "</p>"
        + "<p><b>Risiko bila disetujui:</b> " + esc(p.risiko) + "</p>"
        + "<p class='kecil'>" + esc(p.catatan) + "</p>");
    });
    el.innerHTML = h;
  }

  function renderKB(d) {
    var el = document.getElementById("daftar-kb");
    var h = "";
    d.kb.forEach(function (k, i) {
      h += kartu("<h3>" + (i + 1) + ". " + esc(k.aturan) + "</h3>"
        + '<p class="kecil">Asal: ' + esc(k.asal) + "</p>");
    });
    el.innerHTML = h;
  }

  function renderJadwal(d) {
    var el = document.getElementById("daftar-jadwal");
    var h = "<table><thead><tr><th>Jam (WIB)</th><th>Kegiatan</th><th>Agen</th></tr></thead><tbody>";
    d.jadwal.forEach(function (j) {
      h += "<tr><td><b>" + esc(j.jam) + "</b></td><td>" + esc(j.kegiatan) + "</td><td>"
        + esc(agentName(j.agen)) + "</td></tr>";
    });
    h += "</tbody></table>";
    el.innerHTML = h;
  }

  function renderChannel(d) {
    var el = document.getElementById("daftar-channel");
    var h = "<table><thead><tr><th>Channel</th><th>Angka</th><th>Catatan</th></tr></thead><tbody>";
    d.channels.forEach(function (c) {
      h += "<tr><td><b>" + esc(c.nama) + "</b>" + linkHtml(c.link, "Buka")
        + "</td><td>" + esc(c.angka) + "</td><td>" + esc(c.catatan) + "</td></tr>";
    });
    h += "</tbody></table>";
    h += '<div class="card" style="margin-top:10px"><h3>Kredit Flow (Google Veo/Flow)</h3>'
      + "<table><thead><tr><th>Akun</th><th class='num'>Saldo</th><th>Refresh</th></tr></thead><tbody>";
    d.flowKredit.forEach(function (a) {
      h += "<tr><td>" + esc(a.email) + "</td><td class='num'>" + esc(a.saldo)
        + "</td><td>" + esc(a.refresh) + "</td></tr>";
    });
    h += "</tbody></table><p class='kecil'>Dicek langsung 11 Des 2026, 04:47–05:02 WIB. "
      + "Kuota 50 kredit/akun/hari; refresh mengembalikan ke 50 (bukan menambah).</p></div>";
    el.innerHTML = h;
  }

  function renderBanding(d) {
    var el = document.getElementById("daftar-banding");
    var h = "<table><thead><tr><th>Soal</th><th>NexOffice (Rp499.000)</th><th>Kantor Seed v2 (Rp0)</th></tr></thead><tbody>";
    d.perbandingan.forEach(function (p) {
      h += "<tr><td><b>" + esc(p.judul) + "</b></td><td>" + esc(p.nexoffice)
        + "</td><td>" + esc(p.v2) + "</td></tr>";
    });
    h += "</tbody></table>";
    h += "<h3 style='margin-top:16px'>Yang sengaja TIDAK ditiru dari NexOffice</h3>";
    d.tidakDitiru.forEach(function (t) {
      h += kartu("<h3>" + esc(t.fitur) + "</h3><p>" + esc(t.alasan) + "</p>");
    });
    el.innerHTML = h;
  }

  function renderDetailAgen(d, id) {
    var panel = document.getElementById("agen-detail");
    var a = null;
    d.agents.forEach(function (x) { if (x.id === id) a = x; });
    if (!a) {
      panel.innerHTML = '<p style="color:var(--muted)">Klik salah satu meja di kantor 3D (atau kartu agen di bawah) untuk melihat detail agen di sini.</p>';
      return;
    }
    var h = kartu("<h3>" + esc(a.nama) + " — " + esc(a.peran) + "</h3>"
      + badge(a.status) + "<p>" + esc(a.deskripsi) + "</p>"
      + "<p><b>Kerja nyata:</b> " + esc(a.nyata) + "</p>", "agen-terpilih");
    panel.innerHTML = h;
  }

  /* Dipanggil office3d.js / fallback saat Seed mengklik meja agen. */
  window.pilihAgen = function (id) {
    agenTerpilih = id;
    renderAgen(window.KANTOR_V2);
    renderDetailAgen(window.KANTOR_V2, id);
    var kartu = document.getElementById("agen-" + id);
    if (kartu) kartu.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  function renderAll() {
    var d = window.KANTOR_V2;
    if (!d) {
      document.getElementById("app").innerHTML =
        '<div class="error"><b>Gagal memuat data kantor.</b><br>File <code>data.js</code> tidak termuat.</div>';
      return;
    }
    renderRingkasan(d);
    renderAgen(d);
    renderTugas(d);
    renderPersetujuan(d);
    renderKB(d);
    renderJadwal(d);
    renderChannel(d);
    renderBanding(d);
    renderDetailAgen(d, agenTerpilih);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
})();
