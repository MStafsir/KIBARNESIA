import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SWISS_EASE } from '../components/MotionPrimitives';
import { AdminRole, useKibarnesia } from '../context/KibarnesiaContext';
import { LeadStatus, PILLARS, PartnerItem } from '../data/kibarnesiaData';
import { sanitizeCsvCell } from '../utils/kibarnesiaLogic';

interface AdminDashboardPageProps {
  onNavigate: (path: string) => void;
}

type AdminSection = 'overview' | 'leads' | 'ecosystem' | 'certificates' | 'audit';

export function AdminDashboardPage({ onNavigate }: AdminDashboardPageProps) {
  const {
    partners,
    activePartnerCount,
    leads,
    certificates,
    auditLogs,
    adminSession,
    theme,
    toggleTheme,
    switchAdminRole,
    logoutAdmin,
    updateLeadStatus,
    updatePartner,
    addCertificate,
    importCertificates,
    toggleCertificateState,
    recordAudit,
  } = useKibarnesia();

  const [activeNav, setActiveNav] = useState<AdminSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [csvNotice, setCsvNotice] = useState(false);
  const [editingPartnerId, setEditingPartnerId] = useState<string>('02');
  const [partnerForm, setPartnerForm] = useState<Partial<PartnerItem>>(() => {
    const p2 = partners.find((p) => p.id === '02') || partners[1];
    return {
      name: p2.name,
      displayName: p2.displayName,
      city: p2.city,
      province: p2.province,
      address: p2.address,
      picNames: p2.picNames,
      whatsapp: p2.whatsapp,
      status: p2.status,
    };
  });
  const [partnerSavedNotice, setPartnerSavedNotice] = useState<string | null>(null);

  const [certRecipient, setCertRecipient] = useState('');
  const [certOrg, setCertOrg] = useState('');
  const [certProgram, setCertProgram] = useState('Digital Marketing dan Komunikasi Bisnis UMKM');
  const [certNotice, setCertNotice] = useState<string | null>(null);
  const [dryRunRows, setDryRunRows] = useState<
    Array<{ code: string; number: string; recipient: string; org: string; program: string }>
  >([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentRole: AdminRole = adminSession?.role || 'super_admin';
  const visibleLeads = currentRole === 'branch_admin' ? leads.filter((l) => l.partnerId === '01') : leads;

  const navItems = [
    { id: 'overview', target: 'ringkasan', icon: 'dashboard', label: 'Ringkasan' },
    { id: 'leads', target: 'leads-crm', icon: 'inbox', label: 'Prospek Klien' },
    { id: 'ecosystem', target: 'ekosistem', icon: 'hub', label: 'Pilar dan Mitra' },
    { id: 'certificates', target: 'sertifikat', icon: 'verified_user', label: 'Sertifikat' },
    { id: 'audit', target: 'audit', icon: 'history', label: 'Catatan Aktivitas' },
  ] as const;

  const handleSelectPartnerForEdit = (id: string) => {
    setEditingPartnerId(id);
    setPartnerSavedNotice(null);
    const p = partners.find((item) => item.id === id);
    if (p) {
      setPartnerForm({
        name: p.name,
        displayName: p.displayName,
        city: p.city,
        province: p.province,
        address: p.address,
        picNames: p.picNames,
        whatsapp: p.whatsapp,
        status: p.status,
      });
    }
  };

  const handleSavePartner = (e: React.FormEvent) => {
    e.preventDefault();
    const partnerIndex = Number(editingPartnerId);
    const cleanName = (partnerForm.name || '').trim() || `Mitra Regional ${partnerIndex}`;
    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    updatePartner(editingPartnerId, {
      ...partnerForm,
      name: cleanName,
      displayName: (partnerForm.displayName || cleanName).trim(),
      slug: editingPartnerId === '01' ? 'pontianak-hq' : slug || `mitra-${editingPartnerId}`,
      roleLabel: partnerForm.status === 'AKTIF' ? 'Mitra Regional Resmi' : 'Segera Hadir',
    });
    setPartnerSavedNotice(`Data ${cleanName} berhasil disimpan dan disinkronkan.`);
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Instansi', 'Program', 'Pilar', 'Mitra', 'Peserta', 'Estimasi', 'Status', 'Tanggal'];
    const rows = visibleLeads.map((l) =>
      [
        l.id,
        l.organization,
        l.programTitle,
        l.pillarName,
        l.partnerLabel,
        l.participants,
        l.estimatedRange,
        l.status,
        l.createdAt,
      ]
        .map(sanitizeCsvCell)
        .join(',')
    );
    const csvContent = [headers.map(sanitizeCsvCell).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kibarnesia-prospek-${currentRole}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCsvNotice(true);
    recordAudit('Ekspor Data Klien', `Ekspor ${visibleLeads.length} data prospek ke berkas CSV`);
  };

  const handleSimulateDryRun = (fileName?: string) => {
    const suffix = Math.floor(100 + Math.random() * 900);
    setDryRunRows([
      {
        code: `KBR-2026-BATCH-${suffix}`,
        number: `${suffix}/KTC-KBR/III/2026`,
        recipient: 'Dewi Anggraini, S.E.',
        org: fileName ? `Impor dari ${fileName}` : 'Peserta Pelatihan Korporasi',
        program: 'Service Excellence dan Komunikasi Empatik',
      },
      {
        code: `KBR-2026-BATCH-${suffix + 1}`,
        number: `${suffix + 1}/KTC-KBR/III/2026`,
        recipient: 'Budi Santoso',
        org: fileName ? `Impor dari ${fileName}` : 'Peserta Pelatihan Korporasi',
        program: 'Service Excellence dan Komunikasi Empatik',
      },
    ]);
    setCertNotice('Pratinjau data siap. Pilih Terbitkan Batch untuk mempublikasikan sertifikat.');
  };

  const handleCommitDryRun = () => {
    if (dryRunRows.length === 0) return;
    const count = importCertificates(
      dryRunRows.map((row) => ({
        code: row.code,
        number: row.number,
        recipient: row.recipient,
        org: row.org,
        program: row.program,
        scheme: 'Pelatihan Korporasi, Kibar Training Center',
        issuer: 'Kibarnesia Kantor Pusat Pontianak',
        partnerId: '01',
        date: '5 Desember 2026',
      }))
    );
    setDryRunRows([]);
    setCertNotice(`${count} sertifikat resmi diterbitkan dan langsung aktif di Portal Verifikasi.`);
  };

  const handleIssueSingleCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certRecipient.trim()) return;
    const rand = Math.floor(100 + Math.random() * 899);
    const code = `KBR-2026-HQ-${rand}`;
    addCertificate({
      code,
      number: `${rand}/KTC-KBR/XII/2026`,
      recipient: certRecipient.trim(),
      org: certOrg.trim() || 'Peserta Program Resmi Kibarnesia',
      program: certProgram,
      scheme: 'Kompetensi Terverifikasi, Kibarnesia Holding',
      issuer: 'Kibarnesia Kantor Pusat Pontianak',
      partnerId: '01',
      date: '5 Desember 2026',
    });
    setCertRecipient('');
    setCertOrg('');
    setCertNotice(`Sertifikat ${code} diterbitkan dan siap diuji di Portal Verifikasi.`);
  };

  const scrollToSection = (section: AdminSection, elId: string) => {
    setActiveNav(section);
    setMobileMenuOpen(false);
    document.getElementById(elId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-paper text-on-surface transition-colors duration-200">
      {/* Persistent Admin Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-editorial-dark text-on-editorial-dark border-b lg:border-b-0 lg:border-r border-outline-dark flex flex-col justify-between">
        <div className="p-4 sm:p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3 lg:pb-5 lg:border-b border-outline-dark">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 text-left group"
              title="Kembali ke Beranda"
            >
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline text-label-lg shrink-0">
                <span>K</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-label-lg text-on-editorial-dark leading-none">Kibarnesia</span>
                <span className="font-display italic text-label-sm text-accent-on-dark leading-none mt-1">
                  Panel Pengelola
                </span>
              </div>
            </button>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-dark text-on-editorial-dark hover:bg-on-editorial-dark/10"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Tutup menu admin' : 'Buka menu admin'}
                aria-expanded={mobileMenuOpen}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-dark text-on-editorial-dark hover:bg-on-editorial-dark/10"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {mobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>
          </div>

          <nav aria-label="Navigasi Admin" className="hidden lg:flex flex-col gap-1.5">
            {navItems.map((navItem) => {
              const active = activeNav === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => scrollToSection(navItem.id, navItem.target)}
                  className={`relative min-h-11 px-4 py-2 rounded-full font-headline text-label-lg flex items-center gap-3 text-left transition-colors duration-state-change ease-state-change ${
                    active
                      ? 'bg-on-editorial-dark/12 text-on-editorial-dark'
                      : 'text-on-editorial-dark/75 hover:text-on-editorial-dark hover:bg-on-editorial-dark/5'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="adminNavActive"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-accent-on-dark/40 bg-on-editorial-dark/10"
                    />
                  )}
                  <span
                    className={`relative z-10 material-symbols-outlined text-[18px] ${
                      active ? 'text-accent-on-dark' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {navItem.icon}
                  </span>
                  <span className="relative z-10">{navItem.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Burger Drawer inside Admin */}
          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Navigasi Admin Mobile"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: SWISS_EASE }}
                className="lg:hidden overflow-hidden flex flex-col gap-2 pt-2 border-t border-outline-dark"
              >
                {navItems.map((navItem) => {
                  const active = activeNav === navItem.id;
                  return (
                    <button
                      key={navItem.id}
                      type="button"
                      onClick={() => scrollToSection(navItem.id, navItem.target)}
                      className={`min-h-11 px-4 py-2 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors ${
                        active
                          ? 'bg-on-editorial-dark/15 text-accent-on-dark border border-accent-on-dark/40'
                          : 'bg-on-editorial-dark/5 text-on-editorial-dark/80 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-3 font-headline text-label-lg">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {navItem.icon}
                        </span>
                        <span>{navItem.label}</span>
                      </span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                  );
                })}
                <div className="flex items-center gap-3 pt-2 border-t border-outline-dark">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate('/');
                    }}
                    className="flex-1 min-h-10 rounded-full border border-outline-dark font-headline text-label-sm text-accent-on-dark"
                  >
                    Lihat Situs
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      logoutAdmin();
                      onNavigate('/admin/login');
                    }}
                    className="flex-1 min-h-10 rounded-full border border-outline-dark font-headline text-label-sm text-on-editorial-dark/80"
                  >
                    Keluar
                  </button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden lg:flex p-6 border-t border-outline-dark flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-label-sm text-on-editorial-dark/60">Peran Aktif</span>
            <span className="font-headline text-label-lg text-on-editorial-dark">
              {currentRole === 'branch_admin' ? 'Admin Mitra Pontianak' : 'Admin Pusat Holding'}
            </span>
            <span className="font-body text-label-sm text-on-editorial-dark/70">
              Akses data sesuai wilayah mitra
            </span>
          </div>
          <div className="flex items-center gap-3 pt-2 border-t border-outline-dark">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-3.5 py-1.5 rounded-full border border-outline-dark font-headline text-label-sm text-accent-on-dark hover:bg-on-editorial-dark/10"
            >
              Lihat Situs
            </button>
            <button
              type="button"
              onClick={() => {
                logoutAdmin();
                onNavigate('/admin/login');
              }}
              className="px-3.5 py-1.5 rounded-full border border-outline-dark font-headline text-label-sm text-on-editorial-dark/70 hover:text-on-editorial-dark"
            >
              Keluar
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Header */}
        <header className="bg-surface border-b border-outline px-4 sm:px-6 lg:px-8 min-h-20 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="font-headline text-title-lg text-on-surface">Pusat Kendali Ekosistem dan Klien</h1>
            <span className="font-body text-label-sm text-ink-muted">
              Ringkasan operasional dan catatan aktivitas terkini
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="hidden lg:inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-paper border border-outline text-on-surface hover:border-primary-ink/50 hover:text-primary-ink transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <label className="flex items-center gap-2">
              <span className="hidden sm:inline font-headline text-label-sm text-ink-muted">
                Peran
              </span>
              <select
                value={currentRole}
                onChange={(e) => switchAdminRole(e.target.value as AdminRole)}
                className="min-h-11 pl-4 pr-9 py-1.5 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="super_admin">Admin Pusat (Holding)</option>
                <option value="branch_admin">Admin Mitra (Pontianak)</option>
              </select>
            </label>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span className="font-headline text-label-lg whitespace-nowrap">Ekspor Data CSV</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
          {/* 1. System Status & Key Operational Metrics */}
          <section id="ringkasan" className="scroll-mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-surface border border-outline rounded-3xl p-5 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Prospek Klien Aktif</span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums font-bold">
                {visibleLeads.length}
              </span>
              <span className="font-body text-label-sm text-ink-secondary">Pengajuan program masuk</span>
            </div>

            <div className="bg-surface border border-outline rounded-3xl p-5 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Mitra Terpublikasi</span>
              <span className="font-headline text-headline-md text-primary-ink tabular-nums font-bold">
                {activePartnerCount} dari 7
              </span>
              <span className="font-body text-label-sm text-ink-secondary">
                {7 - activePartnerCount} wilayah dalam persiapan
              </span>
            </div>

            <div className="bg-surface border border-outline rounded-3xl p-5 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Registri Sertifikat</span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums font-bold">
                {certificates.length} Kode
              </span>
              <span className="font-body text-label-sm text-success">
                {certificates.filter((c) => c.state === 'active').length} aktif terverifikasi publik
              </span>
            </div>

            <div className="bg-surface border border-outline rounded-3xl p-5 flex flex-col gap-1.5">
              <span className="font-headline text-label-sm text-ink-muted">Keamanan Data</span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums font-bold">2 Hari</span>
              <span className="font-body text-label-sm text-success">Cadangan sistem otomatis aktif</span>
            </div>
          </section>

          {/* 2. CRM Pipeline Leads Table */}
          <section id="leads-crm" className="scroll-mt-8 bg-surface border border-outline rounded-3xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-label-sm text-primary-ink">Pipeline Klien</span>
                <h2 className="font-headline text-title-lg text-on-surface">Daftar Prospek dan Pengajuan Program</h2>
              </div>
              {csvNotice && (
                <span className="px-3.5 py-1 rounded-full bg-surface-paper border border-outline font-headline text-label-sm text-success">
                  Berkas CSV berhasil diunduh
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-paper border-b border-outline">
                    <th className="px-6 py-3.5 font-headline text-label-sm text-ink-muted">
                      Instansi atau Klien
                    </th>
                    <th className="px-6 py-3.5 font-headline text-label-sm text-ink-muted">
                      Pilar dan Wilayah
                    </th>
                    <th className="px-6 py-3.5 font-headline text-label-sm text-ink-muted">Peserta</th>
                    <th className="px-6 py-3.5 font-headline text-label-sm text-ink-muted">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {visibleLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-surface-paper/60">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-headline text-label-lg text-on-surface">{lead.organization}</span>
                          <span className="font-body text-label-sm text-ink-muted">{lead.programTitle}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-body text-body-md text-on-surface">{lead.pillarName}</span>
                          <span className="font-body text-label-sm text-ink-muted">{lead.partnerLabel}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-headline text-body-md text-on-surface tabular-nums">
                        {lead.participants}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          aria-label={`Ubah status ${lead.organization}`}
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                          className={`min-h-9 px-3.5 py-1 rounded-full font-headline text-label-sm border focus:border-primary focus:ring-1 focus:ring-primary ${
                            lead.status === 'DEAL'
                              ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                              : lead.status === 'PROPOSAL'
                                ? 'bg-surface-paper border-outline text-on-surface'
                                : 'bg-surface border-outline text-ink-secondary'
                          }`}
                        >
                          <option value="DIHUBUNGI">Dihubungi</option>
                          <option value="PROPOSAL">Proposal</option>
                          <option value="DEAL">Sepakat</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Multi-Mitra & 4 Pilar Editor */}
          <section id="ekosistem" className="scroll-mt-8 bg-surface border border-outline rounded-3xl p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-label-sm text-primary-ink">Pengelolaan Mitra</span>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Jaringan Tujuh Mitra dan Empat Pilar Bisnis
                </h2>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-surface-paper border border-outline font-body text-label-sm text-ink-muted">
                {PILLARS.length} pilar aktif, {activePartnerCount} dari 7 mitra terpublikasi
              </span>
            </div>

            {currentRole === 'branch_admin' ? (
              <div className="rounded-2xl border border-outline bg-surface-paper p-5 text-body-md text-ink-secondary">
                Mode Admin Mitra membatasi akses hanya ke data Kantor Pusat Pontianak. Beralih ke peran Admin Pusat
                untuk mengelola seluruh wilayah mitra regional.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 flex flex-col gap-2">
                  {partners.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPartnerForEdit(p.id)}
                      className={`w-full text-left px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                        editingPartnerId === p.id
                          ? 'bg-primary-tint border-primary/40'
                          : 'bg-surface-paper/50 border-outline hover:bg-surface-paper'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-surface border border-outline font-headline text-label-sm text-primary-ink tabular-nums flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="font-headline text-label-lg text-on-surface truncate">{p.name}</span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-headline text-label-sm ${
                          p.status === 'AKTIF' ? 'bg-surface text-success border border-outline' : 'text-ink-muted'
                        }`}
                      >
                        {p.status === 'AKTIF' ? 'Aktif' : 'Persiapan'}
                      </span>
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSavePartner} className="lg:col-span-7 border border-outline rounded-3xl p-5 sm:p-6 flex flex-col gap-4 bg-surface-paper">
                  <div className="flex items-center justify-between border-b border-outline pb-3">
                    <span className="font-headline text-label-sm text-primary-ink">
                      Sunting Mitra Wilayah {Number(editingPartnerId)}
                    </span>
                    <select
                      value={partnerForm.status || 'DRAFT'}
                      onChange={(e) => setPartnerForm((prev) => ({ ...prev, status: e.target.value as 'AKTIF' | 'DRAFT' }))}
                      className="min-h-9 px-3.5 py-1 rounded-full bg-surface border border-outline font-headline text-label-sm text-on-surface"
                    >
                      <option value="AKTIF">Aktif (Publik)</option>
                      <option value="DRAFT">Dalam Persiapan</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Nama Entitas Mitra</span>
                      <input
                        type="text"
                        value={partnerForm.name || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, name: e.target.value, displayName: e.target.value }))}
                        className="min-h-10 px-4 py-2 rounded-full bg-surface border border-outline text-body-md text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Kota atau Wilayah</span>
                      <input
                        type="text"
                        value={partnerForm.city || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, city: e.target.value }))}
                        className="min-h-10 px-4 py-2 rounded-full bg-surface border border-outline text-body-md text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Penanggung Jawab</span>
                      <input
                        type="text"
                        value={partnerForm.picNames || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, picNames: e.target.value }))}
                        className="min-h-10 px-4 py-2 rounded-full bg-surface border border-outline text-body-md text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Nomor WhatsApp</span>
                      <input
                        type="text"
                        value={partnerForm.whatsapp || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, whatsapp: e.target.value }))}
                        className="min-h-10 px-4 py-2 rounded-full bg-surface border border-outline font-body text-body-md text-on-surface"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="font-headline text-label-sm text-on-surface">Alamat Resmi</span>
                    <input
                      type="text"
                      value={partnerForm.address || ''}
                      onChange={(e) => setPartnerForm((prev) => ({ ...prev, address: e.target.value }))}
                      className="min-h-10 px-4 py-2 rounded-full bg-surface border border-outline text-body-md text-on-surface"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      className="min-h-11 px-6 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-lg transition-colors"
                    >
                      Simpan Perubahan
                    </button>
                    {partnerSavedNotice && (
                      <span className="font-headline text-label-sm text-success">{partnerSavedNotice}</span>
                    )}
                  </div>
                </form>
              </div>
            )}
          </section>

          {/* 4. Sertifikat & Catatan Aktivitas Row */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div id="sertifikat" className="scroll-mt-8 lg:col-span-6 bg-surface border border-outline rounded-3xl p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-headline text-label-sm text-primary-ink">Pengelolaan Sertifikat</span>
                <h3 className="font-headline text-title-lg text-on-surface">Impor Massal Excel dan Penerbitan</h3>
                <p className="font-body text-body-md text-ink-secondary">
                  Unggah data penerima sertifikat hingga 500 baris valid dengan pratinjau data sebelum penerbitan kode.
                </p>
              </div>

              <div className="pt-3 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                <span className="font-body text-label-sm text-ink-muted">Maksimal 2 MB</span>
                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      handleSimulateDryRun(file?.name);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center min-h-11 px-5 py-2 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-on-surface/40 font-headline text-label-lg whitespace-nowrap transition-colors"
                  >
                    Pilih Berkas Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateDryRun('contoh_peserta_2026.xlsx')}
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-full bg-surface-paper text-ink-secondary border border-outline hover:text-on-surface font-headline text-label-sm whitespace-nowrap transition-colors"
                  >
                    Pratinjau Data
                  </button>
                </div>
              </div>

              {dryRunRows.length > 0 && (
                <div className="rounded-2xl border border-outline bg-surface-paper p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-headline text-label-sm text-primary-ink">
                      Pratinjau Impor ({dryRunRows.length} baris)
                    </span>
                    <button
                      type="button"
                      onClick={handleCommitDryRun}
                      className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-headline text-label-sm"
                    >
                      Terbitkan Batch
                    </button>
                  </div>
                  <div className="divide-y divide-outline text-label-sm">
                    {dryRunRows.map((row) => (
                      <div key={row.code} className="py-2 flex items-center justify-between gap-2">
                        <span className="font-headline text-on-surface">{row.recipient}</span>
                        <span className="font-body text-label-sm text-ink-muted">{row.code}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Single Issue Form */}
              <form onSubmit={handleIssueSingleCert} className="pt-4 border-t border-outline flex flex-col gap-3">
                <span className="font-headline text-label-sm text-ink-muted">Penerbitan Satuan</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={certRecipient}
                    onChange={(e) => setCertRecipient(e.target.value)}
                    placeholder="Nama penerima sertifikat"
                    className="min-h-10 px-4 py-2 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface"
                  />
                  <input
                    type="text"
                    value={certOrg}
                    onChange={(e) => setCertOrg(e.target.value)}
                    placeholder="Instansi atau Angkatan"
                    className="min-h-10 px-4 py-2 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={certProgram}
                    onChange={(e) => setCertProgram(e.target.value)}
                    aria-label="Nama program"
                    className="flex-1 min-w-[200px] min-h-10 px-4 py-2 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface"
                  />
                  <button
                    type="submit"
                    className="min-h-10 px-5 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-sm whitespace-nowrap transition-colors"
                  >
                    Terbitkan Kode
                  </button>
                </div>
              </form>

              {certNotice && (
                <div className="rounded-2xl border border-outline bg-primary-tint p-3.5 font-body text-label-sm text-on-primary-tint">
                  {certNotice}
                </div>
              )}

              {/* Existing Certificate Registry Quick Status Toggle */}
              <div className="pt-3 border-t border-outline flex flex-col gap-2">
                <span className="font-headline text-label-sm text-ink-muted">
                  Registri Terbaru ({certificates.length})
                </span>
                <div className="divide-y divide-outline max-h-56 overflow-y-auto">
                  {certificates.map((cert) => (
                    <div key={cert.code} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex flex-col min-w-0">
                        <span className="font-headline text-label-sm text-on-surface truncate">{cert.code}</span>
                        <span className="font-body text-label-sm text-ink-secondary truncate">{cert.recipient}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleCertificateState(cert.code)}
                          className={`px-3 py-1 rounded-full font-headline text-label-sm border ${
                            cert.state === 'active'
                              ? 'border-success/40 text-success bg-surface-paper'
                              : 'border-error/40 text-error bg-primary-tint'
                          }`}
                        >
                          {cert.state === 'active' ? 'Aktif' : 'Nonaktif'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/verifikasi?code=${encodeURIComponent(cert.code)}`)}
                          className="px-3 py-1 rounded-full border border-outline font-headline text-label-sm text-primary-ink hover:border-primary-ink/40"
                        >
                          Uji
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="audit" className="scroll-mt-8 lg:col-span-6 bg-surface border border-outline rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline pb-3">
                <span className="font-headline text-label-sm text-primary-ink">Catatan Aktivitas</span>
                <span className="px-3 py-0.5 rounded-full bg-surface-paper border border-outline font-body text-label-sm text-ink-muted">
                  {auditLogs.length} aktivitas tercatat
                </span>
              </div>
              <div className="divide-y divide-outline max-h-[420px] overflow-y-auto">
                {auditLogs.map((log) => (
                  <div key={log.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-headline text-label-sm text-on-surface">{log.action}</span>
                      <span className="font-body text-label-sm text-ink-secondary">{log.detail}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-body text-label-sm text-ink-muted">{log.actor}</span>
                      <span className="font-body text-label-sm text-ink-muted tabular-nums">{log.dateLabel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
