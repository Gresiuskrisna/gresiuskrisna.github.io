# Portofolio

Website portofolio pribadi Gresius Krisna Samuel (Samuel).

**Live:** https://gresiuskrisna.github.io/Portofolio/
**Halaman link (buat bio IG):** https://gresiuskrisna.github.io/Portofolio/links.html

## Isinya

- Empat halaman yang ganti pakai tab: Home, Projects, About, Contact (di HP menunya ada di bawah)
- Project tim ditampilkan paling atas dengan nama semua anggotanya
- Filter project per kategori dan detail tiap project dalam popup
- Daftar repo yang terakhir di-update, diambil langsung dari GitHub
- Dua bahasa: English (default) dan Indonesia, plus mode terang / gelap. Pilihan pengunjung diingat
- Pencarian cepat: tekan `Ctrl K` atau `/`. Tombol `1`–`4` buat pindah halaman
- Jam lokal Samarinda (WITA)
- Form kontak yang membuka aplikasi email pengunjung
- Halaman `links.html` model link-in-bio dan halaman 404

Dibuat dengan HTML, CSS, dan JavaScript biasa. Nggak ada framework, nggak ada proses build.

## Cara update isi

Semua teks dan data ada di [`js/data.js`](js/data.js):

- `PROFILE`: nama, email, Instagram, GitHub
- `SKILLS`: daftar keahlian
- `PROJECTS`: tambah objek baru di sini untuk nambah project
- `I18N`: teks antarmuka dalam dua bahasa

Edit, commit, push. GitHub Pages akan update otomatis dalam satu atau dua menit.

Setelah ngedit file CSS atau JS, naikin juga angka `?v=` di `index.html` (misalnya `?v=2` jadi `?v=3`).
Tanpa itu, browser pengunjung bisa masih pakai file lama sampai sekitar 10 menit.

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
