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
      <div className="border-b border-outline bg-surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin flex items-center gap-1 overflow-x-auto">
          {CASE_STUDIES.map((item) => {
            const isActive = item.slug === activeCase.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(`/studi-kasus/${item.slug}`)}
                className={`relative min-h-11 px-4 py-3 font-mono text-mono-index uppercase whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-primary' : 'text-ink-muted hover:text-on-surface'
                }`}
              >
                {item.client} ({item.year})
                {isActive && (
                  <motion.span
                    layoutId="activeCaseTab"
                    transition={{ duration: 0.24, ease: SWISS_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                  />
                )}
              </button>
            );
          })}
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
                <div className="flex flex-wrap items-center gap-2 font-mono text-mono-index text-ink-muted uppercase">
                  <button type="button" onClick={() => onNavigate('/')} className="hover:text-on-surface uppercase">
                    HOLDING
                  </button>
                  <span aria-hidden="true">/</span>
                  <span>STUDI KASUS</span>
                  <span aria-hidden="true">/</span>
                  <span className="text-primary">{activeCase.kicker}</span>
                </div>

                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  {activeCase.title}
                </h1>

                <p className="font-body text-body-lg text-ink-secondary text-pretty">{activeCase.subtitle}</p>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-outline rounded-xs divide-y sm:divide-y-0 sm:divide-x divide-outline bg-surface-paper mt-2">
                  {activeCase.keyMetrics.map((m) => (
                    <div key={m.label} className="p-4 flex flex-col gap-0.5">
                      <span className="font-mono text-headline-md text-on-surface tabular-nums">{m.value}</span>
                      <span className="font-body text-label-sm text-ink-secondary">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Main Editorial Split: Left Article Body + Right Metadata Sidebar */}
          <section className="py-10 lg:py-14 bg-surface-paper">
            <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                {/* Article Content (8 Cols) */}
                <article className="lg:col-span-8 bg-surface border border-outline rounded overflow-hidden">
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
                        <span className="font-mono text-mono-index text-primary uppercase">{sec.code}</span>
                        <h2 className="font-headline text-headline-md text-on-surface">{sec.heading}</h2>
                        {sec.body && (
                          <p className="font-body text-body-md text-ink-secondary max-w-prose text-pretty">{sec.body}</p>
                        )}
                        {sec.bullets && (
                          <ul className="flex flex-col gap-2.5 font-body text-body-md text-ink-secondary list-disc pl-5">
                            {sec.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </EditorialReveal>
                    ))}

                    {activeCase.quote && (
                      <EditorialReveal className="pt-6 border-t border-outline">
                        <blockquote className="bg-surface-paper border border-outline rounded-sm p-6 flex flex-col gap-3">
                          <span className="font-mono text-mono-index text-primary uppercase">KUTIPAN RESMI MEDIA</span>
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
                      <EditorialReveal className="pt-6 border-t border-outline flex flex-col gap-2">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">
                          DOKUMENTASI LAPANGAN TAMBAHAN
                        </span>
                        <div className="border border-outline rounded-sm overflow-hidden bg-surface-paper">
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
                          className="font-mono text-mono-index text-primary hover:underline uppercase min-h-11"
                        >
                          Verifikasi Contoh Sertifikat ({activeCase.relatedCertCode}) →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('/verifikasi')}
                          className="font-mono text-mono-index text-primary hover:underline uppercase min-h-11"
                        >
                          Buka Portal Verifikasi E-Sertifikat →
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate('/katalog')}
                        className="font-mono text-mono-index text-ink-secondary hover:text-on-surface uppercase min-h-11"
                      >
                        Lihat Katalog Program
                      </button>
                    </div>
                  </div>
                </article>

                {/* Sticky Metadata Sidebar (4 Cols) */}
                <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
                  <div className="bg-surface border border-outline rounded p-6 flex flex-col gap-4">
                    <span className="font-mono text-mono-index text-primary uppercase border-b border-outline pb-3">
                      RINGKASAN ARSIP PROYEK
                    </span>
                    <div className="flex flex-col gap-3 divide-y divide-outline">
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">MITRA / INSTANSI</span>
                        <span className="font-headline text-label-lg text-on-surface">{activeCase.client}</span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">LOKASI PELAKSANAAN</span>
                        <span className="font-body text-body-md text-on-surface">{activeCase.location}</span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">PILAR PELAKSANA</span>
                        <span className="font-body text-body-md text-on-surface">{activeCase.pillarLabel}</span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">WAKTU</span>
                        <span className="font-mono text-body-md text-on-surface tabular-nums">
                          {activeCase.dateDisplay}
                        </span>
                      </div>
                      <div className="pt-3 flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">SUMBER DOKUMENTASI</span>
                        <span className="font-body text-label-sm text-ink-secondary">{activeCase.pressSource}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface border border-outline rounded p-6 flex flex-col gap-4">
                    <h3 className="font-headline text-title-lg text-on-surface">Rancang Program Serupa?</h3>
                    <p className="font-body text-body-md text-ink-secondary">
                      Konsultasikan desain pelatihan, CSR, atau kemitraan kampus bersama tim Kibarnesia Holding HQ.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/estimasi?pilar=${activeCase.pillarId}`)}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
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
