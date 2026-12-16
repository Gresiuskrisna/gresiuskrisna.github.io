/*
  Semua isi website ada di file ini.
  Mau ganti teks atau nambah project? Edit di sini aja, nggak perlu nyentuh HTML.

  Tiap teks punya dua versi: en (English, bahasa default) dan id (Indonesia).
*/

const PROFILE = {
  name: "Gresius Krisna Samuel",
  nickname: "Samuel",
  city: "Samarinda",
  timezone: "Asia/Makassar", // WITA
  email: "gresiuskrisna.s@gmail.com",
  instagram: "nathzellw",
  github: "Gresiuskrisna",
  // Repo yang nggak perlu muncul di "Recently updated"
  hideRepos: ["porto", "Portofolio", "works", "Work", "StudiKasus_3"],
};

const SKILLS = [
  {
    group: { en: "Languages", id: "Bahasa" },
    items: ["C++", "Python", "JavaScript", "HTML", "CSS"],
  },
  {
    group: { en: "Data", id: "Data" },
    items: ["JSON", "CSV", "Lists & dictionaries"],
  },
  {
    group: { en: "Tools", id: "Tools" },
    items: ["Git", "GitHub", "VS Code", "Capacitor"],
  },
  {
    group: { en: "How I work", id: "Cara kerja" },
    items: {
      en: ["Flowchart first", "Clear READMEs", "Collaborating on GitHub"],
      id: ["Flowchart dulu", "README yang jelas", "Kolaborasi lewat GitHub"],
    },
  },
];

