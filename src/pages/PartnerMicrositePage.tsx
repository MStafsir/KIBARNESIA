import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialReveal, SWISS_EASE } from '../components/MotionPrimitives';
import { useKibarnesia } from '../context/KibarnesiaContext';
import { buildSmartWaUrl } from '../data/kibarnesiaData';

interface PartnerMicrositePageProps {
  slug: string;
  onNavigate: (path: string, anchor?: string) => void;
}

const LOCAL_PROGRAMS = [
  {
    id: 'lp-1',
    cat: 'in_house' as const,
    kicker: 'IN-HOUSE · KTC',
    title: 'Komunikasi Empatik & Service Excellence',
    meta: 'Offline · Pontianak & Sekitarnya',
    desc: 'Pelatihan terapan bagi petugas layanan publik dan frontliner perusahaan untuk meningkatkan kepuasan layanan.',
    tag: 'B2B / B2G',
    waText: 'Halo Kibarnesia Pontianak, kami tertarik program Service Excellence.',
  },
  {
    id: 'lp-2',
    cat: 'public_class' as const,
    kicker: 'PUBLIC CLASS · SPS',
    title: 'Sekolah Public Speaking & MC Eksekutif',
    meta: 'Offline / Hybrid · Pontianak HQ',
    desc: 'Kelas terstruktur untuk profesional, mahasiswa, dan pembicara publik dalam membangun artikulasi dan kepercayaan diri.',
    tag: 'REGULER / PRIVAT',
    waText: 'Halo Kibarnesia Pontianak, info jadwal Sekolah Public Speaking.',
  },
  {
    id: 'lp-3',
    cat: 'csr_program' as const,
    kicker: 'CSR & VOKASI · CONSULTING',
    title: 'Pendampingan UMKM & Beasiswa Vokasi',
    meta: 'Pontianak & Singkawang',
    desc: 'Eksekusi program tanggung jawab sosial perusahaan untuk literasi digital UMKM dan kesiapan kerja talenta muda.',
    tag: 'KEMITRAAN CSR',
    waText: 'Halo Kibarnesia Pontianak, kami ingin diskusi program CSR.',
  },
];

