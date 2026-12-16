/*
  Semua isi website ada di file ini.
  Mau ganti teks, nambah project, atau update pengalaman? Cukup edit di sini,
  nggak perlu nyentuh HTML.

  Tiap teks punya dua versi: id (Indonesia) dan en (English).
*/

const PROFILE = {
  name: "Gresius Krisna Samuel",
  nickname: "Samuel",
  city: "Samarinda",
  timezone: "Asia/Makassar", // WITA
  email: "gresiuskrisna.s@gmail.com",
  instagram: "nathzellw",
  github: "Gresiuskrisna",
  // Repo yang nggak perlu muncul di bagian "Aktivitas"
  hideRepos: ["porto", "Portofolio", "works", "Work", "StudiKasus_3"],
};

const SKILLS = [
  {
    group: { id: "Bahasa", en: "Languages" },
    items: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    group: { id: "Data", en: "Data" },
    items: ["JSON", "CSV", "List & dictionary"],
  },
  {
    group: { id: "Alat", en: "Tools" },
    items: ["Git", "GitHub", "VS Code", "Capacitor (Android)"],
  },
  {
    group: { id: "Cara kerja", en: "How I work" },
    items: {
      id: ["Flowchart sebelum ngoding", "Dokumentasi di README", "Kerja tim"],
      en: ["Flowchart before code", "Documenting in READMEs", "Teamwork"],
    },
  },
];

