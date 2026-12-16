/*
  Semua isi website ada di file ini.
  Mau ganti teks atau nambah project? Edit di sini aja, nggak perlu nyentuh HTML.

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
  // Repo yang nggak perlu muncul di "Aktivitas GitHub"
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
    group: { id: "Tools", en: "Tools" },
    items: ["Git", "GitHub", "VS Code", "Capacitor"],
  },
  {
    group: { id: "Kebiasaan", en: "Habits" },
    items: {
      id: ["Bikin flowchart dulu", "Nulis README yang jelas", "Kerja bareng lewat GitHub"],
      en: ["Flowchart first", "Clear READMEs", "Working together on GitHub"],
    },
  },
];

/*
  category: "app" | "python" | "course"
  featured: true  -> muncul di Beranda dan paling atas di daftar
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
      id: "Aplikasi Pomodoro buat Android. Awalnya aku bikin buat diri sendiri biar belajarnya nggak berantakan.",
      en: "A Pomodoro app for Android. I made it for myself first, so my study sessions would stop being a mess.",
    },
    points: {
      id: [
        "Tinggal putar jamnya buat atur menit, terus mulai. Ada 5 pilihan ritme kalau males ngatur sendiri.",
        "Bisa nyatet tugas, plus perkiraan jam berapa tugasnya beres.",
        "Ada statistik harian sampai bulanan, streak, dan peta aktivitas 17 minggu.",
        "Suara latar hujan, ombak, atau api unggun. Temanya bisa terang atau gelap.",
        "Nggak perlu akun dan nggak ada pelacakan. Data bisa di-backup ke file.",
      ],
      en: [
        "Turn the dial to set the minutes and start. Five presets if you don't want to fiddle with it.",
        "Keep a task list and see roughly when you'll be done.",
        "Stats by day, week and month, streaks, and a 17-week activity map.",
        "Background sounds like rain, waves or a campfire. Light or dark theme.",
        "No account, no tracking. You can back your data up to a file.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/Pomodoro-Timer",
    download: "https://github.com/Gresiuskrisna/Pomodoro-Timer/releases",
  },
  {
    slug: "sewa-buku",
    title: "Sewa Buku Digital",
    year: 2026,
    category: "python",
    featured: true,
    team: { id: "Dikerjain bareng 3 teman", en: "Built with 3 friends" },
    stack: ["Python", "CSV"],
    summary: {
      id: "Aplikasi sewa buku yang jalan di terminal. Ada login, saldo e-money, sampai invoice.",
      en: "A book rental app that runs in the terminal. Login, e-money balance, even invoices.",
    },
    points: {
      id: [
        "Ada dua jenis akun: admin dan pengguna, masing-masing punya menu sendiri.",
        "Admin ngurus katalog buku dan bisa lihat siapa aja yang lagi nyewa.",
        "Pengguna bisa isi saldo, nyewa buku, dan cek riwayat transaksinya.",
        "Semua data disimpan di file CSV, jadi aman walau programnya ditutup.",
      ],
      en: [
        "Two kinds of accounts, admin and user, each with its own menu.",
        "Admins manage the catalogue and can see who's renting what.",
        "Users top up, rent books and check their own history.",
        "Everything is saved to CSV files, so nothing is lost when you quit.",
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
      id: "Buat nyatet jadwal latihan gym. Aku bikin dua kali, yang kedua udah ada login.",
      en: "A tracker for gym workouts. I built it twice; the second one has a login.",
    },
    points: {
      id: [
        "Versi pertama: tambah, lihat, ubah, hapus data latihan. Simpel tapi jalan.",
        "Versi kedua: ada akun admin dan user. Admin yang bisa ngedit, user cuma lihat.",
        "Latihan bisa dicari berdasarkan otot yang dilatih.",
        "Alur programnya aku gambar pakai flowchart di README.",
      ],
      en: [
        "Version one: add, view, edit and delete workouts. Simple, but it works.",
        "Version two: admin and user accounts. Admins edit, users just look.",
        "Search workouts by the muscle group they train.",
        "The program flow is drawn as flowcharts in the README.",
      ],
    },
    repo: "https://github.com/Gresiuskrisna/Minpro_2_DDP_FitLog",
    extraLinks: [
      {
        label: { id: "Versi pertama", en: "First version" },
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
      id: "Nyatet barang, harga, sama stok. Datanya disimpan di file JSON.",
      en: "Keeps track of items, prices and stock, saved in a JSON file.",
    },
    points: {
      id: [
        "Data dibaca dan disimpan ke file JSON, jadi nggak hilang.",
        "ID barang dibikin otomatis tiap nambah data.",
      ],
      en: [
        "Data is read from and saved to a JSON file, so it sticks around.",
        "Item IDs are generated automatically.",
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
      id: "Ngitung biaya parkir motor dan mobil dari jam masuk sampai jam keluar.",
      en: "Works out parking fees for motorbikes and cars from check-in to check-out.",
    },
    points: {
      id: ["Kodenya aku pecah jadi beberapa fungsi kecil biar gampang dibaca."],
      en: ["Split into small functions so it's easy to read."],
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
      id: "Latihan ngolah data produk pakai dictionary: tambah, ubah, hapus.",
      en: "Practice with product data in a dictionary: add, change, remove.",
    },
    points: {
      id: ["Menu sederhana yang jalan terus sampai kamu pilih keluar."],
      en: ["A simple menu that keeps running until you choose to quit."],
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
      id: "Misahin nilai yang lulus sama yang harus remedi.",
      en: "Splits exam scores into passed and needs-a-retake.",
    },
    points: {
      id: ["Kalau salah input, nilainya bisa dihapus lagi."],
      en: ["Typed a score wrong? You can remove it."],
    },
    repo: "https://github.com/Gresiuskrisna/Studi_Kasus_3_GresiusKrisnaSamuel",
  },
];

/* Teks antarmuka */
const I18N = {
  id: {
    "nav.home": "Beranda",
    "nav.projects": "Project",
    "nav.about": "Tentang",
    "nav.contact": "Kontak",
    "hero.kicker": "Programmer di Samarinda",
    "hero.title": "Halo, aku Samuel.",
    "hero.lead":
      "Aku lagi kuliah dan hampir tiap hari ngoding, kebanyakan pakai Python. Paling seneng bikin program kecil yang beneran kepake.",
    "hero.cta.projects": "Lihat project",
    "hero.cta.contact": "Kontak aku",
    "hero.status": "Bisa diajak kolaborasi",
    "hero.localtime": "Di Samarinda sekarang",
    "stat.repos": "repo di GitHub",
    "stat.projects": "project di sini",
    "stat.since": "mulai pakai GitHub",
    "home.featured": "Project pilihan",
    "home.all": "Semua project",
    "projects.title": "Project",
    "projects.intro": "Yang pernah aku bikin. Klik buat lihat detailnya.",
    "seg.projects": "Pilihan",
    "seg.activity": "Baru di-update",
    "filter.all": "Semua",
    "filter.app": "Aplikasi",
    "filter.python": "Python",
    "filter.course": "Tugas kuliah",
    "project.featured": "Favorit",
    "project.repo": "Lihat kode",
    "project.download": "Download APK",
    "project.close": "Tutup",
    "project.empty": "Belum ada yang di sini.",
    "activity.intro": "Repo yang terakhir aku utak-atik, langsung dari GitHub.",
    "activity.error": "Lagi nggak bisa nyambung ke GitHub. Buka profilnya langsung aja.",
    "activity.more": "Semua repo",
    "about.title": "Tentang aku",
    "about.p1":
      "Aku Samuel, mahasiswa di Samarinda. Sekarang lagi seru-serunya belajar ngoding, dan Python jadi bahasa yang paling sering aku pakai.",
    "about.p2":
      "Kebanyakan yang aku bikin itu program terminal: ngolah data, bikin menu, nyimpen ke JSON atau CSV. Project terakhirku aplikasi Pomodoro buat Android, karena aku butuh alat buat belajar yang pas sama gayaku.",
    "about.p3":
      "Sebelum ngoding aku biasanya gambar flowchart dulu, biar alurnya jelas. Abis itu aku tulis README yang rapi, biar orang lain (dan aku sendiri nanti) gampang ngerti.",
    "skills.title": "Yang aku pakai",
    "contact.title": "Mau ngobrol?",
    "contact.lead": "Paling cepet lewat DM Instagram. Email juga boleh, biasanya aku bales sehari dua hari.",
    "contact.copy": "Salin",
    "contact.copied": "Email udah disalin",
    "form.title": "Atau tulis di sini",
    "form.name": "Nama",
    "form.message": "Pesan",
    "form.name.ph": "Nama kamu",
    "form.message.ph": "Mau ngomongin apa?",
    "form.send": "Kirim",
    "form.note": "Nanti kebuka di aplikasi email kamu.",
    "form.subject": "Halo Samuel",
    "footer.links": "Semua link",
    "palette.ph": "Mau ke mana?",
    "palette.hint": "Ctrl K buat buka ini lagi",
    "palette.go": "Buka",
    "palette.theme": "Ganti tema terang/gelap",
    "palette.lang": "Switch to English",
    "palette.copy": "Salin email",
    "palette.github": "Buka GitHub",
    "palette.instagram": "Buka Instagram",
    "palette.links": "Halaman link",
    "palette.none": "Nggak ketemu.",
    "theme.toggle": "Ganti tema",
    "lang.toggle": "Ganti bahasa",
  },
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.kicker": "Programmer in Samarinda",
    "hero.title": "Hi, I'm Samuel.",
    "hero.lead":
      "I'm a university student who codes most days, mostly in Python. I like making small programs that people actually use.",
    "hero.cta.projects": "See projects",
    "hero.cta.contact": "Say hi",
    "hero.status": "Up for collaborating",
    "hero.localtime": "Right now in Samarinda",
    "stat.repos": "repos on GitHub",
    "stat.projects": "projects here",
    "stat.since": "on GitHub since",
    "home.featured": "Picked projects",
    "home.all": "All projects",
    "projects.title": "Projects",
    "projects.intro": "Things I've built. Tap one for the details.",
    "seg.projects": "Picked",
    "seg.activity": "Recently updated",
    "filter.all": "All",
    "filter.app": "Apps",
    "filter.python": "Python",
    "filter.course": "Coursework",
    "project.featured": "Favourite",
    "project.repo": "View code",
    "project.download": "Download APK",
    "project.close": "Close",
    "project.empty": "Nothing here yet.",
    "activity.intro": "Repos I touched most recently, straight from GitHub.",
    "activity.error": "Can't reach GitHub right now. Try the profile directly.",
    "activity.more": "All repos",
    "about.title": "About me",
    "about.p1":
      "I'm Samuel, a student in Samarinda, Indonesia. I'm deep into learning to code right now, and Python is what I reach for most.",
    "about.p2":
      "Most of what I build runs in the terminal: working with data, building menus, saving to JSON or CSV. My latest project is a Pomodoro app for Android, because I wanted a study tool that fits how I work.",
    "about.p3":
      "Before I code I usually sketch a flowchart so the logic is clear. After that I write a tidy README, so other people (and future me) can follow along.",
    "skills.title": "What I use",
    "contact.title": "Want to talk?",
    "contact.lead": "Instagram DMs are quickest. Email works too; I usually reply within a day or two.",
    "contact.copy": "Copy",
    "contact.copied": "Email copied",
    "form.title": "Or write here",
    "form.name": "Name",
    "form.message": "Message",
    "form.name.ph": "Your name",
    "form.message.ph": "What's on your mind?",
    "form.send": "Send",
    "form.note": "This opens in your email app.",
    "form.subject": "Hi Samuel",
    "footer.links": "All links",
    "palette.ph": "Where to?",
    "palette.hint": "Ctrl K opens this again",
    "palette.go": "Open",
    "palette.theme": "Toggle light/dark theme",
    "palette.lang": "Ganti ke Bahasa Indonesia",
    "palette.copy": "Copy email",
    "palette.github": "Open GitHub",
    "palette.instagram": "Open Instagram",
    "palette.links": "Links page",
    "palette.none": "Nothing found.",
    "theme.toggle": "Toggle theme",
    "lang.toggle": "Change language",
  },
};
