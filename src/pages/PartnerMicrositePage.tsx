import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialReveal, SWISS_EASE } from '../components/MotionPrimitives';
import { SatelliteMapCard } from '../components/SatelliteMapCard';
import { useKibarnesia } from '../context/KibarnesiaContext';
import { buildGoogleMapsLinks, buildSmartWaUrl } from '../data/kibarnesiaData';

interface PartnerMicrositePageProps {
  slug: string;
  onNavigate: (path: string, anchor?: string) => void;
}

const LOCAL_PROGRAMS = [
  {
    id: 'lp-1',
    cat: 'in_house' as const,
    kicker: 'Kibar Training Center',
    title: 'Komunikasi Empatik dan Service Excellence',
    meta: 'Tatap muka, Pontianak dan sekitarnya',
    desc: 'Pelatihan terapan bagi petugas layanan publik dan tim layanan pelanggan perusahaan untuk meningkatkan kepuasan masyarakat.',
    tag: 'Korporasi dan Instansi',
    waText: 'Halo Kibarnesia Pontianak, kami tertarik program Service Excellence.',
  },
  {
    id: 'lp-2',
    cat: 'public_class' as const,
    kicker: 'Sekolah Public Speaking',
    title: 'Sekolah Public Speaking dan MC Eksekutif',
    meta: 'Tatap muka atau hybrid, Pontianak',
    desc: 'Kelas terstruktur untuk profesional, mahasiswa, dan pembicara publik dalam membangun artikulasi serta kepercayaan diri.',
    tag: 'Kelas Reguler dan Privat',
    waText: 'Halo Kibarnesia Pontianak, info jadwal Sekolah Public Speaking.',
  },
  {
    id: 'lp-3',
    cat: 'csr_program' as const,
    kicker: 'Kibar Consulting',
    title: 'Pendampingan UMKM dan Beasiswa Vokasi',
    meta: 'Pontianak dan Singkawang',
    desc: 'Pelaksanaan program tanggung jawab sosial perusahaan untuk literasi digital UMKM dan kesiapan kerja talenta muda.',
    tag: 'Kemitraan CSR',
    waText: 'Halo Kibarnesia Pontianak, kami ingin diskusi program CSR.',
  },
];

