export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusTitle: string;
  focusPoints: string[];
  pastelBg: string;
  image?: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconName: 'lightbulb' | 'layers' | 'cpu' | 'leaf' | 'shield' | 'handshake';
}

export interface WorkflowStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  pastelBg: string;
}

export interface PortfolioCategoryItem {
  id: string;
  category: string;
  indonesianTitle: string;
  summary: string;
  scope: string;
  pastelBg: string;
  image?: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_nuswantara_fields_1796554154740.jpg',
  aboutNursery: '/src/assets/images/about_greenhouse_nursery_1796554153737.jpg',
  smartFarming: '/src/assets/images/service_smart_farming_1796554153991.jpg',
  landscaping: '/src/assets/images/service_landscaping_estate_1796554155124.jpg',
  portfolioHarvest: '/src/assets/images/portfolio_highland_harvest_1796554155700.jpg',
  commitmentAerial: '/src/assets/images/commitment_aerial_terrace_1796554154833.jpg',
};

export const MARQUEE_ITEMS = [
  'Akar Kreasi Nuswantara · Growing Innovation, Cultivating Future',
  'Solusi Pertanian Terintegrasi · Wonosobo, Jawa Tengah',
  'Pembibitan · Smart Greenhouse · Smart Farming · Lanskap & Pengelolaan Lahan',
];

