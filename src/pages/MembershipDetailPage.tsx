import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import { DurationKey, Language } from '../types/club';
import { UI_COPY, t } from '../data/translations';
import { MEMBERSHIPS } from '../data/clubData';
import {
  computePriceBreakdown,
  getTodayIsoDate,
  getVariantForPackage,
} from '../utils/clubLogic';
import { MediaImage } from '../components/MediaImage';

interface MembershipDetailPageProps {
  membershipId: string;
  initialDuration?: DurationKey;
  lang: Language;
  onNavigate: (path: string) => void;
  onProceedToCheckout: (
    membershipId: string,
    duration: DurationKey,
    startDate: string
  ) => void;
}

export const MembershipDetailPage: React.FC<MembershipDetailPageProps> = ({
  membershipId,
  initialDuration,
  lang,
  onNavigate,
  onProceedToCheckout,
}) => {
  const pkg = MEMBERSHIPS.find((m) => m.id === membershipId) || MEMBERSHIPS[0];
  const resolvedInitial =
    initialDuration && pkg.variants.some((v) => v.duration === initialDuration)
      ? initialDuration
      : pkg.variants[0].duration;
  const [selectedDuration, setSelectedDuration] =
    useState<DurationKey>(resolvedInitial);
  const todayIso = getTodayIsoDate();
  const [startDate, setStartDate] = useState<string>(todayIso);

  const activeVariant = getVariantForPackage(pkg, selectedDuration);
  const breakdown = computePriceBreakdown(pkg, activeVariant);

  return (
    <div className="bg-[#F7F9FB] min-h-screen py-10 lg:py-14">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/memberships')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B1B32] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>
            {lang === 'en' ? 'Back to membership catalogue' : 'აბონემენტების კატალოგში დაბრუნება'}
          </span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Photography & Zone Inclusions */}
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
            <div className="aspect-[16/11] rounded-xl overflow-hidden bg-[#0B1B32] border border-[#0B1B32]/10">
              <MediaImage
                src={pkg.image}
                alt={t(pkg.name, lang)}
                className="w-full h-full object-cover"
                fallbackTitle={t(pkg.name, lang)}
              />
            </div>

            <div className="bg-white border border-[#0B1B32]/10 rounded-xl p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#0B1B32] mb-4">
                {lang === 'en' ? 'Included club zones & perks' : 'შემავალი ზონები და პირობები'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                <div className="flex items-center gap-2.5 text-[#334155]">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      pkg.includesPool ? 'text-[#0E8F9D]' : 'text-[#CBD5E1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{t(UI_COPY.common.poolIncluded, lang)}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#334155]">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      pkg.includesGym ? 'text-[#0E8F9D]' : 'text-[#CBD5E1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{t(UI_COPY.common.gymIncluded, lang)}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#334155]">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      pkg.includesSauna ? 'text-[#0E8F9D]' : 'text-[#CBD5E1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{t(UI_COPY.common.saunaIncluded, lang)}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#334155]">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      pkg.includesGroupClasses ? 'text-[#0D828E]' : 'text-[#CBD5E1]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className={pkg.includesGroupClasses ? '' : 'text-[#94A3B8]'}>
                    {t(UI_COPY.common.groupIncluded, lang)}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0D828E]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {pkg.towelsIncluded} {t(UI_COPY.common.towels, lang).toLowerCase()}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0B1B32]/10">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                  {lang === 'en' ? 'Membership Terms' : 'აბონემენტის პირობები'}
                </h3>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {pkg.terms.map((term, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {t(term, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Configurator */}
          <div className="lg:col-span-6 bg-white border border-[#0B1B32]/12 rounded-xl p-6 sm:p-8 space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0E8F9D]">
                {t(pkg.tagline, lang)}
              </p>
              <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B32]">
                {t(pkg.name, lang)}
              </h1>
              <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
                {t(pkg.description, lang)}
              </p>
            </div>

            {/* Duration Variant Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#334155] mb-3">
                {lang === 'en' ? 'Select membership duration' : 'აირჩიეთ ხანგრძლივობა'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {pkg.variants.map((variant) => {
                  const selected = variant.duration === activeVariant.duration;
                  const monthlyEq = Math.round(variant.priceGel / variant.months);
                  return (
                    <button
                      key={variant.duration}
                      type="button"
                      onClick={() => setSelectedDuration(variant.duration)}
                      aria-pressed={selected}
                      className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#0B192C] border-[#0B192C] text-white'
                          : 'bg-[#F7F8FA] border-[#0B192C]/12 text-[#0B192C] hover:border-[#0B192C]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{t(variant.label, lang)}</span>
                        {variant.savingsPercent > 0 && (
                          <span
                            className={`text-[11px] font-semibold tabular-nums ${
                              selected ? 'text-[#7CF3E5]' : 'text-[#0D828E]'
                            }`}
                          >
                            -{variant.savingsPercent}%
                          </span>
                        )}
                      </div>
                      <div
                        className={`mt-1.5 text-base font-bold tabular-nums ${
                          selected ? 'text-white' : 'text-[#0B192C]'
                        }`}
                      >
                        {variant.priceGel} ₾
                      </div>
                      {variant.months > 1 && (
                        <div
                          className={`mt-0.5 text-[11px] tabular-nums ${
                            selected ? 'text-white/70' : 'text-[#64748B]'
                          }`}
                        >
                          {monthlyEq} ₾ {t(UI_COPY.common.perMonth, lang)}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Variant Details & Price Breakdown */}
            <div className="bg-[#F7F9FB] rounded-xl p-5 border border-[#0B1B32]/8 space-y-4">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#0B1B32]/10">
                <div>
                  <span className="text-xs font-medium text-[#64748B] block">
                    {lang === 'en' ? 'Total package price' : 'სრული ღირებულება'}
                  </span>
                  <span
                    data-testid="pdp-price"
                    className="font-editorial text-4xl font-semibold text-[#0B1B32] tabular-nums"
                  >
                    {breakdown.finalTotalGel} ₾
                  </span>
                </div>
                <div className="text-right text-xs text-[#475569] tabular-nums">
                  <div>
                    {breakdown.monthlyEquivalentGel} ₾ {t(UI_COPY.common.perMonth, lang)}
                  </div>
                  {breakdown.discountGel > 0 && (
                    <div className="text-[#0E8F9D] font-semibold mt-0.5">
                      {lang === 'en'
                        ? `You save ${breakdown.discountGel} ₾`
                        : `დანაზოგი ${breakdown.discountGel} ₾`}
                    </div>
                  )}
                </div>
              </div>

              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64748B]">{t(UI_COPY.common.duration, lang)}</dt>
                  <dd className="font-medium text-[#0B1B32]">
                    {t(activeVariant.label, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64748B]">{t(UI_COPY.common.visits, lang)}</dt>
                  <dd className="font-medium text-[#0B1B32]">
                    {t(activeVariant.visitsLabel, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64748B]">{t(UI_COPY.common.hours, lang)}</dt>
                  <dd className="font-medium text-[#0B1B32] tabular-nums">
                    {t(activeVariant.accessHours, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64748B]">{t(UI_COPY.common.maxStay, lang)}</dt>
                  <dd className="font-medium text-[#0B1B32]">
                    {t(activeVariant.maxVisitDuration, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#64748B]">{t(UI_COPY.common.freeze, lang)}</dt>
                  <dd className="font-medium text-[#0B1B32] tabular-nums">
                    {pkg.freezeDays} {t(UI_COPY.common.days, lang)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Starting Date Picker */}
            <div>
              <label
                htmlFor="membership-start-date"
                className="block text-xs font-semibold uppercase tracking-wider text-[#334155] mb-2"
              >
                {lang === 'en' ? 'Preferred start date' : 'დაწყების თარიღი'}
              </label>
              <div className="relative">
                <Calendar
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="membership-start-date"
                  type="date"
                  min={todayIso}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value || todayIso)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm text-[#0B1B32] tabular-nums focus:outline-2 focus:outline-[#0E8F9D]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onProceedToCheckout(pkg.id, activeVariant.duration, startDate)
              }
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-lg bg-[#0E8F9D] hover:bg-[#0A7480] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
            >
              <span>{t(UI_COPY.common.buyNow, lang)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
