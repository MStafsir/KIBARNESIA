// Real, locally bundled documentary photography from official Kibarnesia press & institutional archives
export const KIBARNESIA_MEDIA = {
  imigrasiStage: '/src/assets/images/kibarnesia_imigrasi_real.jpg',
  xlsmartWorkshop: '/src/assets/images/kibarnesia_xlsmart_real.jpg',
  xlsmartNellyStage: '/src/assets/images/kibarnesia_sindo_xlsmart_real.jpg',
  bsiMouSigning: '/src/assets/images/kibarnesia_bsi_mou_real.jpg',
  diginofestLeaders: '/src/assets/images/kibarnesia_diginofest_real.jpg',
  kibarAmbassador10: '/src/assets/images/kibarnesia_ambassador_real.jpg',
  sweEntrepreneurAlwa: '/src/assets/images/kibarnesia_swe_alwa_real.jpg',
};

export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  caption: string;
  locationDate: string;
  image: string;
  alt: string;
  source: string;
  caseSlug: string;
}

export const HERO_DOCUMENTARY_SLIDES: HeroSlide[] = [
  {
    id: 'slide-imigrasi',
    indexLabel: '01/04',
    kicker: 'IN-HOUSE LAYANAN PUBLIK',
    caption: 'Coach Alwa Rerizia memandu Pelatihan Public Speaking & Best Service di Kantor Imigrasi Kelas I TPI Pontianak',
    locationDate: 'Pontianak · 2025',
    image: KIBARNESIA_MEDIA.imigrasiStage,
    alt: 'Coach Alwa Rerizia mengenakan blazer merah marun membawakan pelatihan Best Service dan Public Speaking di Kantor Imigrasi Kelas I TPI Pontianak',
    source: 'Dokumentasi RRI Pontianak',
    caseSlug: 'imigrasi',
  },
  {
    id: 'slide-xlsmart',
    indexLabel: '02/04',
    kicker: 'CSR IMPACT · XLSMART',
    caption: 'Program Teman Pintar Indonesia bersama Wakil Wali Kota Pontianak, XLSMART, Alwa Rerizia & Nelly Kusnandar',
    locationDate: 'VidoHouse Pontianak · 3 & 10 Juni 2025',
    image: KIBARNESIA_MEDIA.xlsmartWorkshop,
    alt: 'Pelatihan UMKM Teman Pintar Indonesia bersama XLSMART, Wakil Wali Kota Pontianak Norhasanah Bahasan, Alwa Rerizia, dan Nelly Kusnandar',
    source: 'ANTARA News Kalimantan Barat',
    caseSlug: 'xlsmart',
  },
  {
    id: 'slide-ubsi',
    indexLabel: '03/04',
    kicker: 'SINERGI AKADEMIK · MoU',
    caption: 'Penandatanganan MoU Universitas BSI Kampus Pontianak & Kibarnesia oleh CEO Nelly Kusnandar & Ir. Eri Bayu Pratama',
    locationDate: 'Atrium Gaia Mall · 5 Juli 2024',
    image: KIBARNESIA_MEDIA.bsiMouSigning,
    alt: 'Penandatanganan MoU antara Universitas BSI Kampus Pontianak dan Kibarnesia bersama Coach Alwa Rerizia dan CEO Nelly Kusnandar',
    source: 'BSI News Pontianak',
    caseSlug: 'ubsi',
  },
  {
    id: 'slide-ambassador',
    indexLabel: '04/04',
    kicker: 'KOMUNITAS GENBERKIBAR',
    caption: 'First Meet Up Kibar Ambassador Batch 10 — Membina Generasi Muda Komunikasi & Kepemimpinan Kalimantan Barat',
    locationDate: 'Pontianak · 13 Juni 2026',
    image: KIBARNESIA_MEDIA.kibarAmbassador10,
    alt: 'Peserta terpilih Kibar Ambassador Batch 10 komunitas binaan GenBerkibar Kibarnesia di Pontianak',
    source: 'Jejaring Kalbar',
    caseSlug: 'genberkibar',
  },
];

export interface LeadershipProfile {
  id: string;
  roleKicker: string;
  name: string;
  realNameNote?: string;
  shortTitle: string;
  bio: string;
  highlights: string[];
  image: string;
  imagePosition: string;
  imageAlt: string;
  photoCredit: string;
}

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'alwa-rerizia',
    roleKicker: 'FOUNDER & PRINCIPAL COACH',
    name: 'Alwa Rerizia, S.Pd.',
    realNameNote: 'Heni Salwati · Pendiri sejak 2010',
    shortTitle: 'Founder Kibarnesia & Presiden IMA Chapter Pontianak',
    bio: 'Mendirikan cikal bakal Kibarnesia (sebelumnya Borneo Talent School) di Pontianak sejak 2010. Alumnus IKIP PGRI Pontianak & Universitas Tanjungpura ini aktif sebagai Professional Coach Branding Creation, Certified Digital Marketing, Konsultan UMKM ABDSI, serta narasumber kewirausahaan nasional.',
    highlights: [
      'Pendiri Kibarnesia Holding (est. 2010, Pontianak)',
      'Ketua / Presiden Indonesia Marketing Association (IMA) Chapter Pontianak',
      'Konsultan Pendamping UMKM ABDSI & Certified Digital Marketing',
    ],
    image: KIBARNESIA_MEDIA.imigrasiStage,
    imagePosition: 'object-[46%_18%]',
    imageAlt: 'Coach Alwa Rerizia, Founder Kibarnesia saat memandu pelatihan Service Excellence di Pontianak',
    photoCredit: 'Foto Lapangan · RRI Pontianak',
  },
  {
    id: 'nelly-kusnandar',
    roleKicker: 'CO-OWNER & CHIEF EXECUTIVE OFFICER',
    name: 'Nelly Kusnandar, S.Sos.',
    realNameNote: 'Coach Nelly · Bergabung 2022',
    shortTitle: 'CEO & Business / HR Consultant Kibarnesia',
    bio: 'Lahir di Kabupaten Bone, Sulawesi Selatan, dengan rekam jejak panjang di ekosistem korporasi multinasional sejak 2013. Pada 2022 memutuskan mendedikasikan keahliannya bersama Kibarnesia untuk memajukan komunikasi profesional, pengembangan SDM, kemitraan kampus-industri, dan pemberdayaan UMKM.',
    highlights: [
      'Pengalaman Ekosistem Korporasi Multinasional (2013—2022)',
      'Pengarah Ekspansi Kemitraan Korporasi & MoU Universitas BSI Pontianak',
      'Business Consultant, Soft Skill Trainer & Pembina GenBerkibar',
    ],
    image: KIBARNESIA_MEDIA.bsiMouSigning,
    imagePosition: 'object-[74%_22%]',
    imageAlt: 'Coach Nelly Kusnandar, CEO Kibarnesia saat menandatangani MoU Sinergi Akademik dan Industri',
    photoCredit: 'Foto Lapangan · BSI News',
  },
];

