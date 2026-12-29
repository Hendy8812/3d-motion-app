/* 3D Motion — k/live.js
   Skrip mandiri: saat dimuat di halaman HTML, langsung mengubah
   document.title menjadi "3D Motion" dan merender antarmuka lengkap
   3D Motion (tema gelap #0b0e0c, aksen lime #9bee5f) dengan 3 layar
   utama: isi, tunggu, hasil. Engine asli dimuat dari pustaka.js lalu
   app.js; setelah app.js selesai dimuat (atau gagal), tambah25Gaya()
   menyuntikkan 25 kartu gaya animasi 3D Motion ke dalam #gaya. */
(function () {
  "use strict";

  document.title = "3D Motion";

  var ENGINE_BASE = "https://grog-motion-app-63d587.pages.dev/b/v38826-05d9df1a1d/";

  var GAYA_25 = [
    "Claymation 3D",
    "Glassmorphism",
    "Isometric Diorama",
    "Low Poly Stylized",
    "Neon Cyberpunk",
    "Kinetic 3D Type",
    "Floating UI Cards",
    "Infografis 3D",
    "Liquid Metal",
    "Paper Cutout 3D",
    "Soft Body Jeli",
    "Cloth Simulation",
    "Domino 3D",
    "Particle Explosion",
    "Fluid Splash 3D",
    "Minimalist Avatar",
    "Voxel Art",
    "Chibi Toy Vinyl",
    "Silhouette Rim Light",
    "2.5D Parallax",
    "FPV Drone",
    "Portal Transition",
    "Match Cut Morph",
    "Glitch RGB",
    "Infinite Loop"
  ];

  var MODES = [
    { id: "sinematik", nama: "Sinematik", desc: "Tema apa saja — pengetahuan, sejarah, cerita keluarga, jualan. Orang & objek benar-benar bergerak, plus adegan 3D bila topik cocok.", aktif: true },
    { id: "animasi", nama: "Animasi", desc: "Segera hadir.", aktif: false },
    { id: "cerita-hidup", nama: "Cerita Hidup", desc: "Tema bebas, gambar AI hidup.", aktif: true }
  ];

  var IDE = [
    "Ucapan selamat tahun baru 2027",
    "Cara bikin daging empuk",
    "Mertua pilih kasih",
    "Terdampar di pulau kosong",
    "Apakah megalodon masih hidup"
  ];

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function injectCSS() {
    if (document.getElementById("motion3d-css")) return;
    var css = [
      "*{box-sizing:border-box}",
      "body{margin:0;background:#0b0e0c;color:#eef3ec;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
      ".m3d-wrap{max-width:880px;margin:0 auto;padding:20px 16px 64px}",
      ".m3d-top{display:flex;justify-content:space-between;align-items:center;gap:12px}",
      ".m3d-badge{border:1px solid #2a352c;border-radius:999px;padding:4px 12px;font-size:12px;color:#9bee5f;white-space:nowrap}",
      ".m3d-wrap h1{font-size:44px;margin:18px 0 4px;letter-spacing:-.5px}",
      ".m3d-wrap h1 span{color:#9bee5f}",
      ".m3d-sub{color:#a9b5a6;margin:0 0 22px;line-height:1.55}",
      ".m3d-card{background:#10150f;border:1px solid #233026;border-radius:18px;padding:18px;margin:0 0 16px}",
      ".m3d-card h2{font-size:16px;margin:0 0 12px;color:#fff}",
      ".m3d-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}",
      ".m3d-mode{border:1px solid #2a352c;border-radius:14px;padding:14px;cursor:pointer;background:#0d120d;transition:border-color .15s}",
      ".m3d-mode b{display:block;margin-bottom:6px}",
      ".m3d-mode small{color:#a9b5a6;line-height:1.45}",
      ".m3d-mode.pilih,.m3d-gaya-kartu.pilih,.m3d-chip.pilih{border-color:#9bee5f;box-shadow:0 0 0 1px #9bee5f inset}",
      ".m3d-mode.nonaktif{opacity:.45;cursor:not-allowed}",
      "#topik{width:100%;min-height:130px;background:#0d120d;border:1px solid #2a352c;border-radius:14px;color:#eef3ec;padding:14px;font-size:16px;line-height:1.5;resize:vertical}",
      "#topik:focus{outline:2px solid #9bee5f;border-color:#9bee5f}",
      ".m3d-note{color:#8b9887;font-size:13px;line-height:1.55;margin-top:10px}",
      ".m3d-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}",
      ".m3d-chip{border:1px solid #2a352c;background:#0d120d;color:#dfe8dc;border-radius:999px;padding:7px 13px;cursor:pointer;font-size:13px}",
      ".m3d-chip:hover{border-color:#9bee5f}",
      "#gaya{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}",
      ".m3d-gaya-kartu{border:1px solid #2a352c;border-radius:14px;padding:16px 12px;cursor:pointer;background:linear-gradient(160deg,#141c13,#0d120d);text-align:center;transition:border-color .15s,transform .15s}",
      ".m3d-gaya-kartu:hover{border-color:#9bee5f;transform:translateY(-2px)}",
      ".m3d-gaya-kartu .ikon{font-size:30px;display:block;margin-bottom:8px}",
      ".m3d-gaya-kartu b{font-size:14px;line-height:1.35;display:block}",
      "#gaya-dipilih{color:#9bee5f;font-weight:600}",
      ".m3d-row{display:flex;flex-wrap:wrap;gap:10px}",
      ".m3d-row .m3d-chip{padding:10px 16px;font-size:14px}",
      "#bikin-video{width:100%;border:0;border-radius:16px;padding:18px;font-size:19px;font-weight:800;letter-spacing:.4px;cursor:pointer;color:#0b0e0c;background:linear-gradient(90deg,#9bee5f,#c8ff8a)}",
      "#bikin-video:hover{filter:brightness(1.06)}",
      ".m3d-layar{display:none}",
      ".m3d-layar.aktif{display:block}",
      ".m3d-spin{width:64px;height:64px;margin:36px auto 18px;border-radius:50%;border:6px solid #233026;border-top-color:#9bee5f;animation:m3dputar 0.9s linear infinite}",
      "@keyframes m3dputar{to{transform:rotate(360deg)}}",
      ".m3d-center{text-align:center}",
      ".m3d-progress{height:10px;background:#1a221a;border-radius:999px;overflow:hidden;margin:18px 0}",
      ".m3d-progress i{display:block;height:100%;width:8%;background:linear-gradient(90deg,#9bee5f,#c8ff8a);border-radius:999px;transition:width .6s}",
      ".m3d-foot{color:#8b9887;font-size:13px;text-align:center;line-height:1.6;margin-top:26px}",
      "video.m3d-hasil{width:100%;max-width:420px;aspect-ratio:9/16;background:#000;border-radius:18px;display:block;margin:0 auto}"
    ].join("\n");
    var style = el("style");
    style.id = "motion3d-css";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function chipGroup(id, label, options, selected) {
    var card = el("section", "m3d-card");
    card.appendChild(el("h2", null, label));
    var row = el("div", "m3d-row");
    row.id = id;
    options.forEach(function (opt) {
      var c = el("button", "m3d-chip" + (opt === selected ? " pilih" : ""), opt);
      c.type = "button";
      c.setAttribute("data-nilai", opt);
      c.addEventListener("click", function () {
        row.querySelectorAll(".m3d-chip").forEach(function (x) { x.classList.remove("pilih"); });
        c.classList.add("pilih");
      });
      row.appendChild(c);
    });
    card.appendChild(row);
    return card;
  }

  function render() {
    injectCSS();
    document.body.innerHTML = "";

    var wrap = el("main", "m3d-wrap");
    wrap.id = "motion3d";

    var top = el("div", "m3d-top");
    top.appendChild(el("div", null, ""));
    top.appendChild(el("div", "m3d-badge", "3D Motion 1.0"));
    wrap.appendChild(top);

    wrap.appendChild(el("h1", null, "3D <span>Motion</span>"));
    wrap.appendChild(el("p", "m3d-sub",
      "Ketik topik, pilih mode dan gaya animasi 3D, lalu naskah, gambar, narator, dan videonya dibuat otomatis."));

    var layarIsi = el("div", "m3d-layar aktif");
    layarIsi.id = "layar-isi";

    var cardMode = el("section", "m3d-card");
    cardMode.appendChild(el("h2", null, "Mode video"));
    var modes = el("div", "m3d-modes");
    modes.id = "mode";
    MODES.forEach(function (m, i) {
      var d = el("div", "m3d-mode" + (i === 0 ? " pilih" : "") + (m.aktif ? "" : " nonaktif"));
      d.setAttribute("data-mode", m.id);
      d.appendChild(el("b", null, m.nama));
      d.appendChild(el("small", null, m.desc));
      if (m.aktif) {
        d.addEventListener("click", function () {
          modes.querySelectorAll(".m3d-mode").forEach(function (x) { x.classList.remove("pilih"); });
          d.classList.add("pilih");
        });
      }
      modes.appendChild(d);
    });
    cardMode.appendChild(modes);
    layarIsi.appendChild(cardMode);

    var cardTopik = el("section", "m3d-card");
    cardTopik.appendChild(el("h2", null, "Topik video"));
    var topik = el("textarea");
    topik.id = "topik";
    topik.placeholder = "Contoh: Kenapa semut bisa mengangkat beban 50 kali berat badannya?";
    cardTopik.appendChild(topik);
    cardTopik.appendChild(el("p", "m3d-note",
      "Punya naskah/fakta sendiri 30+ kata? Tempel di sini, akan dibacakan persis. Topik bahasa Inggris menghasilkan video bahasa Inggris."));
    var chips = el("div", "m3d-chips");
    IDE.forEach(function (ide) {
      var c = el("button", "m3d-chip", ide);
      c.type = "button";
      c.addEventListener("click", function () { topik.value = ide; topik.focus(); });
      chips.appendChild(c);
    });
    var lain = el("button", "m3d-chip", "Ide lain");
    lain.type = "button";
    lain.id = "ide-lain";
    chips.appendChild(lain);
    cardTopik.appendChild(chips);
    layarIsi.appendChild(cardTopik);

    var cardGaya = el("section", "m3d-card");
    cardGaya.appendChild(el("h2", null, 'Gaya visual 3D — dipilih: <span id="gaya-dipilih">Realistis</span>'));
    var gaya = el("div");
    gaya.id = "gaya";
    cardGaya.appendChild(gaya);
    layarIsi.appendChild(cardGaya);

    layarIsi.appendChild(chipGroup("durasi", "Panjang video",
      ["Pendek — sekitar 40 detik", "Panjang — sekitar 75 detik"], "Pendek — sekitar 40 detik"));
    layarIsi.appendChild(chipGroup("narator", "Suara narator", ["Pria", "Wanita"], "Pria"));
    layarIsi.appendChild(chipGroup("musik", "Musik latar", ["Nyala", "Mati"], "Nyala"));

    var bikin = el("button", null, "BIKIN VIDEO");
    bikin.id = "bikin-video";
    bikin.type = "button";
    layarIsi.appendChild(bikin);

    wrap.appendChild(layarIsi);

    var layarTunggu = el("div", "m3d-layar m3d-center");
    layarTunggu.id = "layar-tunggu";
    layarTunggu.appendChild(el("div", "m3d-spin"));
    layarTunggu.appendChild(el("h2", null, "3D Motion sedang membuat videomu…"));
    var status = el("p", "m3d-sub", "Menyiapkan naskah, gambar, narator, dan animasi.");
    status.id = "status-tunggu";
    layarTunggu.appendChild(status);
    var prog = el("div", "m3d-progress");
    var bar = el("i");
    bar.id = "progress-bar";
    prog.appendChild(bar);
    layarTunggu.appendChild(prog);
    wrap.appendChild(layarTunggu);

    var layarHasil = el("div", "m3d-layar m3d-center");
    layarHasil.id = "layar-hasil";
    layarHasil.appendChild(el("h2", null, "Videomu jadi! 🎉"));
    var vid = el("video", "m3d-hasil");
    vid.id = "video-hasil";
    vid.controls = true;
    vid.playsInline = true;
    layarHasil.appendChild(vid);
    layarHasil.appendChild(el("p", null, '<a id="unduh-hasil" href="#" download style="color:#9bee5f;font-weight:700">Unduh video</a>'));
    var lagi = el("button", "m3d-chip", "Buat video lain");
    lagi.type = "button";
    lagi.id = "buat-lagi";
    lagi.addEventListener("click", function () { tampilLayar("layar-isi"); });
    layarHasil.appendChild(lagi);
    wrap.appendChild(layarHasil);

    wrap.appendChild(el("p", "m3d-foot",
      "Gratis memakai akun Google kamu sendiri. Satu video selesai sekitar 2–5 menit."));

    document.body.appendChild(wrap);
  }

  function tampilLayar(id) {
    ["layar-isi", "layar-tunggu", "layar-hasil"].forEach(function (x) {
      var s = document.getElementById(x);
      if (s) s.classList.toggle("aktif", x === id);
    });
    window.scrollTo(0, 0);
  }
  window.tampilLayar = tampilLayar;

  var IKON = ["🧱", "🪟", "🏝️", "🔷", "🌃", "🔤", "🃏", "📊", "🪙", "✂️", "🍮", "👕", "🁢", "💥", "💦", "🧍", "⛏️", "🧸", "🌗", "🖼️", "🚁", "🌀", "🔀", "📺", "♾️"];

  function tambah25Gaya() {
    var wadah = document.getElementById("gaya");
    if (!wadah || wadah.getAttribute("data-25-gaya") === "sudah") return;
    wadah.setAttribute("data-25-gaya", "sudah");

    GAYA_25.forEach(function (nama, i) {
      var kartu = el("div", "m3d-gaya-kartu gaya-3d-motion");
      kartu.setAttribute("data-gaya", nama);
      kartu.setAttribute("role", "button");
      kartu.setAttribute("tabindex", "0");
      kartu.appendChild(el("span", "ikon", IKON[i] || "🎬"));
      kartu.appendChild(el("b", null, nama));

      function pilih() {
        wadah.querySelectorAll(".m3d-gaya-kartu, .kartu-gaya").forEach(function (x) {
          x.classList.remove("pilih");
        });
        kartu.classList.add("pilih");

        var label = document.getElementById("gaya-dipilih");
        if (label) label.textContent = nama;

        var topik = document.getElementById("topik");
        if (topik) {
          var tag = "[Gaya: " + nama + "]";
          if (/\[Gaya:[^\]]*\]/.test(topik.value)) {
            topik.value = topik.value.replace(/\[Gaya:[^\]]*\]/, tag);
          } else {
            topik.value = (topik.value ? topik.value.replace(/\s+$/, "") + " " : "") + tag;
          }
          topik.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }

      kartu.addEventListener("click", pilih);
      kartu.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pilih(); }
      });

      wadah.appendChild(kartu);
    });
  }
  window.tambah25Gaya = tambah25Gaya;

  function muatScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Gagal memuat " + src)); };
      document.body.appendChild(s);
    });
  }

  function muatEngine() {
    return muatScript(ENGINE_BASE + "pustaka.js")
      .then(function () { return muatScript(ENGINE_BASE + "app.js"); })
      .then(function () { tambah25Gaya(); })
      .catch(function (err) {
        if (window.console) console.warn("[3D Motion] Engine gagal dimuat, UI tetap ditampilkan.", err);
        tambah25Gaya();
      });
  }

  function init() {
    render();
    muatEngine();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
