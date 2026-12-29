/*!
 * 3D Motion Generator
 * Aplikasi web 3D Motion Generator dengan 25 Mode Video untuk konten
 * Reels Facebook (rasio 9:16), tanpa ketergantungan ke script lama.
 *
 * Cara pakai — cukup tempel satu baris ini di halaman HTML mana pun:
 *   <script src="https://cdn.jsdelivr.net/gh/<USERNAME>/3d-motion-app/k/live.js"></script>
 *
 * Saat dimuat, skrip ini otomatis:
 *   1. Mengubah document.title menjadi "3D Motion"
 *   2. Memuat Tailwind CSS via CDN
 *   3. Merender antarmuka lengkap 3D Motion (tema gelap hijau emerald)
 */
(function () {
  "use strict";

  // 1) Judul halaman
  document.title = "3D Motion";

  // 2) Tailwind CDN (hanya sekali)
  if (!document.querySelector('script[data-3dmotion-tailwind]')) {
    var tw = document.createElement("script");
    tw.src = "https://cdn.tailwindcss.com";
    tw.setAttribute("data-3dmotion-tailwind", "1");
    document.head.appendChild(tw);
  }

  // 3) Data 25 Mode Video
  // Kategori: Visual Viral | Tipografi | Fisika | Karakter | Transisi
  var MODES = [
    { id: 1,  name: "Claymation 3D",                 category: "Karakter",    icon: "🧸", desc: "Animasi tanah liat stop-motion, tekstur sidik jari, gerakan patah-patah khas.", palette: ["#f59e0b", "#ef4444", "#10b981"], style: "claymation stop-motion, handmade plasticine clay, visible fingerprints, chunky shapes, warm studio light" },
    { id: 2,  name: "Glassmorphism / Kaca Transparan", category: "Visual Viral", icon: "🪟", desc: "Panel kaca buram transparan melayang dengan blur dan pantulan cahaya.", palette: ["#22d3ee", "#818cf8", "#e0f2fe"], style: "glassmorphism, frosted transparent glass panels, backdrop blur, soft reflections, floating UI layers" },
    { id: 3,  name: "Isometric Diorama",             category: "Visual Viral", icon: "🏝️", desc: "Miniatur dunia isometrik di atas pulau kotak yang berputar perlahan.", palette: ["#34d399", "#fbbf24", "#38bdf8"], style: "isometric diorama, tiny floating island cube, miniature world, soft shadows, slow rotation" },
    { id: 4,  name: "Low Poly Stylized",             category: "Visual Viral", icon: "🔺", desc: "Geometri poligon rendah dengan faset datar dan warna pastel tegas.", palette: ["#a78bfa", "#f472b6", "#fde68a"], style: "low poly stylized 3D, flat-shaded facets, pastel colors, clean geometric forms" },
    { id: 5,  name: "Neon Cyberpunk",                category: "Visual Viral", icon: "🌃", desc: "Kota neon gelap, cahaya pink-cyan, hujan dan pantulan jalan basah.", palette: ["#ec4899", "#06b6d4", "#1e1b4b"], style: "neon cyberpunk city, pink and cyan glow, rain, wet street reflections, futuristic signage" },
    { id: 6,  name: "Kinetic 3D Typography",         category: "Tipografi",   icon: "🔤", desc: "Teks 3D bergerak ritmis mengikuti beat, huruf memantul dan berputar.", palette: ["#facc15", "#111827", "#ffffff"], style: "kinetic 3D typography, bold extruded letters bouncing to the beat, dynamic camera moves" },
    { id: 7,  name: "Floating UI Cards",             category: "Tipografi",   icon: "🃏", desc: "Kartu antarmuka melayang berlapis dengan kedalaman parallax.", palette: ["#10b981", "#0f172a", "#a7f3d0"], style: "floating UI cards, layered interface panels, parallax depth, smooth hover motion" },
    { id: 8,  name: "Infografis 3D Interaktif",      category: "Tipografi",   icon: "📊", desc: "Grafik batang dan angka 3D tumbuh, data tampil dramatis.", palette: ["#38bdf8", "#34d399", "#fbbf24"], style: "interactive 3D infographic, growing bar charts, animated numbers, clean data visualization" },
    { id: 9,  name: "Liquid Metal / Chrome 3D",      category: "Visual Viral", icon: "🪩", desc: "Logam cair krom berkilau mengalir dan membentuk objek.", palette: ["#e5e7eb", "#94a3b8", "#0ea5e9"], style: "liquid metal chrome, reflective molten surface, flowing metallic blob morphing into shapes" },
    { id: 10, name: "Paper Cutout 3D",               category: "Visual Viral", icon: "✂️", desc: "Lapisan kertas warna-warni bertumpuk dengan bayangan lembut.", palette: ["#fb7185", "#fbbf24", "#34d399"], style: "paper cutout 3D, layered colored paper, soft drop shadows, handcrafted look" },
    { id: 11, name: "Soft Body Dynamics (Jeli)",     category: "Fisika",      icon: "🍮", desc: "Objek jeli kenyal bergoyang dan memantul realistis.", palette: ["#f472b6", "#fda4af", "#fff1f2"], style: "soft body jelly physics, wobbling gelatin objects, squish and bounce, glossy translucent" },
    { id: 12, name: "Cloth Simulation",              category: "Fisika",      icon: "🧣", desc: "Kain sutra berkibar tertiup angin dengan lipatan halus.", palette: ["#818cf8", "#c7d2fe", "#312e81"], style: "cloth simulation, flowing silk fabric in wind, elegant folds, slow motion" },
    { id: 13, name: "Domino & Rube Goldberg 3D",     category: "Fisika",      icon: "🎢", desc: "Rantai reaksi domino dan mesin rumit yang memuaskan ditonton.", palette: ["#f97316", "#facc15", "#78350f"], style: "domino chain reaction and Rube Goldberg machine, satisfying physics cascade, one continuous shot" },
    { id: 14, name: "Particle Explosion",            category: "Fisika",      icon: "💥", desc: "Ribuan partikel meledak lalu berkumpul membentuk objek.", palette: ["#facc15", "#ef4444", "#7c2d12"], style: "particle explosion, thousands of glowing particles bursting then assembling into a shape" },
    { id: 15, name: "Fluid / Water Splash 3D",       category: "Fisika",      icon: "💦", desc: "Cipratan air slow-motion dengan tetesan kristal jernih.", palette: ["#38bdf8", "#bae6fd", "#075985"], style: "fluid water splash simulation, slow-motion droplets, crystal-clear liquid crown splash" },
    { id: 16, name: "Minimalist Avatar (Kapsul)",    category: "Karakter",    icon: "💊", desc: "Karakter kapsul minimalis tanpa wajah, ekspresi lewat gerak tubuh.", palette: ["#f8fafc", "#10b981", "#0f172a"], style: "minimalist capsule avatar character, faceless, expressive body language, clean studio background" },
    { id: 17, name: "Voxel Art (Gaya Minecraft)",    category: "Karakter",    icon: "🧊", desc: "Dunia kotak-kotak voxel seperti Minecraft yang dibangun blok demi blok.", palette: ["#22c55e", "#a16207", "#38bdf8"], style: "voxel art Minecraft style, blocky cube world built block by block, pixel textures" },
    { id: 18, name: "Chibi / Toy Vinyl",             category: "Karakter",    icon: "🎎", desc: "Figur chibi lucu seperti mainan vinyl koleksi, kepala besar.", palette: ["#fda4af", "#fde68a", "#a7f3d0"], style: "chibi vinyl toy figure, big head cute proportions, glossy collectible toy finish" },
    { id: 19, name: "Silhouette & Rim Light",        category: "Karakter",    icon: "🌒", desc: "Siluet gelap dramatis dengan garis cahaya tepi keemasan.", palette: ["#111827", "#f59e0b", "#451a03"], style: "dramatic silhouette with golden rim light, dark moody scene, cinematic contrast" },
    { id: 20, name: "2.5D Parallax",                 category: "Transisi",    icon: "🖼️", desc: "Foto datar jadi berlapis kedalaman, kamera bergerak menembus lapisan.", palette: ["#34d399", "#065f46", "#ecfdf5"], style: "2.5D parallax, layered depth from flat image, camera dolly through layers" },
    { id: 21, name: "FPV Drone Flythrough",          category: "Transisi",    icon: "🚁", desc: "Terbang FPV menembus ruang sempit dengan kecepatan tinggi.", palette: ["#0ea5e9", "#e0f2fe", "#082f49"], style: "FPV drone flythrough, fast first-person flight through tight spaces, motion blur" },
    { id: 22, name: "Portal Transition 3D",          category: "Transisi",    icon: "🌀", desc: "Melewati portal bercahaya berpindah dunia dalam satu gerakan.", palette: ["#a855f7", "#ec4899", "#2e1065"], style: "3D portal transition, glowing ring portal, seamless world change in one camera move" },
    { id: 23, name: "Match Cut Morphing",            category: "Transisi",    icon: "🔄", desc: "Objek berubah bentuk mulus jadi objek lain di posisi sama.", palette: ["#fb923c", "#f472b6", "#431407"], style: "match cut morphing, object seamlessly transforms into another in same position and framing" },
    { id: 24, name: "Glitch & Chromatic Aberration", category: "Transisi",    icon: "📺", desc: "Efek glitch digital, warna RGB terpisah, distorsi sinyal.", palette: ["#ef4444", "#22d3ee", "#111827"], style: "glitch effect, chromatic aberration RGB split, digital signal distortion, datamosh" },
    { id: 25, name: "Seamless Infinite Loop",        category: "Transisi",    icon: "♾️", desc: "Gerakan berputar tanpa ujung, akhir menyambung sempurna ke awal.", palette: ["#10b981", "#facc15", "#022c22"], style: "seamless infinite loop, endless rotating motion, perfect loop point, hypnotic" }
  ];

  var CATEGORIES = ["Semua", "Visual Viral", "Tipografi", "Fisika", "Karakter", "Transisi"];

  var state = { category: "Semua", query: "", selected: MODES[0], topic: "" };

  function el(html) {
    var d = document.createElement("div");
    d.innerHTML = html.trim();
    return d.firstChild;
  }

  function buildPrompt(mode, topic) {
    var t = (topic || "").trim() || "topik edukasi menarik untuk penonton Indonesia";
    return [
      "Buatkan video vertikal 9:16 (1080x1920) untuk Facebook Reels dengan gaya 3D Motion: " + mode.name + ".",
      "Topik video: " + t + ".",
      "Gaya visual: " + mode.style + ".",
      "Hook kuat di 3 detik pertama, gerakan kamera halus dan sinematik, pencahayaan studio berkualitas tinggi, detail tajam, warna emerald gelap sebagai aksen utama.",
      "Durasi 15-30 detik, tanpa watermark, tanpa teks acak, akhir video loop-friendly agar penonton menonton ulang.",
      "Format akhir: MP4 vertikal 9:16 siap unggah ke Facebook Reels."
    ].join("\n");
  }

  function render() {
    var old = document.getElementById("app-3d-motion");
    if (old) old.remove();

    var root = el(
      '<div id="app-3d-motion" class="min-h-screen bg-[#04120c] text-emerald-50 font-sans">' +
        '<div class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">' +

          // Header
          '<header class="flex flex-wrap items-center justify-between gap-4 mb-6">' +
            '<div>' +
              '<h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">3D <span class="text-emerald-400">Motion</span></h1>' +
              '<p class="text-emerald-200/70 text-sm mt-1">Generator prompt video 3D &mdash; 25 Mode Video untuk Reels Facebook 9:16</p>' +
            '</div>' +
            '<span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-semibold">25 MODE &bull; 9:16 &bull; REELS</span>' +
          '</header>' +

          // Search
          '<div class="mb-4">' +
            '<input id="dm-search" type="search" placeholder="Cari mode video... (mis. jeli, neon, portal)" ' +
              'class="w-full rounded-xl bg-emerald-950/60 border border-emerald-500/30 px-4 py-3 text-emerald-50 placeholder-emerald-200/40 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40" />' +
          '</div>' +

          // Category filter
          '<nav id="dm-categories" class="flex flex-wrap gap-2 mb-6"></nav>' +

          '<div class="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">' +
            // Mode grid
            '<section>' +
              '<p id="dm-count" class="text-sm text-emerald-200/60 mb-3"></p>' +
              '<div id="dm-grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3"></div>' +
              '<p id="dm-empty" class="hidden text-emerald-200/60 py-10 text-center">Tidak ada mode yang cocok. Coba kata kunci lain.</p>' +
            '</section>' +

            // Preview + topic + copy
            '<aside class="lg:sticky lg:top-6 space-y-4">' +
              '<div class="mx-auto w-[270px] max-w-full">' +
                '<div id="dm-preview" class="relative w-full aspect-[9/16] rounded-[2rem] border-4 border-emerald-500/40 overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.35)] bg-black"></div>' +
                '<p class="text-center text-xs text-emerald-200/50 mt-2">Pratinjau Reels 9:16</p>' +
              '</div>' +
              '<div>' +
                '<label for="dm-topic" class="block text-sm font-semibold text-emerald-200 mb-1">Topik Video</label>' +
                '<textarea id="dm-topic" rows="3" placeholder="Contoh: kenapa langit berwarna biru, dijelaskan untuk anak SD" ' +
                  'class="w-full rounded-xl bg-emerald-950/60 border border-emerald-500/30 px-4 py-3 text-emerald-50 placeholder-emerald-200/40 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"></textarea>' +
              '</div>' +
              '<button id="dm-copy" type="button" class="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-4 py-3 font-bold text-emerald-950 shadow-lg shadow-emerald-500/30 transition hover:brightness-110 active:scale-[0.99]">Salin Prompt 3D Motion</button>' +
              '<p id="dm-copied" class="hidden text-center text-sm text-emerald-300">Prompt tersalin! Tempel ke generator video favoritmu.</p>' +
              '<pre id="dm-prompt" class="whitespace-pre-wrap break-words rounded-xl bg-black/50 border border-emerald-500/20 p-3 text-xs leading-relaxed text-emerald-100/80 max-h-56 overflow-auto"></pre>' +
            '</aside>' +
          '</div>' +

          '<footer class="mt-10 border-t border-emerald-500/20 pt-4 text-center text-xs text-emerald-200/40">3D Motion &mdash; 25 mode video vertikal 9:16 untuk Facebook Reels</footer>' +
        '</div>' +
      '</div>'
    );

    document.body.appendChild(root);
    document.body.style.background = "#04120c";

    // Kategori
    var nav = root.querySelector("#dm-categories");
    CATEGORIES.forEach(function (cat) {
      var b = el('<button type="button" class="dm-cat px-4 py-2 rounded-full text-sm font-semibold border transition"></button>');
      b.textContent = cat;
      b.dataset.category = cat;
      b.addEventListener("click", function () {
        state.category = cat;
        paintCategories();
        paintGrid();
      });
      nav.appendChild(b);
    });

    function paintCategories() {
      nav.querySelectorAll(".dm-cat").forEach(function (b) {
        var active = b.dataset.category === state.category;
        b.className = "dm-cat px-4 py-2 rounded-full text-sm font-semibold border transition " +
          (active
            ? "bg-emerald-400 text-emerald-950 border-emerald-300"
            : "bg-emerald-950/60 text-emerald-200 border-emerald-500/30 hover:border-emerald-400");
      });
    }

    function filtered() {
      var q = state.query.trim().toLowerCase();
      return MODES.filter(function (m) {
        var okCat = state.category === "Semua" || m.category === state.category;
        var okQ = !q || (m.name + " " + m.category + " " + m.desc).toLowerCase().indexOf(q) !== -1;
        return okCat && okQ;
      });
    }

    function paintGrid() {
      var grid = root.querySelector("#dm-grid");
      var list = filtered();
      grid.innerHTML = "";
      root.querySelector("#dm-count").textContent =
        "Menampilkan " + list.length + " dari " + MODES.length + " mode" +
        (state.category !== "Semua" ? " kategori " + state.category : "");
      root.querySelector("#dm-empty").classList.toggle("hidden", list.length > 0);

      list.forEach(function (m) {
        var active = state.selected && state.selected.id === m.id;
        var card = el(
          '<button type="button" class="text-left rounded-2xl border p-4 transition ' +
            (active
              ? "bg-emerald-500/20 border-emerald-300 ring-2 ring-emerald-400/60"
              : "bg-emerald-950/50 border-emerald-500/20 hover:border-emerald-400/60 hover:bg-emerald-900/40") + '">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<span class="text-3xl" aria-hidden="true">' + m.icon + '</span>' +
              '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">' + m.category + '</span>' +
            '</div>' +
            '<h3 class="mt-2 font-bold leading-snug">' + m.id + ". " + m.name + '</h3>' +
            '<p class="mt-1 text-sm text-emerald-100/60 leading-relaxed">' + m.desc + '</p>' +
            '<div class="mt-3 flex gap-1">' +
              m.palette.map(function (c) {
                return '<span class="h-2 flex-1 rounded-full" style="background:' + c + '"></span>';
              }).join("") +
            '</div>' +
          '</button>'
        );
        card.addEventListener("click", function () {
          state.selected = m;
          paintGrid();
          paintPreview();
          paintPrompt();
        });
        grid.appendChild(card);
      });
    }

    function paintPreview() {
      var m = state.selected;
      var p = root.querySelector("#dm-preview");
      p.innerHTML =
        '<div class="absolute inset-0" style="background:linear-gradient(160deg,' + m.palette[2] + ' 0%,' + m.palette[0] + ' 55%,' + m.palette[1] + ' 130%)"></div>' +
        '<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>' +
        '<div class="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold tracking-wide">' +
          '<span class="px-2 py-0.5 rounded-full bg-black/50 border border-white/30">REELS 9:16</span>' +
          '<span class="px-2 py-0.5 rounded-full bg-emerald-400 text-emerald-950">' + m.category.toUpperCase() + '</span>' +
        '</div>' +
        '<div class="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">' +
          '<div class="text-7xl drop-shadow-[0_10px_25px_rgba(0,0,0,0.55)]" style="animation:dm-float 3s ease-in-out infinite">' + m.icon + '</div>' +
          '<h2 class="mt-4 text-2xl font-extrabold leading-tight drop-shadow">' + m.name + '</h2>' +
          '<p class="mt-2 text-sm text-white/85 leading-relaxed">' + m.desc + '</p>' +
        '</div>' +
        '<div class="absolute bottom-0 left-0 right-0 p-4">' +
          '<p class="text-sm font-semibold drop-shadow" id="dm-preview-topic"></p>' +
          '<div class="mt-3 h-1 rounded-full bg-white/25 overflow-hidden"><div class="h-full w-1/3 bg-emerald-300 rounded-full" style="animation:dm-progress 6s linear infinite"></div></div>' +
          '<div class="mt-2 flex justify-between text-[11px] text-white/70"><span>MODE ' + m.id + ' / 25</span><span>1080 x 1920</span></div>' +
        '</div>' +
        '<style>@keyframes dm-float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-14px) scale(1.06)}}' +
        '@keyframes dm-progress{0%{width:4%}100%{width:100%}}</style>';
      paintPreviewTopic();
    }

    function paintPreviewTopic() {
      var t = root.querySelector("#dm-preview-topic");
      if (t) t.textContent = state.topic.trim() ? "🎬 " + state.topic.trim() : "🎬 Tulis topik videomu di bawah";
    }

    function paintPrompt() {
      root.querySelector("#dm-prompt").textContent = buildPrompt(state.selected, state.topic);
    }

    // Events
    root.querySelector("#dm-search").addEventListener("input", function (e) {
      state.query = e.target.value;
      paintGrid();
    });

    root.querySelector("#dm-topic").addEventListener("input", function (e) {
      state.topic = e.target.value;
      paintPreviewTopic();
      paintPrompt();
    });

    root.querySelector("#dm-copy").addEventListener("click", function () {
      var text = buildPrompt(state.selected, state.topic);
      var done = function () {
        var n = root.querySelector("#dm-copied");
        n.classList.remove("hidden");
        setTimeout(function () { n.classList.add("hidden"); }, 3000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else {
        fallbackCopy(text);
        done();
      }
    });

    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* abaikan */ }
      ta.remove();
    }

    paintCategories();
    paintGrid();
    paintPreview();
    paintPrompt();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