export const MISSIONS: string[] = [
  'Mengembangkan solusi pertanian melalui inovasi dan pemanfaatan teknologi.',
  'Meningkatkan efisiensi dan produktivitas melalui sistem pertanian modern.',
  'Menghadirkan layanan pertanian yang berkualitas dan berorientasi pada kebutuhan pelanggan.',
  'Mendorong praktik pertanian yang memperhatikan keberlanjutan lingkungan.',
  'Membangun kemitraan strategis dengan petani, perusahaan, institusi, dan masyarakat.',
  'Berkontribusi terhadap perkembangan dan kemajuan sektor agrikultur Indonesia.',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'nursery',
    number: '01',
    title: 'Nursery & Plant Propagation',
    subtitle: 'Pembibitan dan Persemaian Tanaman',
    description:
      'Kami menyediakan layanan pembibitan dan persemaian tanaman dengan memperhatikan kualitas pertumbuhan, pemilihan media tanam, serta kebutuhan budidaya.',
    focusTitle: 'Fokus layanan',
    focusPoints: [
      'Pengembangan fasilitas pembibitan.',
      'Persemaian berbagai jenis tanaman.',
      'Pengelolaan bibit dan media tanam.',
      'Dukungan kebutuhan tanaman untuk proyek pertanian dan lanskap.',
    ],
    pastelBg: 'bg-sky-card',
    image: IMAGES.aboutNursery,
  },
  {
    id: 'greenhouse',
    number: '02',
    title: 'Smart Greenhouse',
    subtitle: 'Pengembangan Greenhouse Modern',
    description:
      'Kami mendukung pengembangan fasilitas greenhouse sebagai solusi budidaya yang lebih terkontrol, efisien, dan adaptif terhadap kebutuhan tanaman.',
    focusTitle: 'Fokus layanan',
    focusPoints: [
      'Perencanaan fasilitas greenhouse.',
      'Pengembangan sistem budidaya.',
      'Pengelolaan lingkungan tumbuh tanaman.',
      'Integrasi teknologi pendukung greenhouse.',
    ],
    pastelBg: 'bg-peach-card',
    image: IMAGES.portfolioHarvest,
  },
  {
    id: 'smart-farming',
    number: '03',
    title: 'Smart Farming',
    subtitle: 'Transformasi Pertanian Berbasis Teknologi',
    description:
      'Kami mendorong penerapan teknologi dalam kegiatan pertanian untuk membantu meningkatkan efisiensi operasional dan mendukung pengelolaan tanaman.',
    focusTitle: 'Fokus layanan',
    focusPoints: [
      'Sistem irigasi otomatis.',
      'Teknologi pemantauan tanaman.',
      'Otomatisasi penyiraman dan pemupukan.',
      'Integrasi sensor dan teknologi pertanian.',
      'Pengembangan sistem pertanian modern.',
    ],
    pastelBg: 'bg-sage-card',
    image: IMAGES.smartFarming,
  },
  {
    id: 'landscaping',
    number: '04',
    title: 'Landscaping',
    subtitle: 'Pengembangan dan Penataan Ruang Hijau',
    description:
      'Kami menghadirkan solusi pengembangan lanskap yang menggabungkan nilai estetika, fungsi ruang, dan keberlanjutan lingkungan.',
    focusTitle: 'Fokus layanan',
    focusPoints: [
      'Perencanaan lanskap.',
      'Penataan area hijau.',
      'Pengembangan taman dan ruang terbuka.',
      'Pemilihan dan penataan vegetasi.',
      'Pengelolaan area lanskap.',
    ],
    pastelBg: 'bg-pure-white',
    image: IMAGES.landscaping,
  },
  {
    id: 'land-management',
    number: '05',
    title: 'Agricultural Land Management',
    subtitle: 'Pengelolaan dan Pengembangan Lahan Pertanian',
    description:
      'Kami mendukung kebutuhan pengelolaan lahan untuk menciptakan area budidaya yang lebih terencana dan siap digunakan.',
    focusTitle: 'Fokus layanan',
    focusPoints: [
      'Persiapan lahan pertanian.',
      'Pengelolaan area budidaya.',
      'Penataan lahan.',
      'Dukungan kebutuhan pengembangan proyek pertanian.',
    ],
    pastelBg: 'bg-ash-gray',
    image: IMAGES.commitmentAerial,
  },
  {
    id: 'equipment-rental',
    number: '06',
    title: 'Agricultural Equipment Rental',
    subtitle: 'Persewaan Alat Pertanian',
    description:
      'Kami mendukung kebutuhan operasional pertanian melalui penyediaan layanan persewaan peralatan yang disesuaikan dengan kebutuhan pekerjaan.',
    focusTitle: 'Fokus layanan',
    focusPoints: [
      'Penyewaan alat pertanian.',
      'Dukungan kebutuhan peralatan operasional.',
      'Solusi peralatan untuk pengembangan lahan.',
      'Dukungan kegiatan proyek pertanian.',
    ],
    pastelBg: 'bg-sky-card',
    image: IMAGES.hero,
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'innovation',
    title: 'Innovation Driven',
    description:
      'Kami mengedepankan inovasi sebagai landasan dalam mengembangkan solusi pertanian yang relevan dengan kebutuhan masa kini.',
    iconName: 'lightbulb',
  },
  {
    id: 'integrated',
    title: 'Integrated Solutions',
    description:
      'Kami menghadirkan beragam layanan yang dapat mendukung kebutuhan pengembangan pertanian secara lebih terintegrasi.',
    iconName: 'layers',
  },
  {
    id: 'technology',
    title: 'Technology Oriented',
    description:
      'Kami terbuka terhadap penerapan teknologi untuk mendukung efisiensi dan produktivitas kegiatan pertanian.',
    iconName: 'cpu',
  },
  {
    id: 'sustainable',
    title: 'Sustainable Approach',
    description:
      'Kami memperhatikan aspek keberlanjutan dalam pengembangan dan pengelolaan sumber daya pertanian.',
    iconName: 'leaf',
  },
  {
    id: 'professional',
    title: 'Professional Commitment',
    description:
      'Kami mengutamakan perencanaan, komunikasi, dan pelaksanaan pekerjaan secara terarah.',
    iconName: 'shield',
  },
  {
    id: 'collaborative',
    title: 'Collaborative Partnership',
    description:
      'Kami percaya bahwa kolaborasi merupakan kunci untuk menciptakan pertumbuhan dan dampak yang lebih luas.',
    iconName: 'handshake',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Consultation & Discussion',
    subtitle: 'Konsultasi dan Diskusi',
    description:
      'Kami memulai dengan memahami kebutuhan, tujuan, serta tantangan yang dihadapi oleh calon klien atau mitra.',
    pastelBg: 'bg-pure-white',
  },
  {
    number: '02',
    title: 'Planning & Analysis',
    subtitle: 'Perencanaan dan Analisis',
    description:
      'Kami melakukan analisis kebutuhan untuk menentukan pendekatan, konsep, serta solusi yang sesuai dengan kondisi proyek.',
    pastelBg: 'bg-sage-card',
  },
  {
    number: '03',
    title: 'Design & Development',
    subtitle: 'Perancangan dan Pengembangan',
    description:
      'Kami menyusun rancangan dan mempersiapkan kebutuhan teknis maupun operasional sebelum implementasi dilakukan.',
    pastelBg: 'bg-peach-card',
  },
  {
    number: '04',
    title: 'Implementation',
    subtitle: 'Pelaksanaan Proyek',
    description:
      'Kami melaksanakan pekerjaan berdasarkan perencanaan dan kesepakatan yang telah ditentukan bersama.',
    pastelBg: 'bg-sky-card',
  },
  {
    number: '05',
    title: 'Evaluation & Support',
    subtitle: 'Evaluasi dan Dukungan',
    description:
      'Kami melakukan evaluasi terhadap hasil pekerjaan serta memberikan dukungan sesuai ruang lingkup layanan yang disepakati.',
    pastelBg: 'bg-ash-gray',
  },
];

