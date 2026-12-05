import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CommandPalette } from './components/CommandPalette';
import { PageTransition, ScrollProgressRule } from './components/MotionPrimitives';
import { SiteLayout } from './components/SiteLayout';
import { KibarnesiaProvider, useKibarnesia } from './context/KibarnesiaContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { CatalogPage } from './pages/CatalogPage';
import { EstimatorPage } from './pages/EstimatorPage';
import { HomePage } from './pages/HomePage';
import { PartnerMicrositePage } from './pages/PartnerMicrositePage';
import { VerifyCertificatePage } from './pages/VerifyCertificatePage';

interface ParsedLocation {
  path: string;
  query: URLSearchParams;
  rawHash: string;
}

function parseHashLocation(): ParsedLocation {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return {
    path: normalizedPath === '' ? '/' : normalizedPath,
    query: new URLSearchParams(queryPart || ''),
    rawHash: raw,
  };
}

function AppRouter() {
  const { adminSession } = useKibarnesia();
  const [loc, setLoc] = useState<ParsedLocation>(parseHashLocation);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setLoc(parseHashLocation());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((target: string, anchor?: string) => {
    const normalized = target.startsWith('/') ? target : `/${target}`;
    window.location.hash = `#${normalized}`;
    setLoc(parseHashLocation());

    if (anchor) {
      window.setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Standalone full-screen routes (no corporate header/footer shell)
  if (loc.path === '/admin/login') {
    return (
      <>
        <AnimatePresence mode="wait">
          <PageTransition key="admin-login" routeKey="admin-login">
            <AdminLoginPage onNavigate={navigate} />
          </PageTransition>
        </AnimatePresence>
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onNavigate={navigate} />
      </>
    );
  }

  if (loc.path === '/admin') {
    if (!adminSession) {
      return (
        <>
          <AnimatePresence mode="wait">
            <PageTransition key="admin-gate" routeKey="admin-gate">
              <AdminLoginPage onNavigate={navigate} />
            </PageTransition>
          </AnimatePresence>
          <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onNavigate={navigate} />
        </>
      );
    }
    return (
      <>
        <AnimatePresence mode="wait">
          <PageTransition key="admin-cms" routeKey="admin-cms">
            <AdminDashboardPage onNavigate={navigate} />
          </PageTransition>
        </AnimatePresence>
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onNavigate={navigate} />
      </>
    );
  }

  // Corporate shared shell routes
  let content;
  if (loc.path === '/katalog') {
    content = <CatalogPage onNavigate={navigate} />;
  } else if (loc.path.startsWith('/studi-kasus')) {
    const caseSlug = loc.path.replace(/^\/studi-kasus\/?/, '').replace(/\/$/, '') || 'xlsmart';
    content = <CaseStudyPage slug={caseSlug} onNavigate={navigate} />;
  } else if (loc.path.startsWith('/mitra/')) {
    const slug = loc.path.replace('/mitra/', '').replace(/\/$/, '') || 'pontianak-hq';
    content = <PartnerMicrositePage slug={slug} onNavigate={navigate} />;
  } else if (loc.path === '/estimasi') {
    const pilarParam = loc.query.get('pilar') || undefined;
    content = <EstimatorPage initialPillarId={pilarParam} onNavigate={navigate} />;
  } else if (loc.path === '/verifikasi') {
    const codeParam = loc.query.get('code') || undefined;
    content = <VerifyCertificatePage initialCode={codeParam} onNavigate={navigate} />;
  } else {
    content = <HomePage onNavigate={navigate} onOpenCommand={() => setCommandOpen(true)} />;
  }

  return (
    <>
      <ScrollProgressRule />
      <SiteLayout currentPath={loc.path} onNavigate={navigate} onOpenCommand={() => setCommandOpen(true)}>
        <AnimatePresence mode="wait">
          <PageTransition key={loc.path} routeKey={loc.path}>
            {content}
          </PageTransition>
        </AnimatePresence>
      </SiteLayout>
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onNavigate={navigate} />
    </>
  );
}

export default function App() {
  return (
    <KibarnesiaProvider>
      <AppRouter />
    </KibarnesiaProvider>
  );
}
