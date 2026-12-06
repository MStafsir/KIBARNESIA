import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialReveal, SWISS_EASE } from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { CASE_STUDIES } from '../data/kibarnesiaData';

interface CaseStudyPageProps {
  slug?: string;
  onNavigate: (path: string, anchor?: string) => void;
}

export function CaseStudyPage({ slug = 'xlsmart', onNavigate }: CaseStudyPageProps) {
  const shouldReduce = useReducedMotion();
  const activeCase = CASE_STUDIES.find((c) => c.slug === slug) || CASE_STUDIES[0];

  return (
    <main id="artikel" className="flex-1 bg-surface">
      {/* Top Archive Switcher Strip */}
      <div className="border-b border-outline bg-surface-paper py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full rounded-full bg-surface border border-outline p-1">
            {CASE_STUDIES.map((item) => {
              const isActive = item.slug === activeCase.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/studi-kasus/${item.slug}`)}
                  className={`relative min-h-10 px-4 py-1.5 rounded-full font-headline text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-on-primary' : 'text-ink-muted hover:text-on-surface'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCaseTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative z-10">{item.client}, {item.year}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase.slug}
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: SWISS_EASE }}
        >
          {/* Article Editorial Header */}
          <section className="border-b border-outline bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 lg:py-14">
              <div className="flex flex-col gap-5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-1.5 font-headline text-label-sm text-ink-muted">
                  <button type="button" onClick={() => onNavigate('/')} className="hover:text-on-surface">
                    Beranda
                  </button>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    chevron_right
                  </span>
                  <span>Studi Kasus</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    chevron_right
                  </span>
                  <span className="text-primary-ink">{activeCase.kicker}</span>
                </div>

                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  {activeCase.title}
                </h1>

                <p className="font-body text-body-lg text-ink-secondary text-pretty">{activeCase.subtitle}</p>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-outline rounded-3xl divide-y sm:divide-y-0 sm:divide-x divide-outline bg-surface-paper mt-2 overflow-hidden">
                  {activeCase.keyMetrics.map((m) => (
                    <div key={m.label} className="p-5 flex flex-col gap-0.5">
                      <span className="font-headline text-headline-md text-on-surface tabular-nums font-bold">
                        {m.value}
                      </span>
                      <span className="font-body text-label-sm text-ink-secondary">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Main Editorial Split */}
          <section className="py-10 lg:py-14 bg-surface-paper">
            <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                {/* Article Content (8 Cols) */}
                <article className="lg:col-span-8 bg-surface border border-outline rounded-3xl overflow-hidden">
                  <div className="border-b border-outline bg-surface-paper">
                    <ResilientImage
                      src={activeCase.heroImage}
                      alt={activeCase.heroAlt}
                      className="w-full aspect-[16/10] object-cover object-top"
                      fallbackLabel={activeCase.client}
                    />
                  </div>

                  <div className="p-6 lg:p-10 flex flex-col gap-8">
                    {activeCase.sections.map((sec, idx) => (
                      <EditorialReveal
                        key={sec.code}
                        delay={idx * 0.04}
                        className={`flex flex-col gap-3 ${idx > 0 ? 'pt-6 border-t border-outline' : ''}`}
                      >
                        <span className="font-headline text-label-sm text-primary-ink">{sec.code}</span>
                        <h2 className="font-headline text-headline-md text-on-surface">{sec.heading}</h2>
                        {sec.body && (
                          <p className="font-body text-body-md text-ink-secondary max-w-prose text-pretty">{sec.body}</p>
                        )}
                        {sec.bullets && (
                          <ul className="flex flex-col gap-2.5 font-body text-body-md text-ink-secondary">
                            {sec.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2.5">
                                <span className="material-symbols-outlined text-[16px] text-primary-ink shrink-0 mt-1" aria-hidden="true">
                                  check_circle
                                </span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </EditorialReveal>
                    ))}

                    {activeCase.quote && (
                      <EditorialReveal className="pt-6 border-t border-outline">
                        <blockquote className="bg-surface-paper border border-outline rounded-2xl p-6 flex flex-col gap-3">
                          <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                            Kutipan Resmi
                          </span>
                          <p className="font-display italic text-headline-md text-on-surface leading-snug text-pretty">
                            “{activeCase.quote.text}”
                          </p>
                          <footer className="flex flex-col gap-0.5 pt-2 border-t border-outline">
                            <span className="font-headline text-label-lg text-on-surface">
                              {activeCase.quote.author}
                            </span>
                            <span className="font-body text-label-sm text-ink-muted">{activeCase.quote.role}</span>
                          </footer>
                        </blockquote>
                      </EditorialReveal>
                    )}

                    {activeCase.secondaryImage && (
                      <EditorialReveal className="pt-6 border-t border-outline flex flex-col gap-3">
                        <span className="font-headline text-label-sm text-ink-muted">
                          Dokumentasi Lapangan
                        </span>
                        <div className="border border-outline rounded-2xl overflow-hidden bg-surface-paper">
                          <ResilientImage
                            src={activeCase.secondaryImage}
                            alt={`Dokumentasi lapangan ${activeCase.client}`}
                            className="w-full aspect-[16/10] object-cover object-top"
                            fallbackLabel={activeCase.client}
                          />
                        </div>
                      </EditorialReveal>
                    )}

                    <div className="pt-6 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                      {activeCase.relatedCertCode ? (
                        <button
                          type="button"
                          onClick={() => onNavigate(`/verifikasi?code=${encodeURIComponent(activeCase.relatedCertCode!)}`)}
                          className="inline-flex items-center gap-1.5 font-headline text-label-sm text-primary-ink hover:underline min-h-11"
                        >
                          <span>Verifikasi Contoh Sertifikat</span>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('/verifikasi')}
                          className="inline-flex items-center gap-1.5 font-headline text-label-sm text-primary-ink hover:underline min-h-11"
                        >
                          <span>Buka Portal Verifikasi Sertifikat</span>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate('/katalog')}
                        className="px-4 py-2 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary hover:text-on-surface min-h-11 transition-colors"
                      >
                        Lihat Katalog Program
                      </button>
                    </div>
                  </div>
                </article>

                {/* Sticky Metadata Sidebar (4 Cols) */}
                <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
                  <div className="bg-surface border border-outline rounded-3xl p-6 flex flex-col gap-4">
                    <span className="font-headline text-label-sm text-primary-ink border-b border-outline pb-3">
                      Ringkasan Proyek
                    </span>
                    <div className="flex flex-col gap-3 divide-y divide-outline">
                      <div className="flex flex-col gap-1">
                        <span className="font-headline text-label-sm text-ink-muted">Mitra Pelaksana</span>
                        <span className="font-headline text-label-lg text-on-surface">{activeCase.client}</span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-headline text-label-sm text-ink-muted">Lokasi</span>
                        <span className="font-body text-body-md text-on-surface">{activeCase.location}</span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-headline text-label-sm text-ink-muted">Pilar Layanan</span>
                        <span className="font-body text-body-md text-on-surface">{activeCase.pillarLabel}</span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-headline text-label-sm text-ink-muted">Waktu Pelaksanaan</span>
                        <span className="font-body text-body-md text-on-surface tabular-nums">
                          {activeCase.dateDisplay}
                        </span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-headline text-label-sm text-ink-muted">Sumber Liputan</span>
                        <span className="font-body text-label-sm text-ink-secondary">{activeCase.pressSource}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface border border-outline rounded-3xl p-6 flex flex-col gap-4">
                    <h3 className="font-headline text-title-lg text-on-surface">Rancang Program Serupa?</h3>
                    <p className="font-body text-body-md text-ink-secondary">
                      Konsultasikan desain pelatihan, CSR, atau kemitraan kampus bersama tim Kibarnesia.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/estimasi?pilar=${activeCase.pillarId}`)}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-label-lg whitespace-nowrap">Ajukan Estimasi Program</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
