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
    indexLabel: '1',
    kicker: 'Layanan Publik',
    caption: 'Coach Alwa Rerizia memandu Pelatihan Public Speaking dan Best Service di Kantor Imigrasi Kelas I TPI Pontianak',
    locationDate: 'Pontianak, 2025',
    image: KIBARNESIA_MEDIA.imigrasiStage,
    alt: 'Coach Alwa Rerizia mengenakan blazer merah marun membawakan pelatihan Best Service dan Public Speaking di Kantor Imigrasi Kelas I TPI Pontianak',
    source: 'RRI Pontianak',
    caseSlug: 'imigrasi',
  },
  {
    id: 'slide-xlsmart',
    indexLabel: '2',
    kicker: 'Dampak Sosial',
    caption: 'Program Teman Pintar Indonesia bersama Wakil Wali Kota Pontianak, XLSMART, Alwa Rerizia, dan Nelly Kusnandar',
    locationDate: 'VidoHouse Pontianak, 3 dan 10 Juni 2025',
    image: KIBARNESIA_MEDIA.xlsmartWorkshop,
    alt: 'Pelatihan UMKM Teman Pintar Indonesia bersama XLSMART, Wakil Wali Kota Pontianak Norhasanah Bahasan, Alwa Rerizia, dan Nelly Kusnandar',
    source: 'ANTARA News Kalimantan Barat',
    caseSlug: 'xlsmart',
  },
  {
    id: 'slide-ubsi',
    indexLabel: '3',
    kicker: 'Sinergi Akademik',
    caption: 'Penandatanganan MoU Universitas BSI Kampus Pontianak dan Kibarnesia oleh CEO Nelly Kusnandar dan Ir. Eri Bayu Pratama',
    locationDate: 'Atrium Gaia Mall, 5 Juli 2024',
    image: KIBARNESIA_MEDIA.bsiMouSigning,
    alt: 'Penandatanganan MoU antara Universitas BSI Kampus Pontianak dan Kibarnesia bersama Coach Alwa Rerizia dan CEO Nelly Kusnandar',
    source: 'BSI News Pontianak',
    caseSlug: 'ubsi',
  },
  {
    id: 'slide-ambassador',
    indexLabel: '4',
    kicker: 'Komunitas Pemuda',
    caption: 'Pertemuan Perdana Kibar Ambassador Batch 10 membina generasi muda komunikasi dan kepemimpinan Kalimantan Barat',
    locationDate: 'Pontianak, 13 Juni 2026',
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
    roleKicker: 'Pendiri dan Pelatih Utama',
    name: 'Alwa Rerizia, S.Pd.',
    realNameNote: 'Heni Salwati, Pendiri sejak 2010',
    shortTitle: 'Pendiri Kibarnesia dan Ketua IMA Chapter Pontianak',
    bio: 'Mendirikan cikal bakal Kibarnesia melalui Borneo Talent School di Pontianak sejak 2010. Alumnus IKIP PGRI Pontianak dan Universitas Tanjungpura ini aktif sebagai pelatih profesional branding, pemasar digital tersertifikasi, konsultan UMKM ABDSI, serta narasumber kewirausahaan nasional.',
    highlights: [
      'Pendiri Kibarnesia Holding sejak 2010 di Pontianak',
      'Ketua Indonesia Marketing Association Chapter Pontianak',
      'Konsultan Pendamping UMKM ABDSI dan Pemasar Digital Tersertifikasi',
    ],
    image: KIBARNESIA_MEDIA.imigrasiStage,
    imagePosition: 'object-[46%_18%]',
    imageAlt: 'Coach Alwa Rerizia, Founder Kibarnesia saat memandu pelatihan Service Excellence di Pontianak',
    photoCredit: 'Dokumentasi RRI Pontianak',
  },
  {
    id: 'nelly-kusnandar',
    roleKicker: 'Co-Owner dan Chief Executive Officer',
    name: 'Nelly Kusnandar, S.Sos.',
    realNameNote: 'Coach Nelly, Bergabung 2022',
    shortTitle: 'CEO dan Konsultan Bisnis Kibarnesia',
    bio: 'Lahir di Kabupaten Bone, Sulawesi Selatan, dengan rekam jejak panjang di ekosistem korporasi multinasional sejak 2013. Pada 2022 mendedikasikan keahliannya bersama Kibarnesia untuk memajukan komunikasi profesional, pengembangan SDM, kemitraan kampus dengan industri, dan pemberdayaan UMKM.',
    highlights: [
      'Pengalaman ekosistem korporasi multinasional pada 2013 hingga 2022',
      'Pengarah ekspansi kemitraan korporasi dan MoU Universitas BSI Pontianak',
      'Konsultan bisnis, pelatih soft skill, dan pembina GenBerkibar',
    ],
    image: KIBARNESIA_MEDIA.bsiMouSigning,
    imagePosition: 'object-[74%_22%]',
    imageAlt: 'Coach Nelly Kusnandar, CEO Kibarnesia saat menandatangani MoU Sinergi Akademik dan Industri',
    photoCredit: 'Dokumentasi BSI News',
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
    tag: 'Fondasi Awal',
    title: 'Berdiri di Pontianak sebagai Borneo Talent School',
    detail:
      'Coach Alwa Rerizia merintis kelas public speaking, kepribadian, dan pengembangan bakat komunikasi untuk pelajar, mahasiswa, serta profesional di Kalimantan Barat.',
  },
  {
    year: '2021',
    tag: 'Transformasi Digital',
    title: 'Sinergi IMA Chapter Pontianak dan Ekosistem Kampus',
    detail:
      'Memperluas kurikulum ke strategi bisnis digital yang efektif, pemasaran digital, dan seminar kewirausahaan bersama BSI Entrepreneur Center.',
  },
  {
    year: '2022',
    tag: 'Ekspansi Holding',
    title: 'Coach Nelly Kusnandar Bergabung sebagai Co-Owner dan CEO',
    detail:
      'Transformasi kelembagaan menuju Kibarnesia Holding Company dengan empat pilar terintegrasi: KTC, SPS, Kibar Consulting, dan Kibar Academy.',
  },
  {
    year: '2023',
    tag: 'Skala Nasional',
    title: 'Partisipasi BSI DiginoFest Jakarta dan Layanan Terpadu',
    detail:
      'Hadir di panggung nasional Jakarta membawa spektrum layanan lengkap mulai dari pelatihan tim, konsultasi bisnis, agensi digital, hingga penyelenggaraan acara.',
  },
  {
    year: '2024',
    tag: 'Kemitraan Strategis',
    title: 'Penandatanganan MoU Universitas BSI Pontianak',
    detail:
      'Kesepakatan resmi di Atrium Gaia Mall pada 5 Juli 2024 bersama Ir. Eri Bayu Pratama untuk pemetaan karier, rekrutmen kampus, magang, dan sertifikasi industri.',
  },
  {
    year: '2025',
    tag: 'Dampak Korporat',
    title: 'XLSMART Teman Pintar, Imigrasi Pontianak, dan Kitabisa Teach4Hope',
    detail:
      'Menyelenggarakan lokakarya NgeBranding Bisnis Modal Ngonten bagi lebih dari 50 UMKM Pontianak bersama Wakil Wali Kota, serta pelatihan etika layanan publik Kantor Imigrasi.',
  },
  {
    year: '2026',
    tag: 'Enam Belas Tahun',
    title: 'Ratusan Ribu Alumni, Pelatih BNSP, dan Kibar Ambassador Batch 10',
    detail:
      'Memasuki tahun keenam belas dengan ratusan ribu alumni lintas program, pengajar tersertifikasi BNSP, dan peluncuran Kibar Ambassador Batch 10 bersama komunitas GenBerkibar.',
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
    fullName: 'Kibar Training Center',
    subtitle: 'Pelatihan korporasi internal, penguatan kapasitas, dan layanan prima',
    code: 'Kibar Training Center',
    segment: 'Korporasi dan Instansi',
    title: 'Pelatihan SDM Korporasi, Penguatan Kapasitas, dan Layanan Prima',
    desc: 'Merancang dan menyelenggarakan pelatihan internal terukur bagi perusahaan swasta, BUMN, dan instansi pelayanan publik seperti Kantor Imigrasi Kelas I TPI Pontianak. Kurikulum mengintegrasikan kepemimpinan, penjualan, pemasaran, serta etika komunikasi empatik petugas garda depan.',
    modules: 'Kepemimpinan, Penjualan dan Pemasaran, Penguatan Kapasitas, Layanan Prima, Komunikasi Empatik',
    format: 'Pelatihan tatap muka, hybrid, dan pendampingan eksekutif',
    deliverables: [
      'Analisis kebutuhan pelatihan dan penyesuaian studi kasus instansi',
      'Sesi praktik simulasi langsung dipandu pelatih tersertifikasi BNSP',
      'Laporan evaluasi kompetensi peserta dan sertifikat terverifikasi',
    ],
    estimatorDesc: 'Pelatihan SDM, penguatan kapasitas, dan layanan prima',
    baseRate: 18000000,
  },
  {
    id: '02',
    slug: 'sps',
    shortName: 'Sekolah Public Speaking',
    fullName: 'Sekolah Public Speaking',
    subtitle: 'Public speaking, MC, penyiaran, dan pengembangan kepribadian',
    code: 'Sekolah Public Speaking',
    segment: 'Anak, Remaja, dan Profesional',
    title: 'Penguasaan Panggung, MC, Penyiaran, dan Pengembangan Diri',
    desc: 'Program unggulan sejak era Borneo Talent School pada 2010 yang terbuka untuk anak, remaja, mahasiswa, hingga eksekutif. Melahirkan ratusan ribu alumni serta komunitas pemuda binaan GenBerkibar dan ajang Duta Public Speaking.',
    modules: 'Public Speaking, Master of Ceremony, Penyiaran, Pengembangan Kepribadian, Personal Branding',
    format: 'Kelas reguler, privat eksekutif, bootcamp, dan homeschooling',
    deliverables: [
      'Latihan olah vokal, artikulasi, bahasa tubuh, dan struktur presentasi',
      'Simulasi panggung dan rekaman umpan balik personal dari pelatih',
      'Akses ekosistem alumni dan jejaring komunitas GenBerkibar',
    ],
    estimatorDesc: 'Public speaking, MC, dan personal branding',
    baseRate: 12500000,
  },
  {
    id: '03',
    slug: 'consulting',
    shortName: 'Kibar Consulting',
    fullName: 'Kibar Consulting',
    subtitle: 'Konsultan bisnis, agensi digital, branding, dan pendampingan CSR UMKM',
    code: 'Kibar Consulting',
    segment: 'Korporasi, CSR, dan UMKM',
    title: 'Konsultasi Bisnis, Pemasaran Digital, dan Program CSR UMKM',
    desc: 'Pendampingan strategis pengembangan SDM, identitas merek, konten digital, dan penyelenggaraan acara korporat. Terbukti pada pelaksanaan program CSR XLSMART Teman Pintar Indonesia bersama lebih dari 50 UMKM Kalimantan Barat.',
    modules: 'Penciptaan Merek, Konten dan Storytelling, Agensi Digital, Desain dan Eksekusi CSR UMKM',
    format: 'Pendampingan berkala, audit strategi, lokakarya CSR, dan penyelenggaraan acara',
    deliverables: [
      'Pemetaan posisi merek dan strategi konten digital yang aplikatif',
      'Pengelolaan acara menyeluruh termasuk dokumentasi dan liputan media',
      'Laporan dampak sosial dan akuntabilitas CSR korporat',
    ],
    estimatorDesc: 'Branding, pemasaran digital, dan CSR UMKM',
    baseRate: 24000000,
  },
  {
    id: '04',
    slug: 'academy',
    shortName: 'Kibar Academy',
    fullName: 'Kibar Academy',
    subtitle: 'Sertifikasi profesi BNSP, vokasi, pemetaan karier, dan inkubasi talenta',
    code: 'Kibar Academy',
    segment: 'Vokasi, Kampus, dan Sertifikasi',
    title: 'Sertifikasi Profesi BNSP, Pendidikan Vokasi, dan Inkubasi Talenta',
    desc: 'Menjembatani dunia akademik dan standar industri melalui kemitraan kampus bersama Universitas BSI dan UNTAN, program beasiswa vokasi Teach4Hope bersama Kitabisa, pelatihan pengajar tersertifikasi BNSP, serta inkubasi Kibar Ambassador.',
    modules: 'Skema Sertifikasi BNSP, Vokasi Siap Kerja, Pemetaan Karier, Pelatihan Kecerdasan Menyeluruh',
    format: 'Program vokasi terstruktur, uji kompetensi, magang, dan sertifikat digital',
    deliverables: [
      'Kurikulum berbasis SKKNI bersama asesor dan pelatih bersertifikat BNSP',
      'Penerbitan sertifikat berkode unik yang dapat divalidasi secara daring',
      'Pendampingan kesiapan kerja, portofolio karier, dan rekrutmen kampus',
    ],
    estimatorDesc: 'Sertifikasi BNSP, vokasi, dan kemitraan kampus',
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
    name: 'Kibarnesia Kantor Pusat',
    displayName: 'Kantor Pusat Pontianak',
    city: 'Pontianak, Kalimantan Barat',
    province: 'Kalimantan Barat',
    roleLabel: 'Kantor Pusat',
    status: 'AKTIF',
    desc: 'Pusat kendali strategis empat pilar bisnis Kibarnesia sejak 2010 yang berawal dari Borneo Talent School. Melayani kemitraan korporasi nasional, instansi pemerintah Kalimantan Barat, perguruan tinggi, serta pembinaan komunitas GenBerkibar.',
    address: 'Jl. Sejahtera 1 No. 21A, Bangka Belitung Darat, Kec. Pontianak Tenggara, Kota Pontianak, Kalbar 78124',
    picNames: 'Alwa Rerizia, S.Pd. dan Nelly Kusnandar, S.Sos.',
    whatsapp: '+62 882-1013-1313',
    secondaryPhone: '+62 813-2665-6656',
  },
  {
    id: '02',
    slug: 'mitra-regional-02',
    name: 'Mitra Regional 2',
    displayName: 'Mitra Wilayah 2',
    city: 'Dalam Tahap Persiapan',
    province: 'Ekspansi Regional',
    roleLabel: 'Segera Hadir',
    status: 'DRAFT',
    desc: 'Wilayah layanan kemitraan Kibarnesia yang sedang dalam tahap persiapan operasional. Seluruh konsultasi dan pengajuan program saat ini dilayani langsung oleh tim Kantor Pusat Pontianak.',
    address: 'Koordinasi melalui Kantor Pusat Pontianak',
    picNames: 'Tim Kantor Pusat Pontianak',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '03',
    slug: 'mitra-regional-03',
    name: 'Mitra Regional 3',
    displayName: 'Mitra Wilayah 3',
    city: 'Dalam Tahap Persiapan',
    province: 'Ekspansi Regional',
    roleLabel: 'Segera Hadir',
    status: 'DRAFT',
    desc: 'Wilayah layanan kemitraan Kibarnesia yang sedang dalam tahap persiapan operasional. Seluruh konsultasi dan pengajuan program saat ini dilayani langsung oleh tim Kantor Pusat Pontianak.',
    address: 'Koordinasi melalui Kantor Pusat Pontianak',
    picNames: 'Tim Kantor Pusat Pontianak',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '04',
    slug: 'mitra-regional-04',
    name: 'Mitra Regional 4',
    displayName: 'Mitra Wilayah 4',
    city: 'Dalam Tahap Persiapan',
    province: 'Ekspansi Regional',
    roleLabel: 'Segera Hadir',
    status: 'DRAFT',
    desc: 'Wilayah layanan kemitraan Kibarnesia yang sedang dalam tahap persiapan operasional. Seluruh konsultasi dan pengajuan program saat ini dilayani langsung oleh tim Kantor Pusat Pontianak.',
    address: 'Koordinasi melalui Kantor Pusat Pontianak',
    picNames: 'Tim Kantor Pusat Pontianak',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '05',
    slug: 'mitra-regional-05',
    name: 'Mitra Regional 5',
    displayName: 'Mitra Wilayah 5',
    city: 'Dalam Tahap Persiapan',
    province: 'Ekspansi Regional',
    roleLabel: 'Segera Hadir',
    status: 'DRAFT',
    desc: 'Wilayah layanan kemitraan Kibarnesia yang sedang dalam tahap persiapan operasional. Seluruh konsultasi dan pengajuan program saat ini dilayani langsung oleh tim Kantor Pusat Pontianak.',
    address: 'Koordinasi melalui Kantor Pusat Pontianak',
    picNames: 'Tim Kantor Pusat Pontianak',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '06',
    slug: 'mitra-regional-06',
    name: 'Mitra Regional 6',
    displayName: 'Mitra Wilayah 6',
    city: 'Dalam Tahap Persiapan',
    province: 'Ekspansi Regional',
    roleLabel: 'Segera Hadir',
    status: 'DRAFT',
    desc: 'Wilayah layanan kemitraan Kibarnesia yang sedang dalam tahap persiapan operasional. Seluruh konsultasi dan pengajuan program saat ini dilayani langsung oleh tim Kantor Pusat Pontianak.',
    address: 'Koordinasi melalui Kantor Pusat Pontianak',
    picNames: 'Tim Kantor Pusat Pontianak',
    whatsapp: '+62 882-1013-1313',
  },
  {
    id: '07',
    slug: 'mitra-regional-07',
    name: 'Mitra Regional 7',
    displayName: 'Mitra Wilayah 7',
    city: 'Dalam Tahap Persiapan',
    province: 'Ekspansi Regional',
    roleLabel: 'Segera Hadir',
    status: 'DRAFT',
    desc: 'Wilayah layanan kemitraan Kibarnesia yang sedang dalam tahap persiapan operasional. Seluruh konsultasi dan pengajuan program saat ini dilayani langsung oleh tim Kantor Pusat Pontianak.',
    address: 'Koordinasi melalui Kantor Pusat Pontianak',
    picNames: 'Tim Kantor Pusat Pontianak',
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
    kicker: 'Dampak Sosial, 2025',
    year: '2025',
    title: 'Program Teman Pintar Indonesia: NgeBranding Bisnis Modal Ngonten',
    subtitle:
      'Kolaborasi strategis bersama PT XLSMART Telecom Sejahtera Tbk dalam memperkuat literasi digital, penciptaan merek, dan storytelling bagi pelaku UMKM Pontianak dan Kalimantan Barat.',
    client: 'PT XLSMART Telecom Sejahtera Tbk',
    location: 'VidoHouse Pontianak, Kalimantan Barat',
    pillarLabel: 'Kibar Consulting dan KTC',
    pillarId: '03',
    dateDisplay: '3 dan 10 Juni 2025',
    pressSource: 'ANTARA News Kalbar dan Sindomakassar',
    heroImage: KIBARNESIA_MEDIA.xlsmartWorkshop,
    secondaryImage: KIBARNESIA_MEDIA.xlsmartNellyStage,
    heroAlt:
      'Peserta UMKM Pontianak bersama Wakil Wali Kota Pontianak Norhasanah Bahasan, Alwa Rerizia, Oki Nurlaila, dan Nelly Kusnandar pada Workshop XLSMART dan Kibarnesia',
    keyMetrics: [
      { value: '50+', label: 'Pelaku UMKM Lokal Hadir' },
      { value: '2 Sesi', label: 'Pelaksanaan 3 dan 10 Juni 2025' },
      { value: '3 Pelatih', label: 'Alwa, Nelly, dan Oki Nurlaila' },
    ],
    quote: {
      text: 'Saya apresiasi terhadap sinergi XLSMART, Kibarnesia, dan semua pihak dalam mendukung Teman UMKM Kalbar agar terus tumbuh. Kegiatan ini menjadi ruang edukatif dan aplikatif bagi pelaku UMKM dalam menggali potensi branding digital.',
      author: 'Norhasanah Bahasan',
      role: 'Wakil Wali Kota Pontianak, dikutip dari ANTARA News Kalbar',
    },
    sections: [
      {
        code: 'Latar Belakang Kolaborasi',
        heading: 'Mendorong UMKM Kalimantan Barat Naik Kelas di Pasar Digital',
        body: 'Pelaku UMKM di Pontianak dan sekitarnya memiliki kualitas produk lokal yang kuat, namun masih membutuhkan pendekatan aplikatif untuk membangun identitas merek, memproduksi konten relevan, serta menyusun storytelling yang meyakinkan pelanggan digital.',
      },
      {
        code: 'Pendekatan Lapangan',
        heading: 'Lokakarya Dua Sesi Berbasis Praktik Langsung di VidoHouse Pontianak',
        body: 'Bersama Head of Corporate Communications dan CSR XLSMART Dani Miftahul Akhyar, tiga praktisi Kibarnesia yaitu Alwa Rerizia, Nelly Kusnandar, serta Oki Nurlaila membimbing peserta secara langsung pada 3 Juni dan 10 Juni 2025.',
      },
      {
        code: 'Fokus Materi',
        heading: 'Kurikulum Branding, Storytelling, dan Optimasi Konten',
        bullets: [
          'Fundamental penciptaan merek dan pemetaan keunikan produk UMKM daerah.',
          'Teknik storytelling produk dan praktik produksi konten dengan perangkat harian.',
          'Strategi pemasaran digital berbiaya efisien untuk perluasan pasar lokal maupun nasional.',
        ],
      },
    ],
    relatedCertCode: 'KBR-2025-XLSMART-001',
  },
  {
    slug: 'imigrasi',
    kicker: 'Layanan Publik, 2025',
    year: '2025',
    title: 'Pelatihan Public Speaking dan Best Service Kantor Imigrasi Kelas I TPI Pontianak',
    subtitle:
      'Penguatan standar komunikasi prima, empati layanan, dan kepercayaan diri petugas garda depan pelayanan paspor serta keimigrasian di Kota Pontianak.',
    client: 'Kantor Imigrasi Kelas I TPI Pontianak',
    location: 'Kota Pontianak, Kalimantan Barat',
    pillarLabel: 'Kibar Training Center',
    pillarId: '01',
    dateDisplay: '2025',
    pressSource: 'RRI Pontianak dan Pontianak News',
    heroImage: KIBARNESIA_MEDIA.imigrasiStage,
    heroAlt:
      'Coach Alwa Rerizia membawakan materi Best Service dan Public Speaking di hadapan petugas pelayanan Kantor Imigrasi Kelas I TPI Pontianak',
    keyMetrics: [
      { value: 'Pemerintahan', label: 'Instansi Layanan Publik' },
      { value: '100%', label: 'Praktik Simulasi Petugas' },
      { value: 'BNSP', label: 'Standar Pelatih Tersertifikasi' },
    ],
    sections: [
      {
        code: 'Tantangan Pelayanan Publik',
        heading: 'Menghadirkan Pelayanan Keimigrasian yang Humanis dan Ramah',
        body: 'Petugas pelayanan publik berhadapan langsung dengan pemohon paspor dan layanan keimigrasian setiap hari. Kejelasan informasi, kontrol intonasi, serta empati menjadi faktor penentu kepuasan masyarakat terhadap citra instansi.',
      },
      {
        code: 'Intervensi Pelatihan',
        heading: 'Pelatihan Komunikasi Empatik dan Etika Layanan Berbasis Skenario',
        body: 'Dipandu langsung oleh Pendiri Kibarnesia Coach Alwa Rerizia, sesi dilaksanakan secara interaktif dengan simulasi penanganan pertanyaan masyarakat, pengendalian situasi kritis, dan penguatan bahasa tubuh profesional.',
      },
      {
        code: 'Hasil Kompetensi',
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
    kicker: 'Sinergi Akademik, 2024',
    year: '2024',
    title: 'MoU Universitas BSI Kampus Pontianak dan Sinergi Nasional BSI DiginoFest',
    subtitle:
      'Kesepakatan resmi menjembatani dunia kampus dan kebutuhan industri melalui seminar kewirausahaan, pemetaan karier, rekrutmen kampus, lokakarya, serta program magang.',
    client: 'Universitas Bina Sarana Informatika Pontianak',
    location: 'Atrium Gaia Mall Pontianak dan Jakarta',
    pillarLabel: 'Kibar Academy dan Consulting',
    pillarId: '04',
    dateDisplay: '5 Juli 2024',
    pressSource: 'BSI News dan Republika Online',
    heroImage: KIBARNESIA_MEDIA.bsiMouSigning,
    secondaryImage: KIBARNESIA_MEDIA.diginofestLeaders,
    heroAlt:
      'Penandatanganan MoU Universitas BSI Kampus Pontianak oleh Ir. Eri Bayu Pratama bersama CEO Kibarnesia Nelly Kusnandar dan Founder Alwa Rerizia',
    keyMetrics: [
      { value: '5 Juli 2024', label: 'Penandatanganan MoU Resmi' },
      { value: 'Berkelanjutan', label: 'Program Seminar dan Kompetisi' },
      { value: 'Nasional', label: 'Pontianak hingga Jakarta' },
    ],
    quote: {
      text: 'Dengan dukungan dari Kibarnesia, kami berharap mahasiswa dapat lebih siap menghadapi tantangan dunia kerja melalui program pelatihan, workshop, dan magang yang relevan dengan kebutuhan industri terkini.',
      author: 'Ir. Eri Bayu Pratama',
      role: 'Kepala Kampus Universitas BSI Kampus Pontianak, dikutip dari BSI News',
    },
    sections: [
      {
        code: 'Penandatanganan Resmi',
        heading: 'Sinergi Strategis di Atrium Gaia Mall, 5 Juli 2024',
        body: 'Nota Kesepahaman ditandatangani langsung oleh Ir. Eri Bayu Pratama selaku Kepala Kampus Universitas BSI Kampus Pontianak dan Nelly Kusnandar selaku CEO Kibarnesia, didampingi Pendiri Alwa Rerizia.',
      },
      {
        code: 'Kolaborasi Berkelanjutan',
        heading: 'Dari Seminar Wajib Entrepreneur hingga BSI DiginoFest Jakarta',
        body: 'Kemitraan mencakup keterlibatan aktif Kibarnesia pada bursa kerja dan magang BSI DiginoFest di Jakarta, Wiramuda Business Competition, serta kuliah umum yang mendorong mahasiswa bertransformasi menjadi pencipta lapangan kerja.',
      },
      {
        code: 'Ruang Lingkup Program',
        heading: 'Pilar Kolaborasi Kampus',
        bullets: [
          'Pemetaan karier dan pembekalan keterampilan siap kerja bagi mahasiswa tingkat akhir.',
          'Seminar kewirausahaan dan pendampingan inkubator bisnis mahasiswa.',
          'Penyaluran magang industri dan rekrutmen talenta muda bersama ekosistem Kibarnesia.',
        ],
      },
    ],
  },
  {
    slug: 'genberkibar',
    kicker: 'Komunitas Pemuda, 2026',
    year: '2026',
    title: 'GenBerkibar dan Pertemuan Perdana Kibar Ambassador Batch 10',
    subtitle:
      'Wadah binaan resmi Kibarnesia untuk melahirkan duta komunikasi, public speaking, dan kepemimpinan muda dari lintas kampus dan sekolah unggulan Kalimantan Barat.',
    client: 'Komunitas GenBerkibar',
    location: 'Gara Gara Coffee, Kota Pontianak',
    pillarLabel: 'Sekolah Public Speaking dan Academy',
    pillarId: '02',
    dateDisplay: '13 Juni 2026',
    pressSource: 'Jejaring Kalbar',
    heroImage: KIBARNESIA_MEDIA.kibarAmbassador10,
    heroAlt: 'Delegasi terpilih Kibar Ambassador Batch 10 komunitas GenBerkibar binaan Kibarnesia di Pontianak',
    keyMetrics: [
      { value: '16 Tahun', label: 'Perjalanan Kibarnesia' },
      { value: 'Batch 10', label: 'Regenerasi Kibar Ambassador' },
      { value: '9 Delegasi', label: 'UNTAN, IAIN, SMAN 2, MAN 3' },
    ],
    sections: [
      {
        code: 'Ekosistem Pembinaan',
        heading: 'Mencetak Generasi Berkibar Berdaya Saing Nasional',
        body: 'Selama enam belas tahun kiprahnya, Kibarnesia telah melahirkan ratusan ribu alumni dari berbagai program pelatihan bersama pelatih tersertifikasi BNSP. Melalui GenBerkibar, pemuda yang memiliki minat komunikasi mendapatkan ruang aktualisasi nyata.',
      },
      {
        code: 'Pertemuan Perdana',
        heading: 'Mengenal Kibarnesia: Siap Berkibar Bersama Membantu Generasi Berkibar',
        body: 'Diselenggarakan pada Sabtu, 13 Juni 2026 di Pontianak, pertemuan perdana ini mempertemukan sembilan Kibar Ambassador terpilih dari Universitas Tanjungpura, IAIN Pontianak, SMAN 2 Pontianak, MAN 3 Pontianak, dan institusi pendidikan lainnya.',
      },
      {
        code: 'Kontribusi Program',
        heading: 'Peran Strategis Kibar Ambassador',
        bullets: [
          'Pendampingan langsung pengembangan diri, public speaking, dan kepemimpinan.',
          'Keterlibatan aktif sebagai tim pendukung agenda pelatihan dan acara Kibarnesia.',
          'Penguatan jejaring komunikasi antarmahasiswa dan pelajar Kalimantan Barat.',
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
    kicker: 'Kibar Training Center',
    title: 'Service Excellence dan Komunikasi Empatik',
    meta: 'Tatap muka atau hybrid, 2 hari intensif',
    description:
      'Standarisasi komunikasi garda depan instansi layanan publik seperti Kantor Imigrasi Pontianak dan tim layanan pelanggan korporasi.',
    footerTag: 'Program Korporasi',
    actionType: 'estimate',
    searchKeywords: 'komunikasi empatik service excellence layanan publik frontliner imigrasi ktc',
    targetAudience: 'ASN Pelayanan Publik, Layanan Pelanggan Perbankan, BUMN, dan Korporasi',
    syllabus: [
      'Pola pikir layanan prima dan standar etika pelayanan humanis',
      'Teknik intonasi vokal, artikulasi, dan bahasa tubuh profesional',
      'Komunikasi empatik serta penanganan keluhan masyarakat dan pelanggan',
      'Simulasi praktik loket dan evaluasi umpan balik langsung',
    ],
    outcomes: [
      'Standar respons layanan prima yang terukur',
      'Laporan asesmen kesiapan petugas',
      'Sertifikat resmi terverifikasi daring',
    ],
  },
  {
    id: 'prog-2',
    pillar: 'sps',
    pillarId: '02',
    format: 'public_class',
    kicker: 'Sekolah Public Speaking',
    title: 'Sekolah Public Speaking, MC, dan Personal Branding',
    meta: 'Tatap muka atau privat, anak hingga dewasa',
    description:
      'Program inti sejak 2010 untuk membangun kepercayaan diri, teknik vokal, penguasaan panggung, dan komunikasi persuasif.',
    footerTag: 'Kelas Terbuka',
    actionType: 'wa',
    searchKeywords: 'sekolah public speaking mc broadcasting personal branding vokal panggung sps borneo talent',
    targetAudience: 'Profesional, Eksekutif, Mahasiswa, Pelajar, serta Calon Pembawa Acara',
    syllabus: [
      'Mengatasi gugup dan fondasi psikologi panggung',
      'Teknik pernapasan diafragma, vokal, dan artikulasi yang jelas',
      'Struktur presentasi persuasif dan teknik Master of Ceremony',
      'Personal branding dan simulasi panggung dengan rekaman evaluasi',
    ],
    outcomes: [
      'Kepercayaan diri terukur saat berbicara di depan publik',
      'Portofolio video praktik dan umpan balik pelatih',
      'Akses jejaring komunitas alumni GenBerkibar',
    ],
  },
  {
    id: 'prog-3',
    pillar: 'consulting',
    pillarId: '03',
    format: 'consulting',
    kicker: 'Kibar Consulting',
    title: 'Pendampingan CSR UMKM: Branding dan Storytelling Digital',
    meta: 'Hybrid, skema Teman Pintar Indonesia',
    description:
      'Perancangan dan pelaksanaan program pemberdayaan UMKM berbasis penciptaan merek, konten digital, dan storytelling.',
    footerTag: 'Kemitraan CSR',
    actionType: 'estimate',
    searchKeywords: 'pendampingan program csr umkm digital marketing branding xlsmart ngonten storytelling consulting',
    targetAudience: 'Tim CSR Korporasi, BUMN, Dinas Koperasi dan UMKM, serta Komunitas Wirausaha',
    syllabus: [
      'Audit produk dan penajaman identitas merek',
      'NgeBranding Bisnis Modal Ngonten dan teknik storytelling',
      'Strategi pemasaran digital berbiaya efisien',
      'Pendampingan lapangan dan dokumentasi laporan dampak CSR',
    ],
    outcomes: [
      'Peningkatan kapabilitas konten dan merek UMKM binaan',
      'Penyelenggaraan acara terintegrasi bersama tim Kibarnesia',
      'Laporan dampak program siap publikasi media',
    ],
  },
  {
    id: 'prog-4',
    pillar: 'academy',
    pillarId: '04',
    format: 'certification',
    kicker: 'Kibar Academy',
    title: 'Program Vokasi dan Sertifikasi Kompetensi BNSP',
    meta: 'Tatap muka atau hybrid, sertifikat terverifikasi',
    description:
      'Inkubasi talenta siap kerja termasuk skema beasiswa Teach4Hope dan fasilitasi uji kompetensi bersama pelatih tersertifikasi BNSP.',
    footerTag: 'Sertifikasi Resmi',
    actionType: 'verify',
    searchKeywords: 'sertifikasi profesi bnsp kompetensi vokasi siap kerja teach4hope kitabisa academy',
    targetAudience: 'Pelatih Korporasi, Lulusan Baru, Penerima Beasiswa Vokasi, dan Profesional',
    syllabus: [
      'Pemetaan unit kompetensi berbasis SKKNI',
      'Pembekalan teknis, penyusunan portofolio, dan simulasi uji',
      'Pelaksanaan asesmen kompetensi dan pendampingan asesor',
      'Penerbitan sertifikat dan registrasi portal verifikasi Kibarnesia',
    ],
    outcomes: [
      'Validasi kompetensi terstandar industri dan BNSP',
      'Kode unik sertifikat dapat divalidasi oleh HRD',
      'Kesiapan karier dan penyerapan kerja lebih tinggi',
    ],
  },
  {
    id: 'prog-5',
    pillar: 'ktc',
    pillarId: '01',
    format: 'in_house',
    kicker: 'Kibar Training Center',
    title: 'Kepemimpinan Eksekutif, Penguatan Kapasitas, dan Penjualan',
    meta: 'Pelatihan internal, 2 hingga 3 hari',
    description:
      'Penguatan kepemimpinan manajerial, komunikasi tim lintas divisi, penguatan kapasitas, dan strategi negosiasi penjualan korporat.',
    footerTag: 'Program Korporasi',
    actionType: 'estimate',
    searchKeywords: 'kepemimpinan leadership sales marketing korporasi negosiasi capacity building ktc',
    targetAudience: 'Supervisor, Manajer Menengah, Tim Penjualan dan Pemasaran, serta Pemimpin Cabang',
    syllabus: [
      'Kepemimpinan adaptif dan komunikasi strategis eksekutif',
      'Penguatan kapasitas dan penyelarasan kinerja tim lintas fungsi',
      'Psikologi penjualan, presentasi bisnis, dan negosiasi korporat',
      'Penyusunan rencana aksi sembilan puluh hari pasca pelatihan',
    ],
    outcomes: [
      'Peningkatan kohesi tim dan kejelasan eksekusi target',
      'Panduan komunikasi dan negosiasi internal perusahaan',
      'Sesi evaluasi tindak lanjut bersama konsultan bisnis',
    ],
  },
  {
    id: 'prog-6',
    pillar: 'academy',
    pillarId: '04',
    format: 'consulting',
    kicker: 'Kibar Academy',
    title: 'Pelatihan Kecerdasan Menyeluruh, Pemetaan Karier, dan Kewirausahaan',
    meta: 'Tatap muka, kemitraan perguruan tinggi',
    description:
      'Pembinaan karakter, pola pikir pencipta lapangan kerja, kecerdasan emosional, dan kesiapan karier bagi mahasiswa serta penerima beasiswa.',
    footerTag: 'Sinergi Kampus',
    actionType: 'estimate',
    searchKeywords: 'holistic quotient training beasiswa mahasiswa kampus untan ubsi bsi diginofest entrepreneur',
    targetAudience: 'Perguruan Tinggi, Inkubator Bisnis Kampus, Organisasi Mahasiswa, dan Lembaga Beasiswa',
    syllabus: [
      'Pola pikir pencipta lapangan kerja di era ekonomi digital',
      'Kecerdasan intelektual, emosional, dan komunikasi menyeluruh',
      'Pemetaan karier, penguatan profil diri, dan simulasi wawancara kerja',
      'Akses program magang dan komunitas GenBerkibar',
    ],
    outcomes: [
      'Peningkatan kesiapan lulusan menghadapi industri',
      'Kolaborasi berkelanjutan berbasis kemitraan kampus dan industri',
      'Sertifikat pendamping terverifikasi digital',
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
    programTitle: 'CSR Teman Pintar Indonesia: NgeBranding Bisnis Modal Ngonten',
    pillarName: 'Kibar Consulting',
    partnerId: '01',
    partnerLabel: 'Pontianak',
    participants: 55,
    durationDays: 2,
    format: 'Offline Tatap Muka',
    picName: 'Dani Miftahul Akhyar',
    whatsapp: '+62 811-5500-2025',
    email: 'csr@xlsmart.co.id',
    estimatedRange: 'Rp 44.400.000 hingga Rp 55.500.000',
    status: 'DEAL',
    createdAt: '2025-06-03',
  },
  {
    id: 'lead-02',
    organization: 'Kantor Imigrasi Kelas I TPI Pontianak',
    programTitle: 'Pelatihan Public Speaking dan Best Service Petugas Pelayanan',
    pillarName: 'Kibar Training Center',
    partnerId: '01',
    partnerLabel: 'Pontianak',
    participants: 45,
    durationDays: 2,
    format: 'Offline Tatap Muka',
    picName: 'Bagian Kepegawaian dan Layanan Publik',
    whatsapp: '+62 812-5600-8890',
    email: 'sdm@imigrasipontianak.go.id',
    estimatedRange: 'Rp 31.500.000 hingga Rp 39.375.000',
    status: 'PROPOSAL',
    createdAt: '2025-07-05',
  },
  {
    id: 'lead-03',
    organization: 'Universitas BSI Kampus Pontianak',
    programTitle: 'MoU Sinergi Akademik, Pemetaan Karier, dan Seminar Kewirausahaan',
    pillarName: 'Kibar Academy',
    partnerId: '01',
    partnerLabel: 'Pontianak',
    participants: 120,
    durationDays: 2,
    format: 'Offline Tatap Muka',
    picName: 'Ir. Eri Bayu Pratama',
    whatsapp: '+62 813-4500-1122',
    email: 'pontianak@bsi.ac.id',
    estimatedRange: 'Rp 37.500.000 hingga Rp 46.875.000',
    status: 'DEAL',
    createdAt: '2024-07-05',
  },
  {
    id: 'lead-04',
    organization: 'Universitas Tanjungpura',
    programTitle: 'Pelatihan Kecerdasan Menyeluruh dan Kibar Ambassador',
    pillarName: 'Kibar Academy',
    partnerId: '01',
    partnerLabel: 'Pontianak',
    participants: 80,
    durationDays: 2,
    format: 'Offline Tatap Muka',
    picName: 'Unit Pengelola Beasiswa dan Kemahasiswaan',
    whatsapp: '+62 813-4500-8811',
    email: 'kemahasiswaan@untan.ac.id',
    estimatedRange: 'Rp 31.500.000 hingga Rp 39.375.000',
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
    number: '042/KTC-KBR/VI/2025',
    recipient: 'Rina Kusuma Wardani',
    org: 'Peserta UMKM Pontianak, Teman Pintar Indonesia',
    program: 'NgeBranding Bisnis Modal Ngonten dan Storytelling UMKM',
    scheme: 'Pemberdayaan CSR, Kibar Consulting bersama XLSMART',
    issuer: 'Kibarnesia Kantor Pusat Pontianak',
    partnerId: '01',
    date: '10 Juni 2025',
  },
  {
    code: 'KBR-2025-REVOKED-009',
    state: 'revoked',
    number: '019/SPS-KBR/VIII/2025',
    recipient: 'Sertifikat Dinonaktifkan',
    org: 'Status kepesertaan dibatalkan oleh penerbit',
    program: 'Public Speaking Eksekutif Angkatan IV',
    scheme: 'Public Speaking, Sekolah Public Speaking Kibarnesia',
    issuer: 'Kibarnesia Kantor Pusat Pontianak',
    partnerId: '01',
    date: '8 Agustus 2025',
  },
  {
    code: 'KBR-2026-UNTAN-014',
    state: 'active',
    number: '014/ACA-KBR/VI/2026',
    recipient: 'Ranggellita Triana P.',
    org: 'Delegasi Terpilih Universitas Tanjungpura, GenBerkibar',
    program: 'Kibar Ambassador Batch 10 dan Kepemimpinan Public Speaking',
    scheme: 'Kepemimpinan Muda, Kibar Academy',
    issuer: 'Kibarnesia Kantor Pusat Pontianak',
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
    action: 'Impor Sertifikat Massal',
    detail: '52 sertifikat XLSMART Teman Pintar diterbitkan',
    dateLabel: '10 Jun',
    actor: 'Admin Pusat',
  },
  {
    id: 'log-2',
    action: 'Pembaruan Status Klien',
    detail: 'Kantor Imigrasi Kelas I TPI Pontianak menjadi Proposal',
    dateLabel: '05 Jul',
    actor: 'Admin Pusat',
  },
  {
    id: 'log-3',
    action: 'Publikasi Studi Kasus',
    detail: 'Pertemuan Perdana Kibar Ambassador Batch 10 dipublikasikan',
    dateLabel: '13 Jun',
    actor: 'Admin Pusat',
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
  { outlet: 'ANTARA News Kalbar', topic: 'XLSMART dan Kibarnesia melatih lebih dari 50 UMKM Pontianak, Juni 2025' },
  { outlet: 'Tribun Pontianak', topic: 'Profil Coach Nelly Kusnandar dan Coach Alwa Rerizia' },
  { outlet: 'RRI Pontianak', topic: 'Pelatihan Public Speaking Petugas Imigrasi Kelas I TPI' },
  { outlet: 'Republika dan BSI News', topic: 'MoU Universitas BSI Pontianak dan BSI DiginoFest Jakarta' },
  { outlet: 'Jejaring Kalbar', topic: 'Enam Belas Tahun Kibarnesia dan Kibar Ambassador Batch 10, Juni 2026' },
];

export const OFFICIAL_CHANNELS = {
  whatsappPrimary: '6288210131313',
  whatsappPrimaryDisplay: '+62 882-1013-1313',
  callCenterSecondary: '+62 813-2665-6656',
  instagram: '@kibarnesia',
  website: 'www.kibarnesia.com',
  address: 'Jl. Sejahtera 1 No. 21A, Bangka Belitung Darat, Kec. Pontianak Tenggara, Kota Pontianak, Kalimantan Barat 78124',
  plusCode: 'W992+8G · Satelit',
  coordinates: {
    lat: -0.0816623,
    lng: 109.3513263,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/Kibarnesia/@-0.0816623,109.3513263,17z/data=!3m1!4b1!4m6!3m5!1s0x64ffb423ef8e0793:0x22e846e0870621d3!8m2!3d-0.0816623!4d109.3513263!16s%2Fg%2F11v60q572v',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=-0.0816623,109.3513263',
  googleMapsSatelliteEmbedUrl:
    'https://maps.google.com/maps?q=-0.0816623,109.3513263&t=k&z=18&ie=UTF8&iwloc=&output=embed',
};

export function buildGoogleMapsLinks(address: string, isHeadquarters = false) {
  if (isHeadquarters) {
    return {
      mapsUrl: OFFICIAL_CHANNELS.googleMapsUrl,
      directionsUrl: OFFICIAL_CHANNELS.googleMapsDirectionsUrl,
      satelliteEmbedUrl: OFFICIAL_CHANNELS.googleMapsSatelliteEmbedUrl,
      badgeLabel: OFFICIAL_CHANNELS.plusCode,
    };
  }
  const encoded = encodeURIComponent(address);
  return {
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encoded}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encoded}`,
    satelliteEmbedUrl: `https://maps.google.com/maps?q=${encoded}&t=k&z=17&ie=UTF8&iwloc=&output=embed`,
    badgeLabel: 'Citra Satelit',
  };
}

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
