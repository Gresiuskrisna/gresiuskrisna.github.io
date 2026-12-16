# Portofolio

Website portofolio pribadi Gresius Krisna Samuel (Samuel).

**Live:** https://gresiuskrisna.github.io/Portofolio/
**Halaman link (buat bio IG):** https://gresiuskrisna.github.io/Portofolio/links.html

## Isinya

- Tentang, keahlian, proyek, pengalaman, prestasi, dan kontak
- Filter proyek per kategori dan detail tiap proyek dalam popup
- Daftar repo terbaru yang diambil langsung dari GitHub
- Dua bahasa (Indonesia / English) dan mode terang / gelap, pilihan pengunjung diingat
- Command palette: tekan `Ctrl K` atau `/` untuk lompat ke bagian mana pun
- Jam lokal Samarinda (WITA)
- Form kontak yang membuka aplikasi email pengunjung
- Halaman `links.html` model link-in-bio dan halaman 404

Dibuat dengan HTML, CSS, dan JavaScript biasa. Nggak ada framework, nggak ada proses build.

## Cara update isi

Semua teks dan data ada di [`js/data.js`](js/data.js):

- `PROFILE`: nama, email, Instagram, GitHub
- `SKILLS`: daftar keahlian
- `PROJECTS`: tambah objek baru di sini untuk nambah proyek
- `EXPERIENCE` dan `AWARDS`: pengalaman dan prestasi
- `I18N`: teks antarmuka dalam dua bahasa

Edit, commit, push. GitHub Pages akan update otomatis dalam satu atau dua menit.

## Jalankan di komputer sendiri

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Struktur

```
index.html      halaman utama
links.html      halaman link untuk bio Instagram
404.html        halaman kalau link salah
css/style.css   semua tampilan
js/data.js      isi website
js/main.js      logika (bahasa, tema, filter, palette, dll.)
assets/         favicon dan gambar preview link
```
