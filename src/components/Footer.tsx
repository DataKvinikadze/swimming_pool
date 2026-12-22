import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types/club';
import { CLUB_CONTACT, UI_COPY, t } from '../data/translations';
import { IMAGES, SERVICES } from '../data/clubData';

interface FooterProps {
  onNavigate: (path: string) => void;
  lang: Language;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  lang,
  onOpenLegal,
}) => {
  return (
    <footer className="bg-[#061120] text-white pt-16 sm:pt-20 pb-10 border-t border-white/8 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <img
                src={IMAGES.logoWhite}
                alt={t(UI_COPY.brandName, lang)}
                className="h-12 w-auto block opacity-95"
              />
            </button>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-xs">
              {t(UI_COPY.footer.tagline, lang)}
            </p>
            <div className="flex items-center gap-5 text-xs font-medium text-[#CBD5E1]">
              <a
                href={CLUB_CONTACT.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="link-sweep hover:text-white transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a
                href={CLUB_CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="link-sweep hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#64748B]">
              {t(UI_COPY.footer.navigation, lang)}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
              {[
                { path: '/', label: t(UI_COPY.nav.home, lang) },
                { path: '/memberships', label: t(UI_COPY.nav.memberships, lang) },
                { path: '/instructors', label: t(UI_COPY.nav.instructors, lang) },
                { path: '/about', label: t(UI_COPY.nav.about, lang) },
                { path: '/news', label: t(UI_COPY.nav.news, lang) },
                { path: '/contact', label: t(UI_COPY.nav.contact, lang) },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={`#${link.path}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="link-sweep hover:text-[#5EEAD4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#64748B]">
              {t(UI_COPY.footer.servicesHeading, lang)}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="link-sweep hover:text-[#5EEAD4] transition-colors"
                  >
                    {t(service.title, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm text-[#E2E8F0]">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#64748B]">
              {t(UI_COPY.footer.visitHeading, lang)}
            </h3>
            <p className="leading-relaxed">{t(UI_COPY.footer.address, lang)}</p>
            <p>
              <a
                href={`tel:${CLUB_CONTACT.phone}`}
                className="font-editorial text-2xl font-bold tabular-nums text-white hover:text-[#5EEAD4] transition-colors"
              >
                {CLUB_CONTACT.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${CLUB_CONTACT.email}`}
                className="link-sweep text-[#CBD5E1] hover:text-white transition-colors"
              >
                {CLUB_CONTACT.email}
              </a>
            </p>
            <div className="pt-2 space-y-1 text-xs text-[#94A3B8] tabular-nums">
              <p>{t(UI_COPY.footer.hoursWeekdays, lang)}</p>
              <p>{t(UI_COPY.footer.hoursWeekends, lang)}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>{t(UI_COPY.footer.copyright, lang)}</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t(UI_COPY.footer.privacy, lang)}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t(UI_COPY.footer.terms, lang)}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
