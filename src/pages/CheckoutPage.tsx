import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
  Building2,
} from 'lucide-react';
import {
  DurationKey,
  Language,
  OrderConfirmation,
  PaymentMethod,
} from '../types/club';
import { UI_COPY, t } from '../data/translations';
import { MEMBERSHIPS } from '../data/clubData';
import {
  buildOrderConfirmation,
  computePriceBreakdown,
  getTodayIsoDate,
  getVariantForPackage,
  validateCheckoutForm,
  ValidationErrors,
} from '../utils/clubLogic';

interface CheckoutPageProps {
  selectedMembershipId: string;
  selectedDuration: DurationKey;
  selectedStartDate: string;
  lang: Language;
  lastOrder: OrderConfirmation | null;
  onCompleteOrder: (order: OrderConfirmation) => void;
  onClearOrder: () => void;
  onNavigate: (path: string) => void;
  onOpenLegal: (doc: 'terms' | 'privacy') => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  selectedMembershipId,
  selectedDuration,
  selectedStartDate,
  lang,
  lastOrder,
  onCompleteOrder,
  onClearOrder,
  onNavigate,
  onOpenLegal,
}) => {
  const pkg = MEMBERSHIPS.find((m) => m.id === selectedMembershipId) || MEMBERSHIPS[0];
  const [duration, setDuration] = useState<DurationKey>(selectedDuration);
  const variant = getVariantForPackage(pkg, duration);
  const breakdown = computePriceBreakdown(pkg, variant);

  const todayIso = getTodayIsoDate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [startDate, setStartDate] = useState(selectedStartDate || todayIso);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(
      {
        fullName,
        phone,
        email,
        startDate,
        paymentMethod,
        acceptedTerms,
      },
      todayIso
    );

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    const confirmation = buildOrderConfirmation(
      pkg,
      variant,
      {
        fullName,
        phone,
        email,
        startDate,
        paymentMethod,
        acceptedTerms,
      },
      Math.floor(1000 + Math.random() * 8999)
    );
    onCompleteOrder(confirmation);
  };

  if (lastOrder) {
    return (
      <div className="bg-[#F7F9FB] min-h-screen py-14 lg:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-[#0B1B32]/12 rounded-xl p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3 text-[#0E8F9D]">
              <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                {lang === 'en' ? 'Membership Confirmed' : 'აბონემენტი გააქტიურდა'}
              </span>
            </div>

            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B32]">
                {lang === 'en'
                  ? `Welcome to Vake Swimming Pool, ${lastOrder.customerName}`
                  : `კეთილი იყოს თქვენი მობრძანება, ${lastOrder.customerName}`}
              </h1>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {lang === 'en'
                  ? `Confirmation details and your digital club pass have been sent to ${lastOrder.customerEmail}. Present your confirmation code at reception on your first visit.`
                  : `დასტური გაიგზავნა ელფოსტაზე ${lastOrder.customerEmail}.`}
              </p>
            </div>

            <div className="bg-[#F7F9FB] border border-[#0B1B32]/10 rounded-lg p-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 pb-3 border-b border-[#0B1B32]/10">
                <span className="text-[#64748B]">
                  {lang === 'en' ? 'Confirmation number' : 'შეკვეთის ნომერი'}
                </span>
                <span className="font-semibold text-[#0B1B32] tabular-nums">
                  {lastOrder.orderNumber}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">
                  {lang === 'en' ? 'Membership' : 'აბონემენტი'}
                </span>
                <span className="font-semibold text-[#0B1B32]">
                  {t(lastOrder.membershipName, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">
                  {lang === 'en' ? 'Duration' : 'ხანგრძლივობა'}
                </span>
                <span className="font-medium text-[#0B1B32]">
                  {t(lastOrder.durationLabel, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">
                  {lang === 'en' ? 'Start date' : 'დაწყების თარიღი'}
                </span>
                <span className="font-medium text-[#0B1B32] tabular-nums">
                  {lastOrder.startDate}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-3 border-t border-[#0B1B32]/10">
                <span className="font-semibold text-[#0B1B32]">
                  {lang === 'en' ? 'Total' : 'ჯამი'}
                </span>
                <span className="font-editorial text-2xl font-semibold text-[#0E8F9D] tabular-nums">
                  {lastOrder.totalGel} ₾
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClearOrder();
                  onNavigate('/services/swimming');
                }}
                className="px-5 py-3 rounded-md bg-[#0B1B32] hover:bg-[#132A4A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'View pool & class schedules' : 'განრიგის ნახვა'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearOrder();
                  onNavigate('/memberships');
                }}
                className="px-5 py-3 rounded-md border border-[#0B1B32]/20 hover:border-[#0B1B32] text-[#0B1B32] text-sm font-medium transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Purchase another pass' : 'სხვა აბონემენტის ყიდვა'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F9FB] min-h-screen py-10 lg:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate(`/memberships/${pkg.id}`)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B1B32] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>
            {lang === 'en' ? 'Back to membership details' : 'აბონემენტის დეტალებზე დაბრუნება'}
          </span>
        </button>

        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B32] mb-8">
          {lang === 'en' ? 'Membership checkout' : 'აბონემენტის გაფორმება'}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#0B1B32]/12 rounded-xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0B1B32]">
                {lang === 'en' ? 'Member details' : 'წევრის მონაცემები'}
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                {lang === 'en'
                  ? 'Your club access card will be registered under this name.'
                  : 'საკლუბო ბარათი გაიცემა მითითებულ სახელზე.'}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-full-name"
                  className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                >
                  {lang === 'en' ? 'Full name' : 'სახელი და გვარი'}
                </label>
                <input
                  id="checkout-full-name"
                  type="text"
                  required
                  placeholder={lang === 'en' ? 'e.g. Giorgi Kalandadze' : 'მაგ. გიორგი კალანდაძე'}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm text-[#0B1B32] focus:outline-2 focus:outline-[#0E8F9D]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                  >
                    {lang === 'en' ? 'Phone number' : 'ტელეფონის ნომერი'}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    placeholder="+995 599 00 00 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm text-[#0B1B32] tabular-nums focus:outline-2 focus:outline-[#0E8F9D]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                  >
                    {lang === 'en' ? 'Email address' : 'ელფოსტა'}
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm text-[#0B1B32] focus:outline-2 focus:outline-[#0E8F9D]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-start-date"
                  className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                >
                  {lang === 'en' ? 'Membership start date' : 'დაწყების თარიღი'}
                </label>
                <input
                  id="checkout-start-date"
                  type="date"
                  min={todayIso}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm text-[#0B1B32] tabular-nums focus:outline-2 focus:outline-[#0E8F9D]"
                />
                {errors.startDate && (
                  <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                    {errors.startDate}
                  </p>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="pt-4 border-t border-[#0B1B32]/10 space-y-3">
              <h2 className="font-editorial text-2xl font-semibold text-[#0B1B32]">
                {lang === 'en' ? 'Payment method' : 'გადახდის მეთოდი'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: 'card' as PaymentMethod,
                    label: { en: 'Bank Card', ka: 'საბანკო ბარათი' },
                    icon: CreditCard,
                  },
                  {
                    id: 'digital-wallet' as PaymentMethod,
                    label: { en: 'Apple / Google Pay', ka: 'ციფრული საფულე' },
                    icon: Smartphone,
                  },
                  {
                    id: 'club-desk' as PaymentMethod,
                    label: { en: 'Pay at Reception', ka: 'ადგილზე გადახდა' },
                    icon: Building2,
                  },
                ].map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      aria-pressed={active}
                      className={`p-3.5 rounded-lg border text-left flex items-center gap-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EAF2F8] border-[#0E8F9D] text-[#0B1B32] font-semibold'
                          : 'bg-[#F7F9FB] border-[#0B1B32]/12 text-[#475569] hover:border-[#0B1B32]/30'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#0E8F9D] shrink-0" aria-hidden="true" />
                      <span>{t(method.label, lang)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terms Acceptance */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#0E8F9D] rounded cursor-pointer"
                />
                <span className="text-sm text-[#475569] leading-relaxed">
                  {lang === 'en' ? 'I accept the ' : 'ვეთანხმები '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="text-[#0E8F9D] underline hover:text-[#0A7480] cursor-pointer"
                  >
                    {t(UI_COPY.footer.terms, lang)}
                  </button>
                  {lang === 'en'
                    ? ' and confirm the selected start date.'
                    : ' და ვადასტურებ არჩეულ თარიღს.'}
                </span>
              </label>
              {errors.acceptedTerms && (
                <p className="mt-1.5 text-xs text-[#B91C1C]" role="alert">
                  {errors.acceptedTerms}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-lg bg-[#0E8F9D] hover:bg-[#0A7480] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? `Complete Purchase · ${breakdown.finalTotalGel} ₾`
                  : `შეძენის დასრულება · ${breakdown.finalTotalGel} ₾`}
              </span>
            </button>
          </form>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-[#0B1B32]/12 rounded-xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#0B1B32]/10">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0E8F9D]">
                  {lang === 'en' ? 'Selected Package' : 'არჩეული პაკეტი'}
                </div>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#0B1B32]">
                  {t(pkg.name, lang)}
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  {t(variant.visitsLabel, lang)} · {t(variant.accessHours, lang)}
                </p>
              </div>
            </div>

            {/* Quick duration switcher inside summary */}
            <div>
              <span className="block text-xs font-medium text-[#64748B] mb-2">
                {t(UI_COPY.common.duration, lang)}
              </span>
              <div className="flex flex-wrap gap-2">
                {pkg.variants.map((v) => (
                  <button
                    key={v.duration}
                    type="button"
                    onClick={() => setDuration(v.duration)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      v.duration === variant.duration
                        ? 'bg-[#0B1B32] text-white'
                        : 'bg-[#F7F9FB] text-[#475569] hover:text-[#0B1B32]'
                    }`}
                  >
                    {t(v.label, lang)}
                  </button>
                ))}
              </div>
            </div>

            <dl className="space-y-3 text-sm pt-2">
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B]">
                  {lang === 'en' ? 'Start date' : 'დაწყების თარიღი'}
                </dt>
                <dd className="font-medium text-[#0B1B32] tabular-nums">{startDate}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B]">
                  {lang === 'en' ? 'Package rate' : 'სტანდარტული ფასი'}
                </dt>
                <dd className="font-medium text-[#0B1B32] tabular-nums">
                  {breakdown.baseTotalGel} ₾
                </dd>
              </div>
              {breakdown.discountGel > 0 && (
                <div className="flex justify-between gap-4 text-[#0E8F9D]">
                  <dt>
                    {lang === 'en'
                      ? `Multi-month savings (${breakdown.savingsPercent}%)`
                      : `ფასდაკლება (${breakdown.savingsPercent}%)`}
                  </dt>
                  <dd className="font-semibold tabular-nums">-{breakdown.discountGel} ₾</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B]">
                  {lang === 'en' ? 'Club access card & medical check' : 'საკლუბო ბარათი და კონსულტაცია'}
                </dt>
                <dd className="font-medium text-[#0E8F9D]">
                  {lang === 'en' ? 'Included' : 'უფასო'}
                </dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-[#0B1B32]/12 flex items-baseline justify-between">
              <span className="text-base font-semibold text-[#0B1B32]">
                {lang === 'en' ? 'Total due' : 'სულ გადასახდელი'}
              </span>
              <span className="font-editorial text-3xl font-semibold text-[#0B1B32] tabular-nums">
                {breakdown.finalTotalGel} ₾
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