export interface TimelineMilestone {
  year: string;
  tag: string;
  title: string;
  detail: string;
}

export const HOLDING_TIMELINE: TimelineMilestone[] = [
  {
    year: '2010',
    tag: 'FONDASI',
    title: 'Berdiri di Pontianak sebagai Borneo Talent School',
    detail:
      'Coach Alwa Rerizia merintis kelas public speaking, kepribadian, dan pengembangan bakat komunikasi untuk pelajar, mahasiswa, serta profesional Kalimantan Barat.',
  },
  {
    year: '2021',
    tag: 'TRANSFORMASI DIGITAL',
    title: 'Sinergi IMA Chapter Pontianak & Ekosistem Kampus',
    detail:
      'Memperluas kurikulum ke strategi bisnis digital "low cost high impact", digital marketing, dan seminar kewirausahaan bersama BSI Entrepreneur Center.',
  },
  {
    year: '2022',
    tag: 'HOLDING EXPANSION',
    title: 'Coach Nelly Kusnandar Bergabung sebagai Co-Owner & CEO',
    detail:
      'Transformasi kelembagaan menuju Kibarnesia Holding Company dengan 4 pilar terintegrasi: KTC, SPS, Kibar Consulting, dan Kibar Academy.',
  },
  {
    year: '2023',
    tag: 'NASIONAL',
    title: 'Partisipasi BSI DiginoFest Jakarta & Layanan Multi-Segmen',
    detail:
      'Hadir di panggung nasional Jakarta membawa spektrum layanan penuh: Training Team & Capacity Building, Konsultan Bisnis, Digital Agency, EO, hingga Private Agency.',
  },
  {
    year: '2024',
    tag: 'KEMITRAAN STRATEGIS',
    title: 'Penandatanganan MoU Universitas BSI Pontianak (5 Juli 2024)',
    detail:
      'Kesepakatan resmi di Atrium Gaia Mall bersama Ir. Eri Bayu Pratama untuk program career mapping, campus recruitment, magang, dan sertifikasi industri.',
  },
  {
    year: '2025',
    tag: 'DAMPAK KORPORAT & B2G',
    title: 'XLSMART Teman Pintar, Imigrasi Pontianak & Kitabisa Teach4Hope',
    detail:
      'Mengeksekusi lokakarya "NgeBranding Bisnis Modal Ngonten" bagi >50 UMKM Pontianak bersama Wakil Wali Kota, serta pelatihan etika layanan publik Kantor Imigrasi.',
  },
  {
    year: '2026',
    tag: '16 TAHUN BERKARYA',
    title: 'Ratusan Ribu Alumni, Trainer BNSP & Kibar Ambassador Batch 10',
    detail:
      'Memasuki tahun ke-16 dengan ratusan ribu alumni lintas program, pengajar tersertifikasi BNSP, dan peluncuran Kibar Ambassador Batch 10 di bawah komunitas GenBerkibar.',
  },
];

export interface PillarItem {
  id: '01' | '02' | '03' | '04';
  slug: 'ktc' | 'sps' | 'consulting' | 'academy';
  shortName: string;
  fullName: string;
  subtitle: string;
  code: string;
  segment: string;
  title: string;
  desc: string;
  modules: string;
  format: string;
  deliverables: string[];
  estimatorDesc: string;
  baseRate: number;
}

export const PILLARS: PillarItem[] = [
  {
    id: '01',
    slug: 'ktc',
    shortName: 'Kibar Training Center',
    fullName: 'Kibar Training Center (KTC)',
    subtitle: 'In-House Corporate Training, Capacity Building & Service Excellence',
    code: '01 / KIBAR TRAINING CENTER',
    segment: 'B2B & B2G',
    title: 'Pelatihan SDM Korporasi, Capacity Building & Service Excellence',
    desc: 'Merancang dan mengeksekusi pelatihan internal terukur bagi perusahaan swasta, BUMN, dan instansi pelayanan publik seperti Kantor Imigrasi Kelas I TPI Pontianak. Kurikulum mengintegrasikan leadership, sales, marketing, serta etika komunikasi empatik petugas garda depan.',
    modules: 'Leadership, Sales & Marketing, Capacity Building, Service Excellence, Komunikasi Empatik',
    format: 'In-House Offline, Hybrid Workshop, & Coaching Eksekutif',
    deliverables: [
      'Training Needs Analysis (TNA) & kustomisasi studi kasus instansi',
      'Sesi praktik simulasi langsung dipandu trainer tersertifikasi BNSP',
      'Laporan evaluasi kompetensi peserta & e-sertifikat terverifikasi',
    ],
    estimatorDesc: 'In-House SDM, Capacity Building & Service',
    baseRate: 18000000,
  },
  {
    id: '02',
    slug: 'sps',
    shortName: 'Sekolah Public Speaking',
    fullName: 'Sekolah Public Speaking (SPS)',
    subtitle: 'Public Speaking, MC, Broadcasting & Personality Development',
    code: '02 / SEKOLAH PUBLIC SPEAKING',
    segment: 'Anak, Remaja, Profesional & Instansi',
    title: 'Penguasaan Panggung, MC, Broadcasting & Pengembangan Diri',
    desc: 'Program unggulan sejak era Borneo Talent School (2010) yang terbuka untuk anak-anak, remaja, mahasiswa, hingga eksekutif. Melahirkan ratusan ribu alumni serta komunitas pemuda binaan GenBerkibar & ajang Duta Public Speaking.',
    modules: 'Public Speaking, Master of Ceremony, Broadcasting, Personality Development, Personal Branding',
    format: 'Kelas Reguler, Privat Eksekutif, Bootcamp & Homeschooling',
    deliverables: [
      'Latihan olah vokal, artikulasi, bahasa tubuh, dan struktur presentasi',
      'Simulasi panggung & rekaman umpan balik personal dari Coach',
      'Akses ekosistem alumni & jejaring komunitas GenBerkibar',
    ],
    estimatorDesc: 'Public Speaking, MC & Personal Branding',
    baseRate: 12500000,
  },
  {
    id: '03',
    slug: 'consulting',
    shortName: 'Kibar Consulting',
    fullName: 'Kibar Consulting',
    subtitle: 'Konsultan Bisnis, Digital Agency, Branding & Pendampingan CSR/UMKM',
    code: '03 / KIBAR CONSULTING',
    segment: 'Korporasi, CSR & UMKM',
    title: 'Konsultasi Bisnis, Digital Marketing & Eksekusi Program CSR UMKM',
    desc: 'Pendampingan strategis pengembangan SDM, identitas merek, konten digital, dan event organizer korporat. Terbukti pada eksekusi program CSR XLSMART "Teman Pintar Indonesia" (NgeBranding Bisnis Modal Ngonten) bersama >50 UMKM Kalimantan Barat.',
    modules: 'Branding Creation, Content & Storytelling, Digital Agency, Desain & Eksekusi CSR UMKM',
    format: 'Retainer Konsultasi, Audit Strategi, Workshop CSR & Event Organizer',
    deliverables: [
      'Pemetaan brand positioning & strategi konten digital aplikatif',
      'Manajemen acara end-to-end (Event Organizer & peliputan media)',
      'Laporan dampak sosial & dokumentasi akuntabilitas CSR korporat',
    ],
    estimatorDesc: 'Branding, Digital Marketing & CSR UMKM',
    baseRate: 24000000,
  },
  {
    id: '04',
    slug: 'academy',
    shortName: 'Kibar Academy',
    fullName: 'Kibar Academy',
    subtitle: 'Sertifikasi Profesi BNSP, Vokasi, Career Mapping & Inkubasi Talenta',
    code: '04 / KIBAR ACADEMY',
    segment: 'Vokasi, Kampus & Sertifikasi',
    title: 'Sertifikasi Profesi BNSP, Pendidikan Vokasi & Inkubasi Talenta',
    desc: 'Menjembatani dunia akademik dan standar industri melalui MoU kampus (Universitas BSI, UNTAN), program beasiswa vokasi (Teach4Hope bersama Kitabisa), pelatihan pengajar tersertifikasi BNSP, serta inkubasi Kibar Ambassador.',
    modules: 'Skema Sertifikasi BNSP, Vokasi Siap Kerja, Career Mapping, Holistic Quotient Training',
    format: 'Program Vokasi Terstruktur, Uji Kompetensi, Magang & E-Sertifikat',
    deliverables: [
      'Kurikulum berbasis SKKNI bersama asesor & trainer bersertifikat BNSP',
      'Penerbitan e-sertifikat berkode unik yang dapat divalidasi HRD online',
      'Pendampingan kesiapan kerja, portofolio karier & campus recruitment',
    ],
    estimatorDesc: 'Sertifikasi BNSP, Vokasi & Kampus',
    baseRate: 15000000,
  },
];

