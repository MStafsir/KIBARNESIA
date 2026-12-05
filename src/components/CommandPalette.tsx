import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CASE_STUDIES, CATALOG_PROGRAMS, PILLARS } from '../data/kibarnesiaData';
import { useKibarnesia } from '../context/KibarnesiaContext';
import { SWISS_EASE } from './MotionPrimitives';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string, anchor?: string) => void;
}

interface CommandItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  action: () => void;
}

export function CommandPalette({ open, onClose, onNavigate }: CommandPaletteProps) {
  const { partners } = useKibarnesia();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Halaman Utama',
        title: 'Beranda Holding Kibarnesia',
        subtitle: '4 Pilar Bisnis, 7 Mitra, Kronik 16 Tahun & Pimpinan',
        action: () => onNavigate('/'),
      },
      {
        id: 'nav-catalog',
        group: 'Halaman Utama',
        title: 'Katalog Program & Silabus',
        subtitle: 'Telusuri program In-House B2B, Public Speaking, CSR & BNSP',
        action: () => onNavigate('/katalog'),
      },
      {
        id: 'nav-estimator',
        group: 'Halaman Utama',
        title: 'Kalkulator Estimasi Program B2B',
        subtitle: 'Susun brief RFP terstruktur & terhubung ke Smart WhatsApp',
        action: () => onNavigate('/estimasi'),
      },
      {
        id: 'nav-verify',
        group: 'Halaman Utama',
        title: 'Portal Verifikasi E-Sertifikat',
        subtitle: 'Validasi kode unik sertifikat pelatihan & kompetensi (UU PDP)',
        action: () => onNavigate('/verifikasi'),
      },
      {
        id: 'nav-admin',
        group: 'Halaman Utama',
        title: 'Panel Admin CMS Multi-Mitra',
        subtitle: 'Kelola leads CRM, 7 mitra, e-sertifikat & audit log',
        action: () => onNavigate('/admin/login'),
      },
    ];

    const pillarItems: CommandItem[] = PILLARS.map((p) => ({
      id: `pillar-${p.id}`,
      group: '4 Pilar Bisnis',
      title: p.fullName,
      subtitle: p.subtitle,
      action: () => onNavigate(`/estimasi?pilar=${p.id}`),
    }));

    const caseItems: CommandItem[] = CASE_STUDIES.map((cs) => ({
      id: `case-${cs.slug}`,
      group: 'Studi Kasus Terverifikasi',
      title: cs.title,
      subtitle: `${cs.client} · ${cs.dateDisplay}`,
      action: () => onNavigate(`/studi-kasus/${cs.slug}`),
    }));

    const programItems: CommandItem[] = CATALOG_PROGRAMS.map((prog) => ({
      id: `prog-${prog.id}`,
      group: 'Program Pelatihan',
      title: prog.title,
      subtitle: `${prog.kicker} · ${prog.meta}`,
      action: () => onNavigate('/katalog'),
    }));

    const partnerItems: CommandItem[] = partners
      .filter((p) => p.status === 'AKTIF')
      .map((p) => ({
        id: `partner-${p.id}`,
        group: 'Mitra Resmi',
        title: p.displayName,
        subtitle: p.city,
        action: () => onNavigate(`/mitra/${p.slug}`),
      }));

    return [...navItems, ...caseItems, ...pillarItems, ...partnerItems, ...programItems];
  }, [onNavigate, partners]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [items, query]);

  const handleSelect = (item: CommandItem) => {
    onClose();
    item.action();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Cepat Kibarnesia"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-editorial-dark/60 backdrop-blur-xs flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SWISS_EASE }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            className="w-full max-w-2xl bg-surface border border-outline rounded shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-4 py-3 border-b border-outline flex items-center gap-3">
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                search
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari program, studi kasus XLSMART, Imigrasi, verifikasi sertifikat..."
                className="flex-1 bg-transparent border-0 text-body-md text-on-surface placeholder:text-ink-muted focus:ring-0 focus:outline-none py-1"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pencarian cepat"
                className="px-2 py-1 rounded-xs border border-outline font-mono text-mono-index text-ink-muted hover:text-on-surface"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-outline">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-5 py-3.5 hover:bg-surface-paper flex items-center justify-between gap-4 transition-colors"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-mono text-mono-index text-primary uppercase">{item.group}</span>
                      <span className="font-headline text-label-lg text-on-surface truncate">{item.title}</span>
                      <span className="font-body text-label-sm text-ink-secondary truncate">{item.subtitle}</span>
                    </div>
                    <span className="material-symbols-outlined text-[18px] text-ink-muted shrink-0" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center flex flex-col gap-1">
                  <span className="font-headline text-label-lg text-on-surface">Tidak ditemukan hasil</span>
                  <span className="font-body text-label-sm text-ink-secondary">
                    Coba kata kunci seperti "XLSMART", "Imigrasi", "BNSP", atau "Estimasi".
                  </span>
                </div>
              )}
            </div>

            <div className="px-5 py-2.5 bg-surface-paper border-t border-outline flex items-center justify-between">
              <span className="font-mono text-mono-index text-ink-muted uppercase">
                INDEKS NAVIGASI KIBARNESIA HOLDING
              </span>
              <span className="font-mono text-mono-index text-ink-muted">CTRL + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
