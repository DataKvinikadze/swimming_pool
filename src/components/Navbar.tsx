import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Language } from '../types/club';
import { UI_COPY, t } from '../data/translations';

interface NavbarProps {
  currentPath: string;
  isHeroRoute?: boolean;
  onNavigate: (path: string) => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  isHeroRoute = false,
  onNavigate,
  lang,
  onToggleLang,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { path: '/', label: t(UI_COPY.nav.home, lang) },
    { path: '/services/swimming', matchPrefix: '/services', label: t(UI_COPY.nav.services, lang) },
    { path: '/memberships', matchPrefix: '/memberships', label: t(UI_COPY.nav.memberships, lang) },
    { path: '/instructors', label: t(UI_COPY.nav.instructors, lang) },
    { path: '/about', label: t(UI_COPY.nav.about, lang) },
    { path: '/contact', label: t(UI_COPY.nav.contact, lang) },
  ];

  const isActive = (item: { path: string; matchPrefix?: string }) => {
    if (item.path === '/') return currentPath === '/';
    if (item.matchPrefix) return currentPath.startsWith(item.matchPrefix);
    return currentPath === item.path;
  };

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  const overDarkHero = isHeroRoute && !scrolled && !mobileOpen;

  return (
    <header
      className={`${
        isHeroRoute ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        overDarkHero
          ? 'bg-gradient-to-b from-[#040D1A]/70 via-[#040D1A]/35 to-transparent border-b border-white/10'
          : 'bg-white/92 backdrop-blur-xl border-b border-[#08172B]/10 shadow-[0_6px_30px_rgba(8,23,43,0.06)]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Identity */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className={`flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8C4] rounded-sm transition-colors ${
            overDarkHero ? 'text-white' : 'text-[#08172B]'
          }`}
        >
          <span
            className={`inline-flex items-center justify-center rounded-md shrink-0 transition-colors duration-300 ${
              overDarkHero ? 'bg-white/10 px-2 py-1 backdrop-blur-xs border border-white/15' : 'bg-[#08172B] px-2 py-1'
            }`}
          >
            <img
              src="/vsp/logo-white.svg"
              alt="Vake Swimming Pool emblem"
              className="h-7 sm:h-8 w-auto block"
            />
          </span>
          <span className="font-editorial text-lg xl:text-[19px] font-bold tracking-tight whitespace-nowrap shrink-0 hidden sm:inline lg:hidden xl:inline">
            {t(UI_COPY.brandName, lang)}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-[14px] font-medium"
        >
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                aria-current={active ? 'page' : undefined}
                className={`link-sweep relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14B8C4] rounded-sm ${
                  overDarkHero
                    ? active
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white'
                    : active
                    ? 'text-[#08172B] font-semibold'
                    : 'text-[#475569] hover:text-[#08172B]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[2px] h-[2px] transition-colors ${
                      overDarkHero ? 'bg-[#5EEAD4]' : 'bg-[#0E8F9D]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language & Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className={`hidden sm:flex items-center rounded-md p-0.5 text-xs font-medium transition-colors ${
              overDarkHero
                ? 'bg-white/12 border border-white/15 backdrop-blur-xs'
                : 'bg-[#EEF2F7]'
            }`}
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 rounded-[5px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? overDarkHero
                    ? 'bg-white text-[#08172B] font-semibold'
                    : 'bg-white text-[#08172B] shadow-xs font-semibold'
                  : overDarkHero
                  ? 'text-white/80 hover:text-white'
                  : 'text-[#475569] hover:text-[#08172B]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('ka')}
              aria-pressed={lang === 'ka'}
              className={`px-2.5 py-1.5 rounded-[5px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ka'
                  ? overDarkHero
                    ? 'bg-white text-[#08172B] font-semibold'
                    : 'bg-white text-[#08172B] shadow-xs font-semibold'
                  : overDarkHero
                  ? 'text-white/80 hover:text-white'
                  : 'text-[#475569] hover:text-[#08172B]'
              }`}
            >
              ქარ
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav('/memberships')}
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D828E] ${
              overDarkHero
                ? 'bg-white text-[#061120] hover:bg-[#EEF3F7]'
                : 'bg-[#0B192C] hover:bg-[#0D828E] text-white'
            }`}
          >
            <span>{t(UI_COPY.nav.buyMembership, lang)}</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleLang(lang === 'en' ? 'ka' : 'en')}
            aria-label={lang === 'en' ? 'Switch language to Georgian' : 'Switch language to English'}
            className={`sm:hidden inline-flex items-center justify-center px-2.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              overDarkHero
                ? 'bg-white/15 border border-white/25 text-white'
                : 'border border-[#08172B]/15 text-[#08172B] hover:bg-[#EAF2F8]'
            }`}
          >
            {lang === 'en' ? 'ქარ' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
              overDarkHero
                ? 'text-white hover:bg-white/12'
                : 'text-[#08172B] hover:bg-[#EAF2F8]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#08172B]/10 bg-white px-4 py-5 space-y-4 max-h-[calc(100dvh-4rem)] overflow-y-auto animate-fade-slide-up">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navItems.map((item, idx) => {
              const active = isActive(item);
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={`animate-fade-slide-up flex items-center justify-between px-3.5 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                    active
                      ? 'bg-[#08172B] text-white font-semibold'
                      : 'text-[#334155] hover:bg-[#F3F6FA]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#08172B]/10 flex items-center justify-between gap-3">
            <div className="flex items-center bg-[#EEF2F7] rounded-md p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3 py-2 rounded-[5px] cursor-pointer ${
                  lang === 'en' ? 'bg-white text-[#08172B] font-semibold' : 'text-[#475569]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ka')}
                className={`px-3 py-2 rounded-[5px] cursor-pointer ${
                  lang === 'ka' ? 'bg-white text-[#08172B] font-semibold' : 'text-[#475569]'
                }`}
              >
                ქარ
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('/memberships')}
              className="btn-sheen flex-1 py-3 px-4 rounded-md bg-[#0E8F9D] hover:bg-[#0A7480] text-white text-sm font-semibold text-center cursor-pointer"
            >
              {t(UI_COPY.nav.buyMembership, lang)}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
