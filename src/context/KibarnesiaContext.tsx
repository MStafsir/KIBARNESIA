import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AuditLogEntry,
  B2BLead,
  CertificateRecord,
  INITIAL_AUDIT_LOGS,
  INITIAL_CERTIFICATES,
  INITIAL_LEADS,
  INITIAL_PARTNERS,
  LeadStatus,
  PartnerItem,
} from '../data/kibarnesiaData';
import { lookupCertificate } from '../utils/kibarnesiaLogic';

export type AdminRole = 'super_admin' | 'branch_admin';
export type ThemeMode = 'light' | 'dark';

export interface AdminSession {
  email: string;
  role: AdminRole;
  partnerId: string;
  authenticatedAt: string;
}

interface KibarnesiaState {
  partners: PartnerItem[];
  leads: B2BLead[];
  certificates: CertificateRecord[];
  auditLogs: AuditLogEntry[];
  adminSession: AdminSession | null;
}

interface KibarnesiaContextValue extends KibarnesiaState {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  activePartnerCount: number;
  addLead: (lead: Omit<B2BLead, 'id' | 'status' | 'createdAt'>) => B2BLead;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  updatePartner: (partnerId: string, patch: Partial<PartnerItem>) => void;
  addCertificate: (cert: Omit<CertificateRecord, 'state'> & { state?: 'active' | 'revoked' }) => CertificateRecord;
  importCertificates: (rows: Array<Omit<CertificateRecord, 'state'>>) => number;
  toggleCertificateState: (code: string) => void;
  recordAudit: (action: string, detail: string) => void;
  loginAdmin: (email: string, role?: AdminRole) => AdminSession;
  switchAdminRole: (role: AdminRole) => void;
  logoutAdmin: () => void;
  findCertificate: (code: string) => CertificateRecord | undefined;
}

const STORAGE_KEY = 'kibarnesia_holding_cms_v3';
const THEME_STORAGE_KEY = 'kibarnesia_theme';

function loadInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

const defaultState: KibarnesiaState = {
  partners: INITIAL_PARTNERS,
  leads: INITIAL_LEADS,
  certificates: INITIAL_CERTIFICATES,
  auditLogs: INITIAL_AUDIT_LOGS,
  adminSession: null,
};

function loadInitialState(): KibarnesiaState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<KibarnesiaState>;
    return {
      partners: Array.isArray(parsed.partners) && parsed.partners.length === 7 ? parsed.partners : INITIAL_PARTNERS,
      leads: Array.isArray(parsed.leads) && parsed.leads.length > 0 ? parsed.leads : INITIAL_LEADS,
      certificates:
        Array.isArray(parsed.certificates) && parsed.certificates.length > 0
          ? parsed.certificates
          : INITIAL_CERTIFICATES,
      auditLogs:
        Array.isArray(parsed.auditLogs) && parsed.auditLogs.length > 0 ? parsed.auditLogs : INITIAL_AUDIT_LOGS,
      adminSession: parsed.adminSession || null,
    };
  } catch {
    return defaultState;
  }
}

function formatShortDateId(date = new Date()): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const day = String(date.getDate()).padStart(2, '0');
  return `${day} ${months[date.getMonth()]}`;
}

const KibarnesiaContext = createContext<KibarnesiaContextValue | null>(null);