export function PartnerMicrositePage({ slug, onNavigate }: PartnerMicrositePageProps) {
  const { partners } = useKibarnesia();
  const shouldReduce = useReducedMotion();
  const [filter, setFilter] = useState<'all' | 'in_house' | 'public_class' | 'csr_program'>('all');

  const partnerIndex = partners.findIndex((p) => p.slug === slug);
  const resolvedIdx = partnerIndex >= 0 ? partnerIndex : 0;
  const partner = partners[resolvedIdx];
  const visiblePrograms = LOCAL_PROGRAMS.filter((p) => filter === 'all' || p.cat === filter);

  return (
    <main id="top" className="flex-1">
      {/* 1. Microsite Hero: Identitas Entitas Mitra */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 lg:py-14">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 font-headline text-label-sm text-ink-muted">
                <button type="button" onClick={() => onNavigate('/')} className="hover:text-on-surface">
                  Beranda
                </button>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_right
                </span>
                <span>Jaringan Mitra</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_right
                </span>
                <span className="text-primary-ink">{partner.name}</span>
              </div>

              <label className="flex items-center gap-2.5">
                <span className="font-headline text-label-sm text-ink-muted">Pilih Mitra</span>
                <select
                  value={partner.slug}
                  onChange={(e) => onNavigate(`/mitra/${e.target.value}`)}
                  className="min-h-11 pl-4 pr-9 py-1.5 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {partners.map((p) => (
                    <option key={p.id} value={p.slug}>
                      {p.status === 'AKTIF' ? p.name : `${p.name} (Segera Hadir)`}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm tabular-nums">
                    Mitra {resolvedIdx + 1} dari {partners.length}
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-surface-paper border border-outline font-body text-label-sm text-ink-muted">
                    {partner.province}
                  </span>
                </div>

                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  {partner.displayName}
                </h1>

                <p className="font-body text-body-lg text-ink-secondary max-w-prose text-pretty">{partner.desc}</p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildSmartWaUrl(
                      `Halo tim ${partner.displayName}, kami ingin berkonsultasi mengenai program Kibarnesia.`,
                      partner.whatsapp
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_outward
                    </span>
                    <span className="font-headline text-label-lg">
                      Hubungi Tim {partner.status === 'AKTIF' ? partner.city.split(',')[0] : 'Pusat'}
                    </span>
                  </a>
                  <a
                    href="#program-lokal"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('program-lokal')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-on-surface/40 transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-headline text-label-lg">Lihat Program Aktif</span>
                  </a>
                </div>
              </div>

              {/* Entity Metadata Card (5 Cols) */}
              <div className="lg:col-span-5 bg-surface-paper border border-outline rounded-3xl p-6 flex flex-col gap-4">
                <span className="font-headline text-label-sm text-primary-ink border-b border-outline pb-3">
                  Informasi Mitra Resmi
                </span>
                <div className="flex flex-col gap-3 divide-y divide-outline">
                  <div className="flex flex-col gap-1">
                    <span className="font-headline text-label-sm text-ink-muted">Alamat Resmi</span>
                    {partner.status === 'AKTIF' ? (
                      <a
                        href={buildGoogleMapsLinks(partner.address, partner.id === '01').mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-body-md text-on-surface hover:text-primary-ink hover:underline underline-offset-4 transition-colors"
                      >
                        {partner.address}
                      </a>
                    ) : (
                      <span className="font-body text-body-md text-on-surface">{partner.address}</span>
                    )}
                  </div>
                  <div className="pt-3 flex flex-col gap-1">
                    <span className="font-headline text-label-sm text-ink-muted">Penanggung Jawab</span>
                    <span className="font-body text-body-md text-on-surface">{partner.picNames}</span>
                  </div>
                  <div className="pt-3 flex flex-col gap-1">
                    <span className="font-headline text-label-sm text-ink-muted">Kontak Resmi</span>
                    <span className="font-body text-body-md text-on-surface tabular-nums">
                      {partner.whatsapp}
                      {partner.secondaryPhone ? `, ${partner.secondaryPhone}` : ''}
                    </span>
                  </div>
                  {partner.status === 'AKTIF' && (
                    <div className="pt-3">
                      <SatelliteMapCard
                        title={partner.displayName}
                        address={partner.address}
                        isHeadquarters={partner.id === '01'}
                        heightClassName="h-36"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Program Wilayah */}
      <section id="program-lokal" className="scroll-mt-20 border-b border-outline bg-surface-paper py-section-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-outline mb-8">
            <div className="flex flex-col gap-2">
              <span className="font-headline text-eyebrow text-primary-ink">Program Wilayah</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Layanan{' '}
                <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                  {partner.name}
                </em>
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface border border-outline p-1"
              role="tablist"
              aria-label="Filter Program Mitra"
            >
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'in_house', label: 'Pelatihan Internal' },
                  { id: 'public_class', label: 'Public Speaking' },
                  { id: 'csr_program', label: 'CSR dan Vokasi' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-10 px-4 py-1.5 rounded-full font-headline text-label-sm transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'text-ink-secondary hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            <AnimatePresence mode="popLayout">
              {visiblePrograms.map((item) => (
                <motion.article
                  key={item.id}
                  layout={!shouldReduce}
                  initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: SWISS_EASE }}
                  className="bg-surface border border-outline rounded-3xl p-6 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex flex-col gap-1.5">
                      <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                        {item.kicker}
                      </span>
                      <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                      <p className="font-body text-label-sm text-ink-muted">{item.meta}</p>
                    </header>
                    <p className="font-body text-body-md text-ink-secondary">{item.desc}</p>
                  </div>
                  <footer className="pt-4 border-t border-outline flex items-center justify-between">
                    <span className="font-body text-label-sm text-ink-muted">{item.tag}</span>
                    <a
                      href={buildSmartWaUrl(item.waText, partner.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary-ink hover:underline min-h-11"
                    >
                      <span>Tanya Tim</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </footer>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. Kolaborasi Lokal Pontianak & Kalimantan Barat */}
      <section className="bg-surface py-section-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col gap-2 pb-6 border-b border-outline mb-8">
            <span className="font-headline text-eyebrow text-primary-ink">Kolaborasi Wilayah</span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Instansi dan Mitra di Kalimantan Barat
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="border border-outline rounded-3xl p-6 bg-surface-paper/50 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                  GenBerkibar dan UNTAN, 13 Juni 2026
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  Kibar Ambassador Batch 10 dan Pembinaan Mahasiswa
                </h3>
                <p className="font-body text-body-md text-ink-secondary">
                  Pembinaan kepemimpinan, public speaking, dan komunitas GenBerkibar bagi mahasiswa Universitas
                  Tanjungpura, IAIN Pontianak, SMAN 2, dan MAN 3 Pontianak.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/studi-kasus/genberkibar')}
                className="self-start inline-flex items-center gap-1.5 font-headline text-label-sm text-primary-ink hover:underline"
              >
                <span>Baca Dokumentasi</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="border border-outline rounded-3xl p-6 bg-surface-paper/50 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                  Universitas BSI Kampus Pontianak, 5 Juli 2024
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">MoU Sinergi Akademik dan Industri</h3>
                <p className="font-body text-body-md text-ink-secondary">
                  Penandatanganan MoU resmi bersama Ir. Eri Bayu Pratama dan CEO Nelly Kusnandar di Atrium Gaia Mall
                  untuk pemetaan karier, lokakarya, dan penyaluran magang.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/studi-kasus/ubsi')}
                className="self-start inline-flex items-center gap-1.5 font-headline text-label-sm text-primary-ink hover:underline"
              >
                <span>Baca Dokumentasi</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
