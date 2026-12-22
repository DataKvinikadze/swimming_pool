import React from 'react';
import { Check, Minus } from 'lucide-react';
import { DurationKey, Language, MembershipPackage } from '../types/club';
import { UI_COPY, t } from '../data/translations';
import {
  computePriceBreakdown,
  getVariantForPackage,
} from '../utils/clubLogic';

interface MembershipCompareTableProps {
  packages: MembershipPackage[];
  lang: Language;
  selectedDuration?: DurationKey;
  onSelectPackage: (id: string) => void;
}

export const MembershipCompareTable: React.FC<MembershipCompareTableProps> = ({
  packages,
  lang,
  selectedDuration,
  onSelectPackage,
}) => {
  if (packages.length === 0) return null;

  const getActive = (pkg: MembershipPackage) => {
    const variant = getVariantForPackage(pkg, selectedDuration);
    const breakdown = computePriceBreakdown(pkg, variant);
    return { variant, breakdown };
  };

  return (
    <div className="space-y-4">
      {/* Mobile-first stacked plan summary cards (zero horizontal scroll) */}
      <div className="md:hidden divide-y divide-[#0B192C]/10 border-y border-[#0B192C]/10 bg-white">
        {packages.map((pkg) => {
          const { variant, breakdown } = getActive(pkg);
          return (
            <article key={pkg.id} className="py-5 px-4 space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-editorial text-lg font-semibold text-[#0B192C]">
                    {t(pkg.name, lang)}
                  </h3>
                  <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-lg font-bold text-[#0B192C]">
                      {breakdown.monthlyEquivalentGel} ₾
                    </span>
                    <span className="text-xs text-[#64748B]">
                      {t(UI_COPY.common.perMonth, lang)}
                    </span>
                    {variant.months > 1 && (
                      <span className="text-xs text-[#64748B]">
                        · {breakdown.finalTotalGel} ₾
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className="px-3.5 py-2 rounded-md border border-[#0B192C]/20 hover:border-[#0B192C] text-[#0B192C] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t(UI_COPY.common.selectPackage, lang)}
                </button>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                <div>
                  <dt className="text-[#64748B]">{t(UI_COPY.common.visits, lang)}</dt>
                  <dd className="mt-0.5 font-medium text-[#0B192C]">
                    {t(variant.visitsLabel, lang)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">{t(UI_COPY.common.hours, lang)}</dt>
                  <dd className="mt-0.5 font-medium text-[#0B192C] tabular-nums">
                    {t(variant.accessHours, lang)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">{t(UI_COPY.common.maxStay, lang)}</dt>
                  <dd className="mt-0.5 font-medium text-[#334155]">
                    {t(variant.maxVisitDuration, lang)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">{t(UI_COPY.common.freeze, lang)}</dt>
                  <dd className="mt-0.5 font-medium text-[#334155] tabular-nums">
                    {pkg.freezeDays} {t(UI_COPY.common.days, lang)}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#475569]">
                {[
                  { label: lang === 'en' ? 'Pool' : 'აუზი', ok: pkg.includesPool },
                  { label: lang === 'en' ? 'Gym' : 'დარბაზი', ok: pkg.includesGym },
                  { label: lang === 'en' ? 'Sauna & Jacuzzi' : 'საუნა', ok: pkg.includesSauna },
                  { label: t(UI_COPY.common.groupIncluded, lang), ok: pkg.includesGroupClasses },
                ].map((zone, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 ${
                      zone.ok ? 'text-[#0B192C]' : 'text-[#94A3B8] line-through'
                    }`}
                  >
                    {zone.ok ? (
                      <Check className="w-3 h-3 text-[#0D828E]" aria-hidden="true" />
                    ) : (
                      <Minus className="w-3 h-3" aria-hidden="true" />
                    )}
                    {zone.label}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Tablet / Desktop hairline comparison matrix */}
      <div className="hidden md:block bg-white border-y border-[#0B192C]/12 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#0B192C]/12">
                <th className="py-5 pr-4 pl-2 text-xs font-medium text-[#64748B] w-44 lg:w-52">
                  {lang === 'en' ? 'Plan details' : 'პაკეტის დეტალები'}
                </th>
                {packages.map((pkg) => {
                  const { variant, breakdown } = getActive(pkg);
                  return (
                    <th key={pkg.id} className="py-5 px-4 lg:px-5 align-top font-normal">
                      <div className="font-editorial text-lg lg:text-xl font-semibold text-[#0B192C]">
                        {t(pkg.name, lang)}
                      </div>
                      <div className="mt-1 flex items-baseline gap-1 tabular-nums">
                        <span className="text-lg font-bold text-[#0B192C]">
                          {breakdown.monthlyEquivalentGel} ₾
                        </span>
                        <span className="text-xs text-[#64748B]">
                          {t(UI_COPY.common.perMonth, lang)}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#64748B] tabular-nums">
                        {variant.months > 1
                          ? `${breakdown.finalTotalGel} ₾ / ${t(variant.label, lang)}`
                          : t(variant.label, lang)}
                        {breakdown.savingsPercent > 0 && (
                          <span className="text-[#0D828E] font-medium ml-1.5">
                            -{breakdown.savingsPercent}%
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B192C]/8 text-sm">
              <tr>
                <td className="py-3.5 pr-4 pl-2 text-[#64748B]">
                  {t(UI_COPY.common.visits, lang)}
                </td>
                {packages.map((pkg) => (
                  <td key={pkg.id} className="py-3.5 px-4 lg:px-5 text-[#0B192C] font-medium">
                    {t(getActive(pkg).variant.visitsLabel, lang)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 pl-2 text-[#64748B]">
                  {t(UI_COPY.common.hours, lang)}
                </td>
                {packages.map((pkg) => (
                  <td key={pkg.id} className="py-3.5 px-4 lg:px-5 text-[#0B192C] tabular-nums">
                    {t(getActive(pkg).variant.accessHours, lang)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 pl-2 text-[#64748B]">
                  {t(UI_COPY.common.maxStay, lang)}
                </td>
                {packages.map((pkg) => (
                  <td key={pkg.id} className="py-3.5 px-4 lg:px-5 text-[#334155]">
                    {t(getActive(pkg).variant.maxVisitDuration, lang)}
                  </td>
                ))}
              </tr>
              {[
                { label: UI_COPY.common.poolIncluded, key: 'includesPool' as const },
                { label: UI_COPY.common.gymIncluded, key: 'includesGym' as const },
                { label: UI_COPY.common.saunaIncluded, key: 'includesSauna' as const },
                { label: UI_COPY.common.groupIncluded, key: 'includesGroupClasses' as const },
              ].map((row) => (
                <tr key={row.key}>
                  <td className="py-3.5 pr-4 pl-2 text-[#64748B]">{t(row.label, lang)}</td>
                  {packages.map((pkg) => {
                    const included = pkg[row.key];
                    return (
                      <td key={pkg.id} className="py-3.5 px-4 lg:px-5">
                        {included ? (
                          <span className="inline-flex items-center gap-1.5 text-[#0B192C]">
                            <Check className="w-4 h-4 text-[#0D828E]" aria-hidden="true" />
                            <span>{t(UI_COPY.common.yes, lang)}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                            <Minus className="w-4 h-4" aria-hidden="true" />
                            <span>{t(UI_COPY.common.no, lang)}</span>
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <td className="py-3.5 pr-4 pl-2 text-[#64748B]">
                  {t(UI_COPY.common.towels, lang)}
                </td>
                {packages.map((pkg) => (
                  <td key={pkg.id} className="py-3.5 px-4 lg:px-5 text-[#0B192C] tabular-nums">
                    {pkg.towelsIncluded} / {lang === 'en' ? 'visit' : 'ვიზიტი'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 pl-2 text-[#64748B]">
                  {t(UI_COPY.common.freeze, lang)}
                </td>
                {packages.map((pkg) => (
                  <td key={pkg.id} className="py-3.5 px-4 lg:px-5 text-[#334155] tabular-nums">
                    {pkg.freezeDays} {t(UI_COPY.common.days, lang)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-4 pr-4 pl-2" />
                {packages.map((pkg) => (
                  <td key={pkg.id} className="py-4 px-4 lg:px-5">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      className="px-4 py-2 rounded-md border border-[#0B192C]/20 hover:bg-[#0B192C] hover:border-[#0B192C] hover:text-white text-[#0B192C] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t(UI_COPY.common.selectPackage, lang)}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
