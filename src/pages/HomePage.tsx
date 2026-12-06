import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AnimatedMetric,
  EditorialReveal,
  SWISS_EASE,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { useKibarnesia } from '../context/KibarnesiaContext';
import {
  CASE_STUDIES,
  HERO_DOCUMENTARY_SLIDES,
  HOLDING_TIMELINE,
  KIBARNESIA_MEDIA,
  LEADERSHIP_PROFILES,
  PILLARS,
  PRESS_CITATIONS,
  VERIFIED_CLIENTS,
  buildSmartWaUrl,
} from '../data/kibarnesiaData';

interface HomePageProps {
  onNavigate: (path: string, anchor?: string) => void;
  onOpenCommand?: () => void;
}

export function HomePage({ onNavigate, onOpenCommand }: HomePageProps) {
  const { partners, findCertificate } = useKibarnesia();
  const shouldReduce = useReducedMotion();

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [selectedPillarId, setSelectedPillarId] = useState<'01' | '02' | '03' | '04'>('01');
  const [selectedTimelineIdx, setSelectedTimelineIdx] = useState(HOLDING_TIMELINE.length - 1);
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('01');
  const [certInput, setCertInput] = useState('');
  const [certSearchState, setCertSearchState] = useState<'idle' | 'empty' | 'found' | 'not_found'>('idle');
  const [foundCertCode, setFoundCertCode] = useState<string | null>(null);

  const activeSlide = HERO_DOCUMENTARY_SLIDES[heroSlideIdx] || HERO_DOCUMENTARY_SLIDES[0];
  const activePillar = PILLARS.find((p) => p.id === selectedPillarId) || PILLARS[0];
  const activeMilestone = HOLDING_TIMELINE[selectedTimelineIdx] || HOLDING_TIMELINE[0];
  const activePartner = partners.find((p) => p.id === selectedPartnerId) || partners[0];
  const verifiedCert = foundCertCode ? findCertificate(foundCertCode) : undefined;

  const featuredCase = CASE_STUDIES[0];
  const secondaryCases = CASE_STUDIES.slice(1);

  useEffect(() => {
    if (shouldReduce || heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_DOCUMENTARY_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [shouldReduce, heroPaused]);

  const stepHeroSlide = (delta: number) => {
    setHeroSlideIdx((prev) => (prev + delta + HERO_DOCUMENTARY_SLIDES.length) % HERO_DOCUMENTARY_SLIDES.length);
  };

  const handleCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = certInput.trim();
    if (!trimmed) {
      setCertSearchState('empty');
      setFoundCertCode(null);
      return;
    }
    const match = findCertificate(trimmed);
    if (match) {
      setCertSearchState('found');
      setFoundCertCode(match.code);
    } else {
      setCertSearchState('not_found');
      setFoundCertCode(null);
    }
  };

  return (
    <main id="top" className="flex-1">
      {/* 1. Hero Holding */}
      <section className="border-b border-outline bg-surface py-6 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-outline bg-surface overflow-hidden items-stretch shadow-xs">
            {/* Left Editorial Statement (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-8 lg:gap-gutter-xl lg:border-r border-outline">
              <div className="flex flex-col gap-6 lg:gap-gutter-lg">
                <div className="flex items-center justify-between gap-3 pb-3 lg:pb-4 border-b border-outline">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary">
                    <span className="material-symbols-outlined text-[16px] text-primary-ink" aria-hidden="true">
                      location_on
                    </span>
                    <span>Pontianak, Kalimantan Barat</span>
                  </span>
                  {onOpenCommand && (
                    <button
                      type="button"
                      onClick={onOpenCommand}
                      className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary hover:text-primary-ink hover:border-primary-ink/40 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        search
                      </span>
                      <span>Cari Program</span>
                    </button>
                  )}
                </div>

                <motion.h1
                  initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: SWISS_EASE }}
                  className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
                >
                  Membangun Talenta dan{' '}
                  <em className="font-display italic text-display-accent-mobile lg:text-display-accent text-primary-ink font-normal">
                    Kepemimpinan
                  </em>{' '}
                  Berdampak Nyata.
                </motion.h1>

                <motion.p
                  initial={shouldReduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: SWISS_EASE }}
                  className="font-body text-body-md lg:text-body-lg text-ink-secondary max-w-prose text-pretty"
                >
                  Berdiri sejak 2010 di Pontianak dari cikal bakal Borneo Talent School, Kibarnesia Holding Company
                  mendampingi korporasi, instansi pemerintah, perguruan tinggi, dan pelaku UMKM melalui pelatihan SDM,
                  public speaking, konsultasi branding, serta sertifikasi BNSP.
                </motion.p>
              </div>

              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: SWISS_EASE }}
                className="flex flex-col gap-6 lg:gap-gutter-lg pt-2 lg:pt-4"
              >
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 lg:gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => onNavigate('/estimasi')}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-label-lg">Rancang Program</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                  <a
                    href="#mitra"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('mitra')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-on-surface/40 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-label-lg">Lihat Jaringan Mitra</span>
                  </a>
                </div>

                {/* Verified Holding Metrics Row */}
                <div className="grid grid-cols-3 border-t border-outline pt-6 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <AnimatedMetric target={2010} className="font-headline text-headline-md text-on-surface font-bold" />
                    <span className="font-body text-label-sm text-ink-muted">Berdiri di Pontianak</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-outline pl-4">
                    <AnimatedMetric target={4} className="font-headline text-headline-md text-primary-ink font-bold" />
                    <span className="font-body text-label-sm text-ink-muted">Pilar Layanan</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-outline pl-4">
                    <AnimatedMetric target={16} suffix=" Tahun" className="font-headline text-headline-md text-on-surface font-bold" />
                    <span className="font-body text-label-sm text-ink-muted">Ratusan Ribu Alumni</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive Documentary Photography Stage (5 Cols) */}
            <div
              className="lg:col-span-5 bg-surface-paper p-5 sm:p-gutter-lg lg:p-8 flex flex-col border-t lg:border-t-0 border-outline"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              onFocus={() => setHeroPaused(true)}
              onBlur={() => setHeroPaused(false)}
            >
              <figure className="flex flex-col gap-3 lg:gap-4 h-full">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline">
                  <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm truncate">
                    {activeSlide.kicker}
                  </span>
                  <div className="flex items-center gap-1 shrink-0 rounded-full bg-surface border border-outline p-1" role="tablist" aria-label="Dokumentasi Kegiatan">
                    {HERO_DOCUMENTARY_SLIDES.map((slide, idx) => {
                      const isCurrent = idx === heroSlideIdx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Dokumentasi ${slide.indexLabel}`}
                          onClick={() => setHeroSlideIdx(idx)}
                          className={`relative w-7 h-7 rounded-full font-headline text-label-sm tabular-nums transition-colors flex items-center justify-center ${
                            isCurrent ? 'text-primary-ink' : 'text-ink-muted hover:text-on-surface'
                          }`}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="heroSlideIndicator"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-primary-tint border border-primary/20"
                            />
                          )}
                          <span className="relative z-10">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative flex-1 min-h-[250px] lg:min-h-[320px] overflow-hidden rounded-2xl border border-outline bg-editorial-dark">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 1.035 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.48, ease: SWISS_EASE }}
                      className="w-full h-full"
                    >
                      <ResilientImage
                        src={activeSlide.image}
                        alt={activeSlide.alt}
                        className="w-full h-full object-cover object-top aspect-[4/3] lg:aspect-auto"
                        fallbackLabel={activeSlide.kicker}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <figcaption className="shrink-0 flex flex-col gap-3 pt-3 border-t border-outline">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.28, ease: SWISS_EASE }}
                      className="flex flex-col gap-1"
                    >
                      <span className="font-body text-label-sm text-on-surface font-medium text-pretty">
                        {activeSlide.caption}
                      </span>
                      <span className="font-body text-label-sm text-ink-muted">
                        {activeSlide.locationDate}, {activeSlide.source}
                      </span>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/studi-kasus/${activeSlide.caseSlug}`)}
                      className="inline-flex items-center gap-1.5 font-headline text-label-sm text-primary-ink hover:underline min-h-11"
                    >
                      <span>Buka Studi Kasus</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepHeroSlide(-1)}
                        aria-label="Foto dokumentasi sebelumnya"
                        className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface text-on-surface hover:border-primary-ink/50 hover:text-primary-ink transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          arrow_back
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => stepHeroSlide(1)}
                        aria-label="Foto dokumentasi berikutnya"
                        className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface text-on-surface hover:border-primary-ink/50 hover:text-primary-ink transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Strip Klien & Liputan Pers */}
      <section className="border-b border-outline bg-surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-8 lg:py-10">
          <EditorialReveal className="flex flex-col gap-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-headline text-label-lg text-on-surface">
                Dipercaya Korporasi, Instansi Pemerintah, dan Perguruan Tinggi
              </p>
              <span className="font-body text-label-sm text-ink-muted">
                Rekam jejak dan liputan media
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {VERIFIED_CLIENTS.map((client) => (
                <div
                  key={client}
                  className="px-4 py-2 rounded-full bg-surface border border-outline flex items-center justify-center text-center shadow-2xs"
                >
                  <span className="font-headline text-label-sm text-on-surface whitespace-nowrap">{client}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
              {PRESS_CITATIONS.map((press) => (
                <div
                  key={press.outlet}
                  className="flex flex-col gap-1 rounded-2xl bg-surface border border-outline p-4"
                >
                  <span className="font-headline text-label-sm text-primary-ink">{press.outlet}</span>
                  <span className="font-body text-label-sm text-ink-secondary leading-snug">{press.topic}</span>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 3. Showcase 4 Pilar Bisnis */}
      <section id="pilar" className="scroll-mt-20 border-b border-outline bg-surface py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline mb-8 lg:mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-headline text-eyebrow text-primary-ink">Layanan Kami</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Empat Pilar Layanan{' '}
                <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                  Terintegrasi
                </em>
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="font-body text-body-md text-ink-secondary max-w-md text-pretty">
                Pilih setiap pilar di bawah ini untuk melihat fokus kurikulum, segmen peserta, dan hasil program.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/katalog')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-primary-ink hover:border-primary-ink/50 whitespace-nowrap self-start sm:self-center transition-colors"
              >
                <span>Lihat Katalog</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Index Selector (5 Cols) */}
              <div
                className="lg:col-span-5 flex flex-col gap-3"
                role="tablist"
                aria-label="Empat Pilar Bisnis Kibarnesia"
              >
                {PILLARS.map((pillar, idx) => {
                  const isSelected = pillar.id === selectedPillarId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`relative w-full text-left p-5 lg:p-6 rounded-2xl border flex items-center justify-between gap-4 min-h-11 transition-colors duration-state-change ease-state-change ${
                        isSelected
                          ? 'bg-primary-tint border-primary/40 shadow-xs'
                          : 'bg-surface border-outline hover:bg-surface-paper'
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span
                          className={`font-headline text-label-sm tabular-nums ${
                            isSelected ? 'text-on-primary-tint' : 'text-ink-muted'
                          }`}
                        >
                          Pilar {idx + 1}
                        </span>
                        <span className="font-headline text-title-lg text-on-surface">{pillar.fullName}</span>
                        <span className="font-body text-label-sm text-ink-secondary">{pillar.subtitle}</span>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? 'bg-primary text-on-primary' : 'bg-surface-paper text-ink-muted border border-outline'
                        }`}
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Detail Canvas (7 Cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-3xl border border-outline bg-surface-paper flex flex-col justify-between gap-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: SWISS_EASE }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
                      <span className="font-headline text-label-sm text-primary-ink">
                        {activePillar.code}
                      </span>
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface border border-outline font-body text-label-sm text-ink-secondary whitespace-nowrap">
                        {activePillar.segment}
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-md text-on-surface">{activePillar.title}</h3>

                    <p className="font-body text-body-md text-ink-secondary max-w-prose text-pretty">
                      {activePillar.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="bg-surface border border-outline rounded-2xl p-4">
                        <span className="font-headline text-label-sm text-ink-muted">Fokus Modul</span>
                        <p className="font-body text-body-md text-on-surface mt-1.5">{activePillar.modules}</p>
                      </div>
                      <div className="bg-surface border border-outline rounded-2xl p-4">
                        <span className="font-headline text-label-sm text-ink-muted">Format Pelaksanaan</span>
                        <p className="font-body text-body-md text-on-surface mt-1.5">{activePillar.format}</p>
                      </div>
                    </div>

                    <div className="bg-surface border border-outline rounded-2xl p-5 flex flex-col gap-2.5">
                      <span className="font-headline text-label-sm text-ink-muted">Hasil Program</span>
                      <ul className="flex flex-col gap-2">
                        {activePillar.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 font-body text-label-sm text-on-surface">
                            <span className="material-symbols-outlined text-[16px] text-primary-ink shrink-0 mt-0.5" aria-hidden="true">
                              check_circle
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-outline">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/estimasi?pilar=${activePillar.id}`)}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-label-lg">Hitung Estimasi Pilar Ini</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                  <span className="font-body text-label-sm text-ink-muted">Tersedia di seluruh jaringan mitra</span>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 4. Kronik 16 Tahun Kibarnesia Holding */}
      <section id="kronik" className="scroll-mt-20 border-b border-outline bg-surface-paper py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline mb-8">
            <div className="flex flex-col gap-2">
              <span className="font-headline text-eyebrow text-primary-ink">
                Perjalanan Kami
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Dari Borneo Talent School menuju{' '}
                <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                  Holding Company
                </em>
              </h2>
            </div>
            <p className="font-body text-body-md text-ink-secondary max-w-md text-pretty">
              Telusuri tonggak nyata perjalanan Kibarnesia dari Pontianak hingga panggung nasional Jakarta.
            </p>
          </EditorialReveal>

          {/* Horizontal Year Bubble Selector */}
          <div
            role="tablist"
            aria-label="Kronologi Perjalanan Kibarnesia"
            className="inline-flex items-center gap-1.5 overflow-x-auto max-w-full rounded-full bg-surface border border-outline p-1.5 mb-6"
          >
            {HOLDING_TIMELINE.map((m, idx) => {
              const isSelected = idx === selectedTimelineIdx;
              return (
                <button
                  key={m.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTimelineIdx(idx)}
                  className={`relative min-h-10 px-4 py-1.5 rounded-full font-headline text-label-lg tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                    isSelected ? 'text-on-primary' : 'text-ink-muted hover:text-on-surface'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeTimelineYear"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative z-10">{m.year}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <div className="lg:col-span-7 bg-surface border border-outline rounded-3xl p-6 lg:p-10 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.year}
                  initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: SWISS_EASE }}
                  className="flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-outline pb-4">
                    <span className="font-headline text-headline-md text-primary-ink tabular-nums font-bold">
                      {activeMilestone.year}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary">
                      {activeMilestone.tag}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface text-balance">
                    {activeMilestone.title}
                  </h3>
                  <p className="font-body text-body-lg text-ink-secondary text-pretty">{activeMilestone.detail}</p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-outline flex items-center justify-between gap-4">
                <span className="font-body text-label-sm text-ink-muted tabular-nums">
                  Tonggak {selectedTimelineIdx + 1} dari {HOLDING_TIMELINE.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedTimelineIdx((prev) => (prev - 1 + HOLDING_TIMELINE.length) % HOLDING_TIMELINE.length)
                    }
                    aria-label="Tonggak sebelumnya"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-outline bg-surface-paper hover:border-primary-ink/50 hover:text-primary-ink transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_back
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTimelineIdx((prev) => (prev + 1) % HOLDING_TIMELINE.length)}
                    aria-label="Tonggak berikutnya"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-outline bg-surface-paper hover:border-primary-ink/50 hover:text-primary-ink transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface border border-outline rounded-3xl overflow-hidden flex flex-col">
              <div className="flex-1 min-h-[220px] bg-surface-paper overflow-hidden border-b border-outline">
                <ResilientImage
                  src={selectedTimelineIdx <= 1 ? KIBARNESIA_MEDIA.sweEntrepreneurAlwa : KIBARNESIA_MEDIA.diginofestLeaders}
                  alt="Dokumentasi kepemimpinan Alwa Rerizia dan Nelly Kusnandar bersama stan resmi layanan Kibarnesia di BSI DiginoFest Jakarta"
                  className="w-full h-full object-cover object-top"
                  fallbackLabel="Arsip Kibarnesia Holding"
                />
              </div>
              <div className="p-5 flex flex-col gap-1">
                <span className="font-headline text-label-sm text-primary-ink">
                  {selectedTimelineIdx <= 1 ? 'Seminar Kewirausahaan, Republika' : 'BSI DiginoFest Jakarta, BSI News'}
                </span>
                <span className="font-body text-label-sm text-ink-secondary">
                  {selectedTimelineIdx <= 1
                    ? 'Coach Alwa Rerizia mengisi Seminar Wajib Entrepreneur bersama ekosistem kampus di Pontianak.'
                    : 'CEO Nelly Kusnandar dan Founder Alwa Rerizia di stan resmi Kibarnesia memaparkan layanan Holding.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ekosistem 7 Mitra dan Cabang */}
      <section id="mitra" className="scroll-mt-20 bg-editorial-dark text-on-editorial-dark py-10 lg:py-section-lg border-b border-outline-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline-dark mb-8 lg:mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-headline text-eyebrow text-accent-on-dark">
                Jaringan Mitra
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-editorial-dark">
                Jaringan Mitra dan{' '}
                <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-accent-on-dark font-normal">
                  Kantor Cabang
                </em>
              </h2>
            </div>
            <p className="font-body text-body-md text-on-editorial-dark/80 max-w-md text-pretty">
              Satu standar kualitas dengan layanan konsultasi langsung bersama penanggung jawab di setiap wilayah.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left Numbered Partner List (6 Cols) */}
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              {partners.map((partner, idx) => {
                const isSelected = partner.id === selectedPartnerId;
                const isActive = partner.status === 'AKTIF';
                return (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => setSelectedPartnerId(partner.id)}
                    className={`relative w-full text-left px-5 py-4 min-h-11 rounded-2xl border flex items-center justify-between gap-4 transition-colors duration-state-change ease-state-change ${
                      isSelected
                        ? 'bg-on-editorial-dark/12 border-accent-on-dark/50'
                        : 'bg-on-editorial-dark/[0.03] border-outline-dark hover:bg-on-editorial-dark/8'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-headline text-label-sm tabular-nums shrink-0 ${
                          isSelected || isActive
                            ? 'bg-accent-on-dark/20 text-accent-on-dark'
                            : 'bg-on-editorial-dark/10 text-on-editorial-dark/60'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`font-headline text-title-lg truncate ${
                            isActive || isSelected ? 'text-on-editorial-dark' : 'text-on-editorial-dark/80'
                          }`}
                        >
                          {partner.name}
                        </span>
                        <span
                          className={`font-body text-label-sm truncate ${
                            isActive ? 'text-on-editorial-dark/70' : 'text-on-editorial-dark/50'
                          }`}
                        >
                          {isActive ? `${partner.city}, ${partner.roleLabel}` : 'Dalam tahap persiapan kemitraan'}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full font-headline text-label-sm shrink-0 ${
                        isActive
                          ? 'bg-accent-on-dark/15 text-accent-on-dark'
                          : 'bg-on-editorial-dark/10 text-on-editorial-dark/60'
                      }`}
                    >
                      {isActive ? 'Aktif' : 'Segera Hadir'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Partner Preview Card (6 Cols) */}
            <div className="lg:col-span-6 border border-outline-dark rounded-3xl p-6 sm:p-8 bg-on-editorial-dark/5 flex flex-col justify-between gap-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePartner.id}
                  initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: SWISS_EASE }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-dark pb-4">
                    <span className="px-3 py-1 rounded-full bg-accent-on-dark/15 font-headline text-label-sm text-accent-on-dark">
                      {activePartner.status === 'AKTIF' ? activePartner.roleLabel : 'Wilayah Kemitraan'}
                    </span>
                    <span className="font-body text-label-sm text-on-editorial-dark/70">
                      {activePartner.province}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-md text-on-editorial-dark">
                    {activePartner.displayName}
                  </h3>

                  <p className="font-body text-body-md text-on-editorial-dark/80 text-pretty">{activePartner.desc}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-outline-dark">
                    <div className="rounded-2xl bg-on-editorial-dark/[0.04] border border-outline-dark p-4 flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-editorial-dark/60">
                        Alamat
                      </span>
                      <span className="font-body text-label-sm text-on-editorial-dark">{activePartner.address}</span>
                    </div>
                    <div className="rounded-2xl bg-on-editorial-dark/[0.04] border border-outline-dark p-4 flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-editorial-dark/60">
                        Penanggung Jawab dan Kontak
                      </span>
                      <span className="font-body text-label-sm text-on-editorial-dark tabular-nums">
                        {activePartner.picNames}, {activePartner.whatsapp}
                        {activePartner.secondaryPhone ? `, ${activePartner.secondaryPhone}` : ''}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-outline-dark">
                <a
                  href={buildSmartWaUrl(
                    `Halo tim ${activePartner.displayName}, kami ingin berkonsultasi mengenai program Kibarnesia.`,
                    activePartner.whatsapp
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_outward
                  </span>
                  <span className="font-headline text-label-lg">Hubungi via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate(`/mitra/${activePartner.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-dark font-headline text-label-sm text-accent-on-dark hover:bg-on-editorial-dark/10 min-h-11 transition-colors"
                >
                  <span>Lihat Profil Mitra</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sorotan Studi Kasus */}
      <section id="studi-kasus" className="scroll-mt-20 border-b border-outline bg-surface py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline mb-8 lg:mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-headline text-eyebrow text-primary-ink">Studi Kasus</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Kolaborasi dan{' '}
                <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                  Program Nyata
                </em>
              </h2>
            </div>
            <p className="font-body text-body-md text-ink-secondary max-w-md text-pretty">
              Dokumentasi program yang telah terlaksana bersama mitra korporasi, instansi pemerintah, dan perguruan tinggi.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Featured Case Study (6 Cols) */}
            <EditorialReveal className="lg:col-span-6 flex">
              <article className="bg-surface border border-outline rounded-3xl overflow-hidden flex flex-col justify-between group w-full">
                <div>
                  <div className="border-b border-outline bg-surface-paper overflow-hidden">
                    <ResilientImage
                      src={featuredCase.heroImage}
                      alt={featuredCase.heroAlt}
                      className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      fallbackLabel="Studi Kasus XLSMART"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                        {featuredCase.kicker}
                      </span>
                      <span className="font-body text-label-sm text-ink-muted">{featuredCase.pressSource}</span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface">{featuredCase.title}</h3>
                    <p className="font-body text-body-md text-ink-secondary text-pretty">{featuredCase.subtitle}</p>
                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-outline">
                      {featuredCase.keyMetrics.map((m) => (
                        <div key={m.label} className="flex flex-col">
                          <span className="font-headline text-label-lg text-on-surface tabular-nums">{m.value}</span>
                          <span className="font-body text-label-sm text-ink-muted">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 bg-surface-paper border-t border-outline flex items-center justify-between gap-4">
                  <span className="font-body text-label-sm text-ink-muted">{featuredCase.pillarLabel}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/studi-kasus/${featuredCase.slug}`)}
                    className="inline-flex items-center gap-1.5 font-headline text-label-sm text-primary-ink hover:underline min-h-11"
                  >
                    <span>Baca Studi Kasus</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            </EditorialReveal>

            {/* Secondary Track Records (6 Cols Stacked) */}
            <StaggerGrid className="lg:col-span-6 flex flex-col gap-4">
              {secondaryCases.map((cs) => (
                <StaggerItem key={cs.slug} className="flex-1 flex">
                  <article className="bg-surface border border-outline rounded-3xl overflow-hidden flex flex-col sm:flex-row w-full group hover:border-on-surface/40 transition-colors">
                    <div className="sm:w-44 shrink-0 bg-surface-paper border-b sm:border-b-0 sm:border-r border-outline overflow-hidden">
                      <ResilientImage
                        src={cs.heroImage}
                        alt={cs.heroAlt}
                        className="w-full h-40 sm:h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        fallbackLabel={cs.client}
                      />
                    </div>
                    <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                      <div className="flex flex-col gap-1.5">
                        <span className="self-start px-2.5 py-0.5 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                          {cs.kicker}
                        </span>
                        <h3 className="font-headline text-title-lg text-on-surface leading-snug">{cs.title}</h3>
                        <p className="font-body text-label-sm text-ink-muted">
                          {cs.client}, {cs.pressSource}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-outline flex items-center justify-between gap-3">
                        <span className="font-body text-label-sm text-ink-muted">{cs.pillarLabel}</span>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/studi-kasus/${cs.slug}`)}
                          className="inline-flex items-center gap-1 font-headline text-label-sm text-primary-ink hover:underline whitespace-nowrap"
                        >
                          <span>Baca Selengkapnya</span>
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 7. Pimpinan & Portal Validasi Sertifikat */}
      <section id="pimpinan" className="scroll-mt-20 border-b border-outline bg-surface-paper py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Leadership Cards (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <EditorialReveal className="flex flex-col gap-2">
                <span className="font-headline text-eyebrow text-primary-ink">Kepemimpinan</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  Founder dan{' '}
                  <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                    Kepemimpinan
                  </em>{' '}
                  Eksekutif
                </h2>
                <p className="font-body text-body-md text-ink-secondary max-w-prose">
                  Dipimpin langsung oleh praktisi komunikasi, branding, dan konsultan bisnis aktif bersama tim pengajar
                  tersertifikasi BNSP.
                </p>
              </EditorialReveal>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                {LEADERSHIP_PROFILES.map((leader) => (
                  <StaggerItem key={leader.id} className="flex">
                    <article className="bg-surface border border-outline rounded-3xl overflow-hidden flex flex-col justify-between w-full group">
                      <div>
                        <div className="relative overflow-hidden border-b border-outline bg-surface-paper">
                          <ResilientImage
                            src={leader.image}
                            alt={leader.imageAlt}
                            className={`w-full aspect-[4/3] object-cover ${leader.imagePosition} group-hover:scale-[1.02] transition-transform duration-500 ease-out`}
                            fallbackLabel={leader.name}
                          />
                        </div>
                        <div className="p-5 flex flex-col gap-2.5">
                          <span className="self-start px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                            {leader.roleKicker}
                          </span>
                          <div>
                            <h3 className="font-headline text-title-lg text-on-surface">{leader.name}</h3>
                            {leader.realNameNote && (
                              <span className="font-display italic text-body-md text-ink-muted">{leader.realNameNote}</span>
                            )}
                          </div>
                          <p className="font-body text-label-sm text-ink-secondary text-pretty">{leader.bio}</p>
                          <ul className="flex flex-col gap-1.5 pt-2 border-t border-outline mt-1">
                            {leader.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2 font-body text-label-sm text-on-surface">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" aria-hidden="true" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="px-5 py-3 bg-surface-paper border-t border-outline">
                        <span className="font-body text-label-sm text-ink-muted">{leader.photoCredit}</span>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Certificate Verifier & Estimator Quick Box (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              {/* Verifikasi Sertifikat */}
              <EditorialReveal>
                <div id="verifikasi" className="scroll-mt-24 bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5 border-b border-outline pb-4">
                    <span className="font-headline text-eyebrow text-primary-ink">Validasi Resmi</span>
                    <h3 className="font-headline text-headline-md text-on-surface">Verifikasi Sertifikat</h3>
                    <p className="font-body text-body-md text-ink-secondary">
                      Validasi keaslian sertifikat pelatihan dan kompetensi Kibarnesia secara instan untuk kebutuhan HRD
                      dan alumni.
                    </p>
                  </div>

                  <form onSubmit={handleCertSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-headline text-label-lg text-on-surface">Kode Unik Sertifikat</span>
                      <div className="relative flex items-center">
                        <span
                          className="material-symbols-outlined text-[18px] text-ink-muted absolute left-4 pointer-events-none"
                          aria-hidden="true"
                        >
                          verified_user
                        </span>
                        <input
                          type="text"
                          value={certInput}
                          onChange={(e) => setCertInput(e.target.value)}
                          placeholder="Contoh: KBR-2025-XLSMART-001"
                          className="w-full min-h-11 pl-11 pr-4 py-2.5 rounded-full bg-surface-paper border border-outline font-body text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </label>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-label-lg">Periksa Keaslian Sertifikat</span>
                    </button>
                  </form>

                  <AnimatePresence mode="wait">
                    {certSearchState !== 'idle' && (
                      <motion.div
                        key={`${certSearchState}-${foundCertCode || ''}`}
                        initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: SWISS_EASE }}
                        className="rounded-2xl border border-outline bg-surface-paper p-4 text-label-sm"
                      >
                        {certSearchState === 'found' && verifiedCert ? (
                          <div className="flex flex-col gap-1.5">
                            <span
                              className={`font-headline text-label-sm ${
                                verifiedCert.state === 'active' ? 'text-success' : 'text-error'
                              }`}
                            >
                              {verifiedCert.state === 'active'
                                ? 'Aktif dan Terverifikasi'
                                : 'Sertifikat Dinonaktifkan'}
                            </span>
                            <span className="font-headline text-label-lg text-on-surface">
                              {verifiedCert.recipient}
                            </span>
                            <span className="font-body text-label-sm text-ink-secondary">
                              {verifiedCert.program}, Penerbit: {verifiedCert.issuer}
                            </span>
                            <button
                              type="button"
                              onClick={() => onNavigate(`/verifikasi?code=${encodeURIComponent(verifiedCert.code)}`)}
                              className="self-start inline-flex items-center gap-1 mt-1 font-headline text-label-sm text-primary-ink hover:underline"
                            >
                              <span>Lihat Detail Lengkap</span>
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                arrow_forward
                              </span>
                            </button>
                          </div>
                        ) : certSearchState === 'empty' ? (
                          <span className="font-body text-label-sm text-ink-secondary">
                            Masukkan kode unik sertifikat untuk melihat pratinjau hasil verifikasi.
                          </span>
                        ) : (
                          <span className="font-body text-label-sm text-error">
                            Kode sertifikat tidak ditemukan. Periksa kembali penulisan kode atau coba
                            KBR-2025-XLSMART-001.
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="pt-2 border-t border-outline flex items-center justify-between">
                    <span className="font-body text-label-sm text-ink-muted">Perlindungan Data Pribadi</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/verifikasi')}
                      className="inline-flex items-center gap-1 font-headline text-label-sm text-primary-ink hover:underline"
                    >
                      <span>Buka Portal Lengkap</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </EditorialReveal>

              {/* Proposal & Estimasi Program */}
              <EditorialReveal delay={0.08}>
                <div id="estimasi" className="scroll-mt-24 bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-4">
                  <span className="font-headline text-eyebrow text-primary-ink">Konsultasi Program</span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Butuh Pelatihan Internal atau Program CSR?
                  </h3>
                  <p className="font-body text-body-md text-ink-secondary">
                    Susun kebutuhan topik, jumlah peserta, dan format pelaksanaan secara terstruktur untuk terhubung
                    langsung dengan tim Kibarnesia.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/estimasi')}
                      className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-label-lg">Hitung Estimasi Program</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                    <a
                      href={buildSmartWaUrl(
                        'Halo Kibarnesia Holding, kami ingin berkonsultasi mengenai program pelatihan korporasi.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-on-surface/40 transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-label-lg">WhatsApp Resmi</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_outward
                      </span>
                    </a>
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
