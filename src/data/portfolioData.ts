export type ProjectCategory = 'All' | 'IT & Infra' | 'Web' | 'AI & Data' | 'UI/UX';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectImage {
  src: string;
  caption: string;
  aspect?: 'landscape' | 'portrait';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  year: string;
  client: string;
  stack: string[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  links: ProjectLink[];
  coverImage?: string;
  coverStyle?: 'web-frame' | 'phone-trio' | 'split-doc';
  coverPosition?: 'top' | 'center';
  gallery?: ProjectImage[];
  accent: string;
  badge?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  icon: 'server' | 'code' | 'brain' | 'database';
}

export const PROFILE = {
  name: 'Mega Bunawi',
  shortName: 'MB',
  headline: 'Software Engineer, IT Infrastructure & AI Systems',
  subheadline:
    'Fresh Graduate S1 Informatika Telkom University (2026) yang merancang sistem web modern, infrastruktur server Linux 24/7, dan solusi AI/Computer Vision yang siap produksi.',
  email: 'megabunawi0305@gmail.com',
  whatsapp: '+62 897-4848-975',
  whatsappUrl: 'https://wa.me/628974848975',
  githubUrl: 'https://github.com/megamegi',
  githubHandle: 'github.com/megamegi',
  avatar: '/mega-profile.jpg',
  location: 'Bandung, Indonesia',
  availability: 'Available for Full-Time IT, Software Engineering & Project Collaboration',
  education: {
    degree: 'S1 Informatika (Fresh Graduate)',
    institution: 'Telkom University',
    period: '2022 – 2026',
    gpa: '3.07 / 4.00',
  },
  socialLinks: [
    {
      label: 'GitHub',
      handle: 'github.com/megamegi',
      url: 'https://github.com/megamegi',
    },
    {
      label: 'WhatsApp',
      handle: '+62 897-4848-975',
      url: 'https://wa.me/628974848975',
    },
    {
      label: 'Kaggle',
      handle: 'kaggle.com/megabunawi',
      url: 'https://www.kaggle.com/code/megabunawi/banana-ripeness-using-yolov8n',
    },
    {
      label: 'Roboflow Universe',
      handle: 'mega-bunawi-1hhim',
      url: 'https://universe.roboflow.com/mega-bunawi-1hhim/deteksi-kematangan-pisang-vzrzm',
    },
    {
      label: 'Live Showcase',
      handle: 'hamdapropertiindolestari.vercel.app',
      url: 'https://hamdapropertiindolestari.vercel.app/',
    },
  ],
  highlights: [
    { value: '9+', label: 'Delivered Systems & Prototypes' },
    { value: '94.8%', label: 'mAP Computer Vision (IEEE)' },
    { value: '24/7', label: 'Self-Hosted Linux AI Server' },
    { value: 'Top 5', label: 'Intelecta Cup 2025 Finalist' },
  ],
  credentials: [
    {
      title: 'IEEE Xplore & Scopus (ICERA 2026)',
      detail: 'Author & Presenter — Edge Computer Vision (YOLOv8) Banana Ripeness Detection',
    },
    {
      title: 'Microsoft Azure AI Fundamentals (AI-900)',
      detail: 'Certified Foundation in Cloud AI, Machine Learning & Computer Vision',
    },
    {
      title: 'Alibaba Cloud Academy — Generative AI Series',
      detail: 'Retrieval-Augmented Generation (RAG) & Autonomous AI Agents',
    },
    {
      title: 'Ministry of ESDM (PSDMBP Bandung)',
      detail: 'Data Scientist Intern — National Coal Relational Database Administration',
    },
    {
      title: 'Hackathons & Competitions',
      detail: 'Top 5 Finalist Intelecta Cup 2025 · Top 15 Team Hacksphere President University 2025',
    },
    {
      title: 'English Proficiency Test (EPrT 473)',
      detail: 'Language Center Telkom University',
    },
  ],
};

export const TOOLS_MARQUEE: string[] = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Three.js',
  'Laravel',
  'PHP',
  'Python',
  'Linux Server',
  'MariaDB',
  'MySQL',
  'Firebase',
  'YOLOv8',
  'OpenCV',
  'Roboflow',
  'REST API',
  'Webhooks',
  'TCP/IP & Firewall',
  'Git & Vercel',
  'Figma',
];

