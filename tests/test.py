#!/usr/bin/env python3
"""Tes validasi Kantor Seed v2 — situs statis.

Jalankan:  python3 tests/test.py
Keluar 0 = semua hijau. Tes ini sengaja TIDAK butuh internet
(kecuali CDN Three.js di browser pengguna — itu diuji terpisah via fallback).
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FAILURES = []


def check(name, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + name + ((" — " + detail) if detail and not ok else ""))
    if not ok:
        FAILURES.append(name + (" — " + detail if detail else ""))


def read(rel):
    path = os.path.join(ROOT, rel)
    if not os.path.isfile(path):
        return ""
    with open(path, encoding="utf-8") as f:
        return f.read()


# 1. File wajib ada
for rel in ["index.html", "data.js", "app.js", "office3d.js", "style.css",
            "README.md", "DESAIN.md"]:
    check("file ada: " + rel, os.path.isfile(os.path.join(ROOT, rel)))

# 2. Tanpa placeholder / lorem ipsum / TODO
BAD = ["lorem ipsum", "TODO", "TBD", "contoh tampilan", "ganti dengan testimoni",
       "placeholder", "Lorem"]
scan_files = []
for dirpath, _dirs, files in os.walk(ROOT):
    if "tests" in dirpath:
        continue
    for fn in files:
        if fn.lower().endswith((".png", ".jpg", ".jpeg", ".gif", ".ico")):
            continue
        scan_files.append(os.path.join(dirpath, fn))
for path in scan_files:
    txt = open(path, encoding="utf-8", errors="ignore").read()
    for bad in BAD:
        check("tanpa %r di %s" % (bad, os.path.relpath(path, ROOT)),
              bad.lower() not in txt.lower())

# 3. data.js: sintaks JS valid + struktur data benar
node_check = subprocess.run(["node", "--check", os.path.join(ROOT, "data.js")],
                            capture_output=True, text=True)
check("data.js sintaks JS valid", node_check.returncode == 0,
      node_check.stderr.strip()[:200])
app_check = subprocess.run(["node", "--check", os.path.join(ROOT, "app.js")],
                           capture_output=True, text=True)
check("app.js sintaks JS valid", app_check.returncode == 0,
      app_check.stderr.strip()[:200])
o3d_check = subprocess.run(["node", "--check", os.path.join(ROOT, "office3d.js")],
                           capture_output=True, text=True)
check("office3d.js sintaks JS valid", o3d_check.returncode == 0,
      o3d_check.stderr.strip()[:200])
smoke = subprocess.run(["node", os.path.join(ROOT, "tests", "render-smoke.js")],
                       capture_output=True, text=True)
check("render smoke test hijau", smoke.returncode == 0,
      (smoke.stdout.strip().splitlines() or [""])[-1] or smoke.stderr.strip()[:200])

# Muat data.js di Node dan validasi isinya sebagai JSON.
probe = """
const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync(%s, 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const d = sandbox.window.KANTOR_V2;
if (!d) { console.log(JSON.stringify({error: 'KANTOR_V2 tidak ada'})); process.exit(0); }
console.log(JSON.stringify({
  agents: d.agents.map(a => ({id: a.id, nama: a.nama, peran: a.peran,
    status: a.status, punyaNyata: !!(a.nyata && a.nyata.length > 10),
    punyaTugas: Array.isArray(a.tugasSaatIni) && a.tugasSaatIni.length > 0,
    chibi: a.chibi || null})),
  tasks: d.tasks.map(t => ({id: t.id, status: t.status, agen: t.agen})),
  approvals: d.approvals.map(p => ({id: p.id, status: p.status, aksi: p.aksi})),
  kb: (d.kb || []).length,
  channels: (d.channels || []).length,
  jadwal: (d.jadwal || []).length,
  agentIds: d.agents.map(a => a.id),
}));
""" % json.dumps(os.path.join(ROOT, "data.js"))
probe_res = subprocess.run(["node", "-e", probe], capture_output=True, text=True)
try:
    data = json.loads(probe_res.stdout.strip().splitlines()[-1])
except Exception as e:  # noqa: BLE001
    data = {"error": "probe gagal: %s | %s" % (e, probe_res.stderr[:300])}
check("data.js bisa dimuat di Node", "error" not in data, str(data.get("error", "")))
if "error" not in data:
    check("tepat 9 agen", len(data["agents"]) == 9, str(len(data["agents"])))
    check("id agen unik", len(set(data["agentIds"])) == 9)
    for a in data["agents"]:
        check("agen %s lengkap (nama/peran/status/nyata/tugas)" % a["id"],
              all([a["nama"], a["peran"], a["status"], a["punyaNyata"], a["punyaTugas"]]))
        check("agen %s status valid" % a["id"],
              a["status"] in ("bekerja", "menunggu", "idle", "antre"))
        # Chibi: tiap agen punya kulit/rambut/baju (hex) + aksesori yang dikenal,
        # dan warna baju BUKAN warna cincin status (hijau/oranye/abu).
        ch = a.get("chibi") or {}
        hex_ok = lambda v: isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v or "") is not None
        check("agen %s chibi lengkap (kulit/rambut/baju/aksesori)" % a["id"],
              all([hex_ok(ch.get("kulit")), hex_ok(ch.get("rambut")),
                   hex_ok(ch.get("baju")), ch.get("aksesori")]),
              str(ch))
        check("agen %s chibi aksesori dikenal" % a["id"],
              ch.get("aksesori") in ("dasi", "kacamata", "topi", "syal", "jepit",
                                      "pita", "dasi-kupu", "bando", "beanie"),
              str(ch.get("aksesori")))
        check("agen %s baju chibi bukan warna cincin status" % a["id"],
              (ch.get("baju") or "").lower() not in ("#0b6e4f", "#b45309", "#5b6b7c"),
              str(ch.get("baju")))
    aksesori = [a.get("chibi", {}).get("aksesori") for a in data["agents"]]
    check("aksesori chibi 9 agen semua beda", len(set(aksesori)) == 9, str(aksesori))
    baju = [(a.get("chibi", {}).get("baju") or "").lower() for a in data["agents"]]
    check("warna baju chibi 9 agen semua beda", len(set(baju)) == 9, str(baju))
    valid_status = {"draf", "antre", "berjalan", "menunggu", "selesai", "gagal"}
    for t in data["tasks"]:
        check("tugas %s status valid" % t["id"], t["status"] in valid_status, t["status"])
        check("tugas %s agen dikenal" % t["id"], t["agen"] in data["agentIds"], t["agen"])
    check("minimal 10 tugas", len(data["tasks"]) >= 10, str(len(data["tasks"])))
    check("minimal 4 item persetujuan", len(data["approvals"]) >= 4,
          str(len(data["approvals"])))
    for p in data["approvals"]:
        check("persetujuan %s status valid" % p["id"], p["status"] in ("menunggu", "selesai"), p["status"])
    check("minimal 1 persetujuan masih menunggu",
          any(p["status"] == "menunggu" for p in data["approvals"]))
    check("minimal 8 aturan KB", data["kb"] >= 8, str(data["kb"]))
    check("minimal 7 channel", data["channels"] >= 7, str(data["channels"]))
    check("jadwal harian terisi", data["jadwal"] >= 5, str(data["jadwal"]))

# 4. Anchor internal di index.html harus ada target id-nya
html = read("index.html")
anchors = set(re.findall(r'href="#([A-Za-z0-9_-]+)"', html))
ids = set(re.findall(r'id="([A-Za-z0-9_-]+)"', html))
for a in anchors:
    check("anchor #%-s punya target" % a, a in ids)

# 5. Referensi file lokal harus ada
for rel in set(re.findall(r'(?:src|href)="([A-Za-z0-9_./-]+\.(?:js|css))"', html)):
    if rel.startswith("http"):
        continue
    check("referensi lokal ada: " + rel, os.path.isfile(os.path.join(ROOT, rel)), rel)

# 6. Kejujuran: tanpa state palsu, tanpa tombol aksi palsu
app_js = read("app.js")
data_js = read("data.js")
check("app.js localStorage hanya catatan lokal jujur",
      "kantor-seed-v2-log" in app_js and "catatan lokal" in app_js.lower())
check("app.js tanpa tombol setujui palsu", "data-aksi=\"setujui\"" not in app_js)
check("panel live ada", "panel-live" in html and "renderPanelLive" in app_js)
check("broadcast lokal ada", "broadcast" in html.lower() and "kirimBroadcast" in app_js)
check("papan tugas klaim ada", "klaim" in app_js.lower() and "statusLokal" in app_js)
check("ruangan ada", all(x in html for x in ["data-ruangan", "Rapat", "Pantry", "Arsip"]))
check("monitor ada", "monitor" in html.lower() and "renderMonitor" in app_js)
check("data 13 Des 2026", "13 Desember 2026" in data_js)
check("tugas nyata 13 Des ada", all(x in data_js for x in ["Azarine", "Turing", "CapCut", "Philips", "Blender"]))
check("tanpa email di data publik", "@gmail.com" not in data_js)
check("app.js tanpa sessionStorage palsu", "sessionStorage.setItem" not in app_js)
check("index.html menyebut persetujuan lewat chat",
      "lewat chat" in html.lower())
check("index.html memuat pemetaan nyata agen",
      "nyata" in html.lower() or "Dorry" in html)
check("data.js tiap agen punya pemetaan nyata", data_js.count("nyata:") >= 9,
      "ditemukan %d" % data_js.count("nyata:"))

# 7. Three.js tersedia lokal (vendor, tanpa CDN) + fallback 2D disebut
check("Three.js lokal ada: vendor/three.min.js",
      os.path.isfile(os.path.join(ROOT, "vendor/three.min.js")))
check("vendor/three.min.js berisi Three.js (REVISION)",
      "REVISION" in read("vendor/three.min.js"))
check("index.html memakai Three.js lokal",
      "vendor/three.min.js" in html)
check("office3d.js punya fallback 2D",
      "fallback" in read("office3d.js").lower())
check("office3d.js punya builder chibi", "buatChibi" in read("office3d.js"))
check("office3d.js chibi: kepala besar + rambut + mata + aksesori",
      all(s in read("office3d.js") for s in
          ["SphereGeometry(0.36", "AKSESORI_VALID", "aksesori"]))

# 8. Tanpa rahasia/kredensial
SECRET_PATTERNS = [r"sk-[A-Za-z0-9]{8,}", r"ghp_[A-Za-z0-9]{8,}",
                   r"xox[baprs]-[A-Za-z0-9-]{8,}",
                   r"password\s*[:=]\s*['\"][^'\"]{4,}",
                   r"api[_-]?key\s*[:=]\s*['\"][A-Za-z0-9]{8,}"]
for path in scan_files:
    txt = open(path, encoding="utf-8", errors="ignore").read()
    for pat in SECRET_PATTERNS:
        check("tanpa rahasia %s di %s" % (pat, os.path.relpath(path, ROOT)),
              re.search(pat, txt, re.IGNORECASE) is None)

# 9. HTTP lokal: semua file utama 200
Handler = partial(SimpleHTTPRequestHandler, directory=ROOT)
srv = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
port = srv.server_address[1]
t = threading.Thread(target=srv.serve_forever, daemon=True)
t.start()
time.sleep(0.3)
try:
    for rel in ["index.html", "data.js", "app.js", "office3d.js", "style.css"]:
        try:
            with urllib.request.urlopen("http://127.0.0.1:%d/%s" % (port, rel),
                                        timeout=5) as r:
                check("HTTP 200: " + rel, r.status == 200, str(r.status))
        except Exception as e:  # noqa: BLE001
            check("HTTP 200: " + rel, False, str(e))
finally:
    srv.shutdown()

print()
if FAILURES:
    print("GAGAL: %d tes" % len(FAILURES))
    for f in FAILURES:
        print(" - " + f)
    sys.exit(1)
print("SEMUA TES HIJAU")