export interface PartnerItem {
  id: string;
  slug: string;
  name: string;
  displayName: string;
  city: string;
  province: string;
  roleLabel: string;
  status: 'AKTIF' | 'DRAFT';
  desc: string;
  address: string;
  picNames: string;
  whatsapp: string;
  secondaryPhone?: string;
}

export const INITIAL_PARTNERS: PartnerItem[] = [
  {
    id: '01',
    slug: 'pontianak-hq',
    name: 'Kibarnesia Holding HQ',
    displayName: 'Kibarnesia Holding HQ — Pontianak',
    city: 'Pontianak, Kalimantan Barat',
    province: 'KALIMANTAN BARAT',
    roleLabel: 'Kantor Pusat',
    status: 'AKTIF',
    desc: 'Pusat kendali strategis 4 pilar bisnis Kibarnesia sejak 2010 (sebelumnya Borneo Talent School). Melayani kemitraan korporasi nasional, instansi pemerintah Kalimantan Barat, perguruan tinggi, serta pembinaan komunitas GenBerkibar.',
    address: 'Jl. Sejahtera 1 No. 21A, Bangka Belitung Darat, Kec. Pontianak Tenggara, Kota Pontianak, Kalbar 78124',
    picNames: 'Alwa Rerizia, S.Pd. & Nelly Kusnandar, S.Sos.',
    whatsapp: '+62 882-1013-1313',
    secondaryPhone: '+62 813-2665-6656',
  },
  {
    id: '02',
    slug: 'mitra-regional-02',
    name: 'Slot Mitra Regional #02',
    displayName: 'Mitra Wilayah #02 (Draft CMS)',
    city: 'Menunggu Data Resmi',
    province: 'REGIONAL 02',
    roleLabel: 'Siap aktivasi CMS',
    status: 'DRAFT',
    desc: 'Slot microsite /mitra/[slug] siap diaktivasi dari Dashboard Admin CMS untuk entitas mitra regional Kibarnesia lengkap dengan alamat, PIC, dan jalur Smart WhatsApp terpisah.',
    address: '[Menunggu konfirmasi alamat resmi mitra]',
    picNames: 'Fallback Holding HQ',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '03',
    slug: 'mitra-regional-03',
    name: 'Slot Mitra Regional #03',
    displayName: 'Mitra Wilayah #03 (Draft CMS)',
    city: 'Menunggu Data Resmi',
    province: 'REGIONAL 03',
    roleLabel: 'Siap aktivasi CMS',
    status: 'DRAFT',
    desc: 'Slot microsite /mitra/[slug] siap diaktivasi dari Dashboard Admin CMS untuk entitas mitra regional Kibarnesia lengkap dengan alamat, PIC, dan jalur Smart WhatsApp terpisah.',
    address: '[Menunggu konfirmasi alamat resmi mitra]',
    picNames: 'Fallback Holding HQ',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '04',
    slug: 'mitra-regional-04',
    name: 'Slot Mitra Regional #04',
    displayName: 'Mitra Wilayah #04 (Draft CMS)',
    city: 'Menunggu Data Resmi',
    province: 'REGIONAL 04',
    roleLabel: 'Siap aktivasi CMS',
    status: 'DRAFT',
    desc: 'Slot microsite /mitra/[slug] siap diaktivasi dari Dashboard Admin CMS untuk entitas mitra regional Kibarnesia lengkap dengan alamat, PIC, dan jalur Smart WhatsApp terpisah.',
    address: '[Menunggu konfirmasi alamat resmi mitra]',
    picNames: 'Fallback Holding HQ',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '05',
    slug: 'mitra-regional-05',
    name: 'Slot Mitra Regional #05',
    displayName: 'Mitra Wilayah #05 (Draft CMS)',
    city: 'Menunggu Data Resmi',
    province: 'REGIONAL 05',
    roleLabel: 'Siap aktivasi CMS',
    status: 'DRAFT',
    desc: 'Slot microsite /mitra/[slug] siap diaktivasi dari Dashboard Admin CMS untuk entitas mitra regional Kibarnesia lengkap dengan alamat, PIC, dan jalur Smart WhatsApp terpisah.',
    address: '[Menunggu konfirmasi alamat resmi mitra]',
    picNames: 'Fallback Holding HQ',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '06',
    slug: 'mitra-regional-06',
    name: 'Slot Mitra Regional #06',
    displayName: 'Mitra Wilayah #06 (Draft CMS)',
    city: 'Menunggu Data Resmi',
    province: 'REGIONAL 06',
    roleLabel: 'Siap aktivasi CMS',
    status: 'DRAFT',
    desc: 'Slot microsite /mitra/[slug] siap diaktivasi dari Dashboard Admin CMS untuk entitas mitra regional Kibarnesia lengkap dengan alamat, PIC, dan jalur Smart WhatsApp terpisah.',
    address: '[Menunggu konfirmasi alamat resmi mitra]',
    picNames: 'Fallback Holding HQ',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '07',
    slug: 'mitra-regional-07',
    name: 'Slot Mitra Regional #07',
    displayName: 'Mitra Wilayah #07 (Draft CMS)',
    city: 'Menunggu Data Resmi',
    province: 'REGIONAL 07',
    roleLabel: 'Siap aktivasi CMS',
    status: 'DRAFT',
    desc: 'Slot microsite /mitra/[slug] siap diaktivasi dari Dashboard Admin CMS untuk entitas mitra regional Kibarnesia lengkap dengan alamat, PIC, dan jalur Smart WhatsApp terpisah.',
    address: '[Menunggu konfirmasi alamat resmi mitra]',
    picNames: 'Fallback Holding HQ',
    whatsapp: '+62 882-1013-1313',
  },
];