/*
  category: "app" | "python" | "course"
  featured: true  -> muncul di Beranda
  team            -> project tim: tampil paling atas dengan kartu besar.
                     size = jumlah orang di tim (termasuk kamu).
*/
const PROJECTS = [
  {
    slug: "sewa-buku",
    title: "Sewa Buku Digital",
    year: 2026,
    category: "python",
    featured: true,
    team: { size: 4 }, // project tim, 4 orang termasuk aku
    stack: ["Python", "CSV"],
    summary: {
      en: "A digital book rental app that runs in the terminal, with user accounts, an e-money balance and invoices.",
      id: "Aplikasi sewa buku digital yang berjalan di terminal, lengkap dengan akun, saldo e-money, dan invoice.",
    },
    points: {
      en: [
        "Two kinds of accounts, admin and user, each with its own menu.",
        "Admins manage the book catalogue and can see which books are currently rented.",
        "Users top up their balance, rent books and check their transaction history.",
        "All data is saved to CSV files, so nothing is lost when the program closes.",
      ],
      id: [
        "Dua jenis akun, admin dan pengguna, masing-masing dengan menunya sendiri.",
        "Admin mengatur katalog buku dan bisa melihat buku yang sedang disewa.",
        "Pengguna bisa isi saldo, menyewa buku, dan melihat riwayat transaksinya.",
        "Semua data tersimpan di file CSV, jadi tetap ada setelah program ditutup.",
      ],
    },
    repo: "https://github.com/SistemPenyewaanBukuDigital/Project-Akhir",
  },
  {
    slug: "pomodoro",
    title: "Pomodoro Timer",
    year: 2026,
    category: "app",
    featured: true,
    stack: ["JavaScript", "HTML", "CSS", "Capacitor"],
    summary: {
      en: "A Pomodoro app for Android. I first built it for myself, to make my study time more organised.",
      id: "Aplikasi Pomodoro untuk Android. Awalnya aku buat untuk diri sendiri, supaya waktu belajar lebih teratur.",
    },
    points: {
      en: [
        "Turn the dial to set the time, then start. Five ready-made presets are included.",
        "A task list that estimates when you'll finish.",
        "Daily, weekly and monthly stats, streaks, and a 17-week activity map.",
        "Background sounds like rain, waves and a campfire, plus light and dark themes.",
        "No account and no tracking. Your data can be backed up to a file.",
      ],
      id: [
        "Putar jamnya untuk mengatur waktu, lalu mulai. Ada 5 ritme siap pakai.",
        "Daftar tugas yang bisa memperkirakan kapan semuanya selesai.",
        "Statistik harian, mingguan, dan bulanan, streak, serta peta aktivitas 17 minggu.",
        "Suara latar seperti hujan, ombak, dan api unggun, dengan tema terang dan gelap.",
        "Tanpa akun dan tanpa pelacakan. Data bisa dicadangkan ke file.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/Pomodoro-Timer",
    download: "https://github.com/Gresiuskrisna/Pomodoro-Timer/releases",
  },
  {
    slug: "fitlog",
    title: "FitLog",
    year: 2026,
    category: "python",
    featured: true,
    stack: ["Python"],
    summary: {
      en: "A program for planning gym workouts. I built it twice; the second version adds a login system.",
      id: "Program untuk mencatat jadwal latihan gym. Aku membuatnya dua kali, dan versi kedua sudah punya login.",
    },
    points: {
      en: [
        "Version one: add, view, edit and delete workouts.",
        "Version two: admin and user accounts. Admins can edit, users can only view.",
        "Workouts can be searched by muscle group.",
        "The program flow is documented with flowcharts in the README.",
      ],
      id: [
        "Versi pertama: tambah, lihat, ubah, dan hapus data latihan.",
        "Versi kedua: akun admin dan user. Admin bisa mengubah data, user hanya melihat.",
        "Latihan bisa dicari berdasarkan otot yang dilatih.",
        "Alur programnya dijelaskan dengan flowchart di README.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/Minpro_2_DDP_FitLog",
    extraLinks: [
      {
        label: { en: "First version", id: "Versi pertama" },
        url: "https://github.com/Gresiuskrisna/MiniProject1_DDP_GresiusKrisnaSamuel",
      },
    ],
  },
  {
    slug: "inventaris",
    title: "Inventaris Barang",
    year: 2026,
    category: "python",
    stack: ["Python", "JSON"],
    summary: {
      en: "Keeps track of items, prices and stock, with everything saved to a JSON file.",
      id: "Mencatat barang, harga, dan stok, dengan data yang tersimpan di file JSON.",
    },
    points: {
      en: [
        "Data is read from and written to a JSON file, so it's kept between runs.",
        "Item IDs are generated automatically.",
      ],
      id: [
        "Data dibaca dan disimpan ke file JSON, jadi tidak hilang.",
        "ID barang dibuat otomatis setiap ada data baru.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/StudiKasus6_GresiusKrisnaSamuel",
  },
  {
    slug: "parkir",
    title: "Hitung Parkir",
    year: 2026,
    category: "course",
    stack: ["Python"],
    summary: {
      en: "Calculates parking fees for motorbikes and cars from entry and exit times.",
      id: "Menghitung biaya parkir motor dan mobil dari jam masuk sampai jam keluar.",
    },
    points: {
      en: ["Split into small functions so the code is easy to follow."],
      id: ["Kodenya dipecah jadi beberapa fungsi kecil supaya mudah dibaca."],
    },
    repo: "https://github.com/Gresiuskrisna/StudiKasus5_GresiusKrisnaSamuel",
  },
  {
    slug: "produk",
    title: "Data Produk",
    year: 2026,
    category: "course",
    stack: ["Python"],
    summary: {
      en: "Practice with product data in a dictionary: add, update and remove.",
      id: "Latihan mengolah data produk dengan dictionary: tambah, ubah, dan hapus.",
    },
    points: {
      en: ["A simple menu that keeps running until you choose to exit."],
      id: ["Menu sederhana yang terus berjalan sampai pengguna memilih keluar."],
    },
    repo: "https://github.com/Gresiuskrisna/StudiKasus4_GresiusKrisnaSamuel",
  },
  {
    slug: "nilai",
    title: "Nilai Ujian",
    year: 2026,
    category: "course",
    stack: ["Python"],
    summary: {
      en: "Sorts exam scores into passed and needs a retake.",
      id: "Memisahkan nilai ujian yang lulus dan yang perlu remedial.",
    },
    points: {
      en: ["Mistyped scores can be removed."],
      id: ["Nilai yang salah input bisa dihapus."],
    },
    repo: "https://github.com/Gresiuskrisna/Studi_Kasus_3_GresiusKrisnaSamuel",
  },
];

/* Teks antarmuka */
const I18N = {
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.kicker": "Student & programmer",
    "hero.title": "Hi, I'm Samuel.",
    "hero.lead":
      "I'm a student in Samarinda. C++ is my favourite language, but I build most of my projects in Python. I like making simple programs that people actually use.",
    "hero.cta.projects": "View projects",
    "hero.cta.contact": "Contact me",
    "hero.localtime": "Samarinda, Indonesia",
    "stat.repos": "repos on GitHub",
    "stat.projects": "projects here",
    "stat.since": "on GitHub since",
    "home.featured": "Featured projects",
    "home.all": "All projects",
    "projects.title": "Projects",
    "projects.intro": "A selection of things I've built. Tap a card to see the details.",
    "seg.projects": "Selected",
    "seg.activity": "Recently updated",
    "filter.all": "All",
    "filter.app": "Apps",
    "filter.python": "Python",
    "filter.course": "Coursework",
    "project.featured": "Featured",
    "project.team": "Team project",
    "project.teamSize": "A team of {n}",
    "project.teamNote": "including me",
    "project.repo": "View code",
    "project.download": "Download APK",
    "project.close": "Close",
    "project.empty": "Nothing here yet.",
    "activity.intro": "The repositories I've worked on most recently, pulled live from GitHub.",
    "activity.error": "GitHub can't be reached right now. You can open my profile directly.",
    "activity.more": "All repositories",
    "about.title": "About me",
    "about.p1":
      "I'm Samuel, a student based in Samarinda, Indonesia. Python is the language I use most.",
    "about.p2":
      "Most of my projects are command-line programs: menus, data handling, and saving records to JSON or CSV files. My latest one is a Pomodoro app for Android, which I built because I wanted a study timer that fits the way I work.",
    "about.p3":
      "I like to sketch a flowchart before I write any code, and I finish each project with a clear README so anyone can understand how it works.",
    "skills.title": "What I use",
    "contact.title": "Get in touch",
    "contact.lead": "The quickest way to reach me is a DM on Instagram. For anything longer, email works best.",
    "contact.copy": "Copy",
    "contact.copied": "Email copied",
    "form.title": "Send a message",
    "form.name": "Name",
    "form.message": "Message",
    "form.name.ph": "Your name",
    "form.message.ph": "Write your message",
    "form.send": "Send via email",
    "form.subject": "Message from your portfolio",
    "footer.links": "All links",
    "palette.ph": "Search or jump to…",
    "palette.hint": "Press Ctrl K to open this anytime",
    "palette.go": "Go to",
    "palette.theme": "Toggle light/dark theme",
    "palette.lang": "Ganti ke Bahasa Indonesia",
    "palette.copy": "Copy email",
    "palette.github": "Open GitHub",
    "palette.instagram": "Open Instagram",
    "palette.links": "Links page",
    "palette.none": "No results.",
    "theme.toggle": "Toggle theme",
    "lang.toggle": "Change language",
  },
  id: {
    "nav.home": "Beranda",
    "nav.projects": "Project",
    "nav.about": "Tentang",
    "nav.contact": "Kontak",
    "hero.kicker": "Mahasiswa & programmer",
    "hero.title": "Halo, aku Samuel.",
    "hero.lead":
      "Aku mahasiswa di Samarinda. Bahasa favoritku C++, tapi project-ku lebih sering aku buat dengan Python. Aku suka membuat program sederhana yang benar-benar dipakai orang.",
    "hero.cta.projects": "Lihat project",
    "hero.cta.contact": "Hubungi aku",
    "hero.localtime": "Samarinda, Indonesia",
    "stat.repos": "repo di GitHub",
    "stat.projects": "project di sini",
    "stat.since": "di GitHub sejak",
    "home.featured": "Project unggulan",
    "home.all": "Semua project",
    "projects.title": "Project",
    "projects.intro": "Beberapa hal yang pernah aku buat. Ketuk kartunya untuk melihat detail.",
    "seg.projects": "Pilihan",
    "seg.activity": "Terbaru di GitHub",
    "filter.all": "Semua",
    "filter.app": "Aplikasi",
    "filter.python": "Python",
    "filter.course": "Tugas kuliah",
    "project.featured": "Unggulan",
    "project.team": "Project tim",
    "project.teamSize": "Tim {n} orang",
    "project.teamNote": "termasuk aku",
    "project.repo": "Lihat kode",
    "project.download": "Unduh APK",
    "project.close": "Tutup",
    "project.empty": "Belum ada project di sini.",
    "activity.intro": "Repo yang terakhir aku kerjakan, diambil langsung dari GitHub.",
    "activity.error": "GitHub sedang tidak bisa diakses. Coba buka profilku langsung.",
    "activity.more": "Semua repo",
    "about.title": "Tentang aku",
    "about.p1":
      "Aku Samuel, mahasiswa di Samarinda. Bahasa pemrograman yang paling sering aku pakai adalah Python.",
    "about.p2":
      "Sebagian besar project-ku berupa program terminal: menu, pengolahan data, dan penyimpanan ke file JSON atau CSV. Project terbaruku aplikasi Pomodoro untuk Android, yang aku buat karena butuh timer belajar yang cocok dengan caraku belajar.",
    "about.p3":
      "Sebelum menulis kode, aku biasanya membuat flowchart dulu. Setiap project juga aku lengkapi dengan README yang jelas, supaya orang lain mudah memahaminya.",
    "skills.title": "Yang aku pakai",
    "contact.title": "Hubungi aku",
    "contact.lead": "Cara paling cepat menghubungiku lewat DM Instagram. Kalau pesannya panjang, kirim lewat email saja.",
    "contact.copy": "Salin",
    "contact.copied": "Email disalin",
    "form.title": "Kirim pesan",
    "form.name": "Nama",
    "form.message": "Pesan",
    "form.name.ph": "Nama kamu",
    "form.message.ph": "Tulis pesanmu",
    "form.send": "Kirim lewat email",
    "form.subject": "Pesan dari portofolio",
    "footer.links": "Semua link",
    "palette.ph": "Cari atau pindah ke…",
    "palette.hint": "Tekan Ctrl K untuk membuka ini kapan saja",
    "palette.go": "Buka",
    "palette.theme": "Ganti tema terang/gelap",
    "palette.lang": "Switch to English",
    "palette.copy": "Salin email",
    "palette.github": "Buka GitHub",
    "palette.instagram": "Buka Instagram",
    "palette.links": "Halaman link",
    "palette.none": "Tidak ada hasil.",
    "theme.toggle": "Ganti tema",
    "lang.toggle": "Ganti bahasa",
  },
};
