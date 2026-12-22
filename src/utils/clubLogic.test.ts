import test from 'node:test';
import assert from 'node:assert/strict';
import { MEMBERSHIPS } from '../data/clubData';
import {
  buildOrderConfirmation,
  computePriceBreakdown,
  filterMemberships,
  getStartingMonthlyPrice,
  getVariantForPackage,
  validateCheckoutForm,
  validateContactForm,
} from './clubLogic';

test('getVariantForPackage resolves requested duration and falls back cleanly', () => {
  const unlimited = MEMBERSHIPS.find((m) => m.id === 'unlimited-club')!;
  const yearly = getVariantForPackage(unlimited, '1y');
  assert.equal(yearly.months, 12);
  assert.equal(yearly.priceGel, 7490);

  const fallback = getVariantForPackage(unlimited, undefined);
  assert.equal(fallback.duration, '1m');
});

test('computePriceBreakdown calculates multi-month savings accurately', () => {
  const unlimited = MEMBERSHIPS.find((m) => m.id === 'unlimited-club')!;
  const yearly = getVariantForPackage(unlimited, '1y');
  const breakdown = computePriceBreakdown(unlimited, yearly);

  assert.equal(breakdown.baseTotalGel, 780 * 12);
  assert.equal(breakdown.finalTotalGel, 7490);
  assert.equal(breakdown.discountGel, 780 * 12 - 7490);
  assert.equal(breakdown.monthlyEquivalentGel, Math.round(7490 / 12));
});

test('getStartingMonthlyPrice returns lowest monthly rate across variants', () => {
  const unlimited = MEMBERSHIPS.find((m) => m.id === 'unlimited-club')!;
  const lowest = getStartingMonthlyPrice(unlimited);
  assert.equal(lowest, Math.round(7490 / 12));
});

test('filterMemberships filters by category and preserves all on "all"', () => {
  assert.equal(filterMemberships(MEMBERSHIPS, 'all').length, MEMBERSHIPS.length);
  const aquatics = filterMemberships(MEMBERSHIPS, 'aquatics');
  assert.ok(aquatics.length >= 2);
  assert.ok(aquatics.every((m) => m.category === 'aquatics'));
});

test('validateCheckoutForm rejects empty/invalid inputs and accepts valid data', () => {
  const invalid = validateCheckoutForm(
    {
      fullName: 'A',
      phone: '123',
      email: 'not-an-email',
      startDate: '2020-01-01',
      paymentMethod: 'card',
      acceptedTerms: false,
    },
    '2026-12-17'
  );
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.startDate);
  assert.ok(invalid.acceptedTerms);

  const valid = validateCheckoutForm(
    {
      fullName: 'Giorgi Kalandadze',
      phone: '+995 599 12 34 56',
      email: 'giorgi@example.com',
      startDate: '2026-12-20',
      paymentMethod: 'card',
      acceptedTerms: true,
    },
    '2026-12-17'
  );
  assert.deepEqual(valid, {});
});

test('validateContactForm validates required fields and minimum message length', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'bad',
    phone: '12',
    topic: 'General',
    message: 'Hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Tamar Kiknadze',
    email: 'tamar@example.ge',
    phone: '+995 577 10 20 30',
    topic: 'Swimming Academy',
    message: 'Hello, I would like to schedule a trial assessment for my daughter.',
  });
  assert.deepEqual(valid, {});
});

test('buildOrderConfirmation creates complete receipt payload', () => {
  const unlimited = MEMBERSHIPS[0];
  const variant = getVariantForPackage(unlimited, '3m');
  const order = buildOrderConfirmation(
    unlimited,
    variant,
    {
      fullName: 'Luka Beridze',
      phone: '+995 591 00 11 22',
      email: 'luka@example.ge',
      startDate: '2026-12-18',
      paymentMethod: 'digital-wallet',
      acceptedTerms: true,
    },
    9001
  );
  assert.equal(order.orderNumber, 'VSP-2026-9001');
  assert.equal(order.totalGel, variant.priceGel);
  assert.equal(order.customerName, 'Luka Beridze');
});