export interface CaseStudyDetail {
  slug: string;
  kicker: string;
  year: string;
  title: string;
  subtitle: string;
  client: string;
  location: string;
  pillarLabel: string;
  pillarId: '01' | '02' | '03' | '04';
  dateDisplay: string;
  pressSource: string;
  heroImage: string;
  secondaryImage?: string;
  heroAlt: string;
  keyMetrics: Array<{ value: string; label: string }>;
  quote?: {
    text: string;
    author: string;
    role: string;
  };
  sections: Array<{
    code: string;
    heading: string;
    body?: string;
    bullets?: string[];
  }>;
  relatedCertCode?: string;
}

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    slug: 'xlsmart',
    kicker: 'CSR IMPACT · 2025',
    year: '2025',
    title: 'Program Teman Pintar Indonesia — "NgeBranding Bisnis Modal Ngonten"',
    subtitle:
      'Kolaborasi strategis bersama PT XLSMART Telecom Sejahtera Tbk dalam memperkuat literasi digital, branding creation, dan storytelling bagi pelaku UMKM Pontianak & Kalimantan Barat.',
    client: 'PT XLSMART Telecom Sejahtera Tbk',
    location: 'VidoHouse Pontianak, Kalimantan Barat',
    pillarLabel: 'Kibar Consulting & KTC',
    pillarId: '03',
    dateDisplay: '3 & 10 Juni 2025',
    pressSource: 'ANTARA News Kalbar & Sindomakassar',
    heroImage: KIBARNESIA_MEDIA.xlsmartWorkshop,
    secondaryImage: KIBARNESIA_MEDIA.xlsmartNellyStage,
    heroAlt:
      'Peserta UMKM Pontianak bersama Wakil Wali Kota Pontianak Norhasanah Bahasan, Alwa Rerizia, Oki Nurlaila, dan Nelly Kusnandar pada Workshop XLSMART x Kibarnesia',
    keyMetrics: [
      { value: '50+', label: 'Pelaku UMKM Lokal Hadir' },
      { value: '2 Sesi', label: '3 & 10 Juni 2025 (Part 1 & 2)' },
      { value: '3 Coach', label: 'Alwa, Nelly & Oki Nurlaila' },
    ],
    quote: {
      text: 'Saya apresiasi terhadap sinergi XLSMART, Kibarnesia, dan semua pihak dalam mendukung Teman UMKM Kalbar agar terus tumbuh. Kegiatan ini menjadi ruang edukatif dan aplikatif bagi pelaku UMKM dalam menggali potensi branding digital.',
      author: 'Norhasanah Bahasan',
      role: 'Wakil Wali Kota Pontianak (dikutip dari ANTARA News Kalbar)',
    },
    sections: [
      {
        code: '01 · LATAR BELAKANG KOLABORASI',
        heading: 'Mendorong UMKM Kalimantan Barat Naik Kelas di Pasar Digital',
        body: 'Pelaku UMKM di Pontianak dan sekitarnya memiliki kualitas produk lokal yang kuat, namun masih membutuhkan pendekatan aplikatif untuk membangun identitas merek, memproduksi konten relevan, serta menyusun storytelling yang meyakinkan pelanggan digital.',
      },
      {
        code: '02 · PENDEKATAN KIBARNESIA & XLSMART',
        heading: 'Workshop Dua Sesi Berbasis Praktik Langsung di VidoHouse Pontianak',
        body: 'Bersama Head of Corporate Communications & CSR XLSMART Dani Miftahul Akhyar, tiga praktisi Kibarnesia—Alwa Rerizia (Founder & Coach Branding Creation), Nelly Kusnandar (CEO & Business Consultant), serta Oki Nurlaila (Head of Digital Marketing & Content Creator)—membimbing peserta secara langsung pada 3 Juni dan 10 Juni 2025.',
      },
      {
        code: '03 · FOKUS MATERI TERSTRUKTUR',
        heading: 'Kurikulum Branding, Storytelling & Optimasi Konten',
        bullets: [
          'Fundamental branding creation dan pemetaan keunikan produk UMKM daerah.',
          'Teknik storytelling produk dan praktik produksi konten modal perangkat harian.',
          'Strategi pemasaran digital low cost high impact untuk perluasan pasar lokal maupun nasional.',
        ],
      },
    ],
    relatedCertCode: 'KBR-2025-XLSMART-001',
  },
  {
    slug: 'imigrasi',
    kicker: 'LAYANAN PUBLIK B2G · 2025',
    year: '2025',
    title: 'Pelatihan Public Speaking & Best Service — Kantor Imigrasi Kelas I TPI Pontianak',
    subtitle:
      'Penguatan standar komunikasi prima, empati layanan, dan kepercayaan diri petugas garda depan pelayanan paspor serta keimigrasian di Kota Pontianak.',
    client: 'Kantor Imigrasi Kelas I TPI Pontianak',
    location: 'Kota Pontianak, Kalimantan Barat',
    pillarLabel: 'Kibar Training Center (KTC)',
    pillarId: '01',
    dateDisplay: '2025',
    pressSource: 'RRI Pontianak & Pontianak News',
    heroImage: KIBARNESIA_MEDIA.imigrasiStage,
    heroAlt:
      'Coach Alwa Rerizia membawakan materi Best Service dan Public Speaking di hadapan petugas pelayanan Kantor Imigrasi Kelas I TPI Pontianak',
    keyMetrics: [
      { value: 'B2G', label: 'Instansi Layanan Publik' },
      { value: '100%', label: 'Praktik Simulasi Frontliner' },
      { value: 'BNSP', label: 'Standar Pelatih Tersertifikasi' },
    ],
    sections: [
      {
        code: '01 · TANTANGAN PELAYANAN PUBLIK',
        heading: 'Menghadirkan Pelayanan Keimigrasian yang Humanis & Ramah',
        body: 'Petugas pelayanan publik berhadapan langsung dengan pemohon paspor dan layanan keimigrasian setiap hari. Kejelasan informasi, kontrol intonasi, serta empati menjadi faktor penentu kepuasan masyarakat terhadap citra instansi.',
      },
      {
        code: '02 · INTERVENSI KIBAR TRAINING CENTER',
        heading: 'Pelatihan Komunikasi Empatik & Etika Layanan Berbasis Skenario',
        body: 'Dipandu langsung oleh Founder Kibarnesia Coach Alwa Rerizia, sesi dilaksanakan secara interaktif dengan simulasi penanganan pertanyaan masyarakat, pengendalian situasi kritis, dan penguatan bahasa tubuh profesional.',
      },
      {
        code: '03 · KELUARAN KOMPETENSI',
        heading: 'Standar Komunikasi Garda Depan',
        bullets: [
          'Teknik membuka percakapan, intonasi vokal, dan gestur ramah bagi petugas loket.',
          'Penanganan keluhan pemohon secara tenang, solutif, dan berempati.',
          'Peningkatan kepercayaan diri aparatur saat menyampaikan informasi publik resmi.',
        ],
      },
    ],
  },
  {
    slug: 'ubsi',
    kicker: 'SINERGI AKADEMIK & INDUSTRI · 2024',
    year: '2024',
    title: 'MoU Universitas BSI Kampus Pontianak & Sinergi Nasional BSI DiginoFest',
    subtitle:
      'Kesepakatan resmi penjembatan dunia kampus dan kebutuhan industri melalui seminar kewirausahaan, career mapping, campus recruitment, workshop, serta program magang.',
    client: 'Universitas Bina Sarana Informatika (UBSI) Pontianak',
    location: 'Atrium Gaia Mall Pontianak & Jakarta',
    pillarLabel: 'Kibar Academy & Consulting',
    pillarId: '04',
    dateDisplay: '5 Juli 2024 (MoU) & 2022—2024',
    pressSource: 'BSI News & Republika Online',
    heroImage: KIBARNESIA_MEDIA.bsiMouSigning,
    secondaryImage: KIBARNESIA_MEDIA.diginofestLeaders,
    heroAlt:
      'Penandatanganan MoU Universitas BSI Kampus Pontianak oleh Ir. Eri Bayu Pratama bersama CEO Kibarnesia Nelly Kusnandar dan Founder Alwa Rerizia',
    keyMetrics: [
      { value: '5 Jul 2024', label: 'Penandatanganan MoU Resmi' },
      { value: 'Multi-Year', label: 'SWE, WBC & BSI DiginoFest' },
      { value: 'Nasional', label: 'Pontianak hingga Jakarta' },
    ],
    quote: {
      text: 'Dengan dukungan dari Kibarnesia, kami berharap mahasiswa dapat lebih siap menghadapi tantangan dunia kerja melalui program pelatihan, workshop, dan magang yang relevan dengan kebutuhan industri terkini.',
      author: 'Ir. Eri Bayu Pratama',
      role: 'Kepala Kampus Universitas BSI Kampus Pontianak (dikutip dari BSI News)',
    },
    sections: [
      {
        code: '01 · PENANDATANGANAN MoU RESMI',
        heading: 'Sinergi Strategis di Atrium Gaia Mall, 5 Juli 2024',
        body: 'Nota Kesepahaman ditandatangani langsung oleh Ir. Eri Bayu Pratama selaku Kepala Kampus Universitas BSI Kampus Pontianak dan Nelly Kusnandar selaku CEO Kibarnesia, didampingi Founder Alwa Rerizia.',
      },
      {
        code: '02 · REKAM JEJAK KOLABORASI BERKELANJUTAN',
        heading: 'Dari Seminar Wajib Entrepreneur (SWE) hingga BSI DiginoFest Jakarta',
        body: 'Kemitraan mencakup keterlibatan aktif Kibarnesia pada bursa kerja dan magang BSI DiginoFest di Jakarta, Wiramuda Business Competition (WBC), serta kuliah umum yang mendorong mahasiswa bertransformasi dari job seeker menjadi job creator.',
      },
      {
        code: '03 · RUANG LINGKUP PROGRAM',
        heading: 'Pilar Kolaborasi Kampus',
        bullets: [
          'Career mapping & pembekalan soft skill siap kerja bagi mahasiswa tingkat akhir.',
          'Seminar kewirausahaan & pendampingan inkubator bisnis mahasiswa.',
          'Penyaluran magang industri dan rekrutmen talenta muda bersama ekosistem Kibarnesia.',
        ],
      },
    ],
  },
  {
    slug: 'genberkibar',
    kicker: 'KOMUNITAS PEMUDA · 2026',
    year: '2026',
    title: 'GenBerkibar & First Meet Up Kibar Ambassador Batch 10',
    subtitle:
      'Wadah binaan resmi Kibarnesia untuk melahirkan duta komunikasi, public speaking, dan kepemimpinan muda dari lintas kampus dan SMA/MA unggulan Kalimantan Barat.',
    client: 'Komunitas GenBerkibar · Lintas Kampus & Sekolah',
    location: 'Gara Gara Coffee, Kota Pontianak',
    pillarLabel: 'Sekolah Public Speaking & Academy',
    pillarId: '02',
    dateDisplay: '13 Juni 2026',
    pressSource: 'Jejaring Kalbar',
    heroImage: KIBARNESIA_MEDIA.kibarAmbassador10,
    heroAlt: 'Delegasi terpilih Kibar Ambassador Batch 10 komunitas GenBerkibar binaan Kibarnesia di Pontianak',
    keyMetrics: [
      { value: '16 Tahun', label: 'Perjalanan Kibarnesia (2010—2026)' },
      { value: 'Batch 10', label: 'Regenerasi Kibar Ambassador' },
      { value: '9 Delegasi', label: 'UNTAN, IAIN, SMAN 2, MAN 3' },
    ],
    sections: [
      {
        code: '01 · EKOSISTEM PEMBINAAN PEMUDA',
        heading: 'Mencetak Generasi Berkibar Berdaya Saing Nasional',
        body: 'Selama 16 tahun kiprahnya, Kibarnesia telah melahirkan ratusan ribu alumni dari berbagai program pelatihan bersama trainer tersertifikasi BNSP. Melalui GenBerkibar, pemuda yang memiliki minat komunikasi mendapatkan ruang aktualisasi nyata.',
      },
      {
        code: '02 · FIRST MEET UP BATCH 10',
        heading: 'Tema: "Mengenal Kibarnesia: Siap Berkibar Bersama Membantu Generasi Berkibar"',
        body: 'Diselenggarakan pada Sabtu, 13 Juni 2026 di Pontianak, pertemuan perdana ini mempertemukan 9 Kibar Ambassador terpilih hasil kurasi intensif manajemen Kibarnesia dari Universitas Tanjungpura, IAIN Pontianak, SMAN 2 Pontianak, MAN 3 Pontianak, dan institusi pendidikan lainnya.',
      },
      {
        code: '03 · KONTRIBUSI PROGRAM',
        heading: 'Peran Strategis Kibar Ambassador',
        bullets: [
          'Pendampingan langsung pengembangan diri, public speaking, dan leadership.',
          'Keterlibatan aktif sebagai support system agenda pelatihan dan event Kibarnesia.',
          'Penguatan jejaring komunikasi antar-mahasiswa dan pelajar Kalimantan Barat.',
        ],
      },
    ],
    relatedCertCode: 'KBR-2026-UNTAN-014',
  },
];

