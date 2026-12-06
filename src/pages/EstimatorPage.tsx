import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EditorialReveal, SWISS_EASE } from '../components/MotionPrimitives';
import { useKibarnesia } from '../context/KibarnesiaContext';
import { PILLARS, SMART_WA_DISPLAY, buildSmartWaUrl } from '../data/kibarnesiaData';
import { calculateB2BEstimate } from '../utils/kibarnesiaLogic';

interface EstimatorPageProps {
  initialPillarId?: string;
  onNavigate: (path: string, anchor?: string) => void;
}

export function EstimatorPage({ initialPillarId, onNavigate }: EstimatorPageProps) {
  const { partners, addLead } = useKibarnesia();
  const shouldReduce = useReducedMotion();
  const validInitial = PILLARS.find((p) => p.id === initialPillarId)?.id || '01';

  const [selectedPillarId, setSelectedPillarId] = useState<'01' | '02' | '03' | '04'>(validInitial);
  const [format, setFormat] = useState('Offline Tatap Muka');
  const [partnerSelection, setPartnerSelection] = useState('01');
  const [participants, setParticipants] = useState(30);
  const [durationDays, setDurationDays] = useState(2);

  const [picName, setPicName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [waNumber, setWaNumber] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);

  const activePillar = PILLARS.find((p) => p.id === selectedPillarId) || PILLARS[0];
  const activePartners = partners.filter((p) => p.status === 'AKTIF');

  const partnerLabel =
    partnerSelection === 'cross-province'
      ? 'Koordinasi Lintas Provinsi'
      : partners.find((p) => p.id === partnerSelection)?.displayName || 'Kantor Pusat Pontianak';

  const estimatedRange = useMemo(() => {
    return calculateB2BEstimate({
      baseRate: activePillar.baseRate,
      participants,
      durationDays,
      format,
    }).formattedRange;
  }, [activePillar.baseRate, durationDays, participants, format]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!picName.trim() || !orgName.trim() || !waNumber.trim() || !email.trim()) {
      setValidationError('Lengkapi seluruh kolom identitas penanggung jawab dan instansi.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setValidationError('Format email resmi tidak valid.');
      return;
    }

    const targetPartner = partners.find((p) => p.id === partnerSelection);
    const shortPartnerLabel =
      partnerSelection === 'cross-province' ? 'Lintas Provinsi' : targetPartner?.name || 'Kantor Pusat Pontianak';

    addLead({
      organization: orgName.trim(),
      programTitle: `${activePillar.shortName} (${durationDays} Hari, ${format.split(' ')[0]})`,
      pillarName: activePillar.shortName,
      partnerId: partnerSelection === 'cross-province' ? '01' : partnerSelection,
      partnerLabel: shortPartnerLabel,
      participants,
      durationDays,
      format,
      picName: picName.trim(),
      whatsapp: waNumber.trim(),
      email: email.trim(),
      estimatedRange,
    });

    const waText = [
      `Halo Kibarnesia Holding, saya ${picName.trim()} dari ${orgName.trim()}.`,
      `Kami mengajukan rencana program:`,
      `Pilar: ${activePillar.fullName}`,
      `Format dan Wilayah: ${format}, ${partnerLabel}`,
      `Skala: ${participants} Peserta, ${durationDays} Hari`,
      `Perkiraan Investasi: ${estimatedRange}`,
      `Email Resmi: ${email.trim()}`,
      notes.trim() ? `Catatan: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedOrg(orgName.trim());
    setSubmittedWaUrl(buildSmartWaUrl(waText, targetPartner?.whatsapp));
  };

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
              <span className="text-primary-ink">Estimasi Program</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Rancang Kebutuhan Pelatihan dan{' '}
              <em className="font-display italic text-headline-accent-mobile lg:text-headline-accent text-primary-ink font-normal">
                Proposal Korporat
              </em>
            </h1>
            <p className="font-body text-body-lg text-ink-secondary text-pretty">
              Tentukan parameter pelatihan, konsultasi CSR, atau sertifikasi tim Anda untuk mendapatkan ringkasan
              kebutuhan yang siap didiskusikan langsung melalui WhatsApp resmi Kibarnesia.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Main Split Workspace */}
      <section id="estimator-form" className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column: Structured Form (7 Cols) */}
            <form id="rfp-form" onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-8">
              {/* Step 1: Pilih Pilar & Format */}
              <div className="bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-outline pb-4">
                  <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm tabular-nums">
                    Langkah 1 dari 3
                  </span>
                  <span className="font-body text-label-sm text-ink-muted">Ruang Lingkup Program</span>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-headline text-label-lg text-on-surface">Pilih Pilar Bisnis</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Pilih Pilar Bisnis">
                    {PILLARS.map((pillar, idx) => {
                      const active = pillar.id === selectedPillarId;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedPillarId(pillar.id)}
                          className={`text-left p-4 rounded-2xl border min-h-11 flex flex-col gap-1 transition-colors duration-state-change ease-state-change ${
                            active
                              ? 'border-primary/50 bg-primary-tint'
                              : 'border-outline bg-surface-paper hover:border-on-surface/40'
                          }`}
                        >
                          <span
                            className={`font-headline text-label-sm ${
                              active ? 'text-on-primary-tint' : 'text-ink-muted'
                            }`}
                          >
                            Pilar {idx + 1}
                          </span>
                          <span className="font-headline text-label-lg text-on-surface">{pillar.shortName}</span>
                          <span className="font-body text-label-sm text-ink-secondary">{pillar.estimatorDesc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Format Pelaksanaan</span>
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      <option value="Offline Tatap Muka">Tatap Muka di Lokasi</option>
                      <option value="Hybrid Tatap Muka dan Online">Hybrid (Tatap Muka dan Daring)</option>
                      <option value="Online Live Workshop">Lokakarya Daring</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Wilayah Pelaksana</span>
                    <select
                      value={partnerSelection}
                      onChange={(e) => setPartnerSelection(e.target.value)}
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      {activePartners.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.displayName}
                        </option>
                      ))}
                      <option value="cross-province">Koordinasi Lintas Provinsi</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Step 2: Skala Peserta & Durasi */}
              <div className="bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-outline pb-4">
                  <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm tabular-nums">
                    Langkah 2 dari 3
                  </span>
                  <span className="font-body text-label-sm text-ink-muted">Kapasitas dan Durasi</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-headline text-label-lg text-on-surface">Estimasi Jumlah Peserta</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-tint font-headline text-label-sm text-on-primary-tint tabular-nums">
                        {participants} Orang
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={150}
                      step={5}
                      value={participants}
                      onChange={(e) => setParticipants(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer min-h-11"
                    />
                    <span className="font-body text-label-sm text-ink-muted">
                      Rentang 10 hingga 150 peserta per angkatan.
                    </span>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Durasi Program</span>
                    <select
                      value={durationDays}
                      onChange={(e) => setDurationDays(Number(e.target.value))}
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      <option value={1}>1 Hari Intensif</option>
                      <option value={2}>2 Hari Lokakarya dan Praktik</option>
                      <option value={3}>3 Hari dan Evaluasi Kompetensi</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Step 3: Identitas Instansi & PIC */}
              <div className="bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-outline pb-4">
                  <span className="px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm tabular-nums">
                    Langkah 3 dari 3
                  </span>
                  <span className="font-body text-label-sm text-ink-muted">Identitas Pengaju</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Nama Lengkap</span>
                    <input
                      type="text"
                      required
                      value={picName}
                      onChange={(e) => setPicName(e.target.value)}
                      placeholder="Nama Anda"
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Instansi atau Perusahaan</span>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Nama instansi atau perusahaan"
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Nomor WhatsApp Aktif</span>
                    <input
                      type="tel"
                      required
                      value={waNumber}
                      onChange={(e) => setWaNumber(e.target.value)}
                      placeholder="Contoh: 0812 3456 7890"
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-headline text-label-lg text-on-surface">Email Resmi</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@instansi.co.id"
                      className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-headline text-label-lg text-on-surface">
                    Catatan Kebutuhan Khusus
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tuliskan target kompetensi tim atau jadwal pelaksanaan yang diharapkan"
                    className="px-4 py-3 rounded-2xl bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>
            </form>

            {/* Right Column: Sticky Estimation Summary (5 Cols) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-surface border border-outline rounded-3xl p-6 lg:p-8 flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-outline pb-4">
                <span className="font-headline text-label-sm text-primary-ink">Ringkasan Kebutuhan</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-tint text-on-primary-tint font-headline text-label-sm">
                  Pratinjau
                </span>
              </div>

              <div className="flex flex-col gap-4 divide-y divide-outline">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-label-sm text-ink-muted">Pilar Layanan</span>
                  <span className="font-headline text-label-lg text-on-surface">{activePillar.fullName}</span>
                </div>
                <div className="pt-3 flex flex-col gap-1">
                  <span className="font-body text-label-sm text-ink-muted">Format dan Wilayah</span>
                  <span className="font-body text-body-md text-on-surface">
                    {format}, {partnerLabel}
                  </span>
                </div>
                <div className="pt-3 flex flex-col gap-1">
                  <span className="font-body text-label-sm text-ink-muted">Skala Pelaksanaan</span>
                  <span className="font-headline text-body-md text-on-surface tabular-nums">
                    {participants} Peserta, {durationDays} Hari
                  </span>
                </div>
              </div>

              <div className="bg-surface-paper border border-outline rounded-2xl p-5 flex flex-col gap-1.5">
                <span className="font-headline text-label-sm text-ink-muted">
                  Perkiraan Investasi
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={estimatedRange}
                    initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: SWISS_EASE }}
                    className="font-headline text-title-lg text-primary-ink tabular-nums"
                  >
                    {estimatedRange}
                  </motion.span>
                </AnimatePresence>
                <span className="font-body text-label-sm text-ink-secondary">
                  Nilai final menyesuaikan silabus, modul cetak, dan akomodasi tim pengajar.
                </span>
              </div>

              {validationError && (
                <div className="rounded-2xl border border-error/30 bg-primary-tint p-4 text-label-sm text-error">
                  {validationError}
                </div>
              )}

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  form="rfp-form"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-headline text-label-lg">Simpan dan Siapkan WhatsApp</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_outward
                  </span>
                </button>
                <p className="font-body text-label-sm text-ink-muted text-center">
                  Terhubung langsung ke WhatsApp resmi Kibarnesia ({SMART_WA_DISPLAY}).
                </p>
              </div>

              <AnimatePresence>
                {submittedWaUrl && (
                  <motion.div
                    initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.26, ease: SWISS_EASE }}
                    className="rounded-2xl border border-outline bg-primary-tint p-4 flex flex-col gap-3 text-label-sm text-on-primary-tint"
                  >
                    <span>
                      Ringkasan pengajuan untuk <strong>{submittedOrg}</strong> telah tersimpan dan siap diteruskan ke
                      WhatsApp tim Kibarnesia.
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submittedWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-headline text-label-sm hover:bg-primary-hover"
                      >
                        <span>Buka WhatsApp Sekarang</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_outward
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onNavigate('/admin')}
                        className="inline-flex items-center gap-1 font-headline text-label-sm text-on-primary-tint hover:underline"
                      >
                        <span>Lihat di Portal Admin</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
