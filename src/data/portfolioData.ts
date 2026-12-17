import type { Language } from '../context/LanguageContext';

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
  email: 'megabunawi0305@gmail.com',
  whatsapp: '+62 897-4848-975',
  whatsappUrl: 'https://wa.me/628974848975',
  githubUrl: 'https://github.com/megamegi',
  githubHandle: 'github.com/megamegi',
  avatar: '/mega-profile.jpg',
  location: 'Bandung, Indonesia',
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

export function getUiText(lang: Language) {
  if (lang === 'en') {
    return {
      nav: {
        about: 'About',
        projects: 'Projects',
        services: 'Services',
        contact: 'Contact',
        cta: 'Hire / Collab',
        liteTooltip: 'Switch to Interactive 3D mode',
        webglTooltip: 'Switch to Lite mode for lower-end devices',
      },
      hero: {
        badge: 'Open for IT & Software Engineering Roles',
        titlePart1: 'Building',
        titleGold: 'Reliable IT',
        titlePart2: '& Modern',
        titleChrome: 'Digital Systems.',
        subheadline:
          'Informatics fresh graduate from Telkom University (2026) focusing on web development, 24/7 Linux server administration, databases, and applied AI / Computer Vision.',
        ctaPrimary: 'Explore Selected Works',
        ctaSecondary: 'Contact Me',
        metaCert: 'IEEE & Scopus Published · Azure AI-900',
        scrollCue: 'Move cursor · Scroll',
        highlights: [
          { value: '9+', label: 'Delivered Systems & Prototypes' },
          { value: '94.8%', label: 'mAP Computer Vision (IEEE)' },
          { value: '24/7', label: 'Self-Hosted Linux AI Server' },
          { value: 'Top 5', label: 'Intelecta Cup 2025 Finalist' },
        ],
      },
      about: {
        eyebrow: '01 // About Me',
        headingPart1: 'Bridging',
        headingGold: 'Infrastructure',
        headingPart2: ', Web & AI.',
        bio1Prefix: 'Hi, I am',
        bio1Mid: ', an Informatics fresh graduate from',
        bio1Suffix:
          '. Day to day, I build web applications, manage servers and IT infrastructure, and work on AI and data-driven projects.',
        bio2: 'My hands-on work ranges from running a 24/7 self-hosted Linux automation server and interning on the national coal database at the Ministry of ESDM (PSDMBP Bandung), to publishing a YOLOv8 Computer Vision paper in IEEE & Scopus. To me, good tech is simple: it stays reliable and genuinely makes work easier.',
        eduLabel: 'Education · 2022 – 2026',
        eduDegree: 'B.Sc. in Informatics (Fresh Graduate)',
        eduInstitution: 'Telkom University · GPA 3.07 / 4.00',
        credTitle: 'Certifications, Publication & Milestones',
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
      },
      projects: {
        eyebrow: '02 // Selected Works',
        headingPart1: 'Selected',
        headingGold: 'Project Gallery',
        intro:
          'Click any card to open the full case study including role, year, stack, challenge, solution, outcomes, visual gallery, and live demo links.',
        allLabel: 'All',
        viewCaseStudy: 'View Case Study',
        modal: {
          caseStudy: 'CASE STUDY',
          visualDocs: 'Visual Showcase & Documentation',
          role: 'Role',
          year: 'Year',
          client: 'Client / Scope',
          stack: 'Tech Stack',
          challenge: 'Challenge',
          solution: 'Solution',
          results: 'Key Outcomes & Results',
        },
      },
      services: {
        eyebrow: '03 // Services & Capabilities',
        headingPart1: 'How I Can',
        headingGold: 'Support Your Team',
        intro:
          'Key technical areas I regularly handle—from IT infrastructure and web engineering to AI automation and database administration.',
      },
      contact: {
        eyebrow: '04 // Contact',
        headingPart1: "Let's Collaborate on a",
        headingGold: 'Project.',
        intro:
          'Currently open for full-time roles in IT, Software Engineering, or Data/AI, as well as freelance project collaborations. Willing to relocate anywhere in Indonesia.',
        copyEmail: 'Copy Email',
        emailCopied: 'Email Copied!',
        sendEmail: 'Send Email',
        profilesLabel: 'Direct & Portfolio Profiles',
        footerText: 'Built with React, Three.js & Framer Motion.',
      },
      pwa: {
        offline: 'Offline Mode Active — Content loaded from PWA cache',
        installTitle: 'Install Portfolio App',
        installDesc: 'Quick access & offline support right from your home screen.',
        installBtn: 'Install PWA',
        laterBtn: 'Later',
      },
    };
  }

  return {
    nav: {
      about: 'Tentang',
      projects: 'Proyek',
      services: 'Layanan',
      contact: 'Kontak',
      cta: 'Hubungi Saya',
      liteTooltip: 'Aktifkan mode 3D Interaktif',
      webglTooltip: 'Beralih ke Mode Ringan untuk perangkat low-end',
    },
    hero: {
      badge: 'Terbuka untuk Peluang IT & Software Engineering',
      titlePart1: 'Membangun',
      titleGold: 'Sistem IT Andal',
      titlePart2: '& Produk',
      titleChrome: 'Digital Modern.',
      subheadline:
        'Lulusan S1 Informatika Telkom University (2026) yang fokus di pengembangan web, pengelolaan server Linux 24/7, database, dan proyek AI/Computer Vision.',
      ctaPrimary: 'Lihat Proyek Pilihan',
      ctaSecondary: 'Hubungi Saya',
      metaCert: 'Publikasi IEEE & Scopus · Azure AI-900',
      scrollCue: 'Gerakkan kursor · Scroll',
      highlights: [
        { value: '9+', label: 'Sistem & Prototipe Selesai' },
        { value: '94.8%', label: 'mAP Computer Vision (IEEE)' },
        { value: '24/7', label: 'Server Linux AI Self-Hosted' },
        { value: 'Top 5', label: 'Finalis Intelecta Cup 2025' },
      ],
    },
    about: {
      eyebrow: '01 // Tentang Saya',
      headingPart1: 'Menyatukan',
      headingGold: 'Infrastruktur',
      headingPart2: ', Web & AI.',
      bio1Prefix: 'Halo, saya',
      bio1Mid: ', lulusan S1 Informatika dari',
      bio1Suffix:
        '. Sehari-hari saya banyak mengerjakan pengembangan web, urusan server dan infrastruktur IT, serta proyek berbasis AI dan data.',
      bio2: 'Beberapa hal yang sudah saya kerjakan mulai dari menjalankan server Linux 24/7 untuk otomasi operasional, magang mengelola database batubara di Kementerian ESDM (PSDMBP Bandung), sampai menerbitkan riset Computer Vision (YOLOv8) di IEEE & Scopus. Buat saya, sistem yang bagus itu simpel: jalan stabil dan benar-benar membantu pekerjaan.',
      eduLabel: 'Pendidikan · 2022 – 2026',
      eduDegree: 'S1 Informatika (Fresh Graduate)',
      eduInstitution: 'Telkom University · IPK 3.07 / 4.00',
      credTitle: 'Sertifikasi, Publikasi & Pencapaian',
      credentials: [
        {
          title: 'IEEE Xplore & Scopus (ICERA 2026)',
          detail: 'Penulis & Presenter — Deteksi Kematangan Pisang Edge Computer Vision (YOLOv8)',
        },
        {
          title: 'Microsoft Azure AI Fundamentals (AI-900)',
          detail: 'Sertifikasi Dasar Cloud AI, Machine Learning & Computer Vision',
        },
        {
          title: 'Alibaba Cloud Academy — Generative AI Series',
          detail: 'Retrieval-Augmented Generation (RAG) & Autonomous AI Agents',
        },
        {
          title: 'Kementerian ESDM (PSDMBP Bandung)',
          detail: 'Magang Data Scientist — Administrasi Database Relasional Batubara Nasional',
        },
        {
          title: 'Hackathon & Kompetisi',
          detail: 'Top 5 Finalis Intelecta Cup 2025 · Top 15 Tim Hacksphere President University 2025',
        },
        {
          title: 'English Proficiency Test (EPrT 473)',
          detail: 'Language Center Telkom University',
        },
      ],
    },
    projects: {
      eyebrow: '02 // Karya Pilihan',
      headingPart1: 'Galeri',
      headingGold: 'Proyek Pilihan',
      intro:
        'Klik kartu mana pun untuk membuka studi kasus lengkap berisi peran, tahun, teknologi, tantangan, solusi, hasil, dokumentasi foto, dan tautan demo.',
      allLabel: 'Semua',
      viewCaseStudy: 'Lihat Studi Kasus',
      modal: {
        caseStudy: 'STUDI KASUS',
        visualDocs: 'Galeri Visual & Dokumentasi',
        role: 'Peran',
        year: 'Tahun',
        client: 'Klien / Lingkup',
        stack: 'Teknologi',
        challenge: 'Tantangan',
        solution: 'Solusi',
        results: 'Hasil & Dampak Utama',
      },
    },
    services: {
      eyebrow: '03 // Layanan & Keahlian',
      headingPart1: 'Bidang yang',
      headingGold: 'Bisa Saya Tangani',
      intro:
        'Beberapa bidang teknis yang biasa saya tangani, mulai dari infrastruktur IT, pembuatan web, otomasi AI, sampai pengelolaan database.',
    },
    contact: {
      eyebrow: '04 // Kontak',
      headingPart1: 'Mari Berkolaborasi dalam',
      headingGold: 'Proyek Anda.',
      intro:
        'Saat ini saya terbuka untuk posisi full-time di bidang IT, Software Engineering, maupun Data/AI, serta kolaborasi proyek lepas. Siap ditempatkan di seluruh wilayah Indonesia.',
      copyEmail: 'Salin Email',
      emailCopied: 'Email Tersalin!',
      sendEmail: 'Kirim Email',
      profilesLabel: 'Profil Langsung & Portofolio',
      footerText: 'Dibuat dengan React, Three.js & Framer Motion.',
    },
    pwa: {
      offline: 'Mode Offline Aktif — Konten dimuat dari cache PWA',
      installTitle: 'Install Aplikasi Portofolio',
      installDesc: 'Akses cepat & offline langsung dari layar utama HP.',
      installBtn: 'Install PWA',
      laterBtn: 'Nanti',
    },
  };
}

