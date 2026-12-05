import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OFFICIAL_CHANNELS, buildSmartWaUrl } from '../data/kibarnesiaData';
import { SWISS_EASE } from './MotionPrimitives';

export type NavRoute =
  | '/'
  | '/katalog'
  | '/estimasi'
  | '/verifikasi'
  | '/admin/login'
  | '/admin'
  | `/mitra/${string}`
  | `/studi-kasus/${string}`;

interface SiteLayoutProps {
  currentPath: string;
  onNavigate: (path: string, anchor?: string) => void;
  onOpenCommand?: () => void;
  children: React.ReactNode;
}

export function SiteLayout({ currentPath, onNavigate, onOpenCommand, children }: SiteLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (e: React.MouseEvent, path: string, anchor?: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, anchor);
  };

  const isMitraActive = currentPath.startsWith('/mitra');
  const isKatalogActive = currentPath === '/katalog';
  const isCaseActive = currentPath.startsWith('/studi-kasus');
  const isVerifyActive = currentPath === '/verifikasi';

  const navLinks = [
    {
      href: '#/#pilar',
      label: '4 Pilar Bisnis',
      active: false,
      onClick: (e: React.MouseEvent) => handleLink(e, '/', 'pilar'),
    },
    {
      href: '#/mitra/pontianak-hq',
      label: '7 Mitra',
      active: isMitraActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/mitra/pontianak-hq'),
    },
    {
      href: '#/katalog',
      label: 'Katalog Program',
      active: isKatalogActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/katalog'),
    },
    {
      href: '#/studi-kasus/xlsmart',
      label: 'Studi Kasus',
      active: isCaseActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/studi-kasus/xlsmart'),
    },
    {
      href: '#/verifikasi',
      label: 'Verifikasi Sertifikat',
      active: isVerifyActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/verifikasi'),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Corporate Header (Sticky Editorial Bar — Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-gutter-lg">
          {/* Zone 1: Brand Mark */}
          <a
            href="#/"
            onClick={(e) => handleLink(e, '/')}
            className="flex items-center gap-2.5 lg:gap-3 min-h-11 group shrink-0"
          >
            <div className="w-8 h-8 rounded-xs bg-primary text-on-primary flex items-center justify-center font-headline text-label-lg shrink-0 transition-transform duration-state-change group-hover:scale-105">
              <span>K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-label-lg lg:text-title-lg text-on-surface tracking-tight leading-none whitespace-nowrap">
                KIBARNESIA
              </span>
              <span className="font-mono text-mono-index text-ink-muted uppercase leading-none mt-1 whitespace-nowrap">
                HOLDING · EST. 2010
              </span>
            </div>
          </a>

          {/* Zone 2: Primary Navigation (5 Single-Line Links) */}
          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-gutter-xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={link.onClick}
                className={`relative font-headline text-label-lg min-h-11 inline-flex items-center transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                  link.active ? 'text-primary' : 'text-ink-secondary hover:text-on-surface'
                }`}
              >
                {link.label}
                {link.active && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ duration: 0.25, ease: SWISS_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/estimasi"
              onClick={(e) => handleLink(e, '/estimasi')}
              className="hidden sm:inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-headline text-label-lg whitespace-nowrap">Rancang Program B2B</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-sm bg-surface text-on-surface border border-outline hover:border-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              key="mobile-drawer"
              aria-label="Navigasi Mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: SWISS_EASE }}
              className="lg:hidden overflow-hidden border-t border-outline bg-surface"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                <a
                  href="#/#pilar"
                  onClick={(e) => handleLink(e, '/', 'pilar')}
                  className="min-h-11 px-2 flex items-center font-headline text-label-lg text-on-surface border-b border-outline"
                >
                  4 Pilar Bisnis
                </a>
                <a
                  href="#/mitra/pontianak-hq"
                  onClick={(e) => handleLink(e, '/mitra/pontianak-hq')}
                  className="min-h-11 px-2 flex items-center font-headline text-label-lg text-on-surface border-b border-outline"
                >
                  Jaringan 7 Mitra
                </a>
                <a
                  href="#/katalog"
                  onClick={(e) => handleLink(e, '/katalog')}
                  className="min-h-11 px-2 flex items-center font-headline text-label-lg text-on-surface border-b border-outline"
                >
                  Katalog Program &amp; Jadwal
                </a>
                <a
                  href="#/studi-kasus/xlsmart"
                  onClick={(e) => handleLink(e, '/studi-kasus/xlsmart')}
                  className="min-h-11 px-2 flex items-center font-headline text-label-lg text-on-surface border-b border-outline"
                >
                  Studi Kasus
                </a>
                <a
                  href="#/verifikasi"
                  onClick={(e) => handleLink(e, '/verifikasi')}
                  className="min-h-11 px-2 flex items-center font-headline text-label-lg text-on-surface border-b border-outline"
                >
                  Verifikasi Sertifikat
                </a>
                <a
                  href="#/estimasi"
                  onClick={(e) => handleLink(e, '/estimasi')}
                  className="mt-2 min-h-11 px-4 py-2.5 flex items-center justify-center rounded-sm bg-primary text-on-primary font-headline text-label-lg"
                >
                  Rancang Program B2B
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <div className="flex-1 flex flex-col">{children}</div>

      {/* Editorial Footer Monumental */}
      <footer className="bg-surface text-on-surface border-t border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-10 lg:pb-12 border-b border-outline">
            <div className="md:col-span-5 flex flex-col gap-4">
              <span className="font-headline text-headline-md text-on-surface">Kibarnesia Holding Company</span>
              <p className="font-body text-body-md text-ink-secondary max-w-sm text-pretty">
                {OFFICIAL_CHANNELS.address}.
              </p>
              <div className="flex flex-col gap-1.5 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-mono-index text-primary uppercase">CALL CENTER &amp; WA:</span>
                  <a
                    href={buildSmartWaUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-mono-index text-on-surface hover:text-primary tabular-nums"
                  >
                    {OFFICIAL_CHANNELS.whatsappPrimaryDisplay}
                  </a>
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={buildSmartWaUrl(undefined, OFFICIAL_CHANNELS.callCenterSecondary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-mono-index text-on-surface hover:text-primary tabular-nums"
                  >
                    {OFFICIAL_CHANNELS.callCenterSecondary}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-mono-index text-ink-muted">
                  <span>IG: {OFFICIAL_CHANNELS.instagram}</span>
                  <span aria-hidden="true">·</span>
                  <span>{OFFICIAL_CHANNELS.website}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-mono text-mono-index text-ink-muted uppercase">4 PILAR BISNIS</span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-ink-secondary">
                <li>
                  <a href="#/#pilar" onClick={(e) => handleLink(e, '/', 'pilar')} className="hover:text-on-surface">
                    Kibar Training Center
                  </a>
                </li>
                <li>
                  <a href="#/#pilar" onClick={(e) => handleLink(e, '/', 'pilar')} className="hover:text-on-surface">
                    Sekolah Public Speaking
                  </a>
                </li>
                <li>
                  <a href="#/#pilar" onClick={(e) => handleLink(e, '/', 'pilar')} className="hover:text-on-surface">
                    Kibar Consulting
                  </a>
                </li>
                <li>
                  <a href="#/#pilar" onClick={(e) => handleLink(e, '/', 'pilar')} className="hover:text-on-surface">
                    Kibar Academy
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="font-mono text-mono-index text-ink-muted uppercase">LAYANAN &amp; EKOSISTEM</span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-ink-secondary">
                <li>
                  <a
                    href="#/mitra/pontianak-hq"
                    onClick={(e) => handleLink(e, '/mitra/pontianak-hq')}
                    className="hover:text-on-surface"
                  >
                    Direktori 7 Mitra &amp; Cabang
                  </a>
                </li>
                <li>
                  <a
                    href="#/katalog"
                    onClick={(e) => handleLink(e, '/katalog')}
                    className="hover:text-on-surface"
                  >
                    Katalog Program &amp; Jadwal
                  </a>
                </li>
                <li>
                  <a
                    href="#/studi-kasus/xlsmart"
                    onClick={(e) => handleLink(e, '/studi-kasus/xlsmart')}
                    className="hover:text-on-surface"
                  >
                    Studi Kasus &amp; Dampak
                  </a>
                </li>
                <li>
                  <a
                    href="#/verifikasi"
                    onClick={(e) => handleLink(e, '/verifikasi')}
                    className="hover:text-on-surface"
                  >
                    Portal Verifikasi E-Sertifikat
                  </a>
                </li>
                <li>
                  <a
                    href="#/estimasi"
                    onClick={(e) => handleLink(e, '/estimasi')}
                    className="hover:text-on-surface"
                  >
                    Estimasi Program B2B
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-mono text-mono-index text-ink-muted uppercase tabular-nums">
              © 2010—2026 KIBARNESIA HOLDING COMPANY
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {onOpenCommand && (
                <>
                  <button
                    type="button"
                    onClick={onOpenCommand}
                    className="font-mono text-mono-index text-ink-secondary hover:text-primary uppercase"
                  >
                    Pencarian Cepat (Ctrl+K)
                  </button>
                  <span className="text-outline" aria-hidden="true">
                    |
                  </span>
                </>
              )}
              <a
                href="#/admin/login"
                onClick={(e) => handleLink(e, '/admin/login')}
                className="font-mono text-mono-index text-ink-secondary hover:text-primary uppercase"
              >
                Portal Admin CMS
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
