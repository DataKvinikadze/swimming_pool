import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Phone,
} from 'lucide-react';
import { Language, ServiceSlug } from '../types/club';
import { CLUB_CONTACT, UI_COPY, t } from '../data/translations';
import {
  IMAGES,
  INSTRUCTORS,
  MEMBERSHIPS,
  SERVICES,
} from '../data/clubData';
import { SERVICE_ACTIVITY_GROUPS } from '../data/serviceActivities';
import { filterScheduleByDay, getStartingMonthlyPrice } from '../utils/clubLogic';
import { MediaImage } from '../components/MediaImage';
import { InstructorPortrait } from '../components/InstructorPortrait';
import { Reveal } from '../components/Reveal';

interface ServiceDetailPageProps {
  slug: ServiceSlug;
  lang: Language;
  onNavigate: (path: string) => void;
}

interface SpaceOverviewConfig {
  statement: { en: string; ka: string };
  facts: { value: string; label: { en: string; ka: string } }[];
  backgroundPhoto: { src: string; alt: { en: string; ka: string }; imgClass?: string };
}

const SPACE_OVERVIEW: Record<ServiceSlug, SpaceOverviewConfig> = {
  swimming: {
    statement: {
      en: 'Olympic scale, crystal water, every age.',
      ka: 'ოლიმპიური მასშტაბი, სუფთა წყალი, ყველა ასაკისთვის.',
    },
    facts: [
      { value: '50 m', label: { en: 'Olympic lanes', ka: 'ოლიმპიური აუზი' } },
      { value: '7.2 m', label: { en: 'Deepest in Georgia', ka: 'ყველაზე ღრმა' } },
      { value: 'Euro 7', label: { en: 'UV & quartz purity', ka: 'UV ფილტრაცია' } },
      { value: '2+ yrs', label: { en: 'Dedicated Kids’ Pool', ka: 'საჭყუმპალაო' } },
    ],
    backgroundPhoto: {
      src: IMAGES.heroPool,
      alt: { en: '50m Olympic basin', ka: '50მ ოლიმპიური აუზი' },
    },
  },
  fitness: {
    statement: {
      en: 'Smart machines overlooking the 50m pool.',
      ka: 'ჭკვიანი ტრენაჟორები აუზის პანორამული ხედით.',
    },
    facts: [
      { value: 'Artis', label: { en: 'Technogym line', ka: 'Technogym ხაზი' } },
      { value: '5+', label: { en: 'Group formats', ka: 'ჯგუფური პროგრამა' } },
      { value: '12+12', label: { en: 'Coaching combo', ka: 'პერსონალური პაკეტი' } },
      { value: '07–23', label: { en: 'Weekday hours', ka: 'სამუშაო საათები' } },
    ],
    backgroundPhoto: {
      src: IMAGES.gymFloor,
      alt: { en: 'Strength & cardio floor', ka: 'ძალოვანი და კარდიო ზონა' },
    },
  },
  wellness: {
    statement: {
      en: 'Heat, steam, cold plunge, open air.',
      ka: 'სითბო, ორთქლი, კონტრასტი და ღია ვერანდა.',
    },
    facts: [
      { value: '2', label: { en: 'Finnish & Turkish', ka: 'ფინური და თურქული' } },
      { value: '2', label: { en: 'Hot & cold Jacuzzis', ka: 'ცხელი და ცივი ჯაკუზი' } },
      { value: 'Café', label: { en: 'Refresh veranda', ka: 'ვერანდა „რეფრეში“' } },
      { value: 'All day', label: { en: 'Included in passes', ka: 'შედის აბონემენტში' } },
    ],
    backgroundPhoto: {
      src: IMAGES.relaxationTerrace,
      alt: { en: 'Veranda & Café Refresh', ka: 'ვერანდა და კაფე „რეფრეში“' },
    },
  },
  massage: {
    statement: {
      en: 'Quiet private suites for deep recovery.',
      ka: 'მშვიდი პრივატული კაბინეტები სრული აღდგენისთვის.',
    },
    facts: [
      { value: '12', label: { en: 'Spa rituals', ka: 'სპა პროცედურა' } },
      { value: '30–80′', label: { en: 'Session lengths', ka: 'ხანგრძლივობა' } },
      { value: '85 ₾', label: { en: 'Starting rate', ka: 'საწყისი ფასი' } },
      { value: '*1515', label: { en: 'Direct booking', ka: 'წინასწარი ჩაწერა' } },
    ],
    backgroundPhoto: {
      src: IMAGES.saunaInterior,
      alt: { en: 'Sauna & private spa suites', ka: 'საუნა და სპა სივრცე' },
    },
  },
};

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  lang,
  onNavigate,
}) => {
  const [scheduleFilter, setScheduleFilter] = useState('all');
  const [activeGroupId, setActiveGroupId] = useState<string>('');

  const serviceIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.slug === slug)
  );
  const service = SERVICES[serviceIndex] || SERVICES[0];
  const prevService = SERVICES[(serviceIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(serviceIndex + 1) % SERVICES.length];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  const activityGroups =
    SERVICE_ACTIVITY_GROUPS[service.slug] || SERVICE_ACTIVITY_GROUPS.swimming;
  const activeGroup =
    activityGroups.find((g) => g.id === activeGroupId) || activityGroups[0];

  const overview = SPACE_OVERVIEW[service.slug] || SPACE_OVERVIEW.swimming;
  const leadInstructor =
    INSTRUCTORS.find((i) => i.id === service.leadInstructorId) || INSTRUCTORS[0];
  const relatedMemberships = MEMBERSHIPS.filter((m) =>
    service.relatedMembershipIds.includes(m.id)
  );
  const filteredSchedule = filterScheduleByDay(service.schedule, scheduleFilter);

  useEffect(() => {
    setActiveGroupId(activityGroups[0]?.id || '');
    setScheduleFilter('all');
  }, [service.slug]);

  const handleSelectService = (targetSlug: ServiceSlug) => {
    onNavigate(`/services/${targetSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F3F6F9]">
      {/* 1. MIDNIGHT FULL-BLEED CANVAS — Dramatic Atmospheric Opening */}
      <section
        id="service-hero"
        className="relative min-h-[100svh] flex flex-col justify-between bg-[#061120] text-white overflow-hidden"
      >
        {/* Full-bleed stretching photography */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <MediaImage
            key={service.slug}
            src={service.heroImage}
            alt={t(service.title, lang)}
            className="w-full h-full object-cover object-center animate-hero-zoom"
            fallbackTitle={t(service.title, lang)}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061120]/94 via-[#061120]/42 to-[#061120]/50"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#061120]/74 via-[#061120]/22 to-transparent"
          />
        </div>

        {/* Quiet Top-Right Prev/Next Arrows (No bar below header) */}
        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 flex items-center justify-between gap-4">
          <span className="text-xs font-medium tracking-[0.16em] text-white/75 tabular-nums uppercase">
            {String(serviceIndex + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
            <span className="mx-2.5 text-white/35">·</span>
            {lang === 'en' ? 'Club Spaces' : 'კლუბის სივრცეები'}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectService(prevService.slug)}
              aria-label={`Previous space: ${t(prevService.title, lang)}`}
              className="w-9 h-9 rounded-full border border-white/25 bg-[#061120]/30 hover:bg-white hover:text-[#061120] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectService(nextService.slug)}
              aria-label={`Next space: ${t(nextService.title, lang)}`}
              className="w-9 h-9 rounded-full border border-white/25 bg-[#061120]/30 hover:bg-white hover:text-[#061120] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hero Title & Primary Action */}
        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 flex-1 flex flex-col justify-end">
          <div className="max-w-3xl">
            <h1 className="animate-fade-slide-up font-editorial text-[2.6rem] sm:text-6xl lg:text-[78px] font-bold leading-[1.0] tracking-[-0.03em] text-white [text-wrap:balance]">
              {t(service.title, lang)}
            </h1>
            <p className="animate-fade-slide-up mt-4 sm:mt-5 text-[15px] sm:text-lg lg:text-[19px] text-white/85 leading-relaxed max-w-xl">
              {t(service.subtitle, lang)}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/memberships')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white hover:bg-[#7CF3E5] text-[#061120] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.nav.buyMembership, lang)}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('service-rates')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="link-sweep inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-medium text-white/90 hover:text-[#7CF3E5] transition-colors cursor-pointer py-1"
              >
                <span>{lang === 'en' ? 'Activities & rates' : 'აქტივობები და ტარიფები'}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Integrated Bottom Discipline Switcher inside Hero Glass Edge */}
        <div className="relative z-10 border-t border-white/15 bg-[#061120]/45 backdrop-blur-md">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-2 sm:grid-cols-4 gap-x-4 sm:gap-x-8">
            {SERVICES.map((item, idx) => {
              const active = item.slug === service.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleSelectService(item.slug)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-3.5 sm:py-4 text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? 'text-white'
                      : 'text-white/50 hover:text-white/85'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 h-[2px] transition-opacity duration-300 ${
                      active ? 'bg-[#7CF3E5] opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span className="text-[10px] sm:text-[11px] tabular-nums mr-1.5 opacity-70">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs sm:text-sm font-medium">
                    {t(item.title, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. FULL-BLEED PHOTO BACKGROUND — Minimal Statement & Key Facts Overlay */}
      <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#0B192C] text-white overflow-hidden">
        {/* Single Edge-to-Edge Background Photograph */}
        <div className="absolute inset-0 pointer-events-none">
          <MediaImage
            key={`${service.slug}-overview-bg`}
            src={overview.backgroundPhoto.src}
            alt={t(overview.backgroundPhoto.alt, lang)}
            className={`w-full h-full object-cover animate-facility-swap ${overview.backgroundPhoto.imgClass || 'object-center'}`}
            fallbackTitle={t(service.title, lang)}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#061120]/62 via-[#061120]/28 to-[#0B192C]/92"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#061120]/50 via-transparent to-[#061120]/25"
          />
        </div>

        {/* Minimal Top Statement Row */}
        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 lg:pt-32">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.04] tracking-[-0.025em] max-w-2xl [text-wrap:balance] drop-shadow-[0_2px_18px_rgba(6,17,32,0.45)]">
                {t(overview.statement, lang)}
              </h2>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('service-rates')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="link-sweep inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#7CF3E5] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end transition-colors drop-shadow-[0_1px_10px_rgba(6,17,32,0.65)]"
              >
                <span>{lang === 'en' ? 'View rates' : 'ტარიფები'}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Bottom Hairline 4-Fact Strip */}
        <div className="relative z-10 border-t border-white/20 bg-[#061120]/35 backdrop-blur-sm">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4">
            {overview.facts.map((fact, idx) => (
              <div
                key={fact.value + idx}
                className={`py-6 sm:py-8 ${
                  idx % 2 === 1 ? 'pl-5 sm:pl-7 border-l border-white/15' : 'pr-4'
                } ${
                  idx >= 2
                    ? 'border-t lg:border-t-0 border-white/15 lg:border-l lg:pl-7'
                    : ''
                } ${idx === 0 ? 'lg:pl-0' : ''}`}
              >
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none tracking-[-0.02em]">
                  {fact.value}
                </div>
                <div className="mt-2 text-xs sm:text-[13px] text-white/75">
                  {t(fact.label, lang)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DEEP NAVY (`#0B192C`) — Interactive Activities & Rates Studio */}
      <section
        id="service-rates"
        className="scroll-mt-16 sm:scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-[#0B192C] text-white"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7CF3E5] mb-3">
                  {lang === 'en' ? 'Programs & pricing' : 'პროგრამები და ტარიფები'}
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-white leading-[1.06]">
                  {lang === 'en' ? 'Activities & rates' : 'აქტივობები და ფასები'}
                </h2>
              </div>
              <p className="text-sm text-[#94A3B8] max-w-xs">
                {lang === 'en'
                  ? 'Select a program to compare formats, durations, and transparent GEL pricing.'
                  : 'აირჩიეთ პროგრამა ფორმატებისა და ფასების სანახავად.'}
              </p>
            </div>
          </Reveal>

          {/* Mobile Horizontal Underline Switcher */}
          <div className="lg:hidden mb-6 border-b border-white/15 flex items-center gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {activityGroups.map((group) => {
              const active = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className={`relative pb-3 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-white/50'
                  }`}
                >
                  <span className="text-[11px] tabular-nums text-[#7CF3E5] mr-1.5">
                    {group.num}
                  </span>
                  {t(group.title, lang)}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#7CF3E5]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Desktop Interactive Category List */}
            <nav
              aria-label="Activity categories"
              className="hidden lg:block lg:col-span-5 divide-y divide-white/10 border-y border-white/10"
            >
              {activityGroups.map((group) => {
                const active = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveGroupId(group.id)}
                    className={`group w-full py-6 text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      active
                        ? 'text-white pl-3'
                        : 'text-white/45 hover:text-white/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 text-xs tabular-nums mb-1">
                        <span className={active ? 'text-[#7CF3E5]' : 'text-white/40'}>
                          {group.num}
                        </span>
                        <span className="text-white/45">{t(group.meta, lang)}</span>
                      </div>
                      <div className="font-editorial text-2xl sm:text-[28px] font-bold leading-tight">
                        {t(group.title, lang)}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        active
                          ? 'text-[#7CF3E5] translate-x-0'
                          : 'text-white/25 -translate-x-1 group-hover:translate-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </nav>

            {/* Right Clean Rate Ledger Card */}
            <div className="lg:col-span-7">
              <div
                key={activeGroup.id}
                className="animate-facility-swap rounded-2xl bg-white/[0.045] border border-white/12 p-6 sm:p-9 lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-medium text-[#7CF3E5] tabular-nums">
                    {activeGroup.num} · {t(activeGroup.meta, lang)}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {t(activeGroup.title, lang)}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed max-w-xl">
                  {t(activeGroup.summary, lang)}
                </p>

                <div className="mt-7 divide-y divide-white/10 border-t border-white/12">
                  {activeGroup.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className="py-4 sm:py-5 flex items-baseline justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-[15px] sm:text-base font-semibold text-white">
                          {t(opt.name, lang)}
                        </div>
                        <div className="mt-0.5 text-xs sm:text-sm text-[#94A3B8]">
                          {t(opt.detail, lang)}
                        </div>
                      </div>
                      <div className="text-base sm:text-lg font-bold text-[#7CF3E5] tabular-nums whitespace-nowrap shrink-0">
                        {t(opt.price, lang)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <a
                    href={`tel:${CLUB_CONTACT.phone}`}
                    className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#7CF3E5] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#7CF3E5]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {lang === 'en' ? `Book via ${CLUB_CONTACT.phone}` : `ჩაწერა ${CLUB_CONTACT.phone}`}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/memberships')}
                    className="link-sweep inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#7CF3E5] transition-colors cursor-pointer"
                  >
                    <span>
                      {lang === 'en' ? 'Compare memberships' : 'აბონემენტების შედარება'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CRISP PURE WHITE (`#FFFFFF`) — Open Timeline Schedule + Lead Specialist */}
      <section className="py-16 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Open Timeline Schedule */}
            <div className="lg:col-span-7">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0D828E] mb-2">
                    {lang === 'en' ? 'Timetable' : 'განრიგი'}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B192C]">
                    {lang === 'en' ? 'Weekly schedule' : 'კვირის განრიგი'}
                  </h2>
                </div>

                <div className="flex items-center gap-5 border-b border-[#0B192C]/10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {['all', 'mon', 'tue', 'daily'].map((key) => {
                    const active = scheduleFilter === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setScheduleFilter(key)}
                        className={`relative pb-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                          active
                            ? 'text-[#0B192C]'
                            : 'text-[#64748B] hover:text-[#0B192C]'
                        }`}
                      >
                        {key === 'all'
                          ? lang === 'en'
                            ? 'All'
                            : 'ყველა'
                          : key === 'mon'
                          ? lang === 'en'
                            ? 'M/W/F'
                            : 'ორ/ოთ/პა'
                          : key === 'tue'
                          ? lang === 'en'
                            ? 'T/T'
                            : 'სა/ხუ'
                          : lang === 'en'
                          ? 'Daily'
                          : 'ყოველდღე'}
                        {active && (
                          <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#0B192C]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#0B192C]/12 divide-y divide-[#0B192C]/10">
                {filteredSchedule.length === 0 ? (
                  <div className="py-12 text-center text-sm text-[#64748B]">
                    {lang === 'en'
                      ? 'No sessions match this day filter — choose All to view the full timetable.'
                      : 'ამ დღეებში სესიები არ მოიძებნა.'}
                  </div>
                ) : (
                  filteredSchedule.map((row) => (
                    <div
                      key={row.id}
                      className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-4">
                        <div className="text-sm sm:text-[15px] font-bold text-[#0D828E] tabular-nums">
                          {row.time}
                        </div>
                        <div className="text-xs text-[#64748B] mt-0.5">
                          {t(row.day, lang)}
                        </div>
                      </div>
                      <div className="sm:col-span-5">
                        <div className="font-editorial text-lg sm:text-xl font-bold text-[#0B192C] leading-snug">
                          {t(row.activity, lang)}
                        </div>
                        <div className="text-xs text-[#64748B] mt-0.5">
                          {t(row.zone, lang)}
                        </div>
                      </div>
                      <div className="sm:col-span-3 sm:text-right text-xs font-medium text-[#334155]">
                        {row.instructor}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Lead Specialist Feature */}
            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-[#EAF1F6]">
                <InstructorPortrait
                  instructor={leadInstructor}
                  lang={lang}
                  className="w-full aspect-[4/3]"
                />
                <div className="p-7 sm:p-8">
                  <div className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0D828E]">
                    {lang === 'en' ? 'Lead specialist' : 'წამყვანი სპეციალისტი'}
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#0B192C]">
                    {t(leadInstructor.name, lang)}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">
                    {t(leadInstructor.role, lang)}
                  </p>
                  <p className="mt-4 text-sm text-[#475569] leading-relaxed">
                    {t(leadInstructor.bio, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/instructors')}
                    className="link-sweep mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#0D828E] cursor-pointer"
                  >
                    <span>
                      {lang === 'en' ? 'Meet the full team' : 'ყველა ინსტრუქტორი'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. GLACIER BLUE (`#E8F1F6`) — Recommended Memberships */}
      <section className="py-16 sm:py-24 bg-[#E8F1F6] border-t border-[#0B192C]/8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0D828E] mb-2">
                {lang === 'en' ? 'Access' : 'წვდომა'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B192C]">
                {lang === 'en'
                  ? 'Recommended memberships'
                  : 'რეკომენდებული აბონემენტები'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/memberships')}
              className="link-sweep inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#0D828E] cursor-pointer"
            >
              <span>{t(UI_COPY.sections.viewAllMemberships, lang)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedMemberships.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white border border-[#0B192C]/8 rounded-2xl p-7 flex flex-col justify-between transition-colors hover:border-[#0D828E]/40"
              >
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-[#0B192C]">
                    {t(pkg.name, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {t(pkg.tagline, lang)}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#0B192C]/8 flex items-baseline gap-1.5">
                    <span className="text-xs text-[#64748B]">
                      {t(UI_COPY.common.fromPrice, lang)}
                    </span>
                    <span className="font-editorial text-3xl font-bold text-[#0B192C] tabular-nums">
                      {getStartingMonthlyPrice(pkg)} ₾
                    </span>
                    <span className="text-xs text-[#64748B]">
                      {t(UI_COPY.common.perMonth, lang)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/memberships/${pkg.id}`)}
                  className="mt-6 w-full py-3 px-4 rounded-md bg-[#0B192C] hover:bg-[#0D828E] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t(UI_COPY.common.selectPackage, lang)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VISUAL PHOTO DESTINATION STRIP (`#061120`) — Continue Exploring */}
      <section className="py-16 sm:py-20 bg-[#061120] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
              {lang === 'en' ? 'Continue exploring' : 'სხვა სივრცეები'}
            </h2>
            <span className="text-xs text-white/55 tabular-nums">
              {lang === 'en' ? '3 more club zones' : 'კიდევ 3 სივრცე'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((item) => {
              const idx = SERVICES.findIndex((s) => s.slug === item.slug);
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleSelectService(item.slug)}
                  className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0B192C] text-left cursor-pointer"
                >
                  <MediaImage
                    src={item.heroImage}
                    alt={t(item.title, lang)}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    fallbackTitle={t(item.title, lang)}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061120]/90 via-[#061120]/30 to-transparent"
                  />
                  <div className="relative z-10 h-full p-6 flex flex-col justify-end">
                    <span className="text-[11px] font-medium text-[#7CF3E5] tabular-nums mb-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-editorial text-2xl font-bold text-white">
                        {t(item.title, lang)}
                      </span>
                      <ArrowRight
                        className="w-5 h-5 text-white/80 group-hover:text-[#7CF3E5] group-hover:translate-x-1 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
