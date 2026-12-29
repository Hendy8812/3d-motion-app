# 3D Motion

Aplikasi web **3D Motion Generator** dengan **25 Mode Video** untuk konten
Reels Facebook (rasio 9:16), tanpa ketergantungan ke script Grog Motion lama.

Saat dimuat, skrip ini otomatis mengubah `document.title` menjadi
**"3D Motion"** dan merender antarmuka lengkap bertema gelap hijau emerald
(menggunakan Tailwind CDN), berisi:

- Pencarian & filter kategori: **Semua, Visual Viral, Tipografi, Fisika,
  Karakter, Transisi**
- **25 Mode Video**: Claymation 3D, Glassmorphism / Kaca Transparan,
  Isometric Diorama, Low Poly Stylized, Neon Cyberpunk,
  Kinetic 3D Typography, Floating UI Cards, Infografis 3D Interaktif,
  Liquid Metal / Chrome 3D, Paper Cutout 3D, Soft Body Dynamics (Jeli),
  Cloth Simulation, Domino & Rube Goldberg 3D, Particle Explosion,
  Fluid / Water Splash 3D, Minimalist Avatar (Kapsul),
  Voxel Art (Gaya Minecraft), Chibi / Toy Vinyl, Silhouette & Rim Light,
  2.5D Parallax, FPV Drone Flythrough, Portal Transition 3D,
  Match Cut Morphing, Glitch & Chromatic Aberration,
  dan Seamless Infinite Loop
- Pratinjau frame vertikal Reels **9:16** yang interaktif
- Input topik video & tombol **"Salin Prompt 3D Motion"**

## Cara Penggunaan

### 1. Via jsDelivr (tempel di halaman HTML mana pun)

Ganti `Hendy8812` dengan username GitHub pemilik repositori ini:

```html
<script src="https://cdn.jsdelivr.net/gh/Hendy8812/3d-motion-app/k/live.js"></script>
```

Satu baris itu saja sudah cukup — antarmuka 3D Motion langsung tampil
di halaman tersebut.

### 2. Via GitHub Pages

Aktifkan GitHub Pages pada branch `main`, folder `/ (root)`, lalu buka:

```
https://Hendy8812.github.io/3d-motion-app/
```

Halaman `index.html` di repositori ini akan memanggil `k/live.js`
dan menampilkan aplikasi 3D Motion secara penuh.

Skripnya juga bisa dipanggil langsung dari GitHub Pages:

```html
<script src="https://Hendy8812.github.io/3d-motion-app/k/live.js"></script>
```

## Struktur File

```
3d-motion-app/
├── index.html   # Halaman sederhana yang memanggil k/live.js
├── README.md    # Dokumentasi ini
└── k/
    └── live.js  # Skrip mandiri 3D Motion (judul + antarmuka lengkap)
```
