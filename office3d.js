/* Kantor Seed v2 — office3d.js
   Pemilik render kantor virtual 3D (Three.js, gaya isometrik seperti Seed Tower).
   Kamera isometrik TETAP — tanpa zoom, tanpa putar otomatis.
   Tiap agen tampil sebagai karakter CHIBI (kepala besar, badan kecil, satu
   aksesori khas — variasi dari a.chibi di data.js). Cincin status = status
   kerja NYATA dari data.js (hijau = bekerja, kuning = menunggu Seed,
   abu-abu = antre/idle). Klik meja/chibi → window.pilihAgen(id) (detail agen,
   tanpa aksi palsu).

   FALLBACK: bila Three.js gagal dimuat (CDN tidak terjangkau) atau WebGL
   tidak tersedia, halaman TIDAK kosong — tampil grid 2D dari data yang sama. */
(function () {
  "use strict";

  var STATUS_WARNA = {
    bekerja: 0x0b6e4f, menunggu: 0xb45309, antre: 0x5b6b7c, idle: 0x5b6b7c
  };

  function data() { return window.KANTOR_V2; }

  /* ---------- fallback 2D: grid meja dari data yang sama ---------- */
  function renderFallback2D(kenapa) {
    var wadah = document.getElementById("kantor3d-wadah");
    if (!wadah) return;
    var d = data();
    var h = '<p style="color:var(--muted); font-size:.9rem">Tampilan 3D tidak bisa dimuat ('
      + kenapa + '). Ini denah 2D-nya — datanya sama persis.</p>'
      + '<div class="fallback-grid">';
    d.agents.forEach(function (a) {
      h += '<div class="fallback-desk" data-agen="' + a.id + '" role="button" tabindex="0">'
        + '<span class="dot st-' + a.status + '"></span><b>' + a.nama + "</b>"
        + a.peran + "</div>";
    });
    h += "</div>";
    wadah.innerHTML = h;
    wadah.querySelectorAll(".fallback-desk").forEach(function (el) {
      el.addEventListener("click", function () { window.pilihAgen(el.getAttribute("data-agen")); });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter") window.pilihAgen(el.getAttribute("data-agen"));
      });
    });
  }

  /* ---------- label nama di atas meja (sprite dari canvas) ---------- */
  function labelSprite(THREE, teks) {
    var c = document.createElement("canvas");
    c.width = 256; c.height = 64;
    var g = c.getContext("2d");
    g.fillStyle = "rgba(255,255,255,0.92)";
    g.beginPath(); g.roundRect(8, 8, 240, 48, 12); g.fill();
    g.fillStyle = "#1c2430";
    g.font = "bold 26px system-ui, sans-serif";
    // Nama panjang ("Arsip & Knowledge Base") meluber keluar kanvas 256px
    // dan terpotong di kedua ujung — kecilkan font sampai muat di 224px.
    var lebarTeks = g.measureText(teks).width;
    if (lebarTeks > 224) {
      g.font = "bold " + Math.max(16, Math.floor(26 * 224 / lebarTeks)) + "px system-ui, sans-serif";
    }
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(teks, 128, 34);
    var tex = new THREE.CanvasTexture(c);
    var mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
    var sp = new THREE.Sprite(mat);
    sp.scale.set(2.4, 0.6, 1);
    return sp;
  }

  /* ---------- karakter chibi dari primitif Three.js ----------
     Anatomi: kepala besar (bola), rambut (setengah bola), badan kecil,
     lengan + kaki mungil, mata + pipi merona, satu aksesori per agen.
     Variasi (kulit/rambut/baju/aksesori) dibaca dari a.chibi di data.js;
     tanpa gambar eksternal. Warna baju sengaja BUKAN hijau/oranye/abu —
     tiga warna itu milik cincin status dan tidak boleh rancu dengannya. */
  var AKSESORI_VALID = ["dasi", "kacamata", "topi", "syal", "jepit",
    "pita", "dasi-kupu", "bando", "beanie"];

  function buatChibi(THREE, a, bisaKlik) {
    var c = a.chibi || {};
    var kulit = new THREE.Color(c.kulit || "#f2c89b");
    var rambut = new THREE.Color(c.rambut || "#23252b");
    var baju = new THREE.Color(c.baju || a.warna || "#5b6b7c");
    var gelap = new THREE.Color(0x1c2430);
    var celana = new THREE.Color(0x333a45);

    function mesh(geo, warna, x, y, z) {
      var m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: warna }));
      m.position.set(x, y, z);
      m.userData.agenId = a.id;
      return m;
    }

    var grup = new THREE.Group();

    // Kaki mungil + sepatu (sebagian tertutup meja dari kamera isometrik).
    [-0.13, 0.13].forEach(function (x) {
      grup.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.55, 10), celana, x, 0.28, -0.15));
      var sepatu = mesh(new THREE.BoxGeometry(0.17, 0.08, 0.26), celana, x, 0.04, -0.08);
      grup.add(sepatu);
    });

    // Badan kecil.
    var badan = mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.55, 16), baju, 0, 0.83, -0.15);
    grup.add(badan);
    bisaKlik.push(badan);

    // Lengan mungil di sisi badan, sedikit miring ke luar.
    [-1, 1].forEach(function (s) {
      var lengan = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 10), baju, s * 0.34, 0.85, -0.15);
      lengan.rotation.z = -s * 0.18;
      grup.add(lengan);
    });

    // Kepala BESAR + rambut (setengah bola, agak ke belakang).
    var kepala = mesh(new THREE.SphereGeometry(0.36, 20, 16), kulit, 0, 1.45, -0.15);
    grup.add(kepala);
    bisaKlik.push(kepala);
    var rambutMesh = mesh(
      new THREE.SphereGeometry(0.38, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      rambut, 0, 1.52, -0.19);
    rambutMesh.scale.y = 0.9;
    rambutMesh.userData.agenId = a.id;
    grup.add(rambutMesh);
    bisaKlik.push(rambutMesh);

    // Mata (dua bola gelap di wajah) + pipi merona.
    [-0.13, 0.13].forEach(function (x) {
      grup.add(mesh(new THREE.SphereGeometry(0.05, 10, 8), gelap, x, 1.48, 0.14));
      var pipi = mesh(new THREE.SphereGeometry(0.05, 10, 8),
        new THREE.Color(0xf2a0a0), x * 1.7, 1.38, 0.13);
      pipi.scale.set(1, 0.6, 0.4);
      grup.add(pipi);
    });

    // Satu aksesori khas per agen.
    var aks = AKSESORI_VALID.indexOf(c.aksesori) >= 0 ? c.aksesori : null;
    if (aks === "dasi") {
      var dasi = mesh(new THREE.BoxGeometry(0.14, 0.4, 0.04),
        new THREE.Color(0xc0392b), 0, 1.02, 0.13);
      dasi.rotation.x = 0.12;
      grup.add(dasi);
      grup.add(mesh(new THREE.BoxGeometry(0.12, 0.1, 0.05),
        new THREE.Color(0xc0392b), 0, 1.22, 0.14));
    } else if (aks === "dasi-kupu") {
      [-1, 1].forEach(function (s) {
        var sayap = mesh(new THREE.BoxGeometry(0.16, 0.12, 0.03),
          new THREE.Color(0x2b4c9b), s * 0.11, 1.24, 0.13);
        sayap.rotation.z = s * 0.5;
        grup.add(sayap);
      });
      grup.add(mesh(new THREE.SphereGeometry(0.05, 10, 8),
        new THREE.Color(0x2b4c9b), 0, 1.24, 0.14));
    } else if (aks === "kacamata") {
      [-0.13, 0.13].forEach(function (x) {
        grup.add(mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 20), gelap, x, 1.48, 0.19));
      });
      grup.add(mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), gelap, 0, 1.48, 0.19));
    } else if (aks === "topi") {
      grup.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.14, 16),
        new THREE.Color(0xf2c230), 0, 1.83, -0.15));
      grup.add(mesh(new THREE.BoxGeometry(0.5, 0.04, 0.25),
        new THREE.Color(0xf2c230), 0, 1.78, 0.08));
    } else if (aks === "syal") {
      var syal = mesh(new THREE.TorusGeometry(0.3, 0.09, 10, 20),
        new THREE.Color(0xf2c230), 0, 1.16, -0.15);
      syal.rotation.x = Math.PI / 2;
      grup.add(syal);
      grup.add(mesh(new THREE.BoxGeometry(0.12, 0.3, 0.05),
        new THREE.Color(0xf2c230), 0.18, 0.98, 0.1));
    } else if (aks === "jepit") {
      var jepit = mesh(new THREE.BoxGeometry(0.16, 0.05, 0.06),
        new THREE.Color(0xf2c230), -0.22, 1.78, 0.05);
      jepit.rotation.z = 0.3;
      grup.add(jepit);
    } else if (aks === "pita") {
      [-1, 1].forEach(function (s) {
        var sayap = mesh(new THREE.BoxGeometry(0.16, 0.12, 0.03),
          new THREE.Color(0xe06a9b), 0.28 + s * 0.09, 1.72, -0.05);
        sayap.rotation.z = s * 0.6;
        grup.add(sayap);
      });
      grup.add(mesh(new THREE.SphereGeometry(0.05, 10, 8),
        new THREE.Color(0xe06a9b), 0.28, 1.72, -0.04));
    } else if (aks === "bando") {
      var bando = mesh(new THREE.TorusGeometry(0.375, 0.045, 8, 24),
        new THREE.Color(0x2b4c9b), 0, 1.58, -0.15);
      bando.rotation.x = Math.PI / 2 - 0.3;
      grup.add(bando);
    } else if (aks === "beanie") {
      var beanie = mesh(
        new THREE.SphereGeometry(0.4, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.Color(0x8a5a2b), 0, 1.52, -0.19);
      beanie.scale.y = 0.85;
      grup.add(beanie);
      grup.add(mesh(new THREE.SphereGeometry(0.09, 10, 8),
        new THREE.Color(0x8a5a2b), 0, 1.92, -0.19));
    }
    return grup;
  }

  function init3D() {
    var d = data();
    var wadah = document.getElementById("kantor3d-wadah");
    var canvas = document.getElementById("kantor3d");
    if (!wadah || !canvas) return;

    var THREE = window.THREE;
    if (!THREE) { renderFallback2D("Three.js tidak termuat"); return; }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    } catch (e) { // eslint-disable-line no-unused-vars
      renderFallback2D("WebGL tidak tersedia di perangkat ini");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeef1f4);

    // Kamera isometrik tetap: posisi miring 45°, tidak ada kontrol putar/zoom.
    var camera = new THREE.OrthographicCamera(-7, 7, 4.5, -4.5, 0.1, 100);
    camera.position.set(8, 9, 8);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    var lampu = new THREE.DirectionalLight(0xffffff, 0.9);
    lampu.position.set(5, 10, 4);
    scene.add(lampu);

    // Lantai kantor.
    var lantai = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 0.3, 9.6),
      new THREE.MeshLambertMaterial({ color: 0xd8dee6 })
    );
    lantai.position.y = -0.15;
    scene.add(lantai);

    // Papan nama kantor di tengah lantai (kotak kecil hijau).
    var papan = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.25, 1.0),
      new THREE.MeshLambertMaterial({ color: 0x0b6e4f })
    );
    papan.position.set(0, 0.13, 3.6);
    scene.add(papan);

    var bisaKlik = [];
    var grupAgen = {};
    var raycaster = new THREE.Raycaster();
    var mouse = new THREE.Vector2();

    d.agents.forEach(function (a) {
      var x = (a.posisi[0] - 1) * 3.0;
      var z = (a.posisi[1] - 1) * 3.0;
      var warnaStatus = STATUS_WARNA[a.status] || 0x5b6b7c;

      var grup = new THREE.Group();
      grup.position.set(x, 0, z);

      // Meja — warna kayu muda supaya terbaca sebagai meja di atas lantai
      // (putih polos 0xffffff dulu menyatu dengan lantai dan mejanya "hilang").
      var meja = new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 0.25, 1.3),
        new THREE.MeshLambertMaterial({ color: 0xd9b48a })
      );
      meja.position.y = 0.75;
      meja.userData.agenId = a.id;
      grup.add(meja);
      bisaKlik.push(meja);

      // Kaki meja.
      [[-0.85, -0.5], [0.85, -0.5], [-0.85, 0.5], [0.85, 0.5]].forEach(function (p) {
        var kaki = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.75, 0.12),
          new THREE.MeshLambertMaterial({ color: 0x8a97a5 })
        );
        kaki.position.set(p[0], 0.375, p[1]);
        grup.add(kaki);
      });

      // Karakter chibi agen (kepala besar, badan kecil, aksesori khas).
      // Dibangun dari data.js — lihat buatChibi di atas.
      var chibi = buatChibi(THREE, a, bisaKlik);
      grup.add(chibi);

      // Cincin status di lantai — warna = status kerja nyata.
      var cincin = new THREE.Mesh(
        new THREE.RingGeometry(0.85, 1.05, 32),
        new THREE.MeshBasicMaterial({ color: warnaStatus, side: THREE.DoubleSide })
      );
      cincin.rotation.x = -Math.PI / 2;
      cincin.position.y = 0.02;
      grup.add(cincin);

      // Label nama — y=2.9 (dulu 2.5): label baris tengah ketutupan avatar
      // meja depannya dari kamera isometrik; dinaikkan sampai lolos.
      var label = labelSprite(THREE, a.nama);
      label.position.set(0, 2.9, 0);
      grup.add(label);

      scene.add(grup);
      grupAgen[a.id] = grup;
    });

    /* Ganti ruangan: warna lantai/latar/papan + sorot agen ruangan itu.
       Murni tampilan — status agen tidak berubah karena pindah ruangan. */
    window.gantiRuangan = function (id) {
      var r = (d.ruangan || []).filter(function (x) { return x.id === id; })[0];
      if (!r) return;
      scene.background = new THREE.Color(r.latar);
      lantai.material.color = new THREE.Color(r.lantai);
      papan.material.color = new THREE.Color(r.papan);
      d.agents.forEach(function (a) {
        var grup = grupAgen[a.id];
        if (!grup) return;
        var sorot = id === "kantor" || id === "pantry" || a.ruangan === id;
        grup.traverse(function (obj) {
          if (obj.material) {
            obj.material.transparent = !sorot;
            obj.material.opacity = sorot ? 1 : 0.35;
          }
        });
      });
      gambar();
    };

    function sesuaikanUkuran() {
      var lebar = wadah.clientWidth || 600;
      var tinggi = 380;
      renderer.setSize(lebar, tinggi, false);
      var aspek = lebar / tinggi;
      // Setengah-tinggi 6.2 (dulu 4.5): seluruh grid 3x3 + label harus muat
      // di layar HP sempit — sebelumnya meja/label pinggir terpotong.
      camera.left = -6.2 * aspek; camera.right = 6.2 * aspek;
      camera.top = 6.2; camera.bottom = -6.2;
      camera.updateProjectionMatrix();
    }
    sesuaikanUkuran();
    window.addEventListener("resize", sesuaikanUkuran);

    function gambar() { renderer.render(scene, camera); }
    gambar();

    canvas.addEventListener("click", function (ev) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      var kena = raycaster.intersectObjects(bisaKlik, false);
      if (kena.length && kena[0].object.userData.agenId) {
        window.pilihAgen(kena[0].object.userData.agenId);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init3D);
  } else {
    init3D();
  }
})();