export const CLIENTS_MARQUEE: string[] = [
  'PT Hamda Propertindo Lestari',
  'Ministry of ESDM (PSDMBP Bandung)',
  'Hamda Kost Baleendah',
  'PT Jatim Propertindo Jaya',
  'Vins Consultant',
  'Telkom University',
  'IEEE ICERA 2026',
  'Intelecta Cup 2025',
  'Hacksphere President University',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'IT Infrastructure & Server Automation',
    description:
      'Membangun dan mengoperasikan server Linux self-hosted 24/7, otomasi layanan multi-channel via webhook/API, backup terenkripsi ke cloud, serta pemeliharaan jaringan & keamanan sistem.',
    capabilities: [
      'Linux Server Administration (24/7)',
      'Webhook & REST API Automation',
      'Scheduled Off-Site Cloud Backups',
      'TCP/IP, VPN & Firewall Hardening',
    ],
    icon: 'server',
  },
  {
    number: '02',
    title: 'Full-Stack Web Engineering',
    description:
      'Pengembangan website perusahaan, dashboard operasional, dan aplikasi web interaktif berbasis React, Next.js, TypeScript, dan Laravel dengan performa tinggi dan responsif.',
    capabilities: [
      'React, Next.js & TypeScript SPA/SSR',
      'Interactive Calculators & Simulators',
      'Laravel / PHP Backend Integration',
      'Responsive UI & Lead Conversion Flow',
    ],
    icon: 'code',
  },
  {
    number: '03',
    title: 'AI, Computer Vision & Intelligent Agents',
    description:
      'Merancang model computer vision real-time (YOLOv8, OpenCV), chatbot/voice AI, hingga otomasi AI Agent untuk operasional bisnis harian.',
    capabilities: [
      'YOLOv8 & Edge Computer Vision',
      'Custom Dataset Curation (Roboflow)',
      'AI Chatbot & Voice Command Systems',
      'Multi-Channel AI Operational Agents',
    ],
    icon: 'brain',
  },
  {
    number: '04',
    title: 'Database Systems & Product UI/UX',
    description:
      'Perancangan skema database relasional yang rapi untuk data skala besar serta prototipe dashboard korporasi berorientasi pengguna (UCD) di Figma.',
    capabilities: [
      'MariaDB & MySQL Schema Design',
      'Data Validation & Audit Pipelines',
      'Enterprise Logistics Dashboard UI/UX',
      'User-Centered Design (UCD) Prototyping',
    ],
    icon: 'database',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hamda-propertindo',
    number: '01',
    title: 'Hamda Propertindo Lestari',
    subtitle: 'Corporate Property Website & Live KPR Investment Simulator',
    category: 'Web',
    role: 'Full-Stack Web Developer',
    year: '2026',
    client: 'PT Hamda Propertindo Lestari',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    summary:
      'Website profil perusahaan properti & konstruksi dengan galeri proyek interaktif, simulator cicilan KPR & yield investasi real-time, serta integrasi WhatsApp lead-generation.',
    challenge:
      'Klien membutuhkan platform digital yang kredibel untuk menampilkan portofolio konstruksi sekaligus membantu calon pembeli menghitung estimasi cicilan KPR secara mandiri tanpa hambatan.',
    solution:
      'Membangun web app responsif berkecepatan tinggi dengan kartu proyek hover-interaktif, kalkulator simulasi KPR & ROI secara langsung di browser, serta tombol CTA WhatsApp terstruktur.',
    results: [
      'Menampilkan 10+ proyek properti dan 45+ klien & mitra institusional secara terstruktur.',
      'Simulator KPR & estimasi yield investasi interaktif berjalan real-time di desktop dan mobile.',
      'Alur akuisisi prospek terhubung langsung ke WhatsApp tim pemasaran.',
    ],
    links: [
      { label: 'Live Website', url: 'https://hamdapropertiindolestari.vercel.app/' },
    ],
    coverImage: '/projects/hamda-propertindo.webp',
    coverStyle: 'web-frame',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/hamda-propertindo.webp',
        caption: 'Tampilan Website & Simulator KPR PT Hamda Propertindo Lestari',
        aspect: 'landscape',
      },
    ],
    accent: '#D4A24E',
    badge: 'Live Production',
  },
  {
    id: 'hamdakost-ai-server',
    number: '02',
    title: 'Hamdakost AI Agent Server',
    subtitle: '24/7 Self-Hosted Linux Automation & Multi-Channel Ops',
    category: 'IT & Infra',
    role: 'IT Infrastructure & AI Automation Engineer',
    year: '2026',
    client: 'Hamda Kost Baleendah',
    stack: ['Linux Server', 'Python', 'REST API', 'Webhooks', 'Google Drive API', 'AI Agent'],
    summary:
      'Implementasi dan operasional server Linux mini PC self-hosted 24/7 untuk otomasi respons pelanggan lintas kanal, laporan operasional terjadwal, dan backup off-site otomatis.',
    challenge:
      'Operasional harian menerima pertanyaan berulang dari WhatsApp, Instagram, dan TikTok sekaligus membutuhkan pencatatan serta pencadangan data yang konsisten tanpa bergantung pada biaya SaaS mahal.',
    solution:
      'Mengonfigurasi server Linux lokal yang berjalan kontinu dengan service monitoring, mengintegrasikan AI Agent melalui webhook & REST API, serta menjadwalkan backup otomatis ke Google Drive.',
    results: [
      'Operasional server Linux 24/7 stabil dengan pemantauan layanan berkelanjutan.',
      'Otomasi balasan multi-channel (WhatsApp, Instagram, TikTok) menurunkan beban respon manual.',
      'Laporan operasional harian dan backup off-site Google Drive berjalan otomatis terjadwal.',
    ],
    links: [],
    accent: '#38BDF8',
    badge: '24/7 Self-Hosted',
  },
  {
    id: 'banana-ripeness-cv',
    number: '03',
    title: 'Banana Ripeness Computer Vision',
    subtitle: 'Real-Time Edge YOLOv8 Detection — Published in IEEE & Scopus',
    category: 'AI & Data',
    role: 'AI / Computer Vision Researcher',
    year: '2025 – 2026',
    client: 'Telkom University · IEEE ICERA 2026',
    stack: ['Python', 'YOLOv8n / YOLOv8s', 'OpenCV', 'Roboflow', 'Kaggle'],
    summary:
      'Sistem deteksi tingkat kematangan buah pisang secara real-time menggunakan YOLOv8 dengan dataset lapangan kustom dan performa inferensi siap perangkat edge.',
    challenge:
      'Klasifikasi kematangan buah secara manual rentan subjektivitas dan lambat; dibutuhkan model ringan yang tetap akurat di kondisi pencahayaan nyata untuk skenario kamera langsung.',
    solution:
      'Mengumpulkan dan menganotasi 519 citra RGB lapangan di Roboflow, lalu melatih serta membandingkan arsitektur YOLOv8 Nano dan Small di Kaggle hingga siap digunakan pada live camera inference.',
    results: [
      'Mencapai akurasi deteksi 94.8% mAP pada evaluasi model.',
      'Kecepatan inferensi ~6–7 ms, sangat optimal untuk deployment edge & real-time camera.',
      'Dipublikasikan dan dipresentasikan pada IEEE Xplore & Scopus (ICERA 2026).',
    ],
    links: [
      {
        label: 'Live Camera Demo',
        url: 'https://demo.roboflow.com/deteksi-kematangan-pisang-vzrzm/1?publishable_key=rf_IjmYxIxmiLaWJf1kZmEVu1uxnCn2',
      },
      {
        label: 'Roboflow Dataset',
        url: 'https://universe.roboflow.com/mega-bunawi-1hhim/deteksi-kematangan-pisang-vzrzm',
      },
      {
        label: 'Kaggle YOLOv8n',
        url: 'https://www.kaggle.com/code/megabunawi/banana-ripeness-using-yolov8n',
      },
      {
        label: 'Kaggle YOLOv8s',
        url: 'https://www.kaggle.com/code/megabunawi/banana-ripeness-using-yolov8s',
      },
    ],
    coverImage: '/projects/banana-cv.webp',
    coverStyle: 'web-frame',
    coverPosition: 'center',
    gallery: [
      {
        src: '/projects/banana-cv.webp',
        caption: 'Visualisasi Deteksi Kematangan Pisang Real-Time dengan YOLOv8',
        aspect: 'landscape',
      },
    ],
    accent: '#EAB308',
    badge: 'IEEE & Scopus',
  },
  {
    id: 'fixyou-mental-health',
    number: '04',
    title: 'FixYou — Adaptive Mental Health',
    subtitle: 'AI Voice Command, Chatbot & Gamified Wellness Web App',
    category: 'AI & Data',
    role: 'Full-Stack & AI Developer',
    year: '2025',
    client: 'Intelecta Cup 2025',
    stack: ['Web App', 'AI Voice Command', 'AI Chatbot', 'Machine Learning', 'Gamification'],
    summary:
      'Platform kesehatan mental adaptif berbasis web yang menggabungkan AI Voice Command, AI Chatbot, Mood Tracker, Interactive Journaling, dan akses ke psikolog profesional.',
    challenge:
      'Pengguna muda sering enggan mengakses layanan konseling formal dan membutuhkan pendamping refleksi harian yang terasa aman, responsif, dan personal.',
    solution:
      'Merancang antarmuka web adaptif dengan input suara AI, chatbot empatik, pelacak suasana hati, jurnal interaktif bergamifikasi, serta direktori konsultasi profesional.',
    results: [
      'Meraih predikat Top 5 Finalist pada kompetisi Intelecta Cup 2025.',
      'Berhasil di-deploy secara publik dan dapat diakses langsung melalui domain produksi.',
      'Mengintegrasikan fitur AI Voice Command & AI Chatbot dalam satu alur wellness terpadu.',
    ],
    links: [{ label: 'Live Platform', url: 'https://fixyou.my.id/' }],
    coverImage: '/projects/fixyou-1.webp',
    coverStyle: 'phone-trio',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/fixyou-1.webp',
        caption: 'FixYou — Beranda & Adaptive Wellness Dashboard',
        aspect: 'portrait',
      },
      {
        src: '/projects/fixyou-2.webp',
        caption: 'FixYou — AI Chatbot & Interactive Journaling',
        aspect: 'portrait',
      },
      {
        src: '/projects/fixyou-3.webp',
        caption: 'FixYou — Mood Tracker & Konsultasi Psikolog',
        aspect: 'portrait',
      },
    ],
    accent: '#A855F7',
    badge: 'Top 5 Finalist',
  },
  {
    id: 'database-batubara-esdm',
    number: '05',
    title: 'National Coal Database (ESDM)',
    subtitle: 'Relational Database Administration at PSDMBP Bandung',
    category: 'IT & Infra',
    role: 'Data Scientist Intern',
    year: '2025',
    client: 'Ministry of ESDM (PSDMBP Bandung)',
    stack: ['MariaDB', 'MySQL', 'phpMyAdmin', 'Relational Schema', 'Data Validation'],
    summary:
      'Pengelolaan, validasi, dan administrasi Database Batubara Nasional 2016 pada Pusat Sumber Daya Mineral, Batubara dan Panas Bumi (PSDMBP) Kementerian ESDM Bandung.',
    challenge:
      'Data geologi dan sumber daya batubara mencakup banyak tabel saling terelasi (area, blok, seam, hasil uji laboratorium, peringkat batubara, sumber daya) yang menuntut integritas tinggi.',
    solution:
      'Melakukan pemetaan relasi, pembersihan dan validasi entri data pada MariaDB/MySQL via phpMyAdmin, serta menyusun laporan progres berkala untuk tim instansi.',
    results: [
      'Menjaga konsistensi skema relasional untuk seluruh entitas geologi dan hasil uji lab batubara.',
      'Mempercepat proses verifikasi data internal melalui dokumentasi progres yang terstruktur.',
      'Memberikan fondasi data yang bersih untuk pelaporan sumber daya mineral nasional.',
    ],
    links: [
      {
        label: 'Project Documentation',
        url: 'https://docs.google.com/document/d/16KlNi-4w3nzcge7N6QN9OPNrSY7NwVpIg6DL9O_v0vI/edit?usp=sharing',
      },
    ],
    coverImage: '/projects/esdm-intern.webp',
    coverStyle: 'split-doc',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/esdm-intern.webp',
        caption: 'Dokumentasi Magang Data Scientist di PSDMBP Bandung — Kementerian ESDM',
        aspect: 'portrait',
      },
      {
        src: '/projects/esdm-db.webp',
        caption: 'Administrasi & Skema Relasional Database Batubara Nasional (MariaDB / phpMyAdmin)',
        aspect: 'landscape',
      },
    ],
    accent: '#F97316',
    badge: 'Government Intern',
  },
  {
    id: 'access-by-kai-redesign',
    number: '06',
    title: 'Access by KAI — Redesign & ML',
    subtitle: 'KTP OCR Fraud Mitigation, E-Porter & Trip Planner',
    category: 'UI/UX',
    role: 'UI/UX & ML Developer',
    year: '2025',
    client: 'Hacksphere President University 2025',
    stack: ['Machine Learning', 'OCR (KTP Scan)', 'UCD', 'Web Prototype'],
    summary:
      'Redesign aplikasi Access by KAI berbasis User-Centered Design (UCD) dengan integrasi Machine Learning (OCR Scan KTP) untuk mitigasi penyalahgunaan identitas serta fitur E-Porter & Trip Planner.',
    challenge:
      'Diperlukan peningkatan keamanan verifikasi penumpang untuk menekan risiko fraud sekaligus menyederhanakan alur pemesanan layanan tambahan di stasiun.',
    solution:
      'Menerapkan riset UCD untuk merancang ulang alur pemesanan, menambahkan verifikasi otomatis berbasis OCR KTP, serta menghadirkan modul E-Porter dan Trip Planner terintegrasi.',
    results: [
      'Terpilih sebagai Top 15 Team pada Hacksphere Hackathon di President University (2025).',
      'Menghadirkan konsep mitigasi fraud berbasis ML OCR KTP yang ramah pengguna.',
      'Menyatukan perencanaan perjalanan dan layanan porter dalam satu pengalaman mulus.',
    ],
    links: [
      {
        label: 'Pitch Deck / Slides',
        url: 'https://docs.google.com/presentation/d/1rKZrrrg8-BI9801SfqaQ2IOZYSF1EZdg/edit?slide=id.p5#slide=id.p5',
      },
    ],
    coverImage: '/projects/kai-1.webp',
    coverStyle: 'phone-trio',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/kai-1.webp',
        caption: 'Access by KAI Redesign — Beranda & Trip Planner',
        aspect: 'portrait',
      },
      {
        src: '/projects/kai-2.webp',
        caption: 'Access by KAI — Verifikasi Identitas ML OCR KTP',
        aspect: 'portrait',
      },
      {
        src: '/projects/kai-3.webp',
        caption: 'Access by KAI — Fitur E-Porter & Layanan Stasiun',
        aspect: 'portrait',
      },
    ],
    accent: '#06B6D4',
    badge: 'Top 15 Hackathon',
  },
  {
    id: 'jatim-propertindo-cpo',
    number: '07',
    title: 'PT Jatim Propertindo Jaya',
    subtitle: 'CPO Commodity Logistics & Supply Chain Ledger Dashboard',
    category: 'UI/UX',
    role: 'Product & UI/UX Designer',
    year: '2025',
    client: 'PT Jatim Propertindo Jaya',
    stack: ['Figma', 'Supply Chain UI', 'Digital Ledger', 'Data Analytics'],
    summary:
      'Prototipe sistem manajemen korporasi untuk mengotomasi pelacakan komoditas Crude Palm Oil (CPO) & turunannya (kontrak PKS/Curah, status dokumen & pembayaran, buku besar inbound/outbound).',
    challenge:
      'Pencatatan distribusi komoditas CPO lintas kontrak sering tersebar di banyak lembar kerja sehingga menyulitkan pemantauan transparansi dokumen, pembayaran, dan arus keluar-masuk barang.',
    solution:
      'Merancang dashboard logistik terpusat di Figma dengan struktur tabel ledger digital, indikator status kontrak & pembayaran, serta visibilitas rantai pasok yang mudah diaudit.',
    results: [
      'Menyederhanakan alur pemantauan kontrak PKS/Curah dan dokumen transaksi dalam satu layar.',
      'Meningkatkan transparansi arus barang inbound/outbound untuk pengambilan keputusan manajemen.',
      'Siap diserahkan ke tim engineering sebagai blueprint komponen UI terstandar.',
    ],
    links: [
      {
        label: 'Figma Prototype',
        url: 'https://www.figma.com/design/Z7KQKtCfu2rTfv3U7kj8ao/PT.-Jatim-Propertindo?node-id=0-1&t=PwPeeQrltibMUvWy-1',
      },
    ],
    coverImage: '/projects/jatim-cpo-2.webp',
    coverStyle: 'web-frame',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/jatim-cpo-2.webp',
        caption: 'Dashboard Logistik Komoditas CPO & Digital Ledger PT Jatim Propertindo Jaya',
        aspect: 'landscape',
      },
      {
        src: '/projects/jatim-cpo-1.webp',
        caption: 'Ringkasan Kontrak PKS/Curah & Status Dokumen Transaksi',
        aspect: 'landscape',
      },
    ],
    accent: '#10B981',
    badge: 'Enterprise UI',
  },
  {
    id: 'vins-consultant',
    number: '08',
    title: 'Vins Consultant',
    subtitle: 'Modern Recruitment Agency Company Profile & Lead Flow',
    category: 'Web',
    role: 'Web Developer & UI/UX Designer',
    year: '2025',
    client: 'Vins Consultant Indonesia',
    stack: ['Responsive Web', 'UI/UX Design', 'WhatsApp Integration', 'SEO Structure'],
    summary:
      'Website profil perusahaan yang modern dan terstruktur bagi agensi penyalur tenaga kerja rumah tangga & caregiver di Indonesia untuk mengoptimalkan kepercayaan dan konversi calon klien.',
    challenge:
      'Calon klien membutuhkan informasi layanan yang jelas, transparan, dan mudah diakses dari ponsel sebelum menghubungi konsultan.',
    solution:
      'Membangun arsitektur informasi yang bersih, tata letak responsif mobile-first, dan alur komunikasi langsung menuju WhatsApp konsultan.',
    results: [
      'Memperjelas katalog layanan dan prosedur rekrutmen bagi keluarga pencari tenaga kerja.',
      'Memangkas langkah calon klien untuk memulai konsultasi melalui integrasi WhatsApp.',
      'Tampilan responsif optimal di perangkat desktop maupun smartphone.',
    ],
    links: [],
    coverImage: '/projects/vins-consultant.webp',
    coverStyle: 'web-frame',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/vins-consultant.webp',
        caption: 'Tampilan Website Company Profile Vins Consultant Indonesia',
        aspect: 'landscape',
      },
    ],
    accent: '#EC4899',
    badge: 'Client Project',
  },
  {
    id: 'readify-library',
    number: '09',
    title: 'Readify — Digital Library',
    subtitle: 'High-Fidelity Digital Lending & Cloud Reading Prototype',
    category: 'UI/UX',
    role: 'UI/UX Designer',
    year: '2025',
    client: 'Commissioned Product Prototype',
    stack: ['Figma', 'Design System', 'Web & Mobile UI', 'Cloud Repository UX'],
    summary:
      'Prototipe perpustakaan digital high-fidelity yang memodernisasi manajemen koleksi buku, peminjaman digital, pencarian katalog, serta pengalaman membaca lintas web dan mobile.',
    challenge:
      'Sistem perpustakaan konvensional sering memiliki antarmuka usang yang menghambat penemuan koleksi buku dan proses peminjaman cepat.',
    solution:
      'Merancang antarmuka modern dengan hierarki tipografi yang nyaman dibaca, fitur filter & discovery katalog yang intuitif, serta konsistensi desain untuk web dan mobile.',
    results: [
      'Menghasilkan prototipe interaktif high-fidelity yang siap diuji bersama pengguna.',
      'Menyederhanakan alur pencarian dan peminjaman buku digital dalam beberapa klik.',
      'Mencakup komponen UI reusable untuk ekspansi fitur di masa depan.',
    ],
    links: [
      {
        label: 'Figma Prototype',
        url: 'https://www.figma.com/design/WIZz85fK0CAm6bUSMz95id/Figma-basics?node-id=0-286&t=BWCkmmvY67RQj2La-1',
      },
    ],
    coverImage: '/projects/readify.webp',
    coverStyle: 'web-frame',
    coverPosition: 'top',
    gallery: [
      {
        src: '/projects/readify.webp',
        caption: 'Readify — Prototipe Perpustakaan Digital Web & Mobile',
        aspect: 'landscape',
      },
    ],
    accent: '#6366F1',
    badge: 'UI/UX Prototype',
  },
];
