import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialReveal, SWISS_EASE } from '../components/MotionPrimitives';
import { CATALOG_PROGRAMS, ProgramItem, buildSmartWaUrl } from '../data/kibarnesiaData';
import { filterPrograms } from '../utils/kibarnesiaLogic';

interface CatalogPageProps {
  onNavigate: (path: string, anchor?: string) => void;
}

export function CatalogPage({ onNavigate }: CatalogPageProps) {
  const shouldReduce = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [pillarFilter, setPillarFilter] = useState<'all' | 'ktc' | 'sps' | 'consulting' | 'academy'>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | 'in_house' | 'public_class' | 'consulting' | 'certification'>('all');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const filteredPrograms = useMemo(
    () =>
      filterPrograms(CATALOG_PROGRAMS, {
        query: searchQuery,
        pillar: pillarFilter,
        format: formatFilter,
      }),
    [searchQuery, pillarFilter, formatFilter]
  );

  useEffect(() => {
    if (!selectedProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProgram]);

  const hasActiveFilter = searchQuery.trim().length > 0 || pillarFilter !== 'all' || formatFilter !== 'all';

  const handleReset = () => {
    setSearchQuery('');
    setPillarFilter('all');
    setFormatFilter('all');
  };

  return (
    <main id="katalog" className="flex-1 bg-surface-paper">
      {/* Page Header */}
      <section className="bg-surface border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 lg:py-14">
          <EditorialReveal className="flex flex-col gap-4 max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-mono-index text-ink-muted uppercase">
              <button type="button" onClick={() => onNavigate('/')} className="hover:text-on-surface uppercase">
                HOLDING
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-primary">KATALOG PROGRAM</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Direktori Pelatihan, Konsultasi &amp; Sertifikasi Kibarnesia
            </h1>
            <p className="font-body text-body-lg text-ink-secondary text-pretty">
              Telusuri seluruh program lintas empat pilar bisnis untuk kebutuhan korporasi, instansi pemerintah,
              akademisi, dan pengembangan profesional. Klik kartu program untuk meninjau silabus terstruktur.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Multi-Dimensional Filter Bar */}
      <section className="bg-surface border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <label className="md:col-span-5 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">CARI PROGRAM</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-ink-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari topik pelatihan, public speaking, BNSP, XLSMART..."
                  className="w-full min-h-11 pl-10 pr-3.5 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </label>

            <label className="md:col-span-4 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">PILAR UNIT BISNIS</span>
              <select
                value={pillarFilter}
                onChange={(e) => setPillarFilter(e.target.value as typeof pillarFilter)}
                className="min-h-11 pl-3.5 pr-9 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="all">Semua Pilar (04)</option>
                <option value="ktc">Kibar Training Center (KTC)</option>
                <option value="sps">Sekolah Public Speaking (SPS)</option>
                <option value="consulting">Kibar Consulting</option>
                <option value="academy">Kibar Academy</option>
              </select>
            </label>

            <label className="md:col-span-3 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">FORMAT</span>
              <select
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value as typeof formatFilter)}
                className="min-h-11 pl-3.5 pr-9 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="all">Semua Format</option>
                <option value="in_house">In-House B2B</option>
                <option value="public_class">Public Class</option>
                <option value="consulting">Konsultasi / CSR</option>
                <option value="certification">Sertifikasi</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Program Grid */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-mono-index text-ink-muted uppercase tabular-nums">
              MENAMPILKAN {filteredPrograms.length} PROGRAM
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleReset}
                className="font-mono text-mono-index text-primary hover:underline min-h-11 px-2"
              >
                RESET FILTER
              </button>
            )}
          </div>

          {filteredPrograms.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              <AnimatePresence mode="popLayout">
                {filteredPrograms.map((item) => (
                  <motion.article
                    key={item.id}
                    layout={!shouldReduce}
                    initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: SWISS_EASE }}
                    className="bg-surface border border-outline hover:border-on-surface/50 rounded p-6 flex flex-col justify-between gap-6 transition-colors"
                  >
                    <div className="flex flex-col gap-3">
                      <header className="flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-primary uppercase">{item.kicker}</span>
                        <h2 className="font-headline text-title-lg text-on-surface">{item.title}</h2>
                        <p className="font-body text-label-sm text-ink-muted">{item.meta}</p>
                      </header>
                      <p className="font-body text-body-md text-ink-secondary">{item.description}</p>
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(item)}
                        className="self-start inline-flex items-center gap-1 font-mono text-mono-index text-ink-secondary hover:text-primary uppercase pt-1"
                      >
                        <span>Lihat Silabus ({item.syllabus.length} Modul)</span>
                        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                          open_in_full
                        </span>
                      </button>
                    </div>
                    <footer className="pt-4 border-t border-outline flex items-center justify-between gap-3">
                      <span className="font-mono text-mono-index text-ink-muted">{item.footerTag}</span>
                      {item.actionType === 'wa' ? (
                        <a
                          href={buildSmartWaUrl(`Halo Kibarnesia, info jadwal ${item.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary hover:text-primary-hover min-h-11"
                        >
                          <span>Daftar via WA</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_outward
                          </span>
                        </a>
                      ) : item.actionType === 'verify' ? (
                        <button
                          type="button"
                          onClick={() => onNavigate('/verifikasi')}
                          className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary hover:text-primary-hover min-h-11"
                        >
                          <span>Cek E-Sertifikat</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate(`/estimasi?pilar=${item.pillarId}`)}
                          className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary hover:text-primary-hover min-h-11"
                        >
                          <span>Hitung Estimasi</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      )}
                    </footer>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="bg-surface border border-outline rounded p-12 text-center flex flex-col items-center gap-3">
              <span className="font-mono text-mono-index text-primary uppercase">TIDAK ADA HASIL</span>
              <h3 className="font-headline text-title-lg text-on-surface">
                Program yang Anda cari belum ditemukan
              </h3>
              <p className="font-body text-body-md text-ink-secondary max-w-md">
                Coba ubah kata kunci pencarian atau reset filter pilar untuk melihat seluruh program Kibarnesia.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-headline text-label-lg"
              >
                Reset Semua Filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Syllabus & Program Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Silabus ${selectedProgram.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-50 bg-editorial-dark/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: SWISS_EASE }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="w-full max-w-2xl bg-surface border border-outline rounded shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-6 py-5 border-b border-outline flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-index text-primary uppercase">{selectedProgram.kicker}</span>
                  <h2 className="font-headline text-headline-md text-on-surface">{selectedProgram.title}</h2>
                  <span className="font-body text-label-sm text-ink-muted">{selectedProgram.meta}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Tutup silabus"
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-sm border border-outline hover:border-on-surface shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-index text-ink-muted uppercase">AUDIENS TARGET</span>
                  <p className="font-body text-body-md text-on-surface">{selectedProgram.targetAudience}</p>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-outline">
                  <span className="font-mono text-mono-index text-primary uppercase">STRUKTUR SILABUS</span>
                  <ol className="flex flex-col gap-2.5">
                    {selectedProgram.syllabus.map((mod, idx) => (
                      <li
                        key={mod}
                        className="flex items-start gap-3 p-3 bg-surface-paper border border-outline rounded-xs"
                      >
                        <span className="font-mono text-mono-index text-primary tabular-nums pt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="font-body text-body-md text-on-surface">{mod}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-col gap-2 pt-4 border-t border-outline">
                  <span className="font-mono text-mono-index text-ink-muted uppercase">KELUARAN &amp; DOKUMENTASI</span>
                  <ul className="flex flex-col gap-1.5">
                    {selectedProgram.outcomes.map((out) => (
                      <li key={out} className="flex items-start gap-2 font-body text-label-sm text-ink-secondary">
                        <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5" aria-hidden="true">
                          check
                        </span>
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 bg-surface-paper border-t border-outline flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="min-h-11 px-4 py-2 rounded-sm border border-outline bg-surface font-headline text-label-lg text-on-surface hover:border-on-surface"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const pId = selectedProgram.pillarId;
                    setSelectedProgram(null);
                    onNavigate(`/estimasi?pilar=${pId}`);
                  }}
                  className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-lg"
                >
                  <span>Ajukan Proposal Program Ini</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