export function getServices(lang: Language): ServiceItem[] {
  if (lang === 'en') {
    return [
      {
        number: '01',
        title: 'IT Infrastructure & Server Automation',
        description:
          'Setting up and operating 24/7 self-hosted Linux servers, multi-channel webhook/API automation, scheduled cloud backups, and network security maintenance.',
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
          'Building company profiles, operational dashboards, and interactive web applications using React, Next.js, TypeScript, and Laravel.',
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
          'Developing real-time computer vision models (YOLOv8, OpenCV), AI chatbots/voice interfaces, and practical AI agents for daily business operations.',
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
          'Designing clean relational database schemas for large datasets alongside user-centered (UCD) enterprise dashboard prototypes in Figma.',
        capabilities: [
          'MariaDB & MySQL Schema Design',
          'Data Validation & Audit Pipelines',
          'Enterprise Logistics Dashboard UI/UX',
          'User-Centered Design (UCD) Prototyping',
        ],
        icon: 'database',
      },
    ];
  }

  return [
    {
      number: '01',
      title: 'IT Infrastructure & Server Automation',
      description:
        'Membangun dan mengoperasikan server Linux self-hosted 24/7, otomasi layanan multi-channel via webhook/API, backup terjadwal ke cloud, serta pemeliharaan jaringan & keamanan sistem.',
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
        'Pengembangan website perusahaan, dashboard operasional, dan aplikasi web interaktif berbasis React, Next.js, TypeScript, dan Laravel yang cepat dan responsif.',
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
}

export function getProjects(lang: Language): ProjectItem[] {
  const isEn = lang === 'en';

  return [
    {
      id: 'hamda-propertindo',
      number: '01',
      title: 'Hamda Propertindo Lestari',
      subtitle: isEn
        ? 'Corporate Property Website & Live KPR Investment Simulator'
        : 'Website Perusahaan Properti & Simulator Cicilan KPR Live',
      category: 'Web',
      role: 'Full-Stack Web Developer',
      year: '2026',
      client: 'PT Hamda Propertindo Lestari',
      stack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
      summary: isEn
        ? 'Full company-profile website for a property & construction firm featuring an interactive project gallery, live mortgage (KPR) & investment yield simulator, and direct WhatsApp lead integration.'
        : 'Website profil perusahaan properti & konstruksi dengan galeri proyek interaktif, simulator cicilan KPR & yield investasi real-time, serta integrasi WhatsApp lead-generation.',
      challenge: isEn
        ? 'The client needed a credible digital presence to showcase construction projects while helping prospective buyers calculate mortgage installments directly on the site.'
        : 'Klien membutuhkan platform digital yang kredibel untuk menampilkan portofolio konstruksi sekaligus membantu calon pembeli menghitung estimasi cicilan KPR secara mandiri.',
      solution: isEn
        ? 'Built a fast, responsive web app with interactive project cards, a real-time browser-side KPR & ROI simulator, and direct WhatsApp inquiry buttons.'
        : 'Membangun web app responsif berkecepatan tinggi dengan kartu proyek interaktif, kalkulator simulasi KPR & ROI secara langsung di browser, serta tombol CTA WhatsApp terstruktur.',
      results: isEn
        ? [
            'Showcased 10+ property projects and 45+ institutional clients & partners clearly.',
            'Real-time KPR & investment yield simulator running smoothly on desktop and mobile.',
            'Direct lead acquisition flow connected to the marketing team via WhatsApp.',
          ]
        : [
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
          caption: isEn
            ? 'PT Hamda Propertindo Lestari — Corporate Website & KPR Simulator'
            : 'Tampilan Website & Simulator KPR PT Hamda Propertindo Lestari',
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
      subtitle: isEn
        ? '24/7 Self-Hosted Linux Automation & Multi-Channel Ops'
        : 'Server Linux Self-Hosted 24/7 & Otomasi Multi-Channel',
      category: 'IT & Infra',
      role: 'IT Infrastructure & AI Automation Engineer',
      year: '2026',
      client: 'Hamda Kost Baleendah',
      stack: ['Linux Server', 'Python', 'REST API', 'Webhooks', 'Google Drive API', 'AI Agent'],
      summary: isEn
        ? 'Deployed and operate a 24/7 self-hosted Linux mini PC server automating multi-channel customer replies, scheduled operational reports, and off-site Google Drive backups.'
        : 'Implementasi dan operasional server Linux mini PC self-hosted 24/7 untuk otomasi respons pelanggan lintas kanal, laporan operasional terjadwal, dan backup off-site otomatis.',
      challenge: isEn
        ? 'Daily operations faced repetitive inquiries across WhatsApp, Instagram, and TikTok while needing reliable reporting and backups without costly SaaS subscriptions.'
        : 'Operasional harian menerima pertanyaan berulang dari WhatsApp, Instagram, dan TikTok sekaligus membutuhkan pencatatan serta pencadangan data konsisten tanpa biaya SaaS mahal.',
      solution: isEn
        ? 'Configured a continuously running Linux server with service monitoring, integrated an AI Agent via webhooks & REST APIs, and scheduled automated Google Drive backups.'
        : 'Mengonfigurasi server Linux lokal yang berjalan kontinu dengan service monitoring, mengintegrasikan AI Agent via webhook & REST API, serta menjadwalkan backup otomatis ke Google Drive.',
      results: isEn
        ? [
            'Stable 24/7 self-hosted Linux server operation with continuous service monitoring.',
            'Automated multi-channel replies (WhatsApp, Instagram, TikTok) reducing manual workload.',
            'Automated daily operational reports and off-site Google Drive backups.',
          ]
        : [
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
      subtitle: isEn
        ? 'Real-Time Edge YOLOv8 Detection — Published in IEEE & Scopus'
        : 'Deteksi YOLOv8 Real-Time Edge — Terbit di IEEE & Scopus',
      category: 'AI & Data',
      role: 'AI / Computer Vision Researcher',
      year: '2025 – 2026',
      client: 'Telkom University · IEEE ICERA 2026',
      stack: ['Python', 'YOLOv8n / YOLOv8s', 'OpenCV', 'Roboflow', 'Kaggle'],
      summary: isEn
        ? 'Real-time banana ripeness detection system using YOLOv8 trained on a custom field-collected dataset with edge-ready inference speed.'
        : 'Sistem deteksi tingkat kematangan buah pisang secara real-time menggunakan YOLOv8 dengan dataset lapangan kustom dan kecepatan inferensi siap perangkat edge.',
      challenge: isEn
        ? 'Manual ripeness grading is subjective and slow; a lightweight model was needed to stay accurate under real-world lighting for live camera scenarios.'
        : 'Klasifikasi kematangan buah secara manual rentan subjektivitas dan lambat; dibutuhkan model ringan yang tetap akurat di kondisi pencahayaan nyata untuk kamera langsung.',
      solution: isEn
        ? 'Collected and annotated 519 field RGB images in Roboflow, then trained and benchmarked YOLOv8 Nano and Small models on Kaggle for live camera deployment.'
        : 'Mengumpulkan dan menganotasi 519 citra RGB lapangan di Roboflow, lalu melatih serta membandingkan arsitektur YOLOv8 Nano dan Small di Kaggle hingga siap untuk live camera inference.',
      results: isEn
        ? [
            'Achieved 94.8% mAP detection accuracy on model evaluation.',
            '~6–7 ms inference latency, suitable for real-time edge & live camera deployment.',
            'Published and presented in IEEE Xplore & Scopus (ICERA 2026).',
          ]
        : [
            'Mencapai akurasi deteksi 94.8% mAP pada evaluasi model.',
            'Kecepatan inferensi ~6–7 ms, optimal untuk deployment edge & kamera real-time.',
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
          caption: isEn
            ? 'Real-Time Banana Ripeness Detection Visualization using YOLOv8'
            : 'Visualisasi Deteksi Kematangan Pisang Real-Time dengan YOLOv8',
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
      subtitle: isEn
        ? 'AI Voice Command, Chatbot & Gamified Wellness Web App'
        : 'Aplikasi Web Kesehatan Mental dengan AI Voice & Chatbot',
      category: 'AI & Data',
      role: 'Full-Stack & AI Developer',
      year: '2025',
      client: 'Intelecta Cup 2025',
      stack: ['Web App', 'AI Voice Command', 'AI Chatbot', 'Machine Learning', 'Gamification'],
      summary: isEn
        ? 'Adaptive web-based mental health platform combining AI Voice Command, AI Chatbot, Mood Tracker, Interactive Journaling, and access to professional psychologists.'
        : 'Platform kesehatan mental adaptif berbasis web yang menggabungkan AI Voice Command, AI Chatbot, Mood Tracker, Interactive Journaling, dan akses ke psikolog profesional.',
      challenge: isEn
        ? 'Young users often hesitate to seek formal counseling and need an approachable, responsive daily reflection companion.'
        : 'Pengguna muda sering enggan mengakses konseling formal dan membutuhkan pendamping refleksi harian yang terasa aman, responsif, dan personal.',
      solution: isEn
        ? 'Designed an adaptive web interface with AI voice input, empathetic chatbot, mood tracking, gamified journaling, and professional psychologist access.'
        : 'Merancang antarmuka web adaptif dengan input suara AI, chatbot empatik, pelacak suasana hati, jurnal interaktif bergamifikasi, serta akses konsultasi profesional.',
      results: isEn
        ? [
            'Awarded Top 5 Finalist at Intelecta Cup 2025.',
            'Deployed publicly on a live production domain.',
            'Integrated AI Voice Command & AI Chatbot into one cohesive wellness experience.',
          ]
        : [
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
          caption: isEn
            ? 'FixYou — Home & Adaptive Wellness Dashboard'
            : 'FixYou — Beranda & Adaptive Wellness Dashboard',
          aspect: 'portrait',
        },
        {
          src: '/projects/fixyou-2.webp',
          caption: isEn
            ? 'FixYou — AI Chatbot & Interactive Journaling'
            : 'FixYou — AI Chatbot & Interactive Journaling',
          aspect: 'portrait',
        },
        {
          src: '/projects/fixyou-3.webp',
          caption: isEn
            ? 'FixYou — Mood Tracker & Psychologist Consultation'
            : 'FixYou — Mood Tracker & Konsultasi Psikolog',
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
      subtitle: isEn
        ? 'Relational Database Administration at PSDMBP Bandung'
        : 'Administrasi Database Relasional di PSDMBP Bandung',
      category: 'IT & Infra',
      role: 'Data Scientist Intern',
      year: '2025',
      client: 'Ministry of ESDM (PSDMBP Bandung)',
      stack: ['MariaDB', 'MySQL', 'phpMyAdmin', 'Relational Schema', 'Data Validation'],
      summary: isEn
        ? 'Managed, validated, and administered the 2016 National Coal Database at the Center for Mineral, Coal and Geothermal Resources (PSDMBP), Ministry of ESDM Bandung.'
        : 'Pengelolaan, validasi, dan administrasi Database Batubara Nasional 2016 pada Pusat Sumber Daya Mineral, Batubara dan Panas Bumi (PSDMBP) Kementerian ESDM Bandung.',
      challenge: isEn
        ? 'Geological and coal resource datasets span multiple interdependent tables (area, block, seam, lab test results, coal rank, resources) requiring strict data integrity.'
        : 'Data geologi dan sumber daya batubara mencakup banyak tabel saling terelasi (area, blok, seam, hasil uji laboratorium, peringkat batubara, sumber daya) yang menuntut integritas tinggi.',
      solution: isEn
        ? 'Mapped table relationships, cleaned and validated records in MariaDB/MySQL via phpMyAdmin, and delivered structured periodic progress reports.'
        : 'Melakukan pemetaan relasi, pembersihan dan validasi entri data pada MariaDB/MySQL via phpMyAdmin, serta menyusun laporan progres berkala untuk tim instansi.',
      results: isEn
        ? [
            'Maintained relational schema consistency across geological entities and lab test records.',
            'Streamlined internal data verification through structured progress reporting.',
            'Supported clean data foundations for national mineral resource reporting.',
          ]
        : [
            'Menjaga konsistensi skema relasional untuk seluruh entitas geologi dan hasil uji lab batubara.',
            'Mempercepat proses verifikasi data internal melalui dokumentasi progres yang terstruktur.',
            'Memberikan fondasi data yang bersih untuk pelaporan sumber daya mineral nasional.',
          ],
      links: [
        {
          label: isEn ? 'Project Documentation' : 'Dokumentasi Proyek',
          url: 'https://docs.google.com/document/d/16KlNi-4w3nzcge7N6QN9OPNrSY7NwVpIg6DL9O_v0vI/edit?usp=sharing',
        },
      ],
      coverImage: '/projects/esdm-intern.webp',
      coverStyle: 'split-doc',
      coverPosition: 'top',
      gallery: [
        {
          src: '/projects/esdm-intern.webp',
          caption: isEn
            ? 'Data Scientist Internship Documentation at PSDMBP Bandung — Ministry of ESDM'
            : 'Dokumentasi Magang Data Scientist di PSDMBP Bandung — Kementerian ESDM',
          aspect: 'portrait',
        },
        {
          src: '/projects/esdm-db.webp',
          caption: isEn
            ? 'National Coal Relational Database Administration (MariaDB / phpMyAdmin)'
            : 'Administrasi & Skema Relasional Database Batubara Nasional (MariaDB / phpMyAdmin)',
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
      subtitle: isEn
        ? 'KTP OCR Fraud Mitigation, E-Porter & Trip Planner'
        : 'Mitigasi Fraud OCR KTP, E-Porter & Trip Planner',
      category: 'UI/UX',
      role: 'UI/UX & ML Developer',
      year: '2025',
      client: 'Hacksphere President University 2025',
      stack: ['Machine Learning', 'OCR (KTP Scan)', 'UCD', 'Web Prototype'],
      summary: isEn
        ? 'User-Centered Design (UCD) redesign of Access by KAI integrating Machine Learning (KTP OCR scan) to mitigate identity fraud, plus E-Porter and Trip Planner features.'
        : 'Redesign aplikasi Access by KAI berbasis User-Centered Design (UCD) dengan integrasi Machine Learning (OCR Scan KTP) untuk mitigasi penyalahgunaan identitas serta fitur E-Porter & Trip Planner.',
      challenge: isEn
        ? 'Strengthening passenger identity verification to reduce fraud while simplifying how travelers book station add-on services.'
        : 'Diperlukan peningkatan keamanan verifikasi penumpang untuk menekan risiko fraud sekaligus menyederhanakan alur pemesanan layanan tambahan di stasiun.',
      solution: isEn
        ? 'Applied UCD research to redesign the booking flow, added automated KTP OCR verification, and unified E-Porter and Trip Planner modules.'
        : 'Menerapkan riset UCD untuk merancang ulang alur pemesanan, menambahkan verifikasi otomatis berbasis OCR KTP, serta menghadirkan modul E-Porter dan Trip Planner terintegrasi.',
      results: isEn
        ? [
            'Selected as Top 15 Team at Hacksphere Hackathon, President University (2025).',
            'Delivered a user-friendly ML KTP OCR fraud mitigation concept.',
            'Unified trip planning and porter booking into one seamless mobile flow.',
          ]
        : [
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
          caption: isEn
            ? 'Access by KAI Redesign — Home & Trip Planner'
            : 'Access by KAI Redesign — Beranda & Trip Planner',
          aspect: 'portrait',
        },
        {
          src: '/projects/kai-2.webp',
          caption: isEn
            ? 'Access by KAI — ML KTP OCR Identity Verification'
            : 'Access by KAI — Verifikasi Identitas ML OCR KTP',
          aspect: 'portrait',
        },
        {
          src: '/projects/kai-3.webp',
          caption: isEn
            ? 'Access by KAI — E-Porter & Station Services'
            : 'Access by KAI — Fitur E-Porter & Layanan Stasiun',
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
      subtitle: isEn
        ? 'CPO Commodity Logistics & Supply Chain Ledger Dashboard'
        : 'Dashboard Logistik Komoditas CPO & Buku Besar Rantai Pasok',
      category: 'UI/UX',
      role: 'Product & UI/UX Designer',
      year: '2025',
      client: 'PT Jatim Propertindo Jaya',
      stack: ['Figma', 'Supply Chain UI', 'Digital Ledger', 'Data Analytics'],
      summary: isEn
        ? 'Corporate management dashboard prototype automating Crude Palm Oil (CPO) & derivative commodity tracking (PKS/Curah contracts, document & payment status, inbound/outbound digital ledger).'
        : 'Prototipe sistem manajemen korporasi untuk mengotomasi pelacakan komoditas Crude Palm Oil (CPO) & turunannya (kontrak PKS/Curah, status dokumen & pembayaran, buku besar inbound/outbound).',
      challenge: isEn
        ? 'Tracking CPO commodity distribution across scattered spreadsheets made auditing contract documents, payments, and inbound/outbound flows difficult.'
        : 'Pencatatan distribusi komoditas CPO lintas kontrak sering tersebar di banyak lembar kerja sehingga menyulitkan pemantauan transparansi dokumen, pembayaran, dan arus keluar-masuk barang.',
      solution: isEn
        ? 'Designed a centralized Figma logistics dashboard with digital ledger tables, contract & payment status indicators, and auditable supply-chain visibility.'
        : 'Merancang dashboard logistik terpusat di Figma dengan struktur tabel ledger digital, indikator status kontrak & pembayaran, serta visibilitas rantai pasok yang mudah diaudit.',
      results: isEn
        ? [
            'Consolidated PKS/Curah contract monitoring and transaction status into a single screen.',
            'Improved inbound/outbound commodity transparency for management decisions.',
            'Delivered as a standardized UI component blueprint ready for engineering handoff.',
          ]
        : [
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
          caption: isEn
            ? 'CPO Commodity Logistics & Digital Ledger Dashboard — PT Jatim Propertindo Jaya'
            : 'Dashboard Logistik Komoditas CPO & Digital Ledger PT Jatim Propertindo Jaya',
          aspect: 'landscape',
        },
        {
          src: '/projects/jatim-cpo-1.webp',
          caption: isEn
            ? 'PKS/Curah Contract Summary & Transaction Document Status'
            : 'Ringkasan Kontrak PKS/Curah & Status Dokumen Transaksi',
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
      subtitle: isEn
        ? 'Modern Recruitment Agency Company Profile & Lead Flow'
        : 'Website Company Profile Agensi Rekrutmen & Alur Prospek',
      category: 'Web',
      role: 'Web Developer & UI/UX Designer',
      year: '2025',
      client: 'Vins Consultant Indonesia',
      stack: ['Responsive Web', 'UI/UX Design', 'WhatsApp Integration', 'SEO Structure'],
      summary: isEn
        ? 'Modern, structured company profile website for a household & caregiver recruitment agency in Indonesia designed to build trust and streamline prospective client inquiries.'
        : 'Website profil perusahaan yang modern dan terstruktur bagi agensi penyalur tenaga kerja rumah tangga & caregiver di Indonesia untuk mengoptimalkan kepercayaan dan konversi calon klien.',
      challenge: isEn
        ? 'Prospective families needed clear, transparent service information accessible from mobile before reaching out to consultants.'
        : 'Calon klien membutuhkan informasi layanan yang jelas, transparan, dan mudah diakses dari ponsel sebelum menghubungi konsultan.',
      solution: isEn
        ? 'Built a clean information architecture with mobile-first responsive layouts and direct WhatsApp consultation flows.'
        : 'Membangun arsitektur informasi yang bersih, tata letak responsif mobile-first, dan alur komunikasi langsung menuju WhatsApp konsultan.',
      results: isEn
        ? [
            'Clarified service catalog and hiring procedures for prospective families.',
            'Shortened client onboarding steps via direct WhatsApp integration.',
            'Fully responsive experience across desktop and mobile devices.',
          ]
        : [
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
          caption: isEn
            ? 'Vins Consultant Indonesia — Company Profile Website'
            : 'Tampilan Website Company Profile Vins Consultant Indonesia',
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
      subtitle: isEn
        ? 'High-Fidelity Digital Lending & Cloud Reading Prototype'
        : 'Prototipe Perpustakaan Digital & Cloud Reading High-Fidelity',
      category: 'UI/UX',
      role: 'UI/UX Designer',
      year: '2025',
      client: 'Commissioned Product Prototype',
      stack: ['Figma', 'Design System', 'Web & Mobile UI', 'Cloud Repository UX'],
      summary: isEn
        ? 'High-fidelity digital library prototype modernizing book catalog management, digital borrowing, search discovery, and cross-device reading.'
        : 'Prototipe perpustakaan digital high-fidelity yang memodernisasi manajemen koleksi buku, peminjaman digital, pencarian katalog, serta pengalaman membaca lintas web dan mobile.',
      challenge: isEn
        ? 'Conventional library platforms often suffer from dated interfaces that slow down book discovery and digital lending.'
        : 'Sistem perpustakaan konvensional sering memiliki antarmuka usang yang menghambat penemuan koleksi buku dan proses peminjaman cepat.',
      solution: isEn
        ? 'Designed a clean, readable interface with intuitive catalog filtering, streamlined borrowing, and consistent web/mobile components.'
        : 'Merancang antarmuka modern dengan hierarki tipografi yang nyaman dibaca, fitur filter & discovery katalog yang intuitif, serta konsistensi desain untuk web dan mobile.',
      results: isEn
        ? [
            'Delivered an interactive high-fidelity prototype ready for user testing.',
            'Reduced digital book discovery and borrowing to just a few clicks.',
            'Built with reusable UI components for future feature expansion.',
          ]
        : [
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
          caption: isEn
            ? 'Readify — Web & Mobile Digital Library Prototype'
            : 'Readify — Prototipe Perpustakaan Digital Web & Mobile',
          aspect: 'landscape',
        },
      ],
      accent: '#6366F1',
      badge: 'UI/UX Prototype',
    },
  ];
}