export interface ProgramItem {
  id: string;
  pillar: 'ktc' | 'sps' | 'consulting' | 'academy';
  pillarId: '01' | '02' | '03' | '04';
  format: 'in_house' | 'public_class' | 'consulting' | 'certification';
  kicker: string;
  title: string;
  meta: string;
  description: string;
  footerTag: string;
  actionType: 'estimate' | 'wa' | 'verify';
  searchKeywords: string;
  targetAudience: string;
  syllabus: string[];
  outcomes: string[];
}

export const CATALOG_PROGRAMS: ProgramItem[] = [
  {
    id: 'prog-1',
    pillar: 'ktc',
    pillarId: '01',
    format: 'in_house',
    kicker: 'KTC · IN-HOUSE B2B/B2G',
    title: 'Service Excellence & Komunikasi Empatik',
    meta: 'Offline / Hybrid · 2 Hari Intensif',
    description:
      'Standarisasi komunikasi garda depan instansi layanan publik (seperti Kantor Imigrasi Pontianak) dan tim frontliner korporasi.',
    footerTag: 'PENAWARAN B2B',
    actionType: 'estimate',
    searchKeywords: 'komunikasi empatik service excellence layanan publik frontliner imigrasi ktc',
    targetAudience: 'ASN Pelayanan Publik, Frontliner Perbankan, BUMN & Customer Service Korporasi',
    syllabus: [
      'Mindset Best Service & Standar Etika Pelayanan Humanis',
      'Teknik Intonasi Vokal, Artikulasi & Bahasa Tubuh Profesional',
      'Komunikasi Empatik & De-eskalasi Keluhan Masyarakat/Pelanggan',
      'Roleplay Simulasi Loket & Evaluasi Umpan Balik Langsung',
    ],
    outcomes: [
      'Standar respon layanan prima terukur',
      'Laporan asesmen kesiapan petugas',
      'E-Sertifikat resmi terverifikasi online',
    ],
  },
  {
    id: 'prog-2',
    pillar: 'sps',
    pillarId: '02',
    format: 'public_class',
    kicker: 'SPS · PUBLIC CLASS',
    title: 'Sekolah Public Speaking, MC & Personal Branding',
    meta: 'Offline / Privat · Anak, Remaja & Dewasa',
    description:
      'Program inti sejak 2010 untuk membangun kepercayaan diri, teknik vokal, penguasaan panggung, dan komunikasi persuasif.',
    footerTag: 'BATCH TERBUKA',
    actionType: 'wa',
    searchKeywords: 'sekolah public speaking mc broadcasting personal branding vokal panggung sps borneo talent',
    targetAudience: 'Profesional, Eksekutif, Mahasiswa, Pelajar (Anak & Remaja), serta Calon MC',
    syllabus: [
      'Mengatasi Nervous & Fondasi Psikologi Panggung',
      'Teknik Pernapasan Diafragma, Vokal & Artikulasi Jelas',
      'Struktur Presentasi Persuasif & Teknik Master of Ceremony (MC)',
      'Personal Branding & Simulasi Panggung dengan Rekaman Evaluasi',
    ],
    outcomes: [
      'Kepercayaan diri terukur saat berbicara di depan publik',
      'Portofolio video praktik & umpan balik Coach',
      'Akses jejaring komunitas alumni GenBerkibar',
    ],
  },
  {
    id: 'prog-3',
    pillar: 'consulting',
    pillarId: '03',
    format: 'consulting',
    kicker: 'CONSULTING · CSR & UMKM',
    title: 'Pendampingan CSR UMKM — Branding & Digital Storytelling',
    meta: 'Hybrid · Skema Teman Pintar Indonesia',
    description:
      'Perancangan dan eksekusi program pemberdayaan UMKM berbasis branding creation, konten digital, dan storytelling (model XLSMART).',
    footerTag: 'KEMITRAAN CSR',
    actionType: 'estimate',
    searchKeywords: 'pendampingan program csr umkm digital marketing branding xlsmart ngonten storytelling consulting',
    targetAudience: 'Tim CSR Korporasi, BUMN, Dinas Koperasi/UMKM & Komunitas Wirausaha Daerah',
    syllabus: [
      'Audit Produk & Penajaman Identitas Merek (Branding Creation)',
      'NgeBranding Bisnis Modal Ngonten & Teknik Storytelling',
      'Strategi Pemasaran Digital Low Cost High Impact',
      'Pendampingan Lapangan & Dokumentasi Laporan Dampak CSR',
    ],
    outcomes: [
      'Peningkatan kapabilitas konten & branding UMKM binaan',
      'Penyelenggaraan event terintegrasi bersama EO Kibarnesia',
      'Laporan dampak program siap publikasi media',
    ],
  },
  {
    id: 'prog-4',
    pillar: 'academy',
    pillarId: '04',
    format: 'certification',
    kicker: 'ACADEMY · SERTIFIKASI BNSP',
    title: 'Program Vokasi & Sertifikasi Kompetensi BNSP',
    meta: 'Offline / Hybrid · E-Sertifikat Terverifikasi',
    description:
      'Inkubasi talenta siap kerja (termasuk skema beasiswa Teach4Hope) dan fasilitasi uji kompetensi bersama trainer tersertifikasi BNSP.',
    footerTag: 'SKEMA KOMPETENSI',
    actionType: 'verify',
    searchKeywords: 'sertifikasi profesi bnsp kompetensi vokasi siap kerja teach4hope kitabisa academy',
    targetAudience: 'Trainer Korporasi, Lulusan Baru, Penerima Beasiswa Vokasi & Tenaga Profesional',
    syllabus: [
      'Pemetaan Unit Kompetensi Berbasis SKKNI',
      'Pembekalan Teknis, Penyusunan Portofolio & Simulasi Uji',
      'Pelaksanaan Asesmen Kompetensi & Pendampingan Asesor',
      'Penerbitan Sertifikat & Registrasi Portal Verifikasi Kibarnesia',
    ],
    outcomes: [
      'Validasi kompetensi terstandar industri/BNSP',
      'Kode unik e-sertifikat dapat diverifikasi HRD',
      'Kesiapan karier dan penyerapan kerja lebih tinggi',
    ],
  },
  {
    id: 'prog-5',
    pillar: 'ktc',
    pillarId: '01',
    format: 'in_house',
    kicker: 'KTC · IN-HOUSE B2B',
    title: 'Executive Leadership, Capacity Building & Sales Mastery',
    meta: 'In-House · 2—3 Hari',
    description:
      'Penguatan kepemimpinan manajerial, komunikasi tim lintas divisi, capacity building, dan strategi negosiasi penjualan korporat.',
    footerTag: 'PENAWARAN B2B',
    actionType: 'estimate',
    searchKeywords: 'kepemimpinan leadership sales marketing korporasi negosiasi capacity building ktc',
    targetAudience: 'Supervisor, Manajer Menengah, Tim Sales/Marketing & Pemimpin Cabang',
    syllabus: [
      'Kepemimpinan Adaptif & Komunikasi Strategis Eksekutif',
      'Capacity Building & Penyelarasan Kinerja Tim Lintas Fungsi',
      'Psikologi Penjualan, Pitching & Negosiasi B2B',
      'Penyusunan Rencana Aksi 90 Hari pasca Pelatihan',
    ],
    outcomes: [
      'Peningkatan kohesi tim & kejelasan eksekusi KPI',
      'Playbook komunikasi & negosiasi internal perusahaan',
      'Sesi evaluasi tindak lanjut bersama Business Coach',
    ],
  },
  {
    id: 'prog-6',
    pillar: 'academy',
    pillarId: '04',
    format: 'consulting',
    kicker: 'ACADEMY · SINERGI KAMPUS',
    title: 'Holistic Quotient, Career Mapping & Kewirausahaan Kampus',
    meta: 'Offline · Model MoU UNTAN & UBSI',
    description:
      'Pembinaan karakter, pola pikir job creator, kecerdasan emosional, dan kesiapan karier bagi mahasiswa dan penerima beasiswa.',
    footerTag: 'SINERGI AKADEMIK',
    actionType: 'estimate',
    searchKeywords: 'holistic quotient training beasiswa mahasiswa kampus untan ubsi bsi diginofest entrepreneur',
    targetAudience: 'Perguruan Tinggi, Inkubator Bisnis Kampus, Organisasi Mahasiswa & Lembaga Beasiswa',
    syllabus: [
      'Mindset Job Creator vs Job Seeker di Era Ekonomi Digital',
      'Holistic Quotient: Kecerdasan Intelektual, Emosional & Komunikasi',
      'Career Mapping, CV Branding & Simulasi Wawancara Kerja',
      'Akses Program Magang & Komunitas GenBerkibar',
    ],
    outcomes: [
      'Peningkatan kesiapan lulusan menghadapi industri',
      'Kolaborasi berkelanjutan berbasis MoU kampus-industri',
      'Sertifikat pendamping ijazah terverifikasi digital',
    ],
  },
];