export const PORTFOLIO_ITEMS: PortfolioCategoryItem[] = [
  {
    id: 'greenhouse-dev',
    category: 'Greenhouse Development',
    indonesianTitle: 'Pengembangan Fasilitas Greenhouse',
    summary:
      'Perencanaan dan konstruksi ruang budidaya terkendali untuk mendukung kestabilan iklim mikro dan produktivitas tanaman sepanjang musim.',
    scope: 'Perencanaan Struktur · Sistem Budidaya · Kontrol Lingkungan',
    pastelBg: 'bg-sky-card',
    image: IMAGES.portfolioHarvest,
  },
  {
    id: 'nursery-prop',
    category: 'Plant Nursery & Propagation',
    indonesianTitle: 'Persemaian & Pembibitan Terstruktur',
    summary:
      'Pengembangan unit pembibitan dengan perhatian penuh pada media tanam, keseragaman tumbuh, serta kesiapan bibit untuk lahan produktif.',
    scope: 'Media Tanam · Persemaian · Suplai Proyek Pertanian',
    pastelBg: 'bg-peach-card',
    image: IMAGES.aboutNursery,
  },
  {
    id: 'smart-farming-impl',
    category: 'Smart Farming Implementation',
    indonesianTitle: 'Integrasi Irigasi & Pemantauan Cerdas',
    summary:
      'Penerapan otomasi penyiraman, pemupukan terukur, serta sensor pemantauan kondisi lahan untuk efisiensi operasional harian.',
    scope: 'Irigasi Otomatis · Sensor Lahan · Pemantauan Tanaman',
    pastelBg: 'bg-sage-card',
    image: IMAGES.smartFarming,
  },
  {
    id: 'land-dev',
    category: 'Agricultural Land Development',
    indonesianTitle: 'Penataan & Persiapan Lahan Produktif',
    summary:
      'Pengelolaan lahan terencana mulai dari pemetaan area, persiapan bedengan, hingga penataan zonasi budidaya siap tanam.',
    scope: 'Persiapan Lahan · Penataan Area · Dukungan Proyek',
    pastelBg: 'bg-ash-gray',
  },
  {
    id: 'landscape-dev',
    category: 'Landscape Development',
    indonesianTitle: 'Penataan Ruang Hijau Berkelanjutan',
    summary:
      'Perancangan dan pengelolaan lanskap taman serta area terbuka hijau dengan pemilihan vegetasi yang selaras dengan fungsi ruang.',
    scope: 'Perencanaan Lanskap · Pemilihan Vegetasi · Tata Taman',
    pastelBg: 'bg-pure-white',
    image: IMAGES.landscaping,
  },
  {
    id: 'equipment-support',
    category: 'Agricultural Equipment Support',
    indonesianTitle: 'Dukungan Peralatan Operasional Lapangan',
    summary:
      'Penyediaan akses persewaan alat pertanian yang tepat guna untuk mendukung kelancaran pengolahan lahan dan proyek agrikultur.',
    scope: 'Alat Pengolahan Lahan · Operasional Proyek · Dukungan Teknis',
    pastelBg: 'bg-peach-card',
  },
];
