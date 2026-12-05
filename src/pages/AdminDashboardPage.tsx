import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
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

  // Certificate quick issue & dry-run import state
  const [certRecipient, setCertRecipient] = useState('');
  const [certOrg, setCertOrg] = useState('');
  const [certProgram, setCertProgram] = useState('Digital Marketing & Komunikasi Bisnis UMKM');
  const [certNotice, setCertNotice] = useState<string | null>(null);
  const [dryRunRows, setDryRunRows] = useState<
    Array<{ code: string; number: string; recipient: string; org: string; program: string }>
  >([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentRole: AdminRole = adminSession?.role || 'super_admin';
  const visibleLeads = currentRole === 'branch_admin' ? leads.filter((l) => l.partnerId === '01') : leads;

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
    const cleanName = (partnerForm.name || '').trim() || `Mitra Regional #${editingPartnerId}`;
    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    updatePartner(editingPartnerId, {
      ...partnerForm,
      name: cleanName,
      displayName: (partnerForm.displayName || cleanName).trim(),
      slug: editingPartnerId === '01' ? 'pontianak-hq' : slug || `mitra-${editingPartnerId}`,
      roleLabel: partnerForm.status === 'AKTIF' ? 'Mitra Regional Resmi' : 'Siap aktivasi CMS',
    });
    setPartnerSavedNotice(`Data Mitra #${editingPartnerId} berhasil disimpan & disinkronkan ke Beranda.`);
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Instansi / Klien', 'Program', 'Pilar', 'Mitra', 'Peserta', 'Estimasi', 'Status', 'Tanggal'];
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
    link.download = `kibarnesia-leads-${currentRole}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCsvNotice(true);
    recordAudit('export_leads_csv', `Ekspor ${visibleLeads.length} leads (${currentRole}) aman OWASP`);
  };

  const handleSimulateDryRun = (fileName?: string) => {
    const suffix = Math.floor(100 + Math.random() * 900);
    setDryRunRows([
      {
        code: `KBR-2026-BATCH-${suffix}`,
        number: `NO: ${suffix}/KTC-KBR/III/2026`,
        recipient: 'Dewi Anggraini, S.E.',
        org: fileName ? `Impor (${fileName})` : 'Peserta Pelatihan Korporasi',
        program: 'Service Excellence & Komunikasi Empatik',
      },
      {
        code: `KBR-2026-BATCH-${suffix + 1}`,
        number: `NO: ${suffix + 1}/KTC-KBR/III/2026`,
        recipient: 'Budi Santoso',
        org: fileName ? `Impor (${fileName})` : 'Peserta Pelatihan Korporasi',
        program: 'Service Excellence & Komunikasi Empatik',
      },
    ]);
    setCertNotice('Pratinjau dry-run siap (2 baris valid). Klik "Terbitkan Batch" untuk mempublikasikan.');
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
        scheme: 'In-House Corporate · Kibar Training Center',
        issuer: 'Kibarnesia Holding HQ — Pontianak',
        partnerId: '01',
        date: '05 Desember 2026',
      }))
    );
    setDryRunRows([]);
    setCertNotice(`${count} e-sertifikat resmi diterbitkan dan langsung aktif di Portal Verifikasi.`);
  };

  const handleIssueSingleCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certRecipient.trim()) return;
    const rand = Math.floor(100 + Math.random() * 899);
    const code = `KBR-2026-HQ-${rand}`;
    addCertificate({
      code,
      number: `NO: ${rand}/KTC-KBR/XII/2026`,
      recipient: certRecipient.trim(),
      org: certOrg.trim() || 'Peserta Program Resmi Kibarnesia',
      program: certProgram,
      scheme: 'Kompetensi Terverifikasi · Kibarnesia Holding',
      issuer: 'Kibarnesia Holding HQ — Pontianak',
      partnerId: '01',
      date: '05 Desember 2026',
    });
    setCertRecipient('');
    setCertOrg('');
    setCertNotice(`Sertifikat ${code} diterbitkan! Siap diuji di Portal Verifikasi.`);
  };

  const scrollToSection = (section: AdminSection, elId: string) => {
    setActiveNav(section);
    document.getElementById(elId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-paper">
      {/* Persistent Admin Sidebar (Swiss Editorial Dark #160B0D) */}
      <aside className="lg:w-64 shrink-0 bg-editorial-dark text-on-editorial-dark border-b lg:border-b-0 lg:border-r border-outline-dark flex flex-col justify-between">
        <div className="p-6 flex flex-col gap-8">
          <div className="flex items-center justify-between gap-3 pb-5 border-b border-outline-dark">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 text-left group"
              title="Kembali ke Beranda Publik"
            >
              <div className="w-8 h-8 rounded-xs bg-primary text-on-primary flex items-center justify-center font-headline text-label-lg shrink-0">
                <span>K</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-label-lg text-on-editorial-dark leading-none">KIBARNESIA CMS</span>
                <span className="font-mono text-mono-index text-accent-on-dark uppercase leading-none mt-1">
                  HOLDING ENTERPRISE
                </span>
              </div>
            </button>
          </div>

          <nav aria-label="Navigasi Admin CMS" className="hidden lg:flex flex-col gap-1.5">
            {(
              [
                { id: 'overview', target: 'ringkasan', icon: 'dashboard', label: 'Ringkasan & Sistem' },
                { id: 'leads', target: 'leads-crm', icon: 'inbox', label: 'Pipeline Leads B2B' },
                { id: 'ecosystem', target: 'ekosistem', icon: 'hub', label: '4 Pilar & 7 Mitra' },
                { id: 'certificates', target: 'sertifikat', icon: 'verified_user', label: 'E-Sertifikat & Excel' },
                { id: 'audit', target: 'audit', icon: 'history', label: 'Audit Log & User' },
              ] as const
            ).map((navItem) => {
              const active = activeNav === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => scrollToSection(navItem.id, navItem.target)}
                  className={`relative min-h-11 px-3 py-2 rounded-xs font-headline text-label-lg flex items-center gap-3 text-left transition-colors duration-state-change ease-state-change ${
                    active
                      ? 'bg-on-editorial-dark/10 text-on-editorial-dark'
                      : 'text-on-editorial-dark/75 hover:text-on-editorial-dark hover:bg-on-editorial-dark/5'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="adminNavActive"
                      transition={{ duration: 0.24, ease: SWISS_EASE }}
                      className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-accent-on-dark"
                    />
                  )}
                  <span
                    className={`material-symbols-outlined text-[18px] ${active ? 'text-accent-on-dark' : ''}`}
                    aria-hidden="true"
                  >
                    {navItem.icon}
                  </span>
                  <span>{navItem.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex p-6 border-t border-outline-dark flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-index text-on-editorial-dark/60 uppercase">AKSES AKTIF (RBAC)</span>
            <span className="font-headline text-label-lg text-on-editorial-dark">
              {currentRole === 'branch_admin' ? 'branch_admin · Pontianak HQ' : 'super_admin · Holding HQ'}
            </span>
            <span className="font-body text-label-sm text-on-editorial-dark/70">
              Isolasi partner_id aktif di server
            </span>
          </div>
          <div className="flex items-center gap-3 pt-2 border-t border-outline-dark">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-mono text-mono-index text-accent-on-dark hover:underline uppercase"
            >
              Lihat Situs
            </button>
            <span className="text-outline-dark">|</span>
            <button
              type="button"
              onClick={() => {
                logoutAdmin();
                onNavigate('/admin/login');
              }}
              className="font-mono text-mono-index text-on-editorial-dark/70 hover:text-on-editorial-dark uppercase"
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
            <h1 className="font-headline text-title-lg text-on-surface">Pusat Kendali Ekosistem &amp; CRM</h1>
            <span className="font-mono text-mono-index text-ink-muted uppercase">
              ENDPOINT: /ADMIN · AUDIT LOG AKTIF
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2">
              <span className="hidden sm:inline font-mono text-mono-index text-ink-muted uppercase">
                SIMULASI ROLE:
              </span>
              <select
                value={currentRole}
                onChange={(e) => switchAdminRole(e.target.value as AdminRole)}
                className="min-h-11 pl-3 pr-9 py-1.5 rounded-sm bg-surface border border-outline font-mono text-mono-index text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="super_admin">super_admin (Holding HQ)</option>
                <option value="branch_admin">branch_admin (Mitra #01)</option>
              </select>
            </label>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span className="font-headline text-label-lg whitespace-nowrap">Ekspor CSV Leads</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
          {/* 1. System Status & Key Operational Metrics */}
          <section id="ringkasan" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-surface border border-outline rounded p-5 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">PROSPEK B2B AKTIF</span>
              <span className="font-mono text-headline-md text-on-surface tabular-nums">{visibleLeads.length}</span>
              <span className="font-body text-label-sm text-ink-secondary">RFP Estimator &amp; Unduh Profil</span>
            </div>

            <div className="bg-surface border border-outline rounded p-5 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">MITRA TERPUBLIKASI</span>
              <span className="font-mono text-headline-md text-primary tabular-nums">
                {String(activePartnerCount).padStart(2, '0')} / 07
              </span>
              <span className="font-body text-label-sm text-ink-secondary">
                {7 - activePartnerCount} slot draft CMS
              </span>
            </div>

            <div className="bg-surface border border-outline rounded p-5 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">REGISTRI E-SERTIFIKAT</span>
              <span className="font-mono text-headline-md text-on-surface tabular-nums">
                {certificates.length} Kode
              </span>
              <span className="font-body text-label-sm text-success">
                {certificates.filter((c) => c.state === 'active').length} aktif terverifikasi publik
              </span>
            </div>

            <div className="bg-surface border border-outline rounded p-5 flex flex-col gap-1.5">
              <span className="font-mono text-mono-index text-ink-muted uppercase">BACKUP TERENKRIPSI S3</span>
              <span className="font-mono text-headline-md text-on-surface tabular-nums">2 Hari</span>
              <span className="font-body text-label-sm text-success">pg_dump PG17 + age aktif</span>
            </div>
          </section>

          {/* 2. CRM Pipeline Leads Table */}
          <section id="leads-crm" className="bg-surface border border-outline rounded overflow-hidden flex flex-col">
            <div className="p-6 border-b border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-index text-primary uppercase">CRM PIPELINE TERISOLASI</span>
                <h2 className="font-headline text-title-lg text-on-surface">Daftar Prospek B2B &amp; Pengajuan RFP</h2>
              </div>
              {csvNotice && (
                <span className="font-mono text-mono-index text-success uppercase">
                  CSV AMAN OWASP BERHASIL DIUNDUH
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-paper border-b border-outline">
                    <th className="px-6 py-3.5 font-mono text-mono-index text-ink-muted uppercase">
                      Instansi / Klien
                    </th>
                    <th className="px-6 py-3.5 font-mono text-mono-index text-ink-muted uppercase">
                      Pilar &amp; Mitra
                    </th>
                    <th className="px-6 py-3.5 font-mono text-mono-index text-ink-muted uppercase">Peserta</th>
                    <th className="px-6 py-3.5 font-mono text-mono-index text-ink-muted uppercase">Status Pipeline</th>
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
                          <span className="font-mono text-mono-index text-ink-muted">{lead.partnerLabel}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-body-md text-on-surface tabular-nums">
                        {lead.participants}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          aria-label={`Ubah status ${lead.organization}`}
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                          className={`min-h-9 px-2.5 py-1 rounded-xs font-mono text-mono-index uppercase border focus:border-primary focus:ring-1 focus:ring-primary ${
                            lead.status === 'DEAL'
                              ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                              : lead.status === 'PROPOSAL'
                                ? 'bg-surface-paper border-outline text-on-surface'
                                : 'bg-surface border-outline text-ink-secondary'
                          }`}
                        >
                          <option value="DIHUBUNGI">DIHUBUNGI</option>
                          <option value="PROPOSAL">PROPOSAL</option>
                          <option value="DEAL">DEAL</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Multi-Mitra & 4 Pilar CMS Editor */}
          <section id="ekosistem" className="bg-surface border border-outline rounded p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-index text-primary uppercase">MANAJEMEN EKOSISTEM HOLDCO</span>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Aktivasi Slot 7 Mitra &amp; Arsitektur 4 Pilar
                </h2>
              </div>
              <span className="font-mono text-mono-index text-ink-muted uppercase">
                {PILLARS.length} PILAR AKTIF · {activePartnerCount}/7 MITRA TERPUBLIKASI
              </span>
            </div>

            {currentRole === 'branch_admin' ? (
              <div className="rounded-sm border border-outline bg-surface-paper p-5 text-body-md text-ink-secondary">
                Mode <span className="font-mono text-label-sm">branch_admin</span> membatasi akses hanya ke data Mitra
                #01 (Pontianak HQ). Beralih ke <span className="font-mono text-label-sm">super_admin</span> untuk
                mengelola ketujuh slot mitra regional.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 divide-y divide-outline border border-outline rounded-sm overflow-hidden">
                  {partners.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPartnerForEdit(p.id)}
                      className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                        editingPartnerId === p.id ? 'bg-primary-tint' : 'bg-surface hover:bg-surface-paper'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-mono-index text-primary tabular-nums">{p.id}</span>
                        <span className="font-headline text-label-lg text-on-surface truncate">{p.name}</span>
                      </div>
                      <span
                        className={`font-mono text-mono-index uppercase ${
                          p.status === 'AKTIF' ? 'text-success' : 'text-ink-muted'
                        }`}
                      >
                        {p.status}
                      </span>
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSavePartner} className="lg:col-span-7 border border-outline rounded-sm p-5 flex flex-col gap-4 bg-surface-paper">
                  <div className="flex items-center justify-between border-b border-outline pb-3">
                    <span className="font-mono text-mono-index text-primary uppercase">
                      SUNTING MITRA #{editingPartnerId}
                    </span>
                    <select
                      value={partnerForm.status || 'DRAFT'}
                      onChange={(e) => setPartnerForm((prev) => ({ ...prev, status: e.target.value as 'AKTIF' | 'DRAFT' }))}
                      className="min-h-9 px-3 py-1 rounded-xs bg-surface border border-outline font-mono text-mono-index text-on-surface"
                    >
                      <option value="AKTIF">AKTIF (PUBLIK)</option>
                      <option value="DRAFT">DRAFT CMS</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Nama Entitas Mitra</span>
                      <input
                        type="text"
                        value={partnerForm.name || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, name: e.target.value, displayName: e.target.value }))}
                        className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Kota / Wilayah</span>
                      <input
                        type="text"
                        value={partnerForm.city || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, city: e.target.value }))}
                        className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">PIC Wilayah</span>
                      <input
                        type="text"
                        value={partnerForm.picNames || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, picNames: e.target.value }))}
                        className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-on-surface">Smart WhatsApp</span>
                      <input
                        type="text"
                        value={partnerForm.whatsapp || ''}
                        onChange={(e) => setPartnerForm((prev) => ({ ...prev, whatsapp: e.target.value }))}
                        className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline font-mono text-body-md text-on-surface"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="font-headline text-label-sm text-on-surface">Alamat Resmi</span>
                    <input
                      type="text"
                      value={partnerForm.address || ''}
                      onChange={(e) => setPartnerForm((prev) => ({ ...prev, address: e.target.value }))}
                      className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      className="min-h-11 px-5 py-2 rounded-sm bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-lg"
                    >
                      Simpan &amp; Publikasikan Mitra
                    </button>
                    {partnerSavedNotice && (
                      <span className="font-mono text-mono-index text-success uppercase">{partnerSavedNotice}</span>
                    )}
                  </div>
                </form>
              </div>
            )}
          </section>

          {/* 4. E-Sertifikat & Audit Log Row */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div id="sertifikat" className="lg:col-span-6 bg-surface border border-outline rounded p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-mono-index text-primary uppercase">MANAJEMEN E-SERTIFIKAT</span>
                <h3 className="font-headline text-title-lg text-on-surface">Impor Massal Excel (.xlsx) &amp; Penerbitan</h3>
                <p className="font-body text-body-md text-ink-secondary">
                  Unggah data penerima sertifikat hingga 500 baris valid dengan pratinjau dry-run sebelum penerbitan
                  kode 128-bit.
                </p>
              </div>

              <div className="pt-3 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-mono-index text-ink-muted">MAKS 2 MB · DRY-RUN</span>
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
                    className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-sm bg-surface text-on-surface border border-outline hover:border-on-surface font-headline text-label-lg whitespace-nowrap"
                  >
                    Pilih File Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateDryRun('sample_peserta_2026.xlsx')}
                    className="inline-flex items-center justify-center min-h-11 px-3 py-2 rounded-sm bg-surface-paper text-ink-secondary border border-outline hover:text-on-surface font-mono text-mono-index whitespace-nowrap"
                  >
                    Simulasi Dry-Run
                  </button>
                </div>
              </div>

              {dryRunRows.length > 0 && (
                <div className="rounded-sm border border-outline bg-surface-paper p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-index text-primary uppercase">
                      PRATINJAU DRY-RUN ({dryRunRows.length} BARIS)
                    </span>
                    <button
                      type="button"
                      onClick={handleCommitDryRun}
                      className="px-3 py-1.5 rounded-xs bg-primary text-on-primary font-headline text-label-sm"
                    >
                      Terbitkan Batch
                    </button>
                  </div>
                  <div className="divide-y divide-outline text-label-sm">
                    {dryRunRows.map((row) => (
                      <div key={row.code} className="py-2 flex items-center justify-between gap-2">
                        <span className="font-headline text-on-surface">{row.recipient}</span>
                        <span className="font-mono text-mono-index text-ink-muted">{row.code}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Single Issue Form */}
              <form onSubmit={handleIssueSingleCert} className="pt-4 border-t border-outline flex flex-col gap-3">
                <span className="font-mono text-mono-index text-ink-muted uppercase">TERBITKAN SATUAN CEPAT</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={certRecipient}
                    onChange={(e) => setCertRecipient(e.target.value)}
                    placeholder="Nama penerima sertifikat"
                    className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                  />
                  <input
                    type="text"
                    value={certOrg}
                    onChange={(e) => setCertOrg(e.target.value)}
                    placeholder="Instansi / Batch"
                    className="min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={certProgram}
                    onChange={(e) => setCertProgram(e.target.value)}
                    aria-label="Nama program"
                    className="flex-1 min-w-[200px] min-h-10 px-3 py-2 rounded-sm bg-surface border border-outline text-body-md text-on-surface"
                  />
                  <button
                    type="submit"
                    className="min-h-10 px-4 py-2 rounded-sm bg-primary text-on-primary font-headline text-label-sm whitespace-nowrap"
                  >
                    Terbitkan Kode
                  </button>
                </div>
              </form>

              {certNotice && (
                <div className="rounded-sm border border-outline bg-primary-tint p-3 font-body text-label-sm text-on-primary-tint">
                  {certNotice}
                </div>
              )}

              {/* Existing Certificate Registry Quick Status Toggle */}
              <div className="pt-3 border-t border-outline flex flex-col gap-2">
                <span className="font-mono text-mono-index text-ink-muted uppercase">
                  REGISTRI TERBARU ({certificates.length})
                </span>
                <div className="divide-y divide-outline max-h-56 overflow-y-auto">
                  {certificates.map((cert) => (
                    <div key={cert.code} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-mono-index text-on-surface truncate">{cert.code}</span>
                        <span className="font-body text-label-sm text-ink-secondary truncate">{cert.recipient}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleCertificateState(cert.code)}
                          className={`px-2.5 py-1 rounded-xs font-mono text-mono-index uppercase border ${
                            cert.state === 'active'
                              ? 'border-success/40 text-success bg-surface'
                              : 'border-error/40 text-error bg-primary-tint'
                          }`}
                        >
                          {cert.state === 'active' ? 'AKTIF' : 'REVOKED'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/verifikasi?code=${encodeURIComponent(cert.code)}`)}
                          className="font-mono text-mono-index text-primary hover:underline uppercase"
                        >
                          Uji
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="audit" className="lg:col-span-6 bg-surface border border-outline rounded p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline pb-3">
                <span className="font-mono text-mono-index text-primary uppercase">LOG AUDIT KEAMANAN</span>
                <span className="font-mono text-mono-index text-ink-muted">
                  {auditLogs.length} AKTIVITAS TERCATAT
                </span>
              </div>
              <div className="divide-y divide-outline max-h-[420px] overflow-y-auto">
                {auditLogs.map((log) => (
                  <div key={log.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-mono text-mono-index text-on-surface">{log.action}</span>
                      <span className="font-body text-label-sm text-ink-secondary">{log.detail}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-mono-index text-ink-muted">{log.actor}</span>
                      <span className="font-mono text-mono-index text-ink-muted tabular-nums">{log.dateLabel}</span>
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
