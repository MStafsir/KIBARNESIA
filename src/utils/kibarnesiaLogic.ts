import type { CertificateRecord, ProgramItem } from '../data/kibarnesiaData';

export interface EstimateInput {
  baseRate: number;
  participants: number;
  durationDays: number;
  format: string;
}

export interface EstimateOutput {
  low: number;
  high: number;
  formattedRange: string;
  formatMultiplier: number;
}

export function formatIdr(amount: number): string {
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

export function calculateB2BEstimate(input: EstimateInput): EstimateOutput {
  const safeParticipants = Math.max(10, Math.min(300, Math.round(input.participants || 30)));
  const safeDays = Math.max(1, Math.min(10, Math.round(input.durationDays || 2)));
  const formatMultiplier = input.format.startsWith('Online')
    ? 0.78
    : input.format.startsWith('Hybrid')
      ? 0.9
      : 1;
  const factor = safeDays * 0.65 + safeParticipants / 100;
  const low = Math.round(input.baseRate * factor * formatMultiplier);
  const high = Math.round(low * 1.25);

  return {
    low,
    high,
    formattedRange: `${formatIdr(low)} hingga ${formatIdr(high)}`,
    formatMultiplier,
  };
}

export interface ProgramFilterCriteria {
  query: string;
  pillar: 'all' | 'ktc' | 'sps' | 'consulting' | 'academy';
  format: 'all' | 'in_house' | 'public_class' | 'consulting' | 'certification';
}

export function filterPrograms(programs: ProgramItem[], criteria: ProgramFilterCriteria): ProgramItem[] {
  const q = criteria.query.trim().toLowerCase();
  return programs.filter((item) => {
    const matchQ =
      !q ||
      item.searchKeywords.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.kicker.toLowerCase().includes(q);
    const matchPillar = criteria.pillar === 'all' || item.pillar === criteria.pillar;
    const matchFormat = criteria.format === 'all' || item.format === criteria.format;
    return matchQ && matchPillar && matchFormat;
  });
}

export function sanitizeCsvCell(val: string | number): string {
  const str = String(val ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function normalizeCertificateCode(raw: string): string {
  return (raw || '').trim().toUpperCase();
}

export function lookupCertificate(
  certificates: CertificateRecord[],
  rawCode: string
): CertificateRecord | undefined {
  const clean = normalizeCertificateCode(rawCode);
  if (!clean) return undefined;
  return certificates.find((c) => c.code.toUpperCase() === clean);
}
