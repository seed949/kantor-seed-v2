#!/usr/bin/env node
/* Smoke test render Kantor Seed v2 — tanpa browser.
   Menjalankan data.js + app.js + office3d.js dengan stub DOM minimal,
   lalu memastikan semua bagian terisi dan fallback 2D tampil saat
   Three.js tidak ada (lingkungan tanpa WebGL/CDN). */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.dirname(__dirname);
function baca(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

function buatElemen(id) {
  return {
    id: id,
    innerHTML: "",
    clientWidth: 800,
    addEventListener: function () {},
    querySelectorAll: function () { return []; },
    getBoundingClientRect: function () { return { left: 0, top: 0, width: 800, height: 340 }; },
    scrollIntoView: function () {},
  };
}
const elemen = {};
const documentStub = {
  readyState: "complete",
  getElementById: function (id) {
    if (!elemen[id]) elemen[id] = buatElemen(id);
    return elemen[id];
  },
  addEventListener: function () {},
  createElement: function () { return buatElemen("anon"); },
};
const windowStub = { devicePixelRatio: 1, addEventListener: function () {} };
const sandbox = { window: windowStub, document: documentStub, console: console };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
vm.runInContext(baca("data.js"), sandbox);
vm.runInContext(baca("app.js"), sandbox);
vm.runInContext(baca("office3d.js"), sandbox);

const gagal = [];
function cek(nama, ok) {
  console.log((ok ? "PASS " : "FAIL ") + nama);
  if (!ok) gagal.push(nama);
}
const html = (id) => (elemen[id] ? elemen[id].innerHTML : "");
cek("ringkasan terisi", html("monitor").includes("Menunggu approval"));
cek("daftar agen: 9 nama", ["Dorry", "Riset &amp; Naskah", "Produksi Video", "Posting &amp; Jadwal",
  "Riset Tren &amp; Peluang", "Analitik &amp; Statistik", "Keuangan &amp; Afiliasi",
  "Support &amp; Komentar", "Arsip &amp; Knowledge Base"].every((n) => html("daftar-agen").includes(n)));
cek("tugas: mitos Blender muncul", html("daftar-tugas").includes("Mitos Blender"));
cek("persetujuan: peringatan lewat chat", html("daftar-persetujuan").includes("lewat chat"));
cek("KB: aturan harga muncul", html("daftar-kb").includes("Jangan pernah tulis harga"));
cek("jadwal terisi", html("daftar-jadwal").includes("19:08"));
cek("channel: angka apa adanya", html("daftar-channel").includes("0 order"));
cek("banding: Rp499.000 disebut", html("daftar-banding").includes("Rp499.000"));
cek("banding: yang tidak ditiru muncul", html("daftar-banding").includes("CS WhatsApp otomatis"));
cek("fallback 2D tampil tanpa Three.js", html("kantor3d-wadah").includes("fallback-grid"));
cek("pilihAgen tersedia", typeof sandbox.window.pilihAgen === "function");
cek("panel live terisi + denyut", html("panel-live").includes("Denyut terakhir"));
cek("monitor terisi", html("monitor").includes("Agen aktif"));
cek("broadcast form terisi", html("broadcast").toLowerCase().includes("catatan lokal"));
cek("log aktivitas terisi", html("log-aktivitas").length > 0);
cek("tugas Azarine muncul", html("daftar-tugas").includes("Azarine"));
cek("ruangan label terisi", html("ruangan-info").includes("Kantor"));

if (gagal.length) { console.log("\nGAGAL: " + gagal.length + " cek"); process.exit(1); }
console.log("\nRENDER SMOKE HIJAU");
