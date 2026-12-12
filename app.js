/* Kantor Seed v2 — app.js
   Pemilik render DOM. Membaca SEMUA konten dari window.KANTOR_V2 (data.js).
   State lokal JUJUR: broadcast + status klaim tugas disimpan sebagai
   catatan lokal di browser ini saja (localStorage) — tidak terkirim ke
   Dorry/agen mana pun dan tidak mengubah kebenaran data di data.js.
   Persetujuan asli hanya lewat chat Seed → Dorry — halaman ini tidak
   punya tombol aksi yang pura-pura menyetujui/mengirim. */
(function () {
  "use strict";

  var STATUS_LABEL = {
    bekerja: "Bekerja", menunggu: "Menunggu Seed", idle: "Idle",
    antre: "Antre", berjalan: "Berjalan", draf: "Draf",
    selesai: "Selesai", gagal: "Gagal", diklaim: "Diklaim"
  };
  var TASK_STATUSES = ["berjalan", "menunggu", "antre", "draf", "selesai", "gagal"];
  var LOG_KEY = "kantor-seed-v2-log-v1";
  var TUGAS_KEY = "kantor-seed-v2-tugas-v1";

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

  function bacaLokal(key, fallback) {
    try {
      var raw = window.localStorage && window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function simpanLokal(key, value) {
    try {
      if (window.localStorage) window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* catatan lokal gagal disimpan — halaman tetap jalan */ }
  }
  function catatLog(teks) {
    var log = bacaLokal(LOG_KEY, []);
    log.unshift({ waktu: new Date().toLocaleString("id-ID"), teks: teks });
    simpanLokal(LOG_KEY, log.slice(0, 50));
    renderLog();
  }
  function statusEfektif(t) {
    var lokal = bacaLokal(TUGAS_KEY, {})[t.id];
    return lokal && lokal.statusLokal ? lokal.statusLokal : t.status;
  }

  var filterTugas = "semua";
  var agenTerpilih = null;

  function renderRingkasan(d) {
    var el = document.getElementById("ringkasan");
    if (!el) return;
    el.innerHTML = '<p class="kecil" style="color:var(--muted); font-size:.9rem; margin-top:10px">Terakhir diperbarui: <b>'
      + esc(d.meta.diperbarui) + "</b> · Sumber: " + esc(d.meta.sumber) + "</p>";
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
      return filterTugas === "semua" || statusEfektif(t) === filterTugas;
    });
    if (!daftar.length) {
      el.innerHTML = '<p style="color:var(--muted)">Tidak ada tugas dengan status ini.</p>';
      return;
    }
    var h = "";
    daftar.forEach(function (t) {
      var st = statusEfektif(t);
      var lokal = bacaLokal(TUGAS_KEY, {})[t.id];
      var tombol = "";
      if (st === "antre" || st === "draf") tombol = '<button type="button" class="aksi" data-tugas="' + esc(t.id) + '" data-ke="diklaim">Klaim tugas</button>';
      else if (st === "diklaim") tombol = '<button type="button" class="aksi" data-tugas="' + esc(t.id) + '" data-ke="berjalan">Mulai kerja</button>';
      else if (st === "berjalan") tombol = '<button type="button" class="aksi" data-tugas="' + esc(t.id) + '" data-ke="menunggu">Serahkan — menunggu approval</button>'
        + '<button type="button" class="aksi" data-tugas="' + esc(t.id) + '" data-ke="selesai">Tandai selesai (lokal)</button>';
      h += kartu("<h3>" + esc(t.judul) + "</h3>"
        + badge(st)
        + '<span class="badge">' + esc(agentName(t.agen)) + "</span>"
        + '<span class="badge">' + esc(t.channel) + "</span>"
        + '<p class="kecil">Jadwal: <b>' + esc(t.jadwal) + "</b></p>"
        + "<p>" + esc(t.catatan) + "</p>"
        + (lokal ? '<p class="kecil">Catatan lokal: ' + esc(lokal.catatan || "") + " · " + esc(lokal.waktu || "") + "</p>" : "")
        + tombol + linkHtml(t.link, "Buka"));
    });
    el.innerHTML = h;
    var bar = document.getElementById("filter-tugas");
    bar.innerHTML = '<button type="button" data-f="semua" class="' + (filterTugas === "semua" ? "aktif" : "") + '">Semua</button>'
      + TASK_STATUSES.map(function (s) {
          return '<button type="button" data-f="' + s + '" class="' + (filterTugas === s ? "aktif" : "") + '">'
            + esc(STATUS_LABEL[s]) + "</button>";
        }).join("");
    el.querySelectorAll("button.aksi").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-tugas"), ke = b.getAttribute("data-ke");
        var semua = bacaLokal(TUGAS_KEY, {});
        semua[id] = { statusLokal: ke, catatan: "status diubah di halaman ini", waktu: new Date().toLocaleString("id-ID") };
        simpanLokal(TUGAS_KEY, semua);
        catatLog("Tugas " + id + " -> " + (STATUS_LABEL[ke] || ke) + " (catatan lokal)");
        renderTugas(window.KANTOR_V2); renderMonitor(window.KANTOR_V2);
      });
    });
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


  function renderMonitor(d) {
    var el = document.getElementById("monitor");
    if (!el) return;
    var aktif = d.agents.filter(function (a) { return a.status === "bekerja"; }).length;
    var jalan = d.tasks.filter(function (t) { return statusEfektif(t) === "berjalan"; }).length;
    var tunggu = d.approvals.filter(function (p) { return p.status === "menunggu"; }).length;
    var h = "<div class='grid'>"
      + '<div class="stat st-bekerja"><div class="num">' + aktif + " / " + d.agents.length + '</div><div class="lbl">Agen aktif (bekerja)</div></div>'
      + '<div class="stat st-berjalan"><div class="num">' + jalan + '</div><div class="lbl">Tugas berjalan</div></div>'
      + '<div class="stat st-menunggu"><div class="num">' + tunggu + '</div><div class="lbl">Menunggu approval Seed</div></div>'
      + "</div>"
      + '<p class="kecil" style="color:var(--muted); font-size:.9rem; margin-top:10px">Channel (data terakhir terverifikasi): '
      + d.channels.slice(0, 4).map(function (c) { return esc(c.nama) + " — " + esc(c.angka); }).join(" · ")
      + "</p>";
    el.innerHTML = h;
  }

  function renderPanelLive(d) {
    var el = document.getElementById("panel-live");
    if (!el) return;
    var h = "";
    d.agents.forEach(function (a) {
      var tugas = a.tugasSaatIni && a.tugasSaatIni[0] ? a.tugasSaatIni[0].teks : "-";
      h += '<div class="card live-row" data-live-agen="' + esc(a.id) + '" role="button" tabindex="0">'
        + "<h3>" + esc(a.nama) + " — " + esc(a.peran) + "</h3>"
        + badge(a.status)
        + '<span class="badge">Ruangan: ' + esc(a.ruangan || "kantor") + "</span>"
        + "<p><b>Tugas saat ini:</b> " + esc(tugas) + "</p>"
        + '<p class="kecil">Denyut terakhir: <b>' + esc(a.denyut || d.meta.diperbarui) + "</b></p></div>";
    });
    el.innerHTML = h;
    el.querySelectorAll("[data-live-agen]").forEach(function (row) {
      row.addEventListener("click", function () { window.pilihAgen(row.getAttribute("data-live-agen")); });
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter") window.pilihAgen(row.getAttribute("data-live-agen"));
      });
    });
  }

  function renderBroadcast(d) {
    var el = document.getElementById("broadcast");
    if (!el) return;
    var opsi = '<option value="semua">Semua agen</option>' + d.agents.map(function (a) {
      return '<option value="' + esc(a.id) + '">' + esc(a.nama) + "</option>";
    }).join("");
    el.innerHTML = '<div class="warn"><b>Catatan lokal, bukan kiriman beneran.</b><br>'
      + "Pesan di sini hanya tersimpan di browser ini (localStorage) dan tampil di log aktivitas. "
      + "Tidak terkirim ke Dorry atau akun mana pun — perintah asli tetap lewat chat ke Dorry.</div>"
      + '<label class="kecil" for="bc-target">Tujuan</label>'
      + '<select id="bc-target" class="isian">' + opsi + "</select>"
      + '<label class="kecil" for="bc-teks">Pesan</label>'
      + '<textarea id="bc-teks" class="isian" rows="3" aria-label="Pesan broadcast lokal"></textarea>'
      + '<button type="button" class="aksi" id="bc-kirim">Simpan broadcast (lokal)</button>';
    var btn = document.getElementById("bc-kirim");
    if (btn && btn.addEventListener) btn.addEventListener("click", kirimBroadcast);
  }
  function kirimBroadcast() {
    var targetEl = document.getElementById("bc-target");
    var teksEl = document.getElementById("bc-teks");
    var teks = teksEl && teksEl.value ? String(teksEl.value).trim() : "";
    if (!teks) return;
    var target = targetEl && targetEl.value ? targetEl.value : "semua";
    catatLog("Broadcast ke " + (target === "semua" ? "semua agen" : agentName(target)) + ": " + teks);
    if (teksEl) teksEl.value = "";
  }

  function renderLog() {
    var el = document.getElementById("log-aktivitas");
    if (!el) return;
    var log = bacaLokal(LOG_KEY, []);
    if (!log.length) {
      el.innerHTML = '<p style="color:var(--muted)">Belum ada catatan lokal. Broadcast dan perubahan status tugas di halaman ini akan tampil di sini.</p>';
      return;
    }
    el.innerHTML = log.map(function (x) {
      return kartu('<p class="kecil">' + esc(x.waktu) + "</p><p>" + esc(x.teks) + "</p>");
    }).join("");
  }

  var ruanganAktif = "kantor";
  function renderRuangan(d) {
    var info = document.getElementById("ruangan-info");
    var r = (d.ruangan || []).filter(function (x) { return x.id === ruanganAktif; })[0];
    if (info && r) info.innerHTML = "<b>" + esc(r.nama) + "</b> — " + esc(r.deskripsi);
    var nav = document.getElementById("nav-ruangan");
    if (nav && nav.querySelectorAll) {
      nav.querySelectorAll("button[data-ruangan]").forEach(function (b) {
        b.className = b.getAttribute("data-ruangan") === ruanganAktif ? "aktif" : "";
        b.onclick = function () {
          ruanganAktif = b.getAttribute("data-ruangan");
          renderRuangan(window.KANTOR_V2);
          if (window.gantiRuangan) window.gantiRuangan(ruanganAktif);
          catatLog("Pindah ruangan: " + ruanganAktif + " (tampilan lokal)");
        };
      });
    }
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
      + badge(a.status) + '<p class="kecil">Denyut terakhir: <b>' + esc(a.denyut || d.meta.diperbarui) + "</b> · Ruangan: " + esc(a.ruangan || "kantor") + "</p><p>" + esc(a.deskripsi) + "</p>"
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
    renderMonitor(d);
    renderRingkasan(d);
    renderPanelLive(d);
    renderBroadcast(d);
    renderLog();
    renderRuangan(d);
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
