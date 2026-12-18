// Semua teks website ada di sini, edit sesuai data asli.

export type Lang = 'id' | 'en';

type Content = {
  nav: { id: string; label: string }[];
  navLabel: string;
  skipLink: string;
  language: { group: string; id: string; en: string };
  themeLabel: { toLight: string; toDark: string };
  menuLabel: { open: string; close: string; text: string };
  newTab: string;
  hero: {
    name: string;
    role: string;
    summary: string;
    ctaProjects: string;
    cv: {
      open: string;
      title: string;
      close: string;
      download: string;
      newTab: string;
      noViewer: string;
    };
    agenciesLabel: string;
    agencies: string[];
    photoAlt: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    highlights: { title: string; desc: string }[];
  };
  skills: {
    title: string;
    groups: { title: string; items: string[] }[];
  };
  experience: {
    title: string;
    items: {
      role: string;
      company: string;
      period: string;
      current?: boolean;
      points: string[];
      tech: string[];
    }[];
  };
  projects: {
    title: string;
    tabsLabel: string;
    demo: string;
    code: string;
    noImage: string;
    screenshot: string;
    tabs: Record<ProjectCategory, string>;
    empty: string;
    items: Record<ProjectId, { title: string; org?: string; desc: string }>;
  };
  contact: {
    title: string;
    heading: string;
    emailLabel: string;
    locationLabel: string;
    location: string;
    backToTop: string;
  };
};

// data yang sama di kedua bahasa
// professional = proyek kantor/klien, personal = proyek pribadi
export type ProjectCategory = 'professional' | 'personal';
export const projectCategories: ProjectCategory[] = ['professional', 'personal'];

export const projects = [
  {
    id: 'sipeni',
    category: 'professional',
    // ditampilkan lebar: satu-satunya sistem yang frontend-nya dibangun dari nol (lihat pengalaman)
    featured: true,
    tech: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Axios', 'Framer Motion', 'Leaflet'],
    image: '/assets/images/projects/sipeni.png',
  },
  {
    id: 'smpptd',
    category: 'professional',
    tech: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    image: '/assets/images/projects/smpptd.png',
  },
  {
    id: 'e-lptkdn',
    category: 'professional',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Redux'],
    image: '/assets/images/projects/e-lptkdn.png',
  },
  {
    id: 'sidahub',
    category: 'professional',
    tech: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Redux', 'Framer Motion'],
    image: '/assets/images/projects/sidahub.png',
  },
  {
    id: 'tahu-kocek',
    category: 'personal',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Motion'],
    image: '/assets/images/projects/tahu-kocek.png',
    demo: 'https://tahukocekmerona.dimasbp.my.id/',
    code: 'https://github.com/dimasbp17/tahu-kocek-merona',
  },
  {
    id: 'laci',
    category: 'personal',
    tech: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Zod', 'Google Drive API', 'PWA'],
    image: '/assets/images/projects/laci.png',
    demo: 'https://laci.dimasbp.my.id/',
  },
  {
    id: 'tunas',
    category: 'personal',
    tech: ['React', 'Vite', 'TypeScript', 'Supabase', 'Tailwind CSS', 'shadcn/ui', 'PWA'],
    image: '/assets/images/projects/tunas.png',
    demo: 'https://tunas.dimasbp.my.id/',
  },
  {
    id: 'lumbung',
    category: 'personal',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'PWA', 'Framer Motion'],
    image: '/assets/images/projects/lumbung.png',
    demo: 'https://lumbung.dimasbp.my.id/',
  },
  {
    id: 'galaxia-animalium',
    category: 'personal',
    tech: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Axios', 'iNaturalist API', 'Wikipedia API'],
    image: '/assets/images/projects/galaxia-animalium.png',
    demo: 'https://galaxianimalium.vercel.app/',
  },
  {
    id: 'info-gempa-cuaca',
    category: 'personal',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'API BMKG'],
    image: '/assets/images/projects/info-gempa-cuaca.png',
    demo: 'https://infogempacuaca-gamma.vercel.app/',
  },
  {
    id: 'e-alquran',
    category: 'personal',
    tech: ['Next.js', 'Tailwind CSS', 'Axios', 'EQuran.id API'],
    image: '/assets/images/projects/e-alquran.png',
    demo: 'https://e-alquran.vercel.app/',
  },
  {
    id: 'd-movies',
    category: 'personal',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'TMDB API'],
    image: '/assets/images/projects/d-movies.png',
    demo: 'https://d-movies-omega.vercel.app/',
  },
  {
    id: 'tastebite',
    category: 'personal',
    tech: ['React', 'Vite', 'Tailwind CSS', 'TheMealDB API'],
    image: '/assets/images/projects/tastebite.png',
    demo: 'https://taste-bite-bice.vercel.app/',
  },
] as const satisfies readonly {
  id: string;
  category: ProjectCategory;
  featured?: boolean;
  tech: readonly string[];
  image?: string;
  demo?: string;
  code?: string;
}[];