export type LeadStatus = 'DIHUBUNGI' | 'PROPOSAL' | 'DEAL';

export interface B2BLead {
  id: string;
  organization: string;
  programTitle: string;
  pillarName: string;
  partnerId: string;
  partnerLabel: string;
  participants: number;
  durationDays: number;
  format: string;
  picName: string;
  whatsapp: string;
  email: string;
  estimatedRange: string;
  status: LeadStatus;
  createdAt: string;
}

export const INITIAL_LEADS: B2BLead[] = [
  {
    id: 'lead-01',
    organization: 'PT XLSMART Telecom Sejahtera Tbk',
    programTitle: 'CSR Teman Pintar Indonesia — NgeBranding Bisnis Modal Ngonten',
    pillarName: 'Kibar Consulting',
    partnerId: '01',
    partnerLabel: 'Pontianak HQ',
    participants: 55,
    durationDays: 2,
    format: 'Offline (In-House / Tatap Muka)',
    picName: 'Dani Miftahul Akhyar (CorpComm & CSR)',
    whatsapp: '+62 811-5500-2025',
    email: 'csr@xlsmart.co.id',
    estimatedRange: 'Rp 44.400.000 — Rp 55.500.000',
    status: 'DEAL',
    createdAt: '2025-06-03',
  },
  {
    id: 'lead-02',
    organization: 'Kantor Imigrasi Kelas I TPI Pontianak',
    programTitle: 'Pelatihan Public Speaking & Best Service Petugas Pelayanan',
    pillarName: 'Kibar Training Center',
    partnerId: '01',
    partnerLabel: 'Pontianak HQ',
    participants: 45,
    durationDays: 2,
    format: 'Offline (In-House / Tatap Muka)',
    picName: 'Bagian Kepegawaian & Layanan Publik',
    whatsapp: '+62 812-5600-8890',
    email: 'sdm@imigrasipontianak.go.id',
    estimatedRange: 'Rp 31.500.000 — Rp 39.375.000',
    status: 'PROPOSAL',
    createdAt: '2025-07-05',
  },
  {
    id: 'lead-03',
    organization: 'Universitas BSI Kampus Pontianak',
    programTitle: 'MoU Sinergi Akademik, Career Mapping & Seminar Entrepreneur',
    pillarName: 'Kibar Academy',
    partnerId: '01',
    partnerLabel: 'Pontianak HQ',
    participants: 120,
    durationDays: 2,
    format: 'Offline (In-House / Tatap Muka)',
    picName: 'Ir. Eri Bayu Pratama (Kepala Kampus)',
    whatsapp: '+62 813-4500-1122',
    email: 'pontianak@bsi.ac.id',
    estimatedRange: 'Rp 37.500.000 — Rp 46.875.000',
    status: 'DEAL',
    createdAt: '2024-07-05',
  },
  {
    id: 'lead-04',
    organization: 'Universitas Tanjungpura (UNTAN)',
    programTitle: 'Holistic Quotient Training & Kibar Ambassador',
    pillarName: 'Kibar Academy',
    partnerId: '01',
    partnerLabel: 'Pontianak HQ',
    participants: 80,
    durationDays: 2,
    format: 'Offline (In-House / Tatap Muka)',
    picName: 'Unit Pengelola Beasiswa & Kemahasiswaan',
    whatsapp: '+62 813-4500-8811',
    email: 'kemahasiswaan@untan.ac.id',
    estimatedRange: 'Rp 31.500.000 — Rp 39.375.000',
    status: 'DIHUBUNGI',
    createdAt: '2026-06-13',
  },
];

