import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialReveal, SWISS_EASE } from '../components/MotionPrimitives';
import { useKibarnesia } from '../context/KibarnesiaContext';

interface VerifyCertificatePageProps {
  initialCode?: string;
  onNavigate: (path: string, anchor?: string) => void;
}

export function VerifyCertificatePage({ initialCode, onNavigate }: VerifyCertificatePageProps) {
  const { findCertificate } = useKibarnesia();
  const shouldReduce = useReducedMotion();
  const [inputCode, setInputCode] = useState(initialCode || 'KBR-2025-XLSMART-001');
  const [queriedCode, setQueriedCode] = useState(initialCode || 'KBR-2025-XLSMART-001');
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialCode) {
      setInputCode(initialCode);
      setQueriedCode(initialCode);
    }
  }, [initialCode]);

  const certRecord = findCertificate(queriedCode);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setDownloadNotice(null);
    setQueriedCode(inputCode.trim() || 'KBR-TIDAK-VALID');
  };

  const handleSampleClick = (code: string) => {
    setDownloadNotice(null);
    setInputCode(code);
    setQueriedCode(code);
  };

  const handleDownloadCopy = () => {
    if (!certRecord || certRecord.state !== 'active') return;
    const htmlContent = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>Salinan Verifikasi Sertifikat ${certRecord.code}</title>
<style>
  body { font-family: Arial, sans-serif; color: #121214; margin: 40px; line-height: 1.6; }
  .frame { border: 2px solid #C8102E; border-radius: 20px; padding: 36px; max-width: 720px; margin: 0 auto; }
  .kicker { font-size: 12px; color: #C8102E; font-weight: bold; }
  h1 { margin: 8px 0 4px; font-size: 26px; }
  .meta { color: #4A4A52; font-size: 14px; border-bottom: 1px solid #E3E3E6; padding-bottom: 16px; margin-bottom: 20px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .label { font-size: 11px; color: #666670; }
  .val { font-size: 15px; font-weight: 600; margin-top: 4px; }
  .footer { margin-top: 28px; padding-top: 16px; border-top: 1px solid #E3E3E6; font-size: 12px; color: #666670; }
</style>
</head>
<body>
  <div class="frame">
    <div class="kicker">Kibarnesia Holding Company, Salinan Validasi Resmi</div>
    <h1>${certRecord.recipient}</h1>
    <div class="meta">${certRecord.org}, Kode ${certRecord.code}, Nomor ${certRecord.number}</div>
    <div class="grid">
      <div><div class="label">Program Pelatihan</div><div class="val">${certRecord.program}</div></div>
      <div><div class="label">Skema Kompetensi</div><div class="val">${certRecord.scheme}</div></div>
      <div><div class="label">Penerbit</div><div class="val">${certRecord.issuer}</div></div>
      <div><div class="label">Tanggal Terbit</div><div class="val">${certRecord.date}</div></div>
    </div>
    <div class="footer">Status: Aktif dan Terverifikasi, sesuai Perlindungan Data Pribadi</div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Verifikasi-${certRecord.code}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadNotice(`Salinan resmi ${certRecord.code} berhasil diunduh.`);
  };

  const isNotFound = !certRecord;
  const isRevoked = certRecord?.state === 'revoked';

  return (
    <main id="top" className="flex-1 bg-surface-paper">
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
              <span className="text-primary-ink">Verifikasi Sertifikat</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Portal Validasi Resmi{' '}
              <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                Sertifikat
              </em>{' '}
              Kompetensi
            </h1>
            <p className="font-body text-body-lg text-ink-secondary text-pretty">
              Verifikasi keaslian sertifikat yang diterbitkan oleh Kibarnesia Holding maupun mitra resmi. Data sensitif
              pribadi dilindungi sesuai peraturan perlindungan data pribadi.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Verification Workspace */}
      <section id="verifikasi-box" className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Search & Sample Selector (5 Cols) */}
            <div className="lg:col-span-5 bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-1.5 border-b border-outline pb-4">
                <span className="font-headline text-label-sm text-primary-ink">Pemeriksaan Sertifikat</span>
                <h2 className="font-headline text-headline-md text-on-surface">Masukkan Kode Sertifikat</h2>
              </div>

              <form onSubmit={handleVerify} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-headline text-label-lg text-on-surface">Kode Verifikasi</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-[18px] text-ink-muted absolute left-4 pointer-events-none"
                      aria-hidden="true"
                    >
                      verified_user
                    </span>
                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      placeholder="Masukkan kode unik sertifikat"
                      className="w-full min-h-11 pl-11 pr-4 py-2.5 rounded-full bg-surface-paper border border-outline font-body text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <span className="font-body text-label-sm text-ink-muted">
                    Kode tertera pada bagian bawah sertifikat atau hasil pindai QR.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center min-h-11 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-headline text-label-lg whitespace-nowrap">Periksa Keaslian</span>
                </button>
              </form>

              {/* Interactive Sample Selector */}
              <div className="pt-4 border-t border-outline flex flex-col gap-2.5">
                <span className="font-headline text-label-sm text-ink-muted">Contoh Kode Uji</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSampleClick('KBR-2025-XLSMART-001')}
                    className={`min-h-10 px-4 py-1.5 rounded-full border font-headline text-label-sm transition-colors ${
                      queriedCode.toUpperCase() === 'KBR-2025-XLSMART-001'
                        ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                        : 'bg-surface-paper border-outline hover:border-on-surface/40 text-on-surface'
                    }`}
                  >
                    Aktif XLSMART
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSampleClick('KBR-2026-UNTAN-014')}
                    className={`min-h-10 px-4 py-1.5 rounded-full border font-headline text-label-sm transition-colors ${
                      queriedCode.toUpperCase() === 'KBR-2026-UNTAN-014'
                        ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                        : 'bg-surface-paper border-outline hover:border-on-surface/40 text-on-surface'
                    }`}
                  >
                    Aktif UNTAN
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSampleClick('KBR-2025-REVOKED-009')}
                    className={`min-h-10 px-4 py-1.5 rounded-full border font-headline text-label-sm transition-colors ${
                      queriedCode.toUpperCase() === 'KBR-2025-REVOKED-009'
                        ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                        : 'bg-surface-paper border-outline hover:border-on-surface/40 text-on-surface'
                    }`}
                  >
                    Dinonaktifkan
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSampleClick('KBR-TIDAK-VALID')}
                    className={`min-h-10 px-4 py-1.5 rounded-full border font-headline text-label-sm transition-colors ${
                      queriedCode.toUpperCase() === 'KBR-TIDAK-VALID'
                        ? 'bg-primary-tint border-primary/40 text-on-primary-tint'
                        : 'bg-surface-paper border-outline hover:border-on-surface/40 text-on-surface'
                    }`}
                  >
                    Tidak Ditemukan
                  </button>
                </div>
              </div>
            </div>

            {/* Right Verification Result Card (7 Cols) */}
            <div className="lg:col-span-7 bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={queriedCode.toUpperCase()}
                  initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: SWISS_EASE }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          isNotFound || isRevoked ? 'text-error' : 'text-success'
                        }`}
                        aria-hidden="true"
                      >
                        {isNotFound ? 'error' : isRevoked ? 'gpp_bad' : 'verified'}
                      </span>
                      <span
                        className={`font-headline text-label-sm ${
                          isNotFound || isRevoked ? 'text-error' : 'text-success'
                        }`}
                      >
                        {isNotFound
                          ? 'Kode Tidak Ditemukan'
                          : isRevoked
                            ? 'Sertifikat Dinonaktifkan'
                            : 'Aktif dan Terverifikasi'}
                      </span>
                    </div>
                    {!isNotFound && (
                      <span className="px-3 py-1 rounded-full bg-surface-paper border border-outline font-body text-label-sm text-ink-muted tabular-nums">
                        {certRecord.number}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <span className="font-headline text-label-sm text-ink-muted">Nama Penerima</span>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        {isNotFound ? 'Data Sertifikat Tidak Tersedia' : certRecord.recipient}
                      </h3>
                      <span className="font-body text-body-md text-ink-secondary">
                        {isNotFound
                          ? 'Periksa kembali penulisan kode atau hubungi tim administrasi Kantor Pusat.'
                          : certRecord.org}
                      </span>
                    </div>

                    {!isNotFound && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline">
                        <div className="rounded-2xl bg-surface-paper border border-outline p-4 flex flex-col gap-1">
                          <span className="font-headline text-label-sm text-ink-muted">Program Pelatihan</span>
                          <span className="font-headline text-label-lg text-on-surface">{certRecord.program}</span>
                        </div>
                        <div className="rounded-2xl bg-surface-paper border border-outline p-4 flex flex-col gap-1">
                          <span className="font-headline text-label-sm text-ink-muted">Skema Kompetensi</span>
                          <span className="font-body text-body-md text-on-surface">{certRecord.scheme}</span>
                        </div>
                        <div className="rounded-2xl bg-surface-paper border border-outline p-4 flex flex-col gap-1">
                          <span className="font-headline text-label-sm text-ink-muted">Penerbit</span>
                          <span className="font-body text-body-md text-on-surface">{certRecord.issuer}</span>
                        </div>
                        <div className="rounded-2xl bg-surface-paper border border-outline p-4 flex flex-col gap-1">
                          <span className="font-headline text-label-sm text-ink-muted">Tanggal Terbit</span>
                          <span className="font-body text-body-md text-on-surface tabular-nums">{certRecord.date}</span>
                        </div>
                      </div>
                    )}

                    <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                      <span className="font-body text-label-sm text-ink-muted">
                        Nomor telepon dan email peserta tidak ditampilkan di halaman publik.
                      </span>
                      {certRecord && certRecord.state === 'active' && (
                        <button
                          type="button"
                          onClick={handleDownloadCopy}
                          className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2 rounded-full bg-surface-paper text-on-surface border border-outline hover:border-on-surface/40 transition-colors duration-state-change ease-state-change"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            download
                          </span>
                          <span className="font-headline text-label-lg whitespace-nowrap">Unduh Salinan Resmi</span>
                        </button>
                      )}
                    </div>

                    {downloadNotice && (
                      <div className="rounded-2xl border border-outline bg-surface-paper p-3.5 font-headline text-label-sm text-success">
                        {downloadNotice}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