export function PartnerMicrositePage({ slug, onNavigate }: PartnerMicrositePageProps) {
  const { partners } = useKibarnesia();
  const shouldReduce = useReducedMotion();
  const [filter, setFilter] = useState<'all' | 'in_house' | 'public_class' | 'csr_program'>('all');

  const partner = partners.find((p) => p.slug === slug) || partners[0];
  const visiblePrograms = LOCAL_PROGRAMS.filter((p) => filter === 'all' || p.cat === filter);

  return (
    <main id="top" className="flex-1">
      {/* 1. Microsite Hero: Identitas Entitas Mitra */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 lg:py-14">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-mono-index text-ink-muted uppercase">
                <button type="button" onClick={() => onNavigate('/')} className="hover:text-on-surface uppercase">
                  HOLDING
                </button>
                <span aria-hidden="true">/</span>
                <span>MITRA</span>
                <span aria-hidden="true">/</span>
                <span className="text-primary">{partner.slug.toUpperCase()}</span>
              </div>

              <label className="flex items-center gap-2">
                <span className="font-mono text-mono-index text-ink-muted uppercase">PILIH MITRA:</span>
                <select
                  value={partner.slug}
                  onChange={(e) => onNavigate(`/mitra/${e.target.value}`)}
                  className="min-h-11 pl-3 pr-8 py-1.5 rounded-sm bg-surface border border-outline font-mono text-mono-index text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {partners.map((p) => (
                    <option key={p.id} value={p.slug}>
                      {p.id} · {p.name} ({p.status})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-primary-tint text-on-primary-tint font-mono text-mono-index uppercase tabular-nums">
                    MITRA {partner.id} / 07 · {partner.roleLabel.toUpperCase()}
                  </span>
                  <span className="font-mono text-mono-index text-ink-muted uppercase">{partner.province}</span>
                </div>

                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  {partner.displayName}
                </h1>

                <p className="font-body text-body-lg text-ink-secondary max-w-prose text-pretty">{partner.desc}</p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={buildSmartWaUrl(
                      `Halo PIC ${partner.displayName}, kami ingin berkonsultasi program.`,
                      partner.whatsapp
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_outward
                    </span>
                    <span className="font-headline text-label-lg">Smart WA PIC {partner.city.split(',')[0]}</span>
                  </a>
                  <a
                    href="#program-lokal"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('program-lokal')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-sm bg-surface text-on-surface border border-outline hover:border-on-surface transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-headline text-label-lg">Lihat Program Aktif</span>
                  </a>
                </div>
              </div>

              {/* Entity Metadata Card (5 Cols) */}
              <div className="lg:col-span-5 bg-surface-paper border border-outline rounded p-6 flex flex-col gap-4">
                <span className="font-mono text-mono-index text-primary uppercase border-b border-outline pb-3">
                  PROFIL ENTITAS TERVERIFIKASI
                </span>
                <div className="flex flex-col gap-3 divide-y divide-outline">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-index text-ink-muted uppercase">ALAMAT RESMI</span>
                    <span className="font-body text-body-md text-on-surface">{partner.address}</span>
                  </div>
                  <div className="pt-3 flex flex-col gap-1">
                    <span className="font-mono text-mono-index text-ink-muted uppercase">PIMPINAN &amp; PIC WILAYAH</span>
                    <span className="font-body text-body-md text-on-surface">{partner.picNames}</span>
                  </div>
                  <div className="pt-3 flex flex-col gap-1">
                    <span className="font-mono text-mono-index text-ink-muted uppercase">KONTAK SMART WA &amp; CALL CENTER</span>
                    <span className="font-mono text-body-md text-on-surface tabular-nums">
                      {partner.whatsapp}
                      {partner.secondaryPhone ? ` · ${partner.secondaryPhone}` : ''}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Program & Batch Aktif Wilayah */}
      <section id="program-lokal" className="border-b border-outline bg-surface-paper py-section-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-outline mb-8">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-index text-primary uppercase">KATALOG LOKAL MITRA</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Program &amp; Layanan {partner.name}
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter Program Mitra">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'in_house', label: 'In-House B2B' },
                  { id: 'public_class', label: 'Public Speaking' },
                  { id: 'csr_program', label: 'CSR & Vokasi' },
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
                    className={`min-h-11 px-4 py-2 rounded-sm font-headline text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface border border-outline text-ink-secondary hover:text-on-surface'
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
                  className="bg-surface border border-outline rounded p-6 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex flex-col gap-1">
                      <span className="font-mono text-mono-index text-primary uppercase">{item.kicker}</span>
                      <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                      <p className="font-body text-label-sm text-ink-muted">{item.meta}</p>
                    </header>
                    <p className="font-body text-body-md text-ink-secondary">{item.desc}</p>
                  </div>
                  <footer className="pt-4 border-t border-outline flex items-center justify-between">
                    <span className="font-mono text-mono-index text-ink-muted">{item.tag}</span>
                    <a
                      href={buildSmartWaUrl(item.waText, partner.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary hover:text-primary-hover min-h-11"
                    >
                      <span>Tanya PIC</span>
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

      {/* 3. Rekam Jejak Lokal Pontianak & Kalimantan Barat */}
      <section className="bg-surface py-section-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col gap-2 pb-6 border-b border-outline mb-8">
            <span className="font-mono text-mono-index text-primary uppercase">JEJAK KOLABORASI LOKAL</span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Instansi &amp; Mitra di Kalimantan Barat (2024—2026)
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="border border-outline rounded p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-index text-primary uppercase">
                  GENBERKIBAR &amp; UNTAN · 13 JUNI 2026
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  Kibar Ambassador Batch 10 &amp; Pembinaan Mahasiswa
                </h3>
                <p className="font-body text-body-md text-ink-secondary">
                  Pembinaan kepemimpinan, public speaking, dan komunitas GenBerkibar bagi mahasiswa Universitas
                  Tanjungpura, IAIN Pontianak, SMAN 2 &amp; MAN 3 Pontianak.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/studi-kasus/genberkibar')}
                className="self-start font-mono text-mono-index text-primary hover:underline uppercase"
              >
                Baca Dokumentasi →
              </button>
            </div>

            <div className="border border-outline rounded p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-index text-primary uppercase">
                  UNIVERSITAS BSI KAMPUS PONTIANAK · 5 JULI 2024
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">MoU Sinergi Akademik &amp; Industri</h3>
                <p className="font-body text-body-md text-ink-secondary">
                  Penandatanganan MoU resmi bersama Ir. Eri Bayu Pratama dan CEO Nelly Kusnandar di Atrium Gaia Mall
                  untuk career mapping, workshop, dan penyaluran magang.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/studi-kasus/ubsi')}
                className="self-start font-mono text-mono-index text-primary hover:underline uppercase"
              >
                Baca Dokumentasi MoU →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