export interface CertificateRecord {
  code: string;
  state: 'active' | 'revoked';
  number: string;
  recipient: string;
  org: string;
  program: string;
  scheme: string;
  issuer: string;
  partnerId: string;
  date: string;
}

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    code: 'KBR-2025-XLSMART-001',
    state: 'active',
    number: 'NO: 042/KTC-KBR/VI/2025',
    recipient: 'Rina Kusuma Wardani',
    org: 'Peserta UMKM Pontianak · Teman Pintar Indonesia (VidoHouse)',
    program: 'NgeBranding Bisnis Modal Ngonten & Storytelling UMKM',
    scheme: 'CSR Empowerment · Kibar Consulting x XLSMART',
    issuer: 'Kibarnesia Holding HQ — Pontianak',
    partnerId: '01',
    date: '10 Juni 2025',
  },
  {
    code: 'KBR-2025-REVOKED-009',
    state: 'revoked',
    number: 'NO: 019/SPS-KBR/VIII/2025',
    recipient: 'Sertifikat Dinonaktifkan',
    org: 'Status kepesertaan dibatalkan oleh penerbit',
    program: 'Public Speaking Eksekutif Batch IV',
    scheme: 'Public Speaking · SPS by Kibarnesia',
    issuer: 'Kibarnesia Holding HQ — Pontianak',
    partnerId: '01',
    date: '08 Agustus 2025',
  },
  {
    code: 'KBR-2026-UNTAN-014',
    state: 'active',
    number: 'NO: 014/ACA-KBR/VI/2026',
    recipient: 'Ranggellita Triana P.',
    org: 'Delegasi Terpilih · Universitas Tanjungpura (GenBerkibar)',
    program: 'Kibar Ambassador Batch 10 & Public Speaking Leadership',
    scheme: 'Youth Leadership · Kibar Academy',
    issuer: 'Kibarnesia Holding HQ — Pontianak',
    partnerId: '01',
    date: '13 Juni 2026',
  },
];

