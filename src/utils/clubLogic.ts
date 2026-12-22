import {
  CheckoutFormInput,
  ContactFormInput,
  DurationKey,
  MembershipCategory,
  MembershipPackage,
  MembershipVariant,
  OrderConfirmation,
  ServiceScheduleItem,
} from '../types/club';

export interface PriceBreakdown {
  baseTotalGel: number;
  discountGel: number;
  finalTotalGel: number;
  monthlyEquivalentGel: number;
  savingsPercent: number;
}

export function getVariantForPackage(
  pkg: MembershipPackage,
  duration?: DurationKey
): MembershipVariant {
  if (duration) {
    const match = pkg.variants.find((v) => v.duration === duration);
    if (match) return match;
  }
  return pkg.variants[0];
}

export function getStartingMonthlyPrice(pkg: MembershipPackage): number {
  const monthlyPrices = pkg.variants.map((v) => Math.round(v.priceGel / v.months));
  return Math.min(...monthlyPrices);
}

export function computePriceBreakdown(
  pkg: MembershipPackage,
  variant: MembershipVariant
): PriceBreakdown {
  const firstVariant = pkg.variants[0];
  const baseMonthlyRate = firstVariant.priceGel / firstVariant.months;
  const undiscountedTotal = Math.round(baseMonthlyRate * variant.months);
  const finalTotalGel = variant.priceGel;
  const discountGel = Math.max(0, undiscountedTotal - finalTotalGel);
  const monthlyEquivalentGel = Math.round(finalTotalGel / variant.months);

  return {
    baseTotalGel: undiscountedTotal > finalTotalGel ? undiscountedTotal : finalTotalGel,
    discountGel,
    finalTotalGel,
    monthlyEquivalentGel,
    savingsPercent: variant.savingsPercent,
  };
}

export function filterMemberships(
  packages: MembershipPackage[],
  category: MembershipCategory
): MembershipPackage[] {
  if (category === 'all') return packages;
  return packages.filter((pkg) => pkg.category === category);
}

export function filterScheduleByDay(
  schedule: ServiceScheduleItem[],
  query: string
): ServiceScheduleItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized || normalized === 'all') return schedule;
  return schedule.filter(
    (item) =>
      item.day.en.toLowerCase().includes(normalized) ||
      item.day.ka.toLowerCase().includes(normalized) ||
      item.activity.en.toLowerCase().includes(normalized)
  );
}

export interface ValidationErrors {
  [field: string]: string;
}

export function validateCheckoutForm(
  input: CheckoutFormInput,
  todayIso: string
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.startDate) {
    errors.startDate = 'Please select a membership start date.';
  } else if (input.startDate < todayIso) {
    errors.startDate = 'Start date cannot be in the past.';
  }

  if (!input.acceptedTerms) {
    errors.acceptedTerms = 'Please accept the club rules and membership terms.';
  }

  return errors;
}

export function validateContactForm(input: ContactFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = input.phone.replace(/\D/g, '');
  if (input.phone.trim() && digits.length < 7) {
    errors.phone = 'Please enter a valid phone number or leave blank.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return errors;
}

export function buildOrderConfirmation(
  pkg: MembershipPackage,
  variant: MembershipVariant,
  form: CheckoutFormInput,
  seedNumber = 4812
): OrderConfirmation {
  const breakdown = computePriceBreakdown(pkg, variant);
  return {
    orderNumber: `VSP-2026-${seedNumber}`,
    membershipId: pkg.id,
    membershipName: pkg.name,
    durationLabel: variant.label,
    startDate: form.startDate,
    totalGel: breakdown.finalTotalGel,
    discountGel: breakdown.discountGel,
    customerName: form.fullName.trim(),
    customerEmail: form.email.trim(),
    customerPhone: form.phone.trim(),
    paymentMethod: form.paymentMethod,
    createdAt: new Date().toISOString(),
  };
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
