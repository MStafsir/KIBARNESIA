import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateB2BEstimate,
  filterPrograms,
  lookupCertificate,
  normalizeCertificateCode,
  sanitizeCsvCell,
} from './kibarnesiaLogic';
import { CATALOG_PROGRAMS, INITIAL_CERTIFICATES } from '../data/kibarnesiaData';

test('calculateB2BEstimate scales offline, hybrid, and online formats accurately', () => {
  const offline = calculateB2BEstimate({
    baseRate: 18_000_000,
    participants: 30,
    durationDays: 2,
    format: 'Offline (In-House / Tatap Muka)',
  });
  const hybrid = calculateB2BEstimate({
    baseRate: 18_000_000,
    participants: 30,
    durationDays: 2,
    format: 'Hybrid (Tatap Muka + Online)',
  });
  const online = calculateB2BEstimate({
    baseRate: 18_000_000,
    participants: 30,
    durationDays: 2,
    format: 'Online Live Workshop',
  });

  assert.equal(offline.formatMultiplier, 1);
  assert.equal(offline.low, 28_800_000);
  assert.equal(offline.high, 36_000_000);
  assert.ok(hybrid.low < offline.low);
  assert.ok(online.low < hybrid.low);
  assert.ok(offline.formattedRange.startsWith('Rp '));
});

test('filterPrograms filters by keyword, pillar, and format', () => {
  const all = filterPrograms(CATALOG_PROGRAMS, { query: '', pillar: 'all', format: 'all' });
  assert.equal(all.length, CATALOG_PROGRAMS.length);

  const sps = filterPrograms(CATALOG_PROGRAMS, { query: '', pillar: 'sps', format: 'all' });
  assert.ok(sps.length >= 1);
  assert.ok(sps.every((p) => p.pillar === 'sps'));

  const search = filterPrograms(CATALOG_PROGRAMS, { query: 'imigrasi', pillar: 'all', format: 'all' });
  assert.ok(search.length >= 1);

  const none = filterPrograms(CATALOG_PROGRAMS, { query: 'zzz-tidak-ada', pillar: 'all', format: 'all' });
  assert.equal(none.length, 0);
});

test('sanitizeCsvCell prevents OWASP formula injection and escapes quotes', () => {
  assert.equal(sanitizeCsvCell('=SUM(A1:A2)'), '"\'=SUM(A1:A2)"');
  assert.equal(sanitizeCsvCell('+cmd|calc'), '"\'+cmd|calc"');
  assert.equal(sanitizeCsvCell('-1+1'), '"\'-1+1"');
  assert.equal(sanitizeCsvCell('@HYPERLINK'), '"\'@HYPERLINK"');
  assert.equal(sanitizeCsvCell('PT "Kibar" Jaya'), '"PT ""Kibar"" Jaya"');
});

test('lookupCertificate normalizes code and handles active, revoked, and missing codes', () => {
  assert.equal(normalizeCertificateCode('  kbr-2025-xlsmart-001 '), 'KBR-2025-XLSMART-001');

  const active = lookupCertificate(INITIAL_CERTIFICATES, 'kbr-2025-xlsmart-001');
  assert.ok(active);
  assert.equal(active.state, 'active');

  const revoked = lookupCertificate(INITIAL_CERTIFICATES, 'KBR-2025-REVOKED-009');
  assert.ok(revoked);
  assert.equal(revoked.state, 'revoked');

  const missing = lookupCertificate(INITIAL_CERTIFICATES, 'KBR-TIDAK-VALID');
  assert.equal(missing, undefined);
});