export interface AuditLogEntry {
  id: string;
  action: string;
  detail: string;
  dateLabel: string;
  actor: string;
}

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    action: 'bulk_import_certificates',
    detail: '52 sertifikat XLSMART Teman Pintar diterbitkan',
    dateLabel: '10 Jun',
    actor: 'super_admin',
  },
  {
    id: 'log-2',
    action: 'update_lead_status',
    detail: 'Kantor Imigrasi Kelas I TPI Pontianak -> Proposal',
    dateLabel: '05 Jul',
    actor: 'super_admin',
  },
  {
    id: 'log-3',
    action: 'publish_case_study',
    detail: 'First Meet Up Kibar Ambassador Batch 10 dipublikasikan',
    dateLabel: '13 Jun',
    actor: 'super_admin',
  },
];

export const VERIFIED_CLIENTS = [
  'XLSMART Tbk',
  'Kitabisa',
  'Imigrasi Pontianak',
  'UNTAN',
  'UBSI Pontianak',
  'IMA Pontianak',
  'GenBerkibar',
];

export const PRESS_CITATIONS = [
  { outlet: 'ANTARA News Kalbar', topic: 'XLSMART & Kibarnesia Latih >50 UMKM Pontianak (Juni 2025)' },
  { outlet: 'Tribun Pontianak', topic: 'Profil Coach Nelly Kusnandar & Coach Alwa Rerizia' },
  { outlet: 'RRI Pontianak', topic: 'Pelatihan Public Speaking Petugas Imigrasi Kelas I TPI' },
  { outlet: 'Republika & BSI News', topic: 'MoU Universitas BSI Pontianak & BSI DiginoFest Jakarta' },
  { outlet: 'Jejaring Kalbar', topic: '16 Tahun Kibarnesia & Kibar Ambassador Batch 10 (Juni 2026)' },
];

export const OFFICIAL_CHANNELS = {
  whatsappPrimary: '6288210131313',
  whatsappPrimaryDisplay: '+62 882-1013-1313',
  callCenterSecondary: '+62 813-2665-6656',
  instagram: '@kibarnesia',
  website: 'www.kibarnesia.com',
  address: 'Jl. Sejahtera 1 No. 21A, Bangka Belitung Darat, Kec. Pontianak Tenggara, Kota Pontianak, Kalimantan Barat 78124',
};

export const SMART_WA_NUMBER = OFFICIAL_CHANNELS.whatsappPrimary;
export const SMART_WA_DISPLAY = OFFICIAL_CHANNELS.whatsappPrimaryDisplay;

export function buildSmartWaUrl(message?: string, rawPhone?: string): string {
  const digits = (rawPhone || SMART_WA_NUMBER).replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits || SMART_WA_NUMBER;
  if (!message) {
    return `https://wa.me/${normalized}`;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
