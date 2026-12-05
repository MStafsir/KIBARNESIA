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
      {/* 1. Hero Holding (12-Column Asymmetric Swiss Grid) */}
      <section className="border-b border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:border-x border-outline items-stretch">
            {/* Left Editorial Statement (7 Cols) */}
            <div className="lg:col-span-7 py-8 sm:p-gutter-lg lg:p-12 flex flex-col justify-between gap-8 lg:gap-gutter-xl lg:border-r border-outline">
              <div className="flex flex-col gap-6 lg:gap-gutter-lg">
                <div className="flex items-center justify-between gap-3 pb-3 lg:pb-4 border-b border-outline">
                  <span className="font-mono text-mono-index text-ink-muted uppercase tabular-nums">
                    PONTIANAK HQ · 4 PILAR · 7 MITRA
                  </span>
                  {onOpenCommand && (
                    <button
                      type="button"
                      onClick={onOpenCommand}
                      className="hidden sm:inline-flex items-center gap-1.5 font-mono text-mono-index text-ink-muted hover:text-primary transition-colors uppercase"
                    >
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        search
                      </span>
                      <span>CTRL+K</span>
                    </button>
                  )}
                </div>

                <motion.h1
                  initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: SWISS_EASE }}
                  className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
                >
                  Membangun Talenta &amp;{' '}
                  <em className="font-display italic text-display-accent-mobile lg:text-display-accent text-primary font-normal">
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
                  Berdiri sejak 2010 di Pontianak (cikal bakal Borneo Talent School), Kibarnesia Holding Company menjadi
                  mitra strategis korporasi nasional, instansi pemerintah, perguruan tinggi, dan pelaku UMKM dalam
                  pelatihan SDM, public speaking, konsultasi branding, serta sertifikasi BNSP.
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
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-label-lg">Rancang Program B2B</span>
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
                    className="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-sm bg-surface text-on-surface border border-outline hover:border-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-label-lg">Eksplorasi 7 Mitra</span>
                  </a>
                </div>

                {/* Verified Holding Metrics Row */}
                <div className="grid grid-cols-3 border-t border-outline pt-6 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <AnimatedMetric target={2010} className="font-mono text-headline-md text-on-surface" />
                    <span className="font-body text-label-sm text-ink-muted">Berdiri di Pontianak</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-outline pl-4">
                    <AnimatedMetric target={4} padZero className="font-mono text-headline-md text-primary" />
                    <span className="font-body text-label-sm text-ink-muted">Pilar Unit Bisnis</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-outline pl-4">
                    <AnimatedMetric target={16} suffix=" Thn" className="font-mono text-headline-md text-on-surface" />
                    <span className="font-body text-label-sm text-ink-muted">Ratusan Ribu Alumni</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive 4-Frame Documentary Photography Stage (5 Cols) */}
            <div
              className="lg:col-span-5 bg-surface-paper p-4 sm:p-gutter-lg lg:p-8 flex flex-col border-t lg:border-t-0 border-outline"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              onFocus={() => setHeroPaused(true)}
              onBlur={() => setHeroPaused(false)}
            >
              <figure className="flex flex-col gap-3 lg:gap-4 h-full">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline">
                  <span className="font-mono text-mono-index text-primary uppercase truncate">
                    {activeSlide.kicker}
                  </span>
                  <div className="flex items-center gap-1 shrink-0" role="tablist" aria-label="Arsip Dokumentasi Hero">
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
                          className={`relative px-2 py-1 font-mono text-mono-index tabular-nums transition-colors ${
                            isCurrent ? 'text-primary' : 'text-ink-muted hover:text-on-surface'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                          {isCurrent && (
                            <motion.span
                              layoutId="heroSlideIndicator"
                              transition={{ duration: 0.24, ease: SWISS_EASE }}
                              className="absolute bottom-0 left-1 right-1 h-[2px] bg-primary"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative flex-1 min-h-[250px] lg:min-h-[320px] overflow-hidden rounded-sm border border-outline bg-editorial-dark">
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
                      <span className="font-mono text-mono-index text-ink-muted uppercase">
                        {activeSlide.locationDate} · {activeSlide.source}
                      </span>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/studi-kasus/${activeSlide.caseSlug}`)}
                      className="inline-flex items-center gap-1.5 font-mono text-mono-index text-primary hover:underline uppercase min-h-11"
                    >
                      <span>Buka Arsip Kasus</span>
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => stepHeroSlide(-1)}
                        aria-label="Foto dokumentasi sebelumnya"
                        className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xs border border-outline bg-surface text-on-surface hover:border-on-surface transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          west
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => stepHeroSlide(1)}
                        aria-label="Foto dokumentasi berikutnya"
                        className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xs border border-outline bg-surface text-on-surface hover:border-on-surface transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          east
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

      {/* 2. Strip Klien & Liputan Pers Terverifikasi */}
      <section className="border-b border-outline bg-surface-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-6 lg:py-8">
          <EditorialReveal className="flex flex-col gap-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-mono-index text-ink-muted uppercase">
                REKAM JEJAK &amp; LIPUTAN MEDIA TERVERIFIKASI
              </span>
              <p className="font-headline text-label-lg text-on-surface">
                Dipercaya Korporasi, Instansi Pemerintah &amp; Perguruan Tinggi
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border border-outline rounded-xs bg-surface divide-x divide-y lg:divide-y-0 divide-outline">
              {VERIFIED_CLIENTS.map((client, idx) => (
                <div
                  key={client}
                  className={`px-3 py-3.5 flex items-center justify-center text-center ${
                    idx === VERIFIED_CLIENTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span className="font-headline text-label-sm text-on-surface whitespace-nowrap">{client}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
              {PRESS_CITATIONS.map((press) => (
                <div
                  key={press.outlet}
                  className="flex flex-col gap-0.5 border-l border-outline pl-3"
                >
                  <span className="font-mono text-mono-index text-primary uppercase">{press.outlet}</span>
                  <span className="font-body text-label-sm text-ink-secondary leading-snug">{press.topic}</span>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 3. Showcase 4 Pilar Bisnis (Indeks Editorial Interaktif 2-Kolom) */}
      <section id="pilar" className="border-b border-outline bg-surface py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline mb-8 lg:mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-index text-primary uppercase">ARSITEKTUR UNIT BISNIS</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Empat Pilar Layanan Terintegrasi
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="font-body text-body-md text-ink-secondary max-w-md text-pretty">
                Pilih setiap pilar di bawah ini untuk meninjau fokus kurikulum, segmen audiens, dan keluaran nyata
                program.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/katalog')}
                className="font-mono text-mono-index text-primary hover:underline uppercase whitespace-nowrap self-start sm:self-center"
              >
                Lihat Katalog →
              </button>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-outline rounded overflow-hidden">
              {/* Left Index Selector (5 Cols) */}
              <div
                className="lg:col-span-5 divide-y divide-outline lg:border-r border-outline"
                role="tablist"
                aria-label="4 Pilar Bisnis Kibarnesia"
              >
                {PILLARS.map((pillar) => {
                  const isSelected = pillar.id === selectedPillarId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`relative w-full text-left p-5 lg:p-6 flex items-center justify-between gap-4 min-h-11 transition-colors duration-state-change ease-state-change ${
                        isSelected ? 'bg-primary-tint' : 'bg-surface hover:bg-surface-paper'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="activePillarBar"
                          transition={{ duration: 0.25, ease: SWISS_EASE }}
                          className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary"
                        />
                      )}
                      <div className="flex flex-col gap-1">
                        <span
                          className={`font-mono text-mono-index tabular-nums ${
                            isSelected ? 'text-on-primary-tint' : 'text-ink-muted'
                          }`}
                        >
                          PILAR {pillar.id}
                        </span>
                        <span className="font-headline text-title-lg text-on-surface">{pillar.fullName}</span>
                        <span className="font-body text-label-sm text-ink-secondary">{pillar.subtitle}</span>
                      </div>
                      <span
                        className={`material-symbols-outlined text-[20px] shrink-0 mt-1 transition-transform duration-state-change ${
                          isSelected ? 'text-primary translate-x-0.5' : 'text-ink-muted'
                        }`}
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Detail Canvas (7 Cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 bg-surface-paper flex flex-col justify-between gap-8 border-t lg:border-t-0 border-outline">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: SWISS_EASE }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-outline pb-4">
                      <span className="font-mono text-mono-index text-primary uppercase tabular-nums">
                        {activePillar.code}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-xs bg-surface border border-outline font-body text-label-sm text-ink-secondary whitespace-nowrap">
                        {activePillar.segment}
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-md text-on-surface">{activePillar.title}</h3>

                    <p className="font-body text-body-md text-ink-secondary max-w-prose text-pretty">
                      {activePillar.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="bg-surface border border-outline rounded-sm p-4">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">FOKUS MODUL</span>
                        <p className="font-body text-body-md text-on-surface mt-1.5">{activePillar.modules}</p>
                      </div>
                      <div className="bg-surface border border-outline rounded-sm p-4">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">FORMAT PENYAMPAIAN</span>
                        <p className="font-body text-body-md text-on-surface mt-1.5">{activePillar.format}</p>
                      </div>
                    </div>

                    <div className="bg-surface border border-outline rounded-sm p-4 flex flex-col gap-2">
                      <span className="font-mono text-mono-index text-ink-muted uppercase">KELUARAN PROGRAM</span>
                      <ul className="flex flex-col gap-1.5">
                        {activePillar.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 font-body text-label-sm text-on-surface">
                            <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5" aria-hidden="true">
                              check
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
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-label-lg">Hitung Estimasi Pilar Ini</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                  <span className="font-mono text-mono-index text-ink-muted">TERSEDIA UNTUK 7 WILAYAH MITRA</span>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 4. Kronik 16 Tahun Kibarnesia Holding (2010—2026) */}
      <section id="kronik" className="border-b border-outline bg-surface-paper py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline mb-8">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-index text-primary uppercase tabular-nums">
                JEJAK 16 TAHUN · 2010—2026
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Evolusi dari Borneo Talent School menuju Holding Company
              </h2>
            </div>
            <p className="font-body text-body-md text-ink-secondary max-w-md text-pretty">
              Telusuri tonggak nyata perjalanan Kibarnesia dari Pontianak hingga panggung nasional Jakarta.
            </p>
          </EditorialReveal>

          {/* Horizontal Year Selector */}
          <div
            role="tablist"
            aria-label="Kronologi Perjalanan Kibarnesia"
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 border-b border-outline"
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
                  className={`relative min-h-11 px-4 py-2 font-mono text-label-lg tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                    isSelected ? 'text-primary' : 'text-ink-muted hover:text-on-surface'
                  }`}
                >
                  {m.year}
                  {isSelected && (
                    <motion.span
                      layoutId="activeTimelineYear"
                      transition={{ duration: 0.24, ease: SWISS_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <div className="lg:col-span-7 bg-surface border border-outline rounded p-6 lg:p-10 flex flex-col justify-between gap-6">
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
                    <span className="font-mono text-headline-md text-primary tabular-nums">{activeMilestone.year}</span>
                    <span className="font-mono text-mono-index text-ink-muted uppercase">{activeMilestone.tag}</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface text-balance">
                    {activeMilestone.title}
                  </h3>
                  <p className="font-body text-body-lg text-ink-secondary text-pretty">{activeMilestone.detail}</p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-outline flex items-center justify-between gap-4">
                <span className="font-mono text-mono-index text-ink-muted tabular-nums">
                  TONGGAK {String(selectedTimelineIdx + 1).padStart(2, '0')} / {String(HOLDING_TIMELINE.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedTimelineIdx((prev) => (prev - 1 + HOLDING_TIMELINE.length) % HOLDING_TIMELINE.length)
                    }
                    aria-label="Tonggak sebelumnya"
                    className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xs border border-outline hover:border-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      west
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTimelineIdx((prev) => (prev + 1) % HOLDING_TIMELINE.length)}
                    aria-label="Tonggak berikutnya"
                    className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xs border border-outline hover:border-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      east
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface border border-outline rounded overflow-hidden flex flex-col">
              <div className="flex-1 min-h-[220px] bg-surface-paper overflow-hidden border-b border-outline">
                <ResilientImage
                  src={selectedTimelineIdx <= 1 ? KIBARNESIA_MEDIA.sweEntrepreneurAlwa : KIBARNESIA_MEDIA.diginofestLeaders}
                  alt="Dokumentasi kepemimpinan Alwa Rerizia dan Nelly Kusnandar bersama stan resmi layanan Kibarnesia di BSI DiginoFest Jakarta"
                  className="w-full h-full object-cover object-top"
                  fallbackLabel="ARSIP KIBARNESIA HOLDING"
                />
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="font-mono text-mono-index text-primary uppercase">
                  {selectedTimelineIdx <= 1 ? 'ARSIP SEMINAR ENTREPRENEUR · REPUBLIKA' : 'BSI DIGNOFEST JAKARTA · BSI NEWS'}
                </span>
                <span className="font-body text-label-sm text-ink-secondary">
                  {selectedTimelineIdx <= 1
                    ? 'Coach Alwa Rerizia mengisi Seminar Wajib Entrepreneur bersama ekosistem kampus di Pontianak.'
                    : 'CEO Nelly Kusnandar & Founder Alwa Rerizia di booth resmi Kibarnesia memaparkan spektrum layanan Holding.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ekosistem 7 Mitra / Cabang (Editorial Dark Block #160B0D) */}
      <section id="mitra" className="bg-editorial-dark text-on-editorial-dark py-10 lg:py-section-lg border-b border-outline-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline-dark mb-8 lg:mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-index text-accent-on-dark uppercase tabular-nums">
                EKOSISTEM HOLDCO · 01—07
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-editorial-dark">
                Jaringan 7 Mitra &amp; Kantor Cabang
              </h2>
            </div>
            <p className="font-body text-body-md text-on-editorial-dark/80 max-w-md text-pretty">
              Satu standar kualitas Holding dengan microsite dan jalur koordinasi Smart WhatsApp langsung ke penanggung
              jawab masing-masing mitra.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left Numbered Partner List (6 Cols) */}
            <div className="lg:col-span-6 divide-y divide-outline-dark border border-outline-dark rounded overflow-hidden">
              {partners.map((partner) => {
                const isSelected = partner.id === selectedPartnerId;
                const isActive = partner.status === 'AKTIF';
                return (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => setSelectedPartnerId(partner.id)}
                    className={`relative w-full text-left px-5 py-4 min-h-11 flex items-center justify-between gap-4 transition-colors duration-state-change ease-state-change ${
                      isSelected ? 'bg-on-editorial-dark/10' : 'hover:bg-on-editorial-dark/5'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activePartnerBar"
                        transition={{ duration: 0.24, ease: SWISS_EASE }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent-on-dark"
                      />
                    )}
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-mono text-mono-index tabular-nums shrink-0 ${
                          isSelected || isActive ? 'text-accent-on-dark' : 'text-on-editorial-dark/60'
                        }`}
                      >
                        {partner.id}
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
                          {isActive
                            ? `${partner.city} · ${partner.roleLabel}`
                            : 'Microsite /mitra/[slug] · Siap aktivasi CMS'}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-mono-index shrink-0 ${
                        isActive ? 'text-accent-on-dark' : 'text-on-editorial-dark/50'
                      }`}
                    >
                      {partner.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Partner Microsite Preview Card (6 Cols) */}
            <div className="lg:col-span-6 border border-outline-dark rounded p-6 sm:p-8 bg-on-editorial-dark/5 flex flex-col justify-between gap-8">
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
                    <span className="font-mono text-mono-index text-accent-on-dark uppercase tabular-nums">
                      MITRA {activePartner.id} ·{' '}
                      {activePartner.status === 'AKTIF' ? activePartner.roleLabel.toUpperCase() : 'SLOT EKOSISTEM'}
                    </span>
                    <span className="font-mono text-mono-index text-on-editorial-dark/70 uppercase">
                      {activePartner.status === 'AKTIF' ? activePartner.province : 'MENUNGGU DATA RESMI'}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-md text-on-editorial-dark">
                    {activePartner.displayName}
                  </h3>

                  <p className="font-body text-body-md text-on-editorial-dark/80 text-pretty">{activePartner.desc}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-outline-dark">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-index text-on-editorial-dark/60 uppercase">
                        ALAMAT / LOKASI
                      </span>
                      <span className="font-body text-label-sm text-on-editorial-dark">{activePartner.address}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-index text-on-editorial-dark/60 uppercase">
                        PIC &amp; CALL CENTER
                      </span>
                      <span className="font-body text-label-sm text-on-editorial-dark tabular-nums">
                        {activePartner.picNames} ({activePartner.whatsapp}
                        {activePartner.secondaryPhone ? ` / ${activePartner.secondaryPhone}` : ''})
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-outline-dark">
                <a
                  href={buildSmartWaUrl(
                    `Halo PIC ${activePartner.displayName}, kami ingin berkonsultasi mengenai program Kibarnesia.`,
                    activePartner.whatsapp
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_outward
                  </span>
                  <span className="font-headline text-label-lg">Hubungi PIC via Smart WA</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate(`/mitra/${activePartner.slug}`)}
                  className="font-mono text-mono-index text-accent-on-dark hover:underline min-h-11 px-2"
                >
                  BUKA MICROSITE →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sorotan Studi Kasus & Dampak Terverifikasi (4 Arsip Nyata) */}
      <section id="studi-kasus" className="border-b border-outline bg-surface py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md pb-6 lg:pb-8 border-b border-outline mb-8 lg:mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-index text-primary uppercase">PORTOFOLIO DAMPAK</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Kolaborasi &amp; Program Terlaksana
              </h2>
            </div>
            <span className="font-mono text-mono-index text-ink-muted uppercase">
              ARSIP MEDIA &amp; DOKUMENTASI 2024—2026
            </span>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Featured Case Study with Real Documentary Image (6 Cols) */}
            <EditorialReveal className="lg:col-span-6 flex">
              <article className="bg-surface border border-outline rounded overflow-hidden flex flex-col justify-between group w-full">
                <div>
                  <div className="border-b border-outline bg-surface-paper overflow-hidden">
                    <ResilientImage
                      src={featuredCase.heroImage}
                      alt={featuredCase.heroAlt}
                      className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      fallbackLabel="STUDI KASUS XLSMART"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-index text-primary uppercase">{featuredCase.kicker}</span>
                      <span className="font-mono text-mono-index text-ink-muted uppercase">{featuredCase.pressSource}</span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface">{featuredCase.title}</h3>
                    <p className="font-body text-body-md text-ink-secondary text-pretty">{featuredCase.subtitle}</p>
                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-outline">
                      {featuredCase.keyMetrics.map((m) => (
                        <div key={m.label} className="flex flex-col">
                          <span className="font-mono text-label-lg text-on-surface tabular-nums">{m.value}</span>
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
                    className="inline-flex items-center gap-1.5 font-mono text-mono-index text-primary hover:underline uppercase min-h-11"
                  >
                    <span>Baca Studi Kasus</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            </EditorialReveal>

            {/* Secondary Verified Track Records (6 Cols Stacked — 3 Real Cases) */}
            <StaggerGrid className="lg:col-span-6 flex flex-col gap-4">
              {secondaryCases.map((cs) => (
                <StaggerItem key={cs.slug} className="flex-1 flex">
                  <article className="bg-surface border border-outline rounded overflow-hidden flex flex-col sm:flex-row w-full group hover:border-on-surface/40 transition-colors">
                    <div className="sm:w-44 shrink-0 bg-surface-paper border-b sm:border-b-0 sm:border-r border-outline overflow-hidden">
                      <ResilientImage
                        src={cs.heroImage}
                        alt={cs.heroAlt}
                        className="w-full h-40 sm:h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        fallbackLabel={cs.client}
                      />
                    </div>
                    <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-mono-index text-primary uppercase">{cs.kicker}</span>
                        <h3 className="font-headline text-title-lg text-on-surface leading-snug">{cs.title}</h3>
                        <p className="font-body text-label-sm text-ink-muted">
                          {cs.client} · {cs.pressSource}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-outline flex items-center justify-between gap-3">
                        <span className="font-mono text-mono-index text-ink-muted">{cs.pillarLabel}</span>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/studi-kasus/${cs.slug}`)}
                          className="font-mono text-mono-index text-primary hover:underline uppercase whitespace-nowrap"
                        >
                          Baca Arsip →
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

      {/* 7. Pimpinan Terverifikasi (Foto Asli Founder & CEO) & Portal Validasi E-Sertifikat */}
      <section id="pimpinan" className="border-b border-outline bg-surface-paper py-10 lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Leadership Cards (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <EditorialReveal className="flex flex-col gap-2">
                <span className="font-mono text-mono-index text-primary uppercase">PIMPINAN HOLDING</span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  Founder &amp; Kepemimpinan Eksekutif
                </h2>
                <p className="font-body text-body-md text-ink-secondary max-w-prose">
                  Dipimpin langsung oleh praktisi komunikasi, branding, dan konsultan bisnis aktif di lapangan bersama
                  tim pengajar tersertifikasi BNSP.
                </p>
              </EditorialReveal>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                {LEADERSHIP_PROFILES.map((leader) => (
                  <StaggerItem key={leader.id} className="flex">
                    <article className="bg-surface border border-outline rounded overflow-hidden flex flex-col justify-between w-full group">
                      <div>
                        <div className="relative overflow-hidden border-b border-outline bg-surface-paper">
                          <ResilientImage
                            src={leader.image}
                            alt={leader.imageAlt}
                            className={`w-full aspect-[4/3] object-cover ${leader.imagePosition} group-hover:scale-[1.02] transition-transform duration-500 ease-out`}
                            fallbackLabel={leader.name}
                          />
                        </div>
                        <div className="p-5 flex flex-col gap-2">
                          <span className="font-mono text-mono-index text-primary uppercase">{leader.roleKicker}</span>
                          <div>
                            <h3 className="font-headline text-title-lg text-on-surface">{leader.name}</h3>
                            {leader.realNameNote && (
                              <span className="font-mono text-mono-index text-ink-muted">{leader.realNameNote}</span>
                            )}
                          </div>
                          <p className="font-body text-label-sm text-ink-secondary text-pretty">{leader.bio}</p>
                          <ul className="flex flex-col gap-1 pt-2 border-t border-outline mt-1">
                            {leader.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-1.5 font-body text-label-sm text-on-surface">
                                <span className="text-primary font-mono leading-tight" aria-hidden="true">
                                  ·
                                </span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="px-5 py-2.5 bg-surface-paper border-t border-outline">
                        <span className="font-mono text-mono-index text-ink-muted uppercase">{leader.photoCredit}</span>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* E-Certificate Verifier & B2B Estimator Quick Box (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              {/* Verifikasi E-Sertifikat */}
              <EditorialReveal>
                <div id="verifikasi" className="bg-surface border border-outline rounded p-6 lg:p-8 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5 border-b border-outline pb-4">
                    <span className="font-mono text-mono-index text-primary uppercase">PORTAL VALIDASI RESMI</span>
                    <h3 className="font-headline text-headline-md text-on-surface">Verifikasi E-Sertifikat</h3>
                    <p className="font-body text-body-md text-ink-secondary">
                      Validasi keaslian sertifikat pelatihan dan kompetensi Kibarnesia secara instan untuk kebutuhan HRD
                      dan verifikasi alumni.
                    </p>
                  </div>

                  <form onSubmit={handleCertSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-headline text-label-lg text-on-surface">Kode Unik Sertifikat</span>
                      <div className="relative flex items-center">
                        <span
                          className="material-symbols-outlined text-[18px] text-ink-muted absolute left-3.5 pointer-events-none"
                          aria-hidden="true"
                        >
                          verified_user
                        </span>
                        <input
                          type="text"
                          value={certInput}
                          onChange={(e) => setCertInput(e.target.value)}
                          placeholder="Contoh: KBR-2025-XLSMART-001"
                          className="w-full min-h-11 pl-10 pr-3.5 py-2.5 rounded-sm bg-surface border border-outline font-mono text-body-md text-on-surface placeholder:font-body placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </label>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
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
                        className="rounded-sm border border-outline bg-surface-paper p-4 text-label-sm"
                      >
                        {certSearchState === 'found' && verifiedCert ? (
                          <div className="flex flex-col gap-1.5">
                            <span
                              className={`font-mono text-mono-index uppercase ${
                                verifiedCert.state === 'active' ? 'text-success' : 'text-error'
                              }`}
                            >
                              {verifiedCert.state === 'active'
                                ? 'STATUS: AKTIF & TERVERIFIKASI'
                                : 'STATUS: DICABUT (REVOKED)'}
                            </span>
                            <span className="font-headline text-label-lg text-on-surface">
                              {verifiedCert.recipient}
                            </span>
                            <span className="font-body text-label-sm text-ink-secondary">
                              {verifiedCert.program} · Penerbit: {verifiedCert.issuer}
                            </span>
                            <button
                              type="button"
                              onClick={() => onNavigate(`/verifikasi?code=${encodeURIComponent(verifiedCert.code)}`)}
                              className="self-start mt-1 font-mono text-mono-index text-primary hover:underline uppercase"
                            >
                              Lihat Detail Lengkap →
                            </button>
                          </div>
                        ) : certSearchState === 'empty' ? (
                          <span className="font-body text-label-sm text-ink-secondary">
                            Masukkan kode unik sertifikat untuk melihat pratinjau hasil verifikasi (coba:
                            KBR-2025-XLSMART-001).
                          </span>
                        ) : (
                          <span className="font-body text-label-sm text-error">
                            Kode sertifikat tidak ditemukan pada registri. Coba masukkan KBR-2025-XLSMART-001 atau
                            KBR-2026-UNTAN-014.
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="pt-2 border-t border-outline flex items-center justify-between">
                    <span className="font-mono text-mono-index text-ink-muted">UU PDP NO. 27/2022</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/verifikasi')}
                      className="font-mono text-mono-index text-primary hover:underline uppercase"
                    >
                      Buka Portal Lengkap →
                    </button>
                  </div>
                </div>
              </EditorialReveal>

              {/* B2B CTA / Estimasi Program */}
              <EditorialReveal delay={0.08}>
                <div id="estimasi" className="bg-surface border border-outline rounded p-6 lg:p-8 flex flex-col gap-4">
                  <span className="font-mono text-mono-index text-primary uppercase">B2B PROPOSAL ENGINE</span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Butuh In-House Training atau Proposal CSR?
                  </h3>
                  <p className="font-body text-body-md text-ink-secondary">
                    Susun kebutuhan topik, jumlah peserta, dan format pelaksanaan secara terstruktur untuk terhubung
                    langsung dengan tim Kibarnesia Holding HQ.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/estimasi')}
                      className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-label-lg">Buka Kalkulator B2B</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                    <a
                      href={buildSmartWaUrl(
                        'Halo Kibarnesia Holding, kami ingin berkonsultasi mengenai program In-House Training B2B.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-sm bg-surface text-on-surface border border-outline hover:border-on-surface transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-label-lg">Smart WA</span>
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
