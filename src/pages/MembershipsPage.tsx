import React, { useState } from 'react';
import { ArrowRight, Check, Minus, Scale } from 'lucide-react';
import { DurationKey, Language, MembershipCategory } from '../types/club';
import { UI_COPY, t } from '../data/translations';
import { MEMBERSHIPS } from '../data/clubData';
import {
  computePriceBreakdown,
  filterMemberships,
  getVariantForPackage,
} from '../utils/clubLogic';
import { MembershipCompareTable } from '../components/MembershipCompareTable';

interface MembershipsPageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

export const MembershipsPage: React.FC<MembershipsPageProps> = ({
  lang,
  onNavigate,
}) => {
  const [category, setCategory] = useState<MembershipCategory>('all');
  const [selectedDuration, setSelectedDuration] = useState<DurationKey>('1m');
  const [compareIds, setCompareIds] = useState<string[]>([
    'unlimited-club',
    'fixed-daytime',
    'limited-offpeak',
  ]);
  const [showCompareTable, setShowCompareTable] = useState(true);

  const categories: { key: MembershipCategory; label: { en: string; ka: string } }[] = [
    { key: 'all', label: { en: 'All', ka: 'ყველა' } },
    { key: 'full-club', label: { en: 'Full Club', ka: 'სრული წვდომა' } },
    { key: 'aquatics', label: { en: 'Aquatics', ka: 'ცურვა' } },
    { key: 'fitness', label: { en: 'Fitness', ka: 'ფიტნესი' } },
    { key: 'wellness', label: { en: 'Day & Spa', ka: 'ვიზიტი და სპა' } },
  ];

  const durationTabs: { key: DurationKey; label: { en: string; ka: string } }[] = [
    { key: '1m', label: { en: '1 Month', ka: '1 თვე' } },
    { key: '3m', label: { en: '3 Months', ka: '3 თვე' } },
    { key: '1y', label: { en: '1 Year', ka: '1 წელი' } },
  ];
  const durationIdx = durationTabs.findIndex((d) => d.key === selectedDuration);

  const filtered = filterMemberships(MEMBERSHIPS, category);
  const comparedPackages = MEMBERSHIPS.filter((m) => compareIds.includes(m.id));

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const singleRates =
    lang === 'en'
      ? [
          { label: 'Single day pass', price: '120 ₾' },
          { label: 'Club member guest', price: '70 ₾' },
          { label: 'Youth (8–18 yrs)', price: '60 ₾' },
          { label: 'Kids’ Pool lessons', price: 'from 240 ₾' },
          { label: 'Massage rituals', price: 'from 75 ₾' },
        ]
      : [
          { label: 'ერთჯერადი ვიზიტი', price: '120 ₾' },
          { label: 'წევრის სტუმარი', price: '70 ₾' },
          { label: '8–18 წელი', price: '60 ₾' },
          { label: 'საჭყუმპალაო', price: '240 ₾-დან' },
          { label: 'მასაჟი', price: '75 ₾-დან' },
        ];

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Minimal Header */}
      <section className="bg-white border-b border-[#0B192C]/10 pt-12 sm:pt-16 pb-10 sm:pb-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B192C] leading-[1.06]">
                {t(UI_COPY.sections.membershipsTitle, lang)}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#64748B] max-w-xl">
                {t(UI_COPY.sections.membershipsLead, lang)}
              </p>
            </div>

            {/* Clean Duration Toggle */}
            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <div
                role="group"
                aria-label="Billing duration"
                className="relative grid grid-cols-3 p-1 bg-[#EEF3F7] rounded-lg w-full sm:w-[320px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-1 w-[calc(33.333%-2.6px)] rounded-md bg-white shadow-xs transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `translateX(${durationIdx * 100}%)` }}
                />
                {durationTabs.map((tab) => {
                  const active = selectedDuration === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSelectedDuration(tab.key)}
                      aria-pressed={active}
                      className={`relative z-10 py-2 px-2 text-xs font-semibold transition-colors text-center cursor-pointer whitespace-nowrap ${
                        active ? 'text-[#0B192C]' : 'text-[#64748B] hover:text-[#0B192C]'
                      }`}
                    >
                      {t(tab.label, lang)}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-[#0D828E] font-medium">
                {lang === 'en' ? 'Save up to 20% on 1-year plans' : 'დაზოგეთ 20%-მდე წლიურ პაკეტზე'}
              </span>
            </div>
          </div>

          {/* Shared Inclusions Line */}
          <div className="mt-8 pt-6 border-t border-[#0B192C]/8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#0B192C]">
              {lang === 'en' ? 'Included in club plans:' : 'კლუბის პაკეტებში შედის:'}
            </span>
            {[
              t(UI_COPY.common.poolIncluded, lang),
              t(UI_COPY.common.gymIncluded, lang),
              t(UI_COPY.common.saunaIncluded, lang),
              lang === 'en' ? '2 towels / visit' : '2 პირსახოცი',
              t(UI_COPY.common.medical, lang),
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#0D828E]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Bar & Plans */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0B192C]/10">
          <div
            role="tablist"
            aria-label="Membership categories"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {categories.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.key)}
                  className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#0B192C] font-semibold' : 'text-[#64748B] hover:text-[#0B192C]'
                  }`}
                >
                  {t(cat.label, lang)}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0B192C]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowCompareTable((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0B192C] hover:text-[#0D828E] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Scale className="w-4 h-4 text-[#0D828E]" aria-hidden="true" />
            <span>
              {showCompareTable
                ? t(UI_COPY.sections.hideComparison, lang)
                : `${t(UI_COPY.sections.comparePackages, lang)} (${compareIds.length})`}
            </span>
          </button>
        </div>

        {/* Scannable Clean Cards Grid (details immediately visible above fold) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((pkg) => {
            const variant = getVariantForPackage(pkg, selectedDuration);
            const breakdown = computePriceBreakdown(pkg, variant);
            const isCompared = compareIds.includes(pkg.id);

            return (
              <article
                key={pkg.id}
                className="bg-white border border-[#0B192C]/10 hover:border-[#0B192C]/30 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-editorial text-2xl font-bold text-[#0B192C] leading-snug">
                      {t(pkg.name, lang)}
                    </h2>
                    <button
                      type="button"
                      onClick={() => toggleCompare(pkg.id)}
                      aria-pressed={isCompared}
                      className={`inline-flex items-center gap-1 text-[11px] font-medium pt-1 shrink-0 cursor-pointer transition-colors ${
                        isCompared
                          ? 'text-[#0D828E]'
                          : 'text-[#94A3B8] hover:text-[#0B192C]'
                      }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 ${isCompared ? 'opacity-100' : 'opacity-35'}`}
                        aria-hidden="true"
                      />
                      <span>{lang === 'en' ? 'Compare' : 'შედარება'}</span>
                    </button>
                  </div>

                  {/* Clear Price Block */}
                  <div className="mt-5 pb-5 border-b border-[#0B192C]/8">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span
                        key={`${pkg.id}-${selectedDuration}`}
                        className="animate-price-flip font-editorial text-4xl font-bold text-[#0B192C]"
                      >
                        {breakdown.monthlyEquivalentGel} ₾
                      </span>
                      <span className="text-sm text-[#64748B]">
                        {t(UI_COPY.common.perMonth, lang)}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#64748B] tabular-nums">
                      <span>
                        {breakdown.finalTotalGel} ₾ · {t(variant.label, lang)}
                      </span>
                      {breakdown.savingsPercent > 0 && (
                        <span className="text-[#0D828E] font-medium">
                          ({lang === 'en' ? `Save ${breakdown.savingsPercent}%` : `-${breakdown.savingsPercent}%`})
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 4 Key Decision Rows */}
                  <dl className="mt-5 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#64748B]">{t(UI_COPY.common.visits, lang)}</dt>
                      <dd className="font-medium text-[#0B192C] text-right">
                        {t(variant.visitsLabel, lang)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#64748B]">{t(UI_COPY.common.hours, lang)}</dt>
                      <dd className="font-medium text-[#0B192C] tabular-nums text-right">
                        {t(variant.accessHours, lang)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#64748B]">{t(UI_COPY.common.maxStay, lang)}</dt>
                      <dd className="font-medium text-[#334155] text-right">
                        {t(variant.maxVisitDuration, lang)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#64748B]">{t(UI_COPY.common.freeze, lang)}</dt>
                      <dd className="font-medium text-[#334155] tabular-nums text-right">
                        {pkg.freezeDays > 0
                          ? `${pkg.freezeDays} ${t(UI_COPY.common.days, lang)}`
                          : '—'}
                      </dd>
                    </div>
                  </dl>

                  {/* Compact Zone Access Check */}
                  <div className="mt-5 pt-4 border-t border-[#0B192C]/8 grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs">
                    {[
                      { label: lang === 'en' ? 'Pool' : 'აუზი', ok: pkg.includesPool },
                      { label: lang === 'en' ? 'Gym' : 'დარბაზი', ok: pkg.includesGym },
                      { label: lang === 'en' ? 'Saunas' : 'საუნები', ok: pkg.includesSauna },
                      { label: t(UI_COPY.common.groupIncluded, lang), ok: pkg.includesGroupClasses },
                    ].map((z) => (
                      <span
                        key={z.label}
                        className={`inline-flex items-center gap-1.5 ${
                          z.ok ? 'text-[#0B192C]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {z.ok ? (
                          <Check className="w-3.5 h-3.5 text-[#0D828E] shrink-0" aria-hidden="true" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span className="truncate">{z.label}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate(`/memberships/${pkg.id}?duration=${variant.duration}`)
                  }
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#0B192C] hover:bg-[#0D828E] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>{t(UI_COPY.common.selectPackage, lang)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Side-by-Side Comparison Matrix */}
        {showCompareTable && comparedPackages.length > 0 && (
          <div className="mt-14 sm:mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B192C]">
                {lang === 'en' ? 'Side-by-side comparison' : 'პაკეტების შედარება'}
              </h2>
              <span className="text-xs text-[#64748B]">
                {lang === 'en'
                  ? 'Select up to 3 plans above to compare.'
                  : 'აირჩიეთ მაქსიმუმ 3 პაკეტი შესადარებლად.'}
              </span>
            </div>
            <MembershipCompareTable
              packages={comparedPackages}
              lang={lang}
              selectedDuration={selectedDuration}
              onSelectPackage={(id) =>
                onNavigate(`/memberships/${id}?duration=${selectedDuration}`)
              }
            />
          </div>
        )}

        {/* Quiet Single-Visit & Family Quick Reference */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-[#0B192C]/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-editorial text-lg font-semibold text-[#0B192C]">
                {lang === 'en' ? 'Drop-in & family rates' : 'ერთჯერადი და საოჯახო ტარიფები'}
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                {lang === 'en' ? 'No commitment required · Pay at reception' : 'აბონემენტის გარეშე · გადახდა ადგილზე'}
              </p>
            </div>
            <dl className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              {singleRates.map((rate) => (
                <div key={rate.label} className="flex items-baseline gap-2">
                  <dt className="text-[#64748B] text-xs">{rate.label}</dt>
                  <dd className="font-semibold text-[#0B192C] tabular-nums">{rate.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
};
