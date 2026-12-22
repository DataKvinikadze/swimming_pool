import { useEffect, useState } from 'react';
import {
  DurationKey,
  Language,
  OrderConfirmation,
  ServiceSlug,
} from './types/club';
import { MEMBERSHIPS } from './data/clubData';
import { getTodayIsoDate } from './utils/clubLogic';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { MembershipsPage } from './pages/MembershipsPage';
import { MembershipDetailPage } from './pages/MembershipDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { InstructorsPage } from './pages/InstructorsPage';
import { NewsPage } from './pages/NewsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const STORAGE_LANG_KEY = 'vsp_lang_v1';
const STORAGE_ORDER_KEY = 'vsp_last_order_v1';

function parseHashPath(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || !raw.startsWith('/')) return '/';
  return raw;
}

export default function App() {
  const [path, setPath] = useState<string>(() => parseHashPath());
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'ka' ? 'ka' : 'en';
    } catch {
      return 'en';
    }
  });

  const [checkoutMembershipId, setCheckoutMembershipId] = useState<string>(
    MEMBERSHIPS[0].id
  );
  const [checkoutDuration, setCheckoutDuration] = useState<DurationKey>('1m');
  const [checkoutStartDate, setCheckoutStartDate] = useState<string>(() =>
    getTodayIsoDate()
  );

  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_ORDER_KEY);
      return raw ? (JSON.parse(raw) as OrderConfirmation) : null;
    } catch {
      return null;
    }
  });

  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setPath(parseHashPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (targetPath: string) => {
    const normalized = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = normalized;
    } else {
      setPath(normalized);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleToggleLang = (next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, next);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleProceedToCheckout = (
    membershipId: string,
    duration: DurationKey,
    startDate: string
  ) => {
    setCheckoutMembershipId(membershipId);
    setCheckoutDuration(duration);
    setCheckoutStartDate(startDate);
    setLastOrder(null);
    try {
      window.localStorage.removeItem(STORAGE_ORDER_KEY);
    } catch {
      // ignore
    }
    handleNavigate('/checkout');
  };

  const handleCompleteOrder = (order: OrderConfirmation) => {
    setLastOrder(order);
    try {
      window.localStorage.setItem(STORAGE_ORDER_KEY, JSON.stringify(order));
    } catch {
      // ignore
    }
  };

  const handleClearOrder = () => {
    setLastOrder(null);
    try {
      window.localStorage.removeItem(STORAGE_ORDER_KEY);
    } catch {
      // ignore
    }
  };

  const renderPage = () => {
    if (path === '/') {
      return <HomePage lang={lang} onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '') as ServiceSlug;
      return (
        <ServiceDetailPage
          slug={slug}
          lang={lang}
          onNavigate={handleNavigate}
        />
      );
    }

    if (path === '/memberships') {
      return <MembershipsPage lang={lang} onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/memberships/')) {
      const [idPart, queryPart] = path.replace('/memberships/', '').split('?');
      const params = new URLSearchParams(queryPart || '');
      const durationParam = params.get('duration') as DurationKey | null;
      return (
        <MembershipDetailPage
          membershipId={idPart}
          initialDuration={durationParam || undefined}
          lang={lang}
          onNavigate={handleNavigate}
          onProceedToCheckout={handleProceedToCheckout}
        />
      );
    }

    if (path === '/checkout') {
      return (
        <CheckoutPage
          selectedMembershipId={checkoutMembershipId}
          selectedDuration={checkoutDuration}
          selectedStartDate={checkoutStartDate}
          lang={lang}
          lastOrder={lastOrder}
          onCompleteOrder={handleCompleteOrder}
          onClearOrder={handleClearOrder}
          onNavigate={handleNavigate}
          onOpenLegal={setLegalDoc}
        />
      );
    }

    if (path === '/instructors') {
      return <InstructorsPage lang={lang} onNavigate={handleNavigate} />;
    }

    if (path === '/news') {
      return <NewsPage lang={lang} onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/news/')) {
      const slug = path.replace('/news/', '');
      return (
        <ArticleDetailPage
          slug={slug}
          lang={lang}
          onNavigate={handleNavigate}
        />
      );
    }

    if (path === '/about') {
      return <AboutPage lang={lang} onNavigate={handleNavigate} />;
    }

    if (path === '/contact') {
      return <ContactPage lang={lang} />;
    }

    return <HomePage lang={lang} onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F6FA] text-[#111C2D] overflow-x-clip">
      <ScrollProgressBar />
      <Navbar
        currentPath={path}
        isHeroRoute={path === '/' || path.startsWith('/services/')}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      <main key={path} className="flex-1 min-w-0 animate-page-enter">
        {renderPage()}
      </main>

      <Footer
        onNavigate={handleNavigate}
        lang={lang}
        onOpenLegal={setLegalDoc}
      />

      <LegalModal
        doc={legalDoc}
        lang={lang}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