/*
  category: "app" | "python" | "course"
  featured: true  -> tampil paling atas
*/
const PROJECTS = [
  {
    slug: "pomodoro",
    title: "Pomodoro Timer",
    year: 2026,
    category: "app",
    featured: true,
    stack: ["JavaScript", "HTML", "CSS", "Capacitor"],
    summary: {
      id: "Aplikasi pomodoro untuk Android. Ringan, tanpa akun, dan bikin jam belajar lebih tertata.",
      en: "A pomodoro app for Android. Lightweight, no account, and it keeps study time in order.",
    },
    points: {
      id: [
        "Putar jam untuk atur menit, lalu fokus. Ada 5 ritme siap pakai (Klasik, 52/17, Maraton, dan lainnya).",
        "Daftar tugas dengan perkiraan jumlah pomodoro dan jam selesai.",
        "Statistik harian sampai bulanan, hari beruntun, dan peta aktivitas 17 minggu.",
        "Suara latar (hujan, ombak, api unggun), tema terang/gelap, dan cadangan data ke file.",
        "Waktu dihitung dari jam asli, jadi tetap akurat walau pindah aplikasi.",
      ],
      en: [
        "Turn the dial to set minutes, then focus. Five presets built in (Classic, 52/17, Marathon and more).",
        "Task list with pomodoro estimates and a projected finish time.",
        "Daily to monthly stats, streaks, and a 17-week activity map.",
        "Ambient sounds (rain, waves, campfire), light/dark themes, and file backups.",
        "Time is measured from the real clock, so it stays accurate when you switch apps.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/Pomodoro-Timer",
    download: "https://github.com/Gresiuskrisna/Pomodoro-Timer/releases",
  },
  {
    slug: "sewa-buku",
    title: "Sistem Penyewaan Buku Digital",
    year: 2026,
    category: "python",
    featured: true,
    team: { id: "Project tim, 4 orang", en: "Team project, 4 people" },
    stack: ["Python", "CSV"],
    summary: {
      id: "Aplikasi CLI untuk sewa buku digital, lengkap dengan login, dua role, e-money, dan invoice.",
      en: "A CLI app for renting digital books, with login, two roles, e-money and invoices.",
    },
    points: {
      id: [
        "Registrasi dan login dengan dua role: admin dan pengguna.",
        "Admin mengelola katalog, memantau buku yang sedang disewa, dan melihat laporan ringkas.",
        "Pengguna bisa top up saldo, menyewa buku, dan melihat riwayat transaksinya sendiri.",
        "Semua data disimpan permanen di file CSV, jadi nggak hilang saat program ditutup.",
      ],
      en: [
        "Sign-up and login with two roles: admin and user.",
        "Admins manage the catalogue, track active rentals and read a short report.",
        "Users top up their balance, rent books and see their own transaction history.",
        "Everything is saved to CSV files, so nothing is lost when the program closes.",
      ],
    },
    repo: "https://github.com/SistemPenyewaanBukuDigital/Project-Akhir",
  },
  {
    slug: "fitlog",
    title: "FitLog",
    year: 2026,
    category: "python",
    featured: true,
    stack: ["Python"],
    summary: {
      id: "Program pencatat rencana latihan fisik. Aku bikin dua versi, dari CRUD sederhana sampai ada sistem login.",
      en: "A workout-plan tracker. I built it twice, from a simple CRUD to a version with login.",
    },
    points: {
      id: [
        "Versi 1: CRUD dengan list dan tuple, validasi ID dan input angka.",
        "Versi 2: login dengan role admin dan user, data disimpan di nested dictionary.",
        "User bisa mencari latihan berdasarkan kategori otot.",
        "Alur program didokumentasikan dengan flowchart di README.",
      ],
      en: [
        "Version 1: CRUD with lists and tuples, with ID and number validation.",
        "Version 2: login with admin and user roles, data kept in nested dictionaries.",
        "Users can search exercises by muscle group.",
        "The program flow is documented with flowcharts in the README.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/Minpro_2_DDP_FitLog",
    extraLinks: [
      {
        label: { id: "Versi 1", en: "Version 1" },
        url: "https://github.com/Gresiuskrisna/MiniProject1_DDP_GresiusKrisnaSamuel",
      },
    ],
  },
  {
    slug: "inventaris",
    title: "Manajemen Inventaris Barang",
    year: 2026,
    category: "python",
    stack: ["Python", "JSON"],
    summary: {
      id: "Program untuk mencatat barang, harga, dan stok, dengan data tersimpan di file JSON.",
      en: "A program to track items, prices and stock, with data saved to a JSON file.",
    },
    points: {
      id: [
        "Membaca dan menulis data dengan json.load dan json.dump.",
        "ID barang dibuat otomatis saat data ditambah.",
        "File JSON disimpan rapi dengan indentasi supaya gampang dibaca.",
      ],
      en: [
        "Reads and writes data with json.load and json.dump.",
        "Item IDs are generated automatically.",
        "The JSON file is saved with indentation so it stays readable.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/StudiKasus6_GresiusKrisnaSamuel",
  },
  {
    slug: "parkir",
    title: "Hitung Biaya Parkir",
    year: 2026,
    category: "course",
    stack: ["Python"],
    summary: {
      id: "Menghitung biaya parkir mobil dan motor dari jam masuk dan jam keluar.",
      en: "Works out parking fees for cars and motorbikes from entry and exit times.",
    },
    points: {
      id: [
        "Dipecah jadi fungsi-fungsi kecil dengan parameter dan return.",
        "Input huruf besar atau kecil tetap terbaca sama.",
      ],
      en: [
        "Split into small functions with parameters and return values.",
        "Upper or lower case input is read the same way.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/StudiKasus5_GresiusKrisnaSamuel",
  },
  {
    slug: "produk",
    title: "Pengelolaan Data Produk",
    year: 2026,
    category: "course",
    stack: ["Python"],
    summary: {
      id: "Menu untuk menampilkan, menambah, mengubah, dan menghapus data produk dengan dictionary.",
      en: "A menu to show, add, edit and delete product data using a dictionary.",
    },
    points: {
      id: ["Latihan operasi dictionary: tambah key, ubah value, dan del."],
      en: ["Practice with dictionary operations: adding keys, updating values and del."],
    },
    repo: "https://github.com/Gresiuskrisna/StudiKasus4_GresiusKrisnaSamuel",
  },
  {
    slug: "nilai",
    title: "Pengelompokan Nilai Ujian",
    year: 2026,
    category: "course",
    stack: ["Python"],
    summary: {
      id: "Memisahkan nilai mahasiswa jadi lulus dan remedi, plus fitur hapus nilai yang salah input.",
      en: "Sorts student scores into pass and retake, with a way to remove mistyped scores.",
    },
    points: {
      id: ["Tuple untuk batas nilai yang tetap, list untuk data yang berubah-ubah."],
      en: ["A tuple for the fixed pass mark, lists for data that changes."],
    },
    repo: "https://github.com/Gresiuskrisna/Studi_Kasus_3_GresiusKrisnaSamuel",
  },
];

/*
  Pengalaman. Kolom "desc" boleh dikosongkan.
  TODO: isi tugas waktu magang di Poltekkes biar lebih jelas.
*/
const EXPERIENCE = [
  {
    period: { id: "Okt – Des 2025", en: "Oct – Dec 2025" },
    role: { id: "Magang", en: "Intern" },
    place: "Poltekkes Kemenkes Kalimantan Timur",
    desc: {
      id: "Tiga bulan magang di lingkungan kerja instansi kesehatan.",
      en: "Three months as an intern at a public health institution.",
    },
  },
  {
    period: { id: "2024 – 2027", en: "2024 – 2027" },
    role: { id: "Organisasi", en: "Organisation" },
    place: "Youth Forum Cluster Samarinda",
    desc: {
      id: "Aktif di forum kepemudaan Samarinda.",
      en: "Active in a youth forum in Samarinda.",
    },
  },
];

const AWARDS = [
  {
    title: {
      id: "Juara 1 FLS3N, Instrumen Solo Gitar",
      en: "1st place, FLS3N Solo Guitar",
    },
    level: {
      id: "Tingkat Kabupaten Kutai Kartanegara",
      en: "Kutai Kartanegara Regency level",
    },
  },
];

/* Teks antarmuka */
const I18N = {
  id: {
    "nav.about": "Tentang",
    "nav.projects": "Proyek",
    "nav.experience": "Pengalaman",
    "nav.contact": "Kontak",
    "nav.menu": "Menu",
    "nav.search": "Cari",
    "hero.kicker": "Programmer · Mahasiswa · Samarinda",
    "hero.title": "Aku bikin program yang sederhana, rapi, dan bisa langsung dipakai.",
    "hero.lead":
      "Halo, aku Samuel. Lagi kuliah dan paling sering nulis Python. Di sini ada project, pengalaman, dan cara buat ngobrol sama aku.",
    "hero.cta.projects": "Lihat proyek",
    "hero.cta.contact": "Hubungi aku",
    "hero.status": "Terbuka untuk kolaborasi dan magang",
    "hero.localtime": "Jam di Samarinda",
    "stat.repos": "repo publik",
    "stat.projects": "proyek di sini",
    "stat.since": "mulai aktif di GitHub",
    "about.label": "Tentang",
    "about.p1":
      "Aku mahasiswa di Samarinda yang lagi serius belajar ngoding. Sehari-hari paling banyak nulis Python: program CLI, olah data pakai JSON dan CSV, dan hal-hal kecil yang bisa langsung dipakai orang.",
    "about.p2":
      "Project terakhirku aplikasi Pomodoro buat Android, karena aku sendiri butuh cara belajar yang lebih teratur. Kebiasaanku: bikin flowchart dulu, baru ngoding, terus tulis README yang jelas biar orang lain gampang ngerti.",
    "about.p3":
      "Di luar layar, aku main gitar. Pernah juara 1 FLS3N solo gitar tingkat kabupaten, dan sampai sekarang gitar masih jadi tempat istirahat dari kode.",
    "skills.label": "Keahlian",
    "projects.label": "Proyek",
    "projects.intro": "Pilihan project dari GitHub. Klik salah satu untuk lihat detailnya.",
    "filter.all": "Semua",
    "filter.app": "Aplikasi",
    "filter.python": "Python",
    "filter.course": "Latihan kuliah",
    "project.featured": "Unggulan",
    "project.repo": "Lihat kode",
    "project.download": "Unduh APK",
    "project.close": "Tutup",
    "project.empty": "Belum ada project di kategori ini.",
    "activity.label": "Aktivitas",
    "activity.intro": "Repo yang terakhir aku update, langsung dari GitHub.",
    "activity.loading": "Memuat dari GitHub…",
    "activity.error": "GitHub lagi nggak bisa diakses. Coba buka profilnya langsung.",
    "activity.more": "Semua repo di GitHub",
    "activity.updated": "diperbarui",
    "experience.label": "Pengalaman",
    "awards.label": "Prestasi",
    "contact.label": "Kontak",
    "contact.title": "Mau ngobrol, kerja bareng, atau sekadar tanya?",
    "contact.lead": "Paling cepat lewat DM Instagram atau email. Aku usahakan balas dalam sehari dua hari.",
    "contact.copy": "Salin",
    "contact.copied": "Email disalin",
    "form.name": "Nama",
    "form.message": "Pesan",
    "form.name.ph": "Nama kamu",
    "form.message.ph": "Tulis pesanmu di sini",
    "form.send": "Kirim lewat email",
    "form.note": "Tombol ini membuka aplikasi email kamu dengan pesan yang sudah terisi.",
    "form.subject": "Halo Samuel, dari website",
    "footer.made": "Dibuat sendiri, di-host di GitHub Pages.",
    "footer.top": "Kembali ke atas",
    "footer.links": "Halaman link",
    "palette.ph": "Ketik perintah atau bagian…",
    "palette.hint": "Tekan Ctrl K kapan saja",
    "palette.go": "Ke",
    "palette.theme": "Ganti tema terang/gelap",
    "palette.lang": "Switch to English",
    "palette.copy": "Salin alamat email",
    "palette.github": "Buka GitHub",
    "palette.instagram": "Buka Instagram",
    "palette.links": "Buka halaman link",
    "palette.none": "Nggak ada yang cocok.",
    "theme.toggle": "Ganti tema",
    "lang.toggle": "Ganti bahasa",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.search": "Search",
    "hero.kicker": "Programmer · Student · Samarinda",
    "hero.title": "I write simple, tidy programs that people can actually use.",
    "hero.lead":
      "Hi, I'm Samuel. I'm a university student and I mostly write Python. Here you'll find my projects, my experience and ways to get in touch.",
    "hero.cta.projects": "See projects",
    "hero.cta.contact": "Get in touch",
    "hero.status": "Open to collaborations and internships",
    "hero.localtime": "Time in Samarinda",
    "stat.repos": "public repos",
    "stat.projects": "projects here",
    "stat.since": "on GitHub since",
    "about.label": "About",
    "about.p1":
      "I'm a student in Samarinda, Indonesia, learning to code seriously. Most days I write Python: command-line programs, working with JSON and CSV data, and small things people can use right away.",
    "about.p2":
      "My latest project is a Pomodoro app for Android, because I needed a better way to study myself. My habit: draw a flowchart first, then code, then write a clear README so others can follow along.",
    "about.p3":
      "Away from the screen I play guitar. I once won first place in a regency-level solo guitar competition (FLS3N), and it's still how I take a break from code.",
    "skills.label": "Skills",
    "projects.label": "Projects",
    "projects.intro": "A selection from my GitHub. Click one to see the details.",
    "filter.all": "All",
    "filter.app": "Apps",
    "filter.python": "Python",
    "filter.course": "Coursework",
    "project.featured": "Featured",
    "project.repo": "View code",
    "project.download": "Download APK",
    "project.close": "Close",
    "project.empty": "Nothing in this category yet.",
    "activity.label": "Activity",
    "activity.intro": "Repos I updated most recently, straight from GitHub.",
    "activity.loading": "Loading from GitHub…",
    "activity.error": "Couldn't reach GitHub right now. Try the profile directly.",
    "activity.more": "All repos on GitHub",
    "activity.updated": "updated",
    "experience.label": "Experience",
    "awards.label": "Awards",
    "contact.label": "Contact",
    "contact.title": "Want to talk, work together, or just ask something?",
    "contact.lead": "Instagram DMs or email are fastest. I try to reply within a day or two.",
    "contact.copy": "Copy",
    "contact.copied": "Email copied",
    "form.name": "Name",
    "form.message": "Message",
    "form.name.ph": "Your name",
    "form.message.ph": "Write your message here",
    "form.send": "Send by email",
    "form.note": "This opens your email app with the message filled in.",
    "form.subject": "Hi Samuel, from your website",
    "footer.made": "Built by hand, hosted on GitHub Pages.",
    "footer.top": "Back to top",
    "footer.links": "Links page",
    "palette.ph": "Type a command or section…",
    "palette.hint": "Press Ctrl K any time",
    "palette.go": "Go to",
    "palette.theme": "Toggle light/dark theme",
    "palette.lang": "Ganti ke Bahasa Indonesia",
    "palette.copy": "Copy email address",
    "palette.github": "Open GitHub",
    "palette.instagram": "Open Instagram",
    "palette.links": "Open links page",
    "palette.none": "No matches.",
    "theme.toggle": "Toggle theme",
    "lang.toggle": "Change language",
  },
};
