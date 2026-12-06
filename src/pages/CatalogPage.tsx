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
            <div className="flex items-center gap-1.5 font-headline text-label-sm text-ink-muted">
              <button type="button" onClick={() => onNavigate('/')} className="hover:text-on-surface">
                Beranda
              </button>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_right
              </span>
              <span className="text-primary-ink">Katalog Program</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Direktori Pelatihan, Konsultasi, dan{' '}
              <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                Sertifikasi
              </em>
            </h1>
            <p className="font-body text-body-lg text-ink-secondary text-pretty">
              Telusuri seluruh program lintas empat pilar bisnis untuk kebutuhan korporasi, instansi pemerintah,
              perguruan tinggi, dan pengembangan profesional. Pilih program untuk melihat silabus lengkap.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Multi-Dimensional Filter Bar */}
      <section className="bg-surface border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <label className="md:col-span-5 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Cari Program</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-ink-muted absolute left-4 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari topik pelatihan, public speaking, BNSP, atau CSR"
                  className="w-full min-h-11 pl-11 pr-4 py-2 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </label>

            <label className="md:col-span-4 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Pilar Bisnis</span>
              <select
                value={pillarFilter}
                onChange={(e) => setPillarFilter(e.target.value as typeof pillarFilter)}
                className="min-h-11 pl-4 pr-9 py-2 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="all">Semua Pilar</option>
                <option value="ktc">Kibar Training Center</option>
                <option value="sps">Sekolah Public Speaking</option>
                <option value="consulting">Kibar Consulting</option>
                <option value="academy">Kibar Academy</option>
              </select>
            </label>

            <label className="md:col-span-3 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Format</span>
              <select
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value as typeof formatFilter)}
                className="min-h-11 pl-4 pr-9 py-2 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="all">Semua Format</option>
                <option value="in_house">Pelatihan Internal</option>
                <option value="public_class">Kelas Terbuka</option>
                <option value="consulting">Konsultasi dan CSR</option>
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
            <span className="font-body text-label-sm text-ink-muted tabular-nums">
              Menampilkan {filteredPrograms.length} program
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-1.5 rounded-full bg-surface border border-outline font-headline text-label-sm text-primary-ink hover:border-primary-ink/50 transition-colors"
              >
                Atur Ulang Filter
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
                    className="bg-surface border border-outline hover:border-on-surface/40 rounded-3xl p-6 flex flex-col justify-between gap-6 transition-colors"
                  >
                    <div className="flex flex-col gap-3">
                      <header className="flex flex-col gap-1.5">
                        <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                          {item.kicker}
                        </span>
                        <h2 className="font-headline text-title-lg text-on-surface">{item.title}</h2>
                        <p className="font-body text-label-sm text-ink-muted">{item.meta}</p>
                      </header>
                      <p className="font-body text-body-md text-ink-secondary">{item.description}</p>
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(item)}
                        className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary hover:text-primary-ink hover:border-primary-ink/40 transition-colors"
                      >
                        <span>Lihat Silabus</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          open_in_full
                        </span>
                      </button>
                    </div>
                    <footer className="pt-4 border-t border-outline flex items-center justify-between gap-3">
                      <span className="font-body text-label-sm text-ink-muted">{item.footerTag}</span>
                      {item.actionType === 'wa' ? (
                        <a
                          href={buildSmartWaUrl(`Halo Kibarnesia, kami ingin mengetahui jadwal ${item.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary-ink hover:underline min-h-11"
                        >
                          <span>Daftar via WhatsApp</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_outward
                          </span>
                        </a>
                      ) : item.actionType === 'verify' ? (
                        <button
                          type="button"
                          onClick={() => onNavigate('/verifikasi')}
                          className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary-ink hover:underline min-h-11"
                        >
                          <span>Cek Sertifikat</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate(`/estimasi?pilar=${item.pillarId}`)}
                          className="inline-flex items-center gap-1.5 font-headline text-label-lg text-primary-ink hover:underline min-h-11"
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
            <div className="bg-surface border border-outline rounded-3xl p-12 text-center flex flex-col items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                Tidak Ada Hasil
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">
                Program yang Anda cari belum ditemukan
              </h3>
              <p className="font-body text-body-md text-ink-secondary max-w-md">
                Coba ubah kata kunci pencarian atau atur ulang filter pilar untuk melihat seluruh program Kibarnesia.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-lg transition-colors"
              >
                Atur Ulang Filter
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
              className="w-full max-w-2xl bg-surface border border-outline rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-6 py-5 border-b border-outline flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                    {selectedProgram.kicker}
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">{selectedProgram.title}</h2>
                  <span className="font-body text-label-sm text-ink-muted">{selectedProgram.meta}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Tutup silabus"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-outline bg-surface-paper hover:border-on-surface/40 shrink-0 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-label-sm text-ink-muted">Target Peserta</span>
                  <p className="font-body text-body-md text-on-surface">{selectedProgram.targetAudience}</p>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-outline">
                  <span className="font-headline text-label-sm text-primary-ink">Materi Pelatihan</span>
                  <ol className="flex flex-col gap-2.5">
                    {selectedProgram.syllabus.map((mod, idx) => (
                      <li
                        key={mod}
                        className="flex items-start gap-3 p-3.5 bg-surface-paper border border-outline rounded-2xl"
                      >
                        <span className="w-6 h-6 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm tabular-nums flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="font-body text-body-md text-on-surface">{mod}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-col gap-2 pt-4 border-t border-outline">
                  <span className="font-headline text-label-sm text-ink-muted">Hasil dan Dokumentasi</span>
                  <ul className="flex flex-col gap-2">
                    {selectedProgram.outcomes.map((out) => (
                      <li key={out} className="flex items-start gap-2.5 font-body text-label-sm text-ink-secondary">
                        <span className="material-symbols-outlined text-[16px] text-primary-ink shrink-0 mt-0.5" aria-hidden="true">
                          check_circle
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
                  className="min-h-11 px-5 py-2 rounded-full border border-outline bg-surface font-headline text-label-lg text-on-surface hover:border-on-surface/40 transition-colors"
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
                  className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-lg transition-colors"
                >
                  <span>Ajukan Proposal Program</span>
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
