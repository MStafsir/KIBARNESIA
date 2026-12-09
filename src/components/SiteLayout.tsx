import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useKibarnesia } from '../context/KibarnesiaContext';
import { OFFICIAL_CHANNELS, buildSmartWaUrl } from '../data/kibarnesiaData';
import { SWISS_EASE } from './MotionPrimitives';
import { SatelliteMapCard } from './SatelliteMapCard';

export type NavRoute =
  | '/'
  | '/katalog'
  | '/estimasi'
  | '/verifikasi'
  | '/admin/login'
  | '/admin'
  | `/mitra/${string}`
  | `/studi-kasus/${string}`;

type HomeSectionKey = 'home' | 'pilar' | 'mitra' | 'studi-kasus' | 'verifikasi';

interface SiteLayoutProps {
  currentPath: string;
  onNavigate: (path: string, anchor?: string) => void;
  onOpenCommand?: () => void;
  children: React.ReactNode;
}

export function SiteLayout({ currentPath, onNavigate, onOpenCommand, children }: SiteLayoutProps) {
  const { theme, toggleTheme, setTheme } = useKibarnesia();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [homeSection, setHomeSection] = useState<HomeSectionKey>('home');

  useEffect(() => {
    if (currentPath !== '/') return;

    const sectionIds: Array<{ id: string; key: HomeSectionKey }> = [
      { id: 'verifikasi', key: 'verifikasi' },
      { id: 'studi-kasus', key: 'studi-kasus' },
      { id: 'mitra', key: 'mitra' },
      { id: 'pilar', key: 'pilar' },
    ];

    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.36;
      for (const sec of sectionIds) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 100) {
          setHomeSection(sec.key);
          return;
        }
      }
      setHomeSection('home');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [currentPath]);

  const handleLink = (e: React.MouseEvent, path: string, anchor?: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (path === '/' && !anchor) {
      setHomeSection('home');
    } else if (path === '/' && anchor) {
      if (anchor === 'pilar' || anchor === 'mitra' || anchor === 'studi-kasus' || anchor === 'verifikasi') {
        setHomeSection(anchor);
      }
    }
    onNavigate(path, anchor);
  };

  const isHomePage = currentPath === '/';
  const isHomeActive = isHomePage && homeSection === 'home';
  const isPilarActive = isHomePage && homeSection === 'pilar';
  const isMitraActive = currentPath.startsWith('/mitra') || (isHomePage && homeSection === 'mitra');
  const isKatalogActive = currentPath === '/katalog';
  const isCaseActive = currentPath.startsWith('/studi-kasus') || (isHomePage && homeSection === 'studi-kasus');
  const isVerifyActive = currentPath === '/verifikasi' || (isHomePage && homeSection === 'verifikasi');
  const isEstimatorActive = currentPath === '/estimasi';

  const navLinks = [
    {
      id: 'home',
      href: '#/',
      label: 'Beranda',
      mobileLabel: 'Beranda Utama',
      icon: 'home',
      active: isHomeActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/'),
    },
    {
      id: 'pilar',
      href: '#/#pilar',
      label: 'Pilar Bisnis',
      mobileLabel: 'Empat Pilar Bisnis',
      icon: 'layers',
      active: isPilarActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/', 'pilar'),
    },
    {
      id: 'mitra',
      href: '#/mitra/pontianak-hq',
      label: 'Jaringan Mitra',
      mobileLabel: 'Jaringan Mitra & Cabang',
      icon: 'hub',
      active: isMitraActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/mitra/pontianak-hq'),
    },
    {
      id: 'katalog',
      href: '#/katalog',
      label: 'Katalog',
      mobileLabel: 'Katalog Program',
      icon: 'menu_book',
      active: isKatalogActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/katalog'),
    },
    {
      id: 'studi-kasus',
      href: '#/studi-kasus/xlsmart',
      label: 'Studi Kasus',
      mobileLabel: 'Studi Kasus & Dampak',
      icon: 'article',
      active: isCaseActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/studi-kasus/xlsmart'),
    },
    {
      id: 'verifikasi',
      href: '#/verifikasi',
      label: 'Verifikasi',
      mobileLabel: 'Verifikasi Sertifikat',
      icon: 'verified_user',
      active: isVerifyActive,
      onClick: (e: React.MouseEvent) => handleLink(e, '/verifikasi'),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors duration-200">
      {/* Corporate Header */}
      <header className="sticky top-0 z-40 bg-surface/92 backdrop-blur-md border-b border-outline transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Brand Mark */}
          <a
            href="#/"
            onClick={(e) => handleLink(e, '/')}
            className="flex items-center gap-3 min-h-11 group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline text-label-lg shrink-0 transition-transform duration-state-change group-hover:scale-105 shadow-xs">
              <span>K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-label-lg lg:text-title-lg text-on-surface tracking-normal leading-none whitespace-nowrap">
                Kibarnesia
              </span>
              <span className="font-display italic text-label-sm text-ink-muted leading-none mt-1 whitespace-nowrap">
                Sejak 2010
              </span>
            </div>
          </a>

          {/* Zone 2: Bubble Pill Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 rounded-full bg-surface-paper border border-outline p-1.5 shadow-2xs"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={link.onClick}
                aria-current={link.active ? 'page' : undefined}
                className={`relative rounded-full px-3.5 xl:px-4 py-2 min-h-9 inline-flex items-center justify-center font-headline text-label-sm xl:text-label-lg [word-spacing:0.06em] tracking-[0.01em] transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                  link.active ? 'text-primary-ink' : 'text-ink-secondary hover:text-on-surface'
                }`}
              >
                {link.active && (
                  <motion.span
                    layoutId="navActiveBubble"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-surface-elevated border border-outline shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle + Primary CTA + Mobile Burger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-primary-ink/50 hover:text-primary-ink transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <a
              href="#/estimasi"
              onClick={(e) => handleLink(e, '/estimasi')}
              className={`hidden sm:inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                isEstimatorActive ? 'ring-4 ring-primary/25' : ''
              }`}
            >
              <span className="font-headline text-label-lg whitespace-nowrap">Rancang Program</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Neat Mobile Burger Drawer */}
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
              <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-4 flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={link.onClick}
                      className={`min-h-12 px-4 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition-colors ${
                        link.active
                          ? 'bg-primary-tint text-on-primary-tint border border-primary/25'
                          : 'bg-surface-paper/60 text-on-surface border border-transparent hover:border-outline'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`material-symbols-outlined text-[20px] shrink-0 ${
                            link.active ? 'text-primary-ink' : 'text-ink-muted'
                          }`}
                          aria-hidden="true"
                        >
                          {link.icon}
                        </span>
                        <span className="font-headline text-label-lg truncate">{link.mobileLabel}</span>
                      </span>
                      <span
                        className={`material-symbols-outlined text-[18px] shrink-0 ${
                          link.active ? 'text-primary-ink' : 'text-ink-muted'
                        }`}
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </a>
                  ))}
                </div>

                {/* Mobile Theme & Search Row */}
                <div className="pt-2 border-t border-outline flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1 rounded-full bg-surface-paper border border-outline p-1">
                    <button
                      type="button"
                      onClick={() => setTheme('light')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-headline text-label-sm transition-colors ${
                        theme === 'light'
                          ? 'bg-surface-elevated text-primary-ink shadow-xs border border-outline'
                          : 'text-ink-muted hover:text-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        light_mode
                      </span>
                      <span>Terang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-headline text-label-sm transition-colors ${
                        theme === 'dark'
                          ? 'bg-surface-elevated text-primary-ink shadow-xs border border-outline'
                          : 'text-ink-muted hover:text-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        dark_mode
                      </span>
                      <span>Gelap</span>
                    </button>
                  </div>

                  {onOpenCommand && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenCommand();
                      }}
                      className="inline-flex items-center gap-1.5 min-h-10 px-4 py-2 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-on-surface hover:border-primary-ink/50"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        search
                      </span>
                      <span>Cari Program</span>
                    </button>
                  )}
                </div>

                <a
                  href="#/estimasi"
                  onClick={(e) => handleLink(e, '/estimasi')}
                  className="min-h-12 px-5 py-3 flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-lg transition-colors"
                >
                  <span>Rancang Program</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <div className="flex-1 flex flex-col">{children}</div>

      {/* Editorial Footer */}
      <footer className="bg-surface text-on-surface border-t border-outline transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl pb-10 lg:pb-12 border-b border-outline items-start">
            <div className="md:col-span-6 lg:col-span-4 flex flex-col gap-4">
              <span className="font-headline text-headline-md text-on-surface">Kibarnesia Holding Company</span>
              <a
                href={OFFICIAL_CHANNELS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Lihat lokasi Kibarnesia di Google Maps"
                className="group inline-flex items-start gap-2 font-body text-body-md text-ink-secondary hover:text-primary-ink max-w-sm text-pretty transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-primary-ink shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span className="group-hover:underline underline-offset-4">{OFFICIAL_CHANNELS.address}</span>
              </a>
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-headline text-label-sm text-primary-ink">Hubungi Kami</span>
                  <a
                    href={buildSmartWaUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1 rounded-full bg-surface-paper border border-outline font-body text-label-sm text-on-surface hover:border-primary-ink/50 hover:text-primary-ink tabular-nums transition-colors"
                  >
                    {OFFICIAL_CHANNELS.whatsappPrimaryDisplay}
                  </a>
                  <a
                    href={buildSmartWaUrl(undefined, OFFICIAL_CHANNELS.callCenterSecondary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1 rounded-full bg-surface-paper border border-outline font-body text-label-sm text-on-surface hover:border-primary-ink/50 hover:text-primary-ink tabular-nums transition-colors"
                  >
                    {OFFICIAL_CHANNELS.callCenterSecondary}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-4 font-body text-label-sm text-ink-muted">
                  <span>Instagram {OFFICIAL_CHANNELS.instagram}</span>
                  <span>{OFFICIAL_CHANNELS.website}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 lg:col-span-2 flex flex-col gap-3">
              <span className="font-headline text-label-sm text-ink-muted">Pilar Bisnis</span>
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

            <div className="md:col-span-3 lg:col-span-2 flex flex-col gap-3">
              <span className="font-headline text-label-sm text-ink-muted">Layanan</span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-ink-secondary">
                <li>
                  <a
                    href="#/mitra/pontianak-hq"
                    onClick={(e) => handleLink(e, '/mitra/pontianak-hq')}
                    className="hover:text-on-surface"
                  >
                    Jaringan Mitra dan Cabang
                  </a>
                </li>
                <li>
                  <a
                    href="#/katalog"
                    onClick={(e) => handleLink(e, '/katalog')}
                    className="hover:text-on-surface"
                  >
                    Katalog Program dan Jadwal
                  </a>
                </li>
                <li>
                  <a
                    href="#/studi-kasus/xlsmart"
                    onClick={(e) => handleLink(e, '/studi-kasus/xlsmart')}
                    className="hover:text-on-surface"
                  >
                    Studi Kasus dan Dampak
                  </a>
                </li>
                <li>
                  <a
                    href="#/verifikasi"
                    onClick={(e) => handleLink(e, '/verifikasi')}
                    className="hover:text-on-surface"
                  >
                    Verifikasi Sertifikat
                  </a>
                </li>
                <li>
                  <a
                    href="#/estimasi"
                    onClick={(e) => handleLink(e, '/estimasi')}
                    className="hover:text-on-surface"
                  >
                    Estimasi Program
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-2.5">
              <span className="font-headline text-label-sm text-ink-muted">Lokasi Kantor Pusat</span>
              <SatelliteMapCard
                title="Kibarnesia Pontianak HQ"
                address={OFFICIAL_CHANNELS.address}
                isHeadquarters
                heightClassName="h-44"
              />
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-2xl">
              <span className="font-body text-label-sm text-ink-muted tabular-nums">
                © 2026 Kibarnesia Holding Company
              </span>
              <span className="font-body text-label-sm text-ink-secondary text-pretty">
                Dikembangkan oleh <strong className="font-headline text-on-surface">mstsrilintang fullstack</strong>.
                Hak cipta proyek ini sepenuhnya dimiliki oleh pembuatnya karena belum dilakukan serah terima dan belum
                ada pembayaran.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="px-3.5 py-1.5 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary hover:text-primary-ink hover:border-primary-ink/40 transition-colors"
                >
                  Pencarian Cepat
                </button>
              )}
              <a
                href="#/admin/login"
                onClick={(e) => handleLink(e, '/admin/login')}
                className="px-3.5 py-1.5 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-ink-secondary hover:text-primary-ink hover:border-primary-ink/40 transition-colors"
              >
                Portal Admin
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