export function KibarnesiaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<KibarnesiaState>(loadInitialState);
  const [theme, setThemeState] = useState<ThemeMode>(loadInitialTheme);

  useEffect(() => {
    try {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const setTheme = (mode: ThemeMode) => setThemeState(mode);
  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const activePartnerCount = state.partners.filter((p) => p.status === 'AKTIF').length;

  const recordAudit = (action: string, detail: string) => {
    setState((prev) => ({
      ...prev,
      auditLogs: [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          action,
          detail,
          dateLabel: formatShortDateId(),
          actor: prev.adminSession?.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
        },
        ...prev.auditLogs,
      ].slice(0, 20),
    }));
  };

  const addLead = (input: Omit<B2BLead, 'id' | 'status' | 'createdAt'>): B2BLead => {
    const newLead: B2BLead = {
      ...input,
      id: `lead-${Date.now()}`,
      status: 'DIHUBUNGI',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          action: 'Pengajuan Program B2B',
          detail: `${newLead.organization}, ${newLead.participants} peserta`,
          dateLabel: formatShortDateId(),
          actor: 'Formulir Publik',
        },
        ...prev.auditLogs,
      ].slice(0, 20),
    }));
    return newLead;
  };

  const updateLeadStatus = (leadId: string, status: LeadStatus) => {
    setState((prev) => {
      const target = prev.leads.find((l) => l.id === leadId);
      const nextLeads = prev.leads.map((l) => (l.id === leadId ? { ...l, status } : l));
      const statusLabel = status.charAt(0) + status.slice(1).toLowerCase();
      return {
        ...prev,
        leads: nextLeads,
        auditLogs: target
          ? [
              {
                id: `log-${Date.now()}`,
                action: 'Pembaruan Status Klien',
                detail: `${target.organization} menjadi ${statusLabel}`,
                dateLabel: formatShortDateId(),
                actor: prev.adminSession?.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
              },
              ...prev.auditLogs,
            ].slice(0, 20)
          : prev.auditLogs,
      };
    });
  };

  const updatePartner = (partnerId: string, patch: Partial<PartnerItem>) => {
    setState((prev) => {
      const nextPartners = prev.partners.map((p) => (p.id === partnerId ? { ...p, ...patch } : p));
      const updated = nextPartners.find((p) => p.id === partnerId);
      return {
        ...prev,
        partners: nextPartners,
        auditLogs: updated
          ? [
              {
                id: `log-${Date.now()}`,
                action: 'Pembaruan Data Mitra',
                detail: `${updated.name} diperbarui menjadi ${updated.status === 'AKTIF' ? 'Aktif' : 'Persiapan'}`,
                dateLabel: formatShortDateId(),
                actor: prev.adminSession?.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
              },
              ...prev.auditLogs,
            ].slice(0, 20)
          : prev.auditLogs,
      };
    });
  };

  const addCertificate = (
    cert: Omit<CertificateRecord, 'state'> & { state?: 'active' | 'revoked' }
  ): CertificateRecord => {
    const normalizedCode = cert.code.trim().toUpperCase();
    const record: CertificateRecord = {
      ...cert,
      code: normalizedCode,
      state: cert.state || 'active',
    };
    setState((prev) => ({
      ...prev,
      certificates: [record, ...prev.certificates.filter((c) => c.code !== normalizedCode)],
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          action: 'Penerbitan Sertifikat',
          detail: `${normalizedCode} diterbitkan untuk ${record.recipient}`,
          dateLabel: formatShortDateId(),
          actor: prev.adminSession?.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
        },
        ...prev.auditLogs,
      ].slice(0, 20),
    }));
    return record;
  };

  const importCertificates = (rows: Array<Omit<CertificateRecord, 'state'>>): number => {
    if (rows.length === 0) return 0;
    const normalizedRows: CertificateRecord[] = rows.map((r) => ({
      ...r,
      code: r.code.trim().toUpperCase(),
      state: 'active',
    }));
    setState((prev) => {
      const incomingCodes = new Set(normalizedRows.map((r) => r.code));
      return {
        ...prev,
        certificates: [...normalizedRows, ...prev.certificates.filter((c) => !incomingCodes.has(c.code))],
        auditLogs: [
          {
            id: `log-${Date.now()}`,
            action: 'Impor Sertifikat Massal',
            detail: `${normalizedRows.length} sertifikat baru diterbitkan`,
            dateLabel: formatShortDateId(),
            actor: prev.adminSession?.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
          },
          ...prev.auditLogs,
        ].slice(0, 20),
      };
    });
    return normalizedRows.length;
  };

  const toggleCertificateState = (code: string) => {
    const upper = code.trim().toUpperCase();
    setState((prev) => {
      const next = prev.certificates.map((c) =>
        c.code === upper ? { ...c, state: c.state === 'active' ? ('revoked' as const) : ('active' as const) } : c
      );
      const updated = next.find((c) => c.code === upper);
      return {
        ...prev,
        certificates: next,
        auditLogs: updated
          ? [
              {
                id: `log-${Date.now()}`,
                action: 'Perubahan Status Sertifikat',
                detail: `${upper} diubah menjadi ${updated.state === 'active' ? 'Aktif' : 'Nonaktif'}`,
                dateLabel: formatShortDateId(),
                actor: prev.adminSession?.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
              },
              ...prev.auditLogs,
            ].slice(0, 20)
          : prev.auditLogs,
      };
    });
  };

  const loginAdmin = (email: string, role?: AdminRole): AdminSession => {
    const inferredRole: AdminRole =
      role || (email.toLowerCase().includes('pontianak') || email.toLowerCase().includes('branch') ? 'branch_admin' : 'super_admin');
    const session: AdminSession = {
      email: email.trim(),
      role: inferredRole,
      partnerId: '01',
      authenticatedAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      adminSession: session,
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          action: 'Masuk Portal Admin',
          detail: `${session.email} masuk ke panel pengelola`,
          dateLabel: formatShortDateId(),
          actor: session.role === 'branch_admin' ? 'Admin Mitra' : 'Admin Pusat',
        },
        ...prev.auditLogs,
      ].slice(0, 20),
    }));
    return session;
  };

  const switchAdminRole = (role: AdminRole) => {
    setState((prev) => ({
      ...prev,
      adminSession: prev.adminSession
        ? { ...prev.adminSession, role }
        : {
            email: role === 'super_admin' ? 'admin@kibarnesia.id' : 'pontianak@kibarnesia.id',
            role,
            partnerId: '01',
            authenticatedAt: new Date().toISOString(),
          },
    }));
  };

  const logoutAdmin = () => {
    setState((prev) => ({
      ...prev,
      adminSession: null,
    }));
  };

  const findCertificate = (code: string): CertificateRecord | undefined => {
    return lookupCertificate(state.certificates, code);
  };

  return (
    <KibarnesiaContext.Provider
      value={{
        ...state,
        theme,
        toggleTheme,
        setTheme,
        activePartnerCount,
        addLead,
        updateLeadStatus,
        updatePartner,
        addCertificate,
        importCertificates,
        toggleCertificateState,
        recordAudit,
        loginAdmin,
        switchAdminRole,
        logoutAdmin,
        findCertificate,
      }}
    >
      {children}
    </KibarnesiaContext.Provider>
  );
}

export function useKibarnesia() {
  const ctx = useContext(KibarnesiaContext);
  if (!ctx) throw new Error('useKibarnesia must be used within KibarnesiaProvider');
  return ctx;
}