export type ProjectId = (typeof projects)[number]['id'];

export const contactLinks = {
  email: 'dimasbp.tech@gmail.com',
  whatsapp: '6282146202762',
  whatsappDisplay: '0821-4620-2762',
  linkedin: 'https://www.linkedin.com/in/dimas-bagus-prasetyo-528a7b2a0/',
  github: 'https://github.com/dimasbp17',
};

export const content: Record<Lang, Content> = {
  id: {
    nav: [
      { id: 'tentang', label: 'Tentang' },
      { id: 'keterampilan', label: 'Keterampilan' },
      { id: 'pengalaman', label: 'Pengalaman' },
      { id: 'proyek', label: 'Proyek' },
      { id: 'kontak', label: 'Kontak' },
    ],
    navLabel: 'Navigasi utama',
    skipLink: 'Lewati ke konten utama',
    language: { group: 'Pilih bahasa', id: 'Bahasa Indonesia', en: 'English' },
    themeLabel: { toLight: 'Ganti ke tema terang', toDark: 'Ganti ke tema gelap' },
    menuLabel: { open: 'Buka menu', close: 'Tutup menu', text: 'Menu' },
    newTab: '(buka di tab baru)',
    hero: {
      name: 'Dimas Bagus Prasetyo',
      role: 'Frontend Web Developer',
      summary:
        'Saya membangun antarmuka web dengan React dan TypeScript, sebagian besar untuk sistem informasi instansi pemerintah: peta peringatan dini bencana, layanan perizinan, sampai penomoran siaran televisi digital.',
      ctaProjects: 'Lihat proyek saya',
      cv: {
        open: 'Lihat CV',
        title: 'CV Dimas Bagus Prasetyo',
        close: 'Tutup',
        download: 'Unduh PDF',
        newTab: 'Buka di tab baru',
        noViewer: 'Browser ini tidak bisa menampilkan PDF di halaman. Buka di tab baru atau unduh file-nya.',
      },
      agenciesLabel: 'Instansi yang sistemnya pernah saya kerjakan',
      agencies: ['BPBD Kabupaten Demak', 'Komdigi', 'Kemnaker', 'Dishub Halmahera Timur'],
      photoAlt: 'Foto Dimas Bagus Prasetyo mengenakan jas hitam',
    },
    about: {
      title: 'Tentang',
      paragraphs: [
        'Saya seorang Frontend Web Developer yang senang mengubah desain menjadi antarmuka web yang rapi dan nyaman digunakan. Bagi saya, tampilan yang bagus harus berjalan seiring dengan performa yang cepat dan kode yang mudah dirawat.',
        'Sehari-hari saya bekerja dengan React, TypeScript, dan Tailwind CSS. Saya terbiasa berkolaborasi dengan desainer dan backend developer, mulai dari menerjemahkan desain Figma hingga mengintegrasikan REST API.',
        'Saya juga memakai AI sebagai alat bantu untuk mempercepat pekerjaan yang repetitif. Keputusan teknis, struktur kode, dan kualitas akhir tetap saya pegang sendiri, jadi setiap hasil bisa saya jelaskan dan pertanggungjawabkan.',
      ],
      highlights: [
        {
          title: 'Responsif',
          desc: 'Tampilan yang konsisten di desktop, tablet, maupun ponsel.',
        },
        {
          title: 'Performa',
          desc: 'Halaman yang ringan dan cepat dimuat oleh pengguna.',
        },
        {
          title: 'Kolaboratif',
          desc: 'Komunikasi yang jelas dengan tim desain dan backend.',
        },
      ],
    },
    skills: {
      title: 'Keterampilan',
      groups: [
        {
          title: 'Bahasa & framework',
          items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
        },
        {
          title: 'Styling & UI',
          items: ['Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'Responsive design'],
        },
        {
          title: 'Tools & lainnya',
          items: ['Git', 'Vite', 'REST API', 'Axios', 'Figma'],
        },
      ],
    },
    experience: {
      title: 'Pengalaman',
      items: [
        // urutan: terbaru di atas
        {
          role: 'Frontend Web Developer',
          company: 'CV Segitiga Sama Sisi',
          period: 'Feb 2025 – Sekarang',
          current: true,
          points: [
            'Merancang dan mengembangkan frontend Early Warning System dari tahap awal, meliputi arsitektur proyek, komponen antarmuka, hingga rilis ke produksi.',
            'Mengembangkan antarmuka sistem informasi untuk Dinas Perhubungan sesuai kebutuhan operasional instansi.',
            'Mengimplementasikan fitur baru pada Sistem Penomoran Penyiaran untuk mendukung proses bisnis yang terus berkembang.',
            'Memelihara sistem LPTKDN, mencakup perbaikan bug dan penyempurnaan fitur untuk menjaga stabilitas aplikasi.',
          ],
          tech: ['React', 'TypeScript'],
        },
        {
          role: 'Frontend Web Developer',
          company: 'Sofyan Corporation',
          period: 'Feb 2024 – Nov 2024',
          points: [
            'Mengembangkan frontend Learning Management System (LMS) untuk mendukung kegiatan pembelajaran daring di sekolah.',
            'Membangun aplikasi internal perusahaan berbasis Next.js untuk mendukung operasional tim.',
          ],
          tech: ['React', 'Next.js', 'TypeScript'],
        },
      ],
    },
    projects: {
      title: 'Proyek',
      tabsLabel: 'Kategori proyek',
      demo: 'Buka demo',
      code: 'Lihat kode',
      noImage: 'Screenshot belum tersedia',
      screenshot: 'Tampilan',
      tabs: { professional: 'Profesional', personal: 'Personal' },
      empty: 'Belum ada proyek di kategori ini.',
      items: {
        sipeni: {
          title: 'SIPENI',
          org: 'BPBD Kabupaten Demak',
          desc: 'Sistem informasi peringatan dini bencana: peta sebaran dan daerah rawan, statistik kejadian, laporan bencana dari masyarakat, monitoring sungai, tempat pengungsian, serta manajemen berita.',
        },
        smpptd: {
          title: 'SMPPTD',
          org: 'Komdigi',
          desc: 'Sistem Manajemen Penomoran Penyiaran Televisi Digital untuk penerbitan penomoran (LCN), informasi wilayah siaran, regulasi, dan berita penyiaran.',
        },
        'e-lptkdn': {
          title: 'e-LPTKDN',
          org: 'Kemnaker',
          desc: 'Layanan perizinan lembaga penempatan tenaga kerja dalam negeri, termasuk pendaftaran perusahaan/lembaga dan pencarian lembaga berizin resmi.',
        },
        sidahub: {
          title: 'SIDAHUB',
          org: 'Dishub Kabupaten Halmahera Timur',
          desc: 'Sistem informasi Dinas Perhubungan: retribusi dan ticketing pelabuhan, presensi dan kepegawaian, arsip surat, serta informasi publik.',
        },
        'tahu-kocek': {
          title: 'Tahu Kocek Merona',
          desc: 'Landing page UMKM tahu kocek dengan cerita brand, katalog menu per level pedas, serta tautan pemesanan ke GoFood, GrabFood, ShopeeFood, dan WhatsApp.',
        },
        laci: {
          title: 'Laci',
          desc: 'PWA arsip video affiliate Shopee yang filenya tetap di Google Drive pengguna: satu folder Drive per konten, pencatatan link produk dengan deteksi produk yang sudah dipakai di video lain, pencarian link, catatan posting per akun, template caption, serta heatmap dan streak posting.',
        },
        tunas: {
          title: 'Tunas',
          desc: 'PWA pencatat tumbuh kembang anak dan kesehatan keluarga: grafik pertumbuhan standar WHO, KBM Buku KIA 2024, jadwal imunisasi IDAI, vitamin A & obat cacing, serta BMI orang tua.',
        },
        lumbung: {
          title: 'Lumbung',
          desc: 'PWA pencatat keuangan keluarga yang dipakai bersama suami-istri: saldo dompet otomatis, anggaran dan periode ikut tanggal gajian, tagihan rutin, utang-piutang, tujuan tabungan, foto struk, serta laporan bulanan/tahunan dengan ekspor Excel dan PDF.',
        },
        'galaxia-animalium': {
          title: 'Galaxia Animalium',
          desc: 'Ensiklopedia visual satwa dunia berbahasa Indonesia dari data terbuka iNaturalist dan Wikipedia: pencarian dan filter spesies, foto pengamatan asli, klasifikasi taksonomi, peta sebaran, dan status konservasi IUCN.',
        },
        'info-gempa-cuaca': {
          title: 'Info Gempa & Cuaca',
          desc: 'Pantau gempa bumi terkini, prakiraan cuaca hingga tingkat desa, dan peringatan dini cuaca di Indonesia secara real-time dari data terbuka BMKG.',
        },
        'e-alquran': {
          title: "E-Alqur'an",
          desc: 'Baca dan dengarkan 114 surah lengkap dengan terjemahan dan murottal, ditambah doa harian, bacaan shalat, dan Asmaul Husna.',
        },
        'd-movies': {
          title: 'D-Movies',
          desc: 'Jelajahi film, serial TV, dan tokoh dari TMDB: daftar trending, pencarian, trailer, serta watchlist yang tersimpan di browser.',
        },
        tastebite: {
          title: 'Tastebite',
          desc: 'Kumpulan resep dari seluruh dunia dengan pencarian berdasarkan bahan, resep tersimpan, daftar belanja, dan pilihan bahasa ID/EN.',
        },
      },
    },
    contact: {
      title: 'Kontak',
      heading: 'Punya proyek, tawaran kerja, atau sekadar ingin menyapa?',
      emailLabel: 'Tulis ke',
      locationLabel: 'Lokasi',
      location: 'Indonesia',
      backToTop: 'Kembali ke atas',
    },
  },

  en: {
    nav: [
      { id: 'tentang', label: 'About' },
      { id: 'keterampilan', label: 'Skills' },
      { id: 'pengalaman', label: 'Experience' },
      { id: 'proyek', label: 'Projects' },
      { id: 'kontak', label: 'Contact' },
    ],
    navLabel: 'Main navigation',
    skipLink: 'Skip to main content',
    language: { group: 'Choose language', id: 'Bahasa Indonesia', en: 'English' },
    themeLabel: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
    menuLabel: { open: 'Open menu', close: 'Close menu', text: 'Menu' },
    newTab: '(opens in a new tab)',
    hero: {
      name: 'Dimas Bagus Prasetyo',
      role: 'Frontend Web Developer',
      summary:
        'I build web interfaces with React and TypeScript, mostly for Indonesian government information systems: disaster early-warning maps, licensing services, and digital TV channel numbering.',
      ctaProjects: 'See my projects',
      cv: {
        open: 'View CV',
        title: 'CV of Dimas Bagus Prasetyo',
        close: 'Close',
        download: 'Download PDF',
        newTab: 'Open in new tab',
        noViewer: "This browser can't show the PDF inside the page. Open it in a new tab or download the file.",
      },
      agenciesLabel: "Agencies whose systems I've worked on",
      agencies: ['BPBD Demak Regency', 'Komdigi', 'Kemnaker', 'Dishub East Halmahera'],
      photoAlt: 'Photo of Dimas Bagus Prasetyo wearing a black suit',
    },
    about: {
      title: 'About',
      paragraphs: [
        "I'm a Frontend Web Developer who enjoys turning designs into clean web interfaces that are comfortable to use. To me, a good-looking UI has to go hand in hand with fast performance and maintainable code.",
        'Day to day I work with React, TypeScript, and Tailwind CSS. I am used to collaborating with designers and backend developers, from translating Figma designs to integrating REST APIs.',
        'I also use AI as a tool to speed up repetitive work. Technical decisions, code structure, and final quality stay with me, so I can explain and stand behind everything I ship.',
      ],
      highlights: [
        {
          title: 'Responsive',
          desc: 'Consistent layouts across desktop, tablet, and mobile.',
        },
        {
          title: 'Performance',
          desc: 'Lightweight pages that load quickly for users.',
        },
        {
          title: 'Collaborative',
          desc: 'Clear communication with design and backend teams.',
        },
      ],
    },
    skills: {
      title: 'Skills',
      groups: [
        {
          title: 'Languages & frameworks',
          items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
        },
        {
          title: 'Styling & UI',
          items: ['Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'Responsive design'],
        },
        {
          title: 'Tools & others',
          items: ['Git', 'Vite', 'REST API', 'Axios', 'Figma'],
        },
      ],
    },
    experience: {
      title: 'Experience',
      items: [
        // order: newest first
        {
          role: 'Frontend Web Developer',
          company: 'CV Segitiga Sama Sisi',
          period: 'Feb 2025 – Present',
          current: true,
          points: [
            'Designed and developed the frontend of an Early Warning System from the ground up, covering project architecture, UI components, and production release.',
            'Developed the interface of an information system for the Department of Transportation (Dinas Perhubungan) based on its operational needs.',
            'Implemented new features in the Broadcasting Numbering System to support evolving business processes.',
            'Maintained the LPTKDN system, handling bug fixes and feature improvements to keep the application stable.',
          ],
          tech: ['React', 'TypeScript'],
        },
        {
          role: 'Frontend Web Developer',
          company: 'Sofyan Corporation',
          period: 'Feb 2024 – Nov 2024',
          points: [
            'Developed the frontend of a Learning Management System (LMS) to support online learning in schools.',
            'Built an internal company application with Next.js to support team operations.',
          ],
          tech: ['React', 'Next.js', 'TypeScript'],
        },
      ],
    },
    projects: {
      title: 'Projects',
      tabsLabel: 'Project category',
      demo: 'Open demo',
      code: 'View code',
      noImage: 'Screenshot not available yet',
      screenshot: 'Screenshot of',
      tabs: { professional: 'Professional', personal: 'Personal' },
      empty: 'No projects in this category yet.',
      items: {
        sipeni: {
          title: 'SIPENI',
          org: 'BPBD Demak Regency',
          desc: 'Disaster early-warning system: incident and hazard-zone maps, disaster statistics, public incident reports, river monitoring, evacuation sites, and news management.',
        },
        smpptd: {
          title: 'SMPPTD',
          org: 'Komdigi',
          desc: 'Digital TV broadcast numbering management system for the Ministry of Communication and Digital Affairs, covering channel number (LCN) issuance, coverage areas, regulations, and broadcasting news.',
        },
        'e-lptkdn': {
          title: 'e-LPTKDN',
          org: 'Kemnaker',
          desc: 'Licensing service for domestic job placement agencies at the Ministry of Manpower, including company registration and a public search of officially licensed agencies.',
        },
        sidahub: {
          title: 'SIDAHUB',
          org: 'Dishub East Halmahera Regency',
          desc: 'Information system for the Transportation Agency: port levies and ticketing, staff attendance and HR, document archiving, and public information.',
        },
        'tahu-kocek': {
          title: 'Tahu Kocek Merona',
          desc: 'Landing page for a local tofu snack business, featuring the brand story, a menu by spice level, and ordering links to GoFood, GrabFood, ShopeeFood, and WhatsApp.',
        },
        laci: {
          title: 'Laci',
          desc: "A PWA for archiving Shopee affiliate videos while the files stay in the user's own Google Drive: one Drive folder per piece of content, product link tracking that flags products already used in other videos, link search, per-account posting logs, caption templates, and a posting heatmap with streaks.",
        },
        tunas: {
          title: 'Tunas',
          desc: 'A PWA for tracking child growth and family health: WHO growth charts, KIA 2024 weight-gain checks, IDAI immunization schedules, vitamin A & deworming rounds, and parent BMI.',
        },
        lumbung: {
          title: 'Lumbung',
          desc: 'A family finance PWA shared by husband and wife: automatic wallet balances, budgets with payday-based periods, recurring bills, debts and loans, savings goals, receipt photos, and monthly/yearly reports with Excel and PDF export.',
        },
        'galaxia-animalium': {
          title: 'Galaxia Animalium',
          desc: "A visual encyclopedia of the world's wildlife in Indonesian, built on open data from iNaturalist and Wikipedia: species search and filters, real observation photos, taxonomy, distribution maps, and IUCN conservation status.",
        },
        'info-gempa-cuaca': {
          title: 'Earthquake & Weather Info',
          desc: "Real-time earthquake reports, village-level weather forecasts, and severe weather warnings across Indonesia, powered by BMKG's open data.",
        },
        'e-alquran': {
          title: "E-Alqur'an",
          desc: 'Read and listen to all 114 surahs with translations and murottal audio, plus daily prayers, salah recitations, and Asmaul Husna.',
        },
        'd-movies': {
          title: 'D-Movies',
          desc: 'Browse movies, TV shows, and people from TMDB: trending lists, search, trailers, and a watchlist saved in the browser.',
        },
        tastebite: {
          title: 'Tastebite',
          desc: 'Recipes from around the world with search by ingredient, saved recipes, a shopping list, and ID/EN language options.',
        },
      },
    },
    contact: {
      title: 'Contact',
      heading: 'Have a project, a job offer, or just want to say hi?',
      emailLabel: 'Write to',
      locationLabel: 'Location',
      location: 'Indonesia',
      backToTop: 'Back to top',
    },
  },
};
