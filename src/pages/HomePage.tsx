import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
} from 'lucide-react';
import { DurationKey, Language, ServiceSlug } from '../types/club';
import { CLUB_CONTACT, UI_COPY, t } from '../data/translations';
import {
  INSTRUCTORS,
  MEMBERSHIPS,
  NEWS_ARTICLES,
  SERVICES,
  IMAGES,
} from '../data/clubData';
import {
  computePriceBreakdown,
  getVariantForPackage,
} from '../utils/clubLogic';
import { MediaImage } from '../components/MediaImage';
import { InstructorPortrait } from '../components/InstructorPortrait';
import { MembershipCompareTable } from '../components/MembershipCompareTable';
import { HeritageScrollMorph } from '../components/HeritageScrollMorph';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { LineReveal, ParallaxFrame } from '../components/MotionPrimitives';

interface HomePageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

type ScheduleFilter = 'all' | ServiceSlug;
type DayPart = 'morning' | 'afternoon' | 'evening';

interface RhythmSlot {
  id: string;
  part: DayPart;
  discipline: ServiceSlug;
  time: string;
  days: { en: string; ka: string };
  title: { en: string; ka: string };
  note: { en: string; ka: string };
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  const [showCompare, setShowCompare] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState<DurationKey>('1m');
  const [scheduleFilter, setScheduleFilter] = useState<ScheduleFilter>('all');

  const featuredMemberships = MEMBERSHIPS.filter((m) => m.featured);
  const featuredInstructors = INSTRUCTORS.slice(0, 3);
  const leadNews = NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.slice(1, 3);

  const spaceSections: {
    slug: ServiceSlug;
    num: string;
    textAlign: 'left' | 'right';
    line: { en: string; ka: string };
    highlights: { en: string[]; ka: string[] };
    cta: { en: string; ka: string };
  }[] = [
    {
      slug: 'swimming',
      num: '01',
      textAlign: 'left',
      line: {
        en: 'Heated 50-metre lanes and Georgia’s deepest 7.2-metre diving basin, purified to Euro 7 UV standards with a dedicated kids’ pool from age 2.',
        ka: 'თბილი 50-მეტრიანი ბილიკები და 7.2მ სიღრმის აუზი, გაწმენდილი ევრო 7 UV-სტანდარტით — ცალკე საჭყუმპალაოთი 2 წლიდან.',
      },
      highlights: {
        en: ['50m Olympic basin · 7.2m deep', 'Euro 7 UV & quartz filtration', 'Kids’ Pool & diving certification'],
        ka: ['50მ ოლიმპიური აუზი · 7.2მ', 'ევრო 7 UV და კვარცის ფილტრაცია', 'საჭყუმპალაო და დაივინგი'],
      },
      cta: { en: 'Explore Swimming Pool', ka: 'აუზის ნახვა' },
    },
    {
      slug: 'fitness',
      num: '02',
      textAlign: 'right',
      line: {
        en: 'A sunlit Technogym Artis conditioning hall overlooking the 50m pool, paired with focused group studios and 1-on-1 coaching.',
        ka: 'ბუნებრივი განათებით სავსე Technogym Artis დარბაზი აუზის ხედით, ჯგუფური სტუდიებით და ინდივიდუალური ვარჯიშით.',
      },
      highlights: {
        en: ['Technogym Artis smart machines', 'Boxing, Pilates, Yoga & Body Slim', '12+12 personal coaching combo'],
        ka: ['Technogym Artis ტრენაჟორები', 'კრივი, პილატესი, იოგა, ბოდი სლიმი', '12+12 პერსონალური პაკეტი'],
      },
      cta: { en: 'Explore Fitness & Gym', ka: 'დარბაზის ნახვა' },
    },
    {
      slug: 'wellness',
      num: '03',
      textAlign: 'left',
      line: {
        en: 'Unwind after every session with dry Nordic wood heat, dense Turkish steam, contrast Jacuzzis, and our open-air veranda.',
        ka: 'ვარჯიშის შემდეგი აღდგენა — ფინური მშრალი და თურქული ორთქლის საუნები, კონტრასტული ჯაკუზები და ღია ვერანდა.',
      },
      highlights: {
        en: ['Finnish dry & Turkish steam saunas', 'Hot & cold contrast Jacuzzis', 'Veranda, Café Refresh & table tennis'],
        ka: ['ფინური და თურქული საუნები', 'ცხელი და ცივი ჯაკუზები', 'ვერანდა, კაფე რეფრეში და ჩოგბურთი'],
      },
      cta: { en: 'Explore Recovery Zone', ka: 'საუნის ნახვა' },
    },
    {
      slug: 'massage',
      num: '04',
      textAlign: 'right',
      line: {
        en: 'Quiet private suites offering twelve restorative bodywork rituals—from targeted sports recovery to warm stone and sauna-peeling ceremonies.',
        ka: 'მშვიდი კაბინეტები და აღდგენის 12 პროცედურა — სპორტული მასაჟიდან ცხელი ქვებისა და საუნა-პილინგის რიტუალამდე.',
      },
      highlights: {
        en: ['12 rituals · 30 to 80 minutes', 'Relaxation, Sports & Hot Stone', 'Book anytime via *1515'],
        ka: ['12 რიტუალი · 30–80 წუთი', 'სარელაქსაციო, სპორტული, ქვებით', 'ჩაწერა ნომერზე *1515'],
      },
      cta: { en: 'Explore Massage & Spa', ka: 'მასაჟის ნახვა' },
    },
  ];

  const planShortDesc: Record<string, { en: string; ka: string }> = {
    'unlimited-club': { en: 'Any day, any hour', ka: 'ნებისმიერ დღეს და დროს' },
    'fixed-daytime': { en: 'Weekdays until 18:00', ka: 'ორშ–პარ, 18:00-მდე' },
    'limited-offpeak': { en: '12 midday visits / mo', ka: 'თვეში 12 დღის ვიზიტი' },
    'weekend-sanctuary': { en: 'Saturday & Sunday', ka: 'შაბათი და კვირა' },
  };

  const durationTabs: { key: DurationKey; label: { en: string; ka: string } }[] = [
    { key: '1m', label: { en: '1 Month', ka: '1 თვე' } },
    { key: '3m', label: { en: '3 Months', ka: '3 თვე' } },
    { key: '1y', label: { en: '1 Year', ka: '1 წელი' } },
  ];
  const durationIdx = durationTabs.findIndex((d) => d.key === selectedDuration);

  const heroHeadlineLines =
    lang === 'en' ? ['Swim. Train.', 'Recover.'] : ['ცურვა. ვარჯიში.', 'აღდგენა.'];

  const dropInRates =
    lang === 'en'
      ? [
          { label: 'Single visit', price: '120 ₾' },
          { label: 'Guest', price: '70 ₾' },
          { label: 'Youth (8–18)', price: '60 ₾' },
          { label: 'Kids’ Pool', price: 'from 240 ₾' },
          { label: 'Massage', price: 'from 75 ₾' },
        ]
      : [
          { label: 'ერთჯერადი', price: '120 ₾' },
          { label: 'სტუმარი', price: '70 ₾' },
          { label: '8–18 წელი', price: '60 ₾' },
          { label: 'საჭყუმპალაო', price: '240 ₾-დან' },
          { label: 'მასაჟი', price: '75 ₾-დან' },
        ];

  const memberBenefits = [
    {
      num: '01',
      title: { en: 'Effortless arrival', ka: 'მარტივი ვიზიტი' },
      desc: {
        en: 'Two fresh towels, private lockers, and on-site medical clearance come standard.',
        ka: '2 სუფთა პირსახოცი, კარადები და ექიმის ცნობა ყველა პაკეტში შედის.',
      },
    },
    {
      num: '02',
      title: { en: 'Flexible pauses', ka: 'მოქნილი გაყინვა' },
      desc: {
        en: 'Pause your membership up to 30 days whenever travel or schedules shift.',
        ka: 'შეაჩერეთ აბონემენტი 30 დღემდე მოგზაურობის ან დატვირთული გრაფიკის დროს.',
      },
    },
    {
      num: '03',
      title: { en: 'Built for families & guests', ka: 'ოჯახისა და სტუმრებისთვის' },
      desc: {
        en: 'Dedicated kids’ pool from age 2, parent passes, and reduced guest entry (70 ₾).',
        ka: 'საჭყუმპალაო 2 წლიდან, მშობლის აბონემენტები და სტუმრის ფასდაკლება (70 ₾).',
      },
    },
    {
      num: '04',
      title: { en: 'Year-round consistency', ka: 'სტაბილურობა მთელი წელი' },
      desc: {
        en: 'Open 07:00–23:00 weekdays and 09:00–22:00 weekends with Euro 7 heated water.',
        ka: 'ორშ–პარ 07:00–23:00 და შაბ–კვი 09:00–22:00, ევრო 7 სტანდარტის თბილი წყლით.',
      },
    },
  ];

  const rhythmSlots: RhythmSlot[] = [
    {
      id: 'm1',
      part: 'morning',
      discipline: 'swimming',
      time: '07:00 – 12:00',
      days: { en: 'Mon – Fri', ka: 'ორშ – პარ' },
      title: { en: 'Quiet lap swimming', ka: 'დილის თავისუფალი ცურვა' },
      note: { en: '50m Olympic basin', ka: '50მ ოლიმპიური აუზი' },
    },
    {
      id: 'm2',
      part: 'morning',
      discipline: 'swimming',
      time: '08:30 / 10:00 / 11:30',
      days: { en: 'Mon / Wed / Fri', ka: 'ორშ / ოთხ / პარ' },
      title: { en: 'Aqua Aerobics', ka: 'აკვა აერობიკა' },
      note: { en: 'Irma S. · Nino G.', ka: 'ირმა შ. · ნინო გ.' },
    },
    {
      id: 'm3',
      part: 'morning',
      discipline: 'fitness',
      time: '10:00 / 11:00',
      days: { en: 'Mon – Sat', ka: 'ორშ – შაბ' },
      title: { en: 'Body Slim & Pilates', ka: 'ბოდი სლიმი და პილატესი' },
      note: { en: 'Group studio', ka: 'ჯგუფური სტუდიო' },
    },
    {
      id: 'a1',
      part: 'afternoon',
      discipline: 'swimming',
      time: '13:00 – 17:00',
      days: { en: 'Daily', ka: 'ყოველდღე' },
      title: { en: 'Midday open swim & diving', ka: 'დღის ცურვა და დაივინგი' },
      note: { en: 'Limited pass window', ka: 'ლიმიტირებული დრო' },
    },
    {
      id: 'a2',
      part: 'afternoon',
      discipline: 'fitness',
      time: '12:00 – 17:00',
      days: { en: 'Daily', ka: 'ყოველდღე' },
      title: { en: 'Technogym Artis & 12+12', ka: 'Technogym Artis და 12+12' },
      note: { en: 'Open floor & coaching', ka: 'დარბაზი და მწვრთნელი' },
    },
    {
      id: 'a3',
      part: 'afternoon',
      discipline: 'massage',
      time: '09:00 – 21:30',
      days: { en: 'Daily', ka: 'ყოველდღე' },
      title: { en: 'Private spa & massage', ka: 'სპა და მასაჟის კაბინეტი' },
      note: { en: 'By booking · *1515', ka: 'ჩაწერით · *1515' },
    },
    {
      id: 'e1',
      part: 'evening',
      discipline: 'fitness',
      time: '17:00 / 19:00 / 20:00',
      days: { en: 'Mon – Fri · Sat 14:00', ka: 'ორშ–პარ · შაბ 14:00' },
      title: { en: 'Boxing & evening Pilates', ka: 'კრივი და საღამოს პილატესი' },
      note: { en: 'Tamaz K. · Lekso G.', ka: 'თამაზ ქ. · ლექსო გ.' },
    },
    {
      id: 'e2',
      part: 'evening',
      discipline: 'swimming',
      time: '19:00',
      days: { en: 'Tue / Thu · Sat 11:00', ka: 'სამ/ხუთ · შაბ 11:00' },
      title: { en: 'Evening Aqua & Youth Swim', ka: 'საღამოს აკვა და ბავშვები' },
      note: { en: '50m & Kids’ Pool', ka: '50მ და საბავშვო' },
    },
    {
      id: 'e3',
      part: 'evening',
      discipline: 'wellness',
      time: 'Until 23:00 (Wknd 22:00)',
      days: { en: 'Daily', ka: 'ყოველდღე' },
      title: { en: 'Saunas, Jacuzzis & Veranda', ka: 'საუნები, ჯაკუზი და ვერანდა' },
      note: { en: 'Thermal recovery circuit', ka: 'თერმული აღდგენა' },
    },
  ];

  const scheduleColumns: {
    part: DayPart;
    num: string;
    title: { en: string; ka: string };
    range: string;
  }[] = [
    { part: 'morning', num: '01', title: { en: 'Morning', ka: 'დილა' }, range: '07:00 – 12:00' },
    { part: 'afternoon', num: '02', title: { en: 'Midday', ka: 'შუადღე' }, range: '12:00 – 17:00' },
    { part: 'evening', num: '03', title: { en: 'Evening & Weekend', ka: 'საღამო და შაბ–კვი' }, range: '17:00 – 23:00' },
  ];

  const scheduleFilters: { key: ScheduleFilter; label: { en: string; ka: string } }[] = [
    { key: 'all', label: { en: 'All', ka: 'ყველა' } },
    { key: 'swimming', label: { en: 'Pool', ka: 'აუზი' } },
    { key: 'fitness', label: { en: 'Fitness', ka: 'ფიტნესი' } },
    { key: 'wellness', label: { en: 'Wellness', ka: 'საუნა' } },
    { key: 'massage', label: { en: 'Massage', ka: 'მასაჟი' } },
  ];

  return (
    <div className="bg-[#F7F8FA]">
      {/* 1. Calm Full-Viewport Architectural Hero */}
      <section className="relative bg-[#061120] text-white min-h-[100svh] sm:min-h-[92vh] lg:min-h-[100svh] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <ParallaxFrame speed={0.1} className="absolute -inset-6">
            <MediaImage
              src={IMAGES.heroPool}
              alt="50-meter Olympic swimming pool at Vake Swimming Pool"
              className="w-full h-full object-cover object-center animate-hero-zoom"
              fallbackTitle="Vake Swimming Pool"
            />
          </ParallaxFrame>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#061120]/65 via-[#061120]/30 to-[#061120]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061120]/78 via-[#061120]/30 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-12 sm:pt-36 lg:pt-40 flex-1 flex flex-col justify-center">
          <div className="max-w-3xl">
            <p className="animate-fade-slide-up text-xs sm:text-sm font-medium text-[#CBD5E1] mb-4 sm:mb-5">
              {t(UI_COPY.hero.eyebrow, lang)}
            </p>

            <h1 className="font-editorial text-[2.75rem] sm:text-6xl lg:text-[82px] font-bold leading-[1.0] tracking-[-0.03em] text-white">
              <LineReveal delayMs={60}>{heroHeadlineLines[0]}</LineReveal>
              <LineReveal delayMs={180} className="text-[#CBD5E1]">
                {heroHeadlineLines[1]}
              </LineReveal>
            </h1>

            <p
              style={{ animationDelay: '260ms' }}
              className="animate-fade-slide-up mt-6 text-base sm:text-lg text-[#E2E8F0]/90 leading-relaxed max-w-xl"
            >
              {t(UI_COPY.hero.subheadline, lang)}
            </p>

            <div
              style={{ animationDelay: '340ms' }}
              className="animate-fade-slide-up mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('memberships-section')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white hover:bg-[#EEF3F7] text-[#061120] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('space-swimming')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-white/8 hover:bg-white/15 border border-white/25 text-white text-sm font-medium backdrop-blur-xs transition-colors cursor-pointer"
              >
                {t(UI_COPY.hero.secondaryCta, lang)}
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Key Facts */}
        <div className="relative z-10 border-t border-white/12 bg-[#061120]/70 backdrop-blur-sm">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-10 flex-1">
              <div>
                <div className="font-editorial text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  <AnimatedCounter target={50} suffix=" m" immediate />
                </div>
                <div className="text-[11px] sm:text-xs text-[#94A3B8]">
                  {t(UI_COPY.hero.stats[0].label, lang)}
                </div>
              </div>
              <div>
                <div className="font-editorial text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  07:00 – 23:00
                </div>
                <div className="text-[11px] sm:text-xs text-[#94A3B8]">
                  {t(UI_COPY.hero.stats[1].label, lang)}
                </div>
              </div>
              <div>
                <div className="font-editorial text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  <AnimatedCounter target={7.2} decimals={1} suffix=" m" immediate />
                </div>
                <div className="text-[11px] sm:text-xs text-[#94A3B8]">
                  {t(UI_COPY.hero.stats[2].label, lang)}
                </div>
              </div>
              <div>
                <div className="font-editorial text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  1965
                </div>
                <div className="text-[11px] sm:text-xs text-[#94A3B8]">
                  {t(UI_COPY.hero.stats[3].label, lang)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('space-swimming')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              aria-label="Scroll to Swimming Pool section"
              className="hidden md:flex items-center gap-3 text-xs text-[#94A3B8] hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <span className="relative block w-[1px] h-8 bg-white/20 overflow-hidden">
                <span className="animate-scroll-cue absolute inset-x-0 top-0 h-4 bg-white" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Four Dedicated Full-Bleed Photographic Space Sections */}
      {spaceSections.map((space) => {
        const svc = SERVICES.find((s) => s.slug === space.slug)!;
        const isRight = space.textAlign === 'right';

        return (
          <section
            key={space.slug}
            id={`space-${space.slug}`}
            className="scroll-mt-16 sm:scroll-mt-20 group relative w-full min-h-[82svh] sm:min-h-[88svh] lg:min-h-[92svh] flex items-end lg:items-center overflow-hidden bg-[#061120]"
          >
            {/* Full-Bleed Edge-to-Edge Section Background Photograph */}
            <MediaImage
              src={svc.heroImage}
              alt={t(svc.title, lang)}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              fallbackTitle={t(svc.title, lang)}
            />

            {/* Directional Atmospheric Scrim — Mobile Bottom-Up, Desktop Left/Right */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#061120]/92 via-[#061120]/60 to-[#061120]/15 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className={`hidden lg:block absolute inset-0 pointer-events-none ${
                isRight
                  ? 'bg-gradient-to-l from-[#061120]/88 via-[#061120]/58 to-[#061120]/10'
                  : 'bg-gradient-to-r from-[#061120]/88 via-[#061120]/58 to-[#061120]/10'
              }`}
            />

            {/* Seamless Top & Bottom Atmospheric Dissolves (eliminates hard section seams) */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-40 sm:h-56 lg:h-72 bg-[linear-gradient(to_bottom,#061120_0%,#061120_8%,rgba(6,17,32,0.85)_26%,rgba(6,17,32,0.48)_50%,rgba(6,17,32,0.15)_76%,rgba(6,17,32,0)_100%)] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-40 sm:h-56 lg:h-72 bg-[linear-gradient(to_top,#061120_0%,#061120_8%,rgba(6,17,32,0.85)_26%,rgba(6,17,32,0.48)_50%,rgba(6,17,32,0.15)_76%,rgba(6,17,32,0)_100%)] pointer-events-none"
            />

            {/* Floating Editorial Copy Over Full-Bleed Photography */}
            <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
              <Reveal>
                <div
                  className={`max-w-lg ${isRight ? 'lg:ml-auto' : ''}`}
                >
                  <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#7CF3E5] tabular-nums">
                    <span>{space.num}</span>
                    <span className="h-[1px] w-10 bg-white/35" aria-hidden="true" />
                    <span className="text-white/70">04</span>
                  </div>

                  <h2 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-[58px] font-bold text-white leading-[1.03] drop-shadow-xs">
                    {t(svc.title, lang)}
                  </h2>

                  <p className="mt-5 text-[15px] sm:text-base lg:text-[17px] text-white/88 leading-relaxed max-w-md">
                    {t(space.line, lang)}
                  </p>

                  <ul className="mt-7 pt-6 border-t border-white/25 space-y-2.5 text-sm sm:text-[15px] text-white/92">
                    {space.highlights[lang].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <Check
                          className="w-4 h-4 shrink-0 text-[#7CF3E5]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${svc.slug}`)}
                      className="link-sweep inline-flex items-center gap-2.5 text-sm sm:text-[15px] font-semibold text-white hover:text-[#7CF3E5] transition-colors cursor-pointer"
                    >
                      <span>{t(space.cta, lang)}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* 3. Crystal-Clear Memberships Showcase (Unchanged — Approved) */}
      <section
        id="memberships-section"
        className="scroll-mt-16 sm:scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-white border-b border-[#0B192C]/8"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B192C] leading-[1.06]">
                  {t(UI_COPY.sections.membershipsTitle, lang)}
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#64748B]">
                  {t(UI_COPY.sections.membershipsLead, lang)}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                <div
                  role="group"
                  aria-label="Preview membership duration"
                  className="relative grid grid-cols-3 p-1 bg-[#EEF3F7] rounded-lg w-full sm:w-[330px]"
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
                        className={`relative z-10 py-2 px-2 rounded-md text-xs sm:text-[13px] font-semibold transition-colors text-center cursor-pointer whitespace-nowrap ${
                          active
                            ? 'text-[#0B192C]'
                            : 'text-[#64748B] hover:text-[#0B192C]'
                        }`}
                      >
                        {t(tab.label, lang)}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-medium text-[#0D828E]">
                  {lang === 'en' ? 'Save up to 20% with 1 year' : '20%-მდე დანაზოგი წლიურ პაკეტზე'}
                </span>
              </div>
            </div>

            <div className="mb-10 py-3.5 border-y border-[#0B192C]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#475569]">
              <span className="font-semibold text-[#0B192C]">
                {lang === 'en' ? 'Every plan includes:' : 'ყველა პაკეტში შედის:'}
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
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {featuredMemberships.map((pkg, idx) => {
              const activeVariant = getVariantForPackage(pkg, selectedDuration);
              const breakdown = computePriceBreakdown(pkg, activeVariant);
              const isFlagship = idx === 0;
              return (
                <Reveal key={pkg.id} delayMs={idx * 55} className="h-full">
                  <article
                    className={`rounded-xl p-6 sm:p-7 h-full flex flex-col justify-between border transition-colors duration-200 ${
                      isFlagship
                        ? 'bg-[#F7F8FA] border-[#0B192C]/35'
                        : 'bg-white border-[#0B192C]/10 hover:border-[#0B192C]/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-2xl font-bold text-[#0B192C]">
                            {t(pkg.name, lang)}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {t(planShortDesc[pkg.id], lang)}
                          </p>
                        </div>
                        {activeVariant.savingsPercent > 0 && (
                          <span
                            key={`save-${selectedDuration}`}
                            className="animate-price-flip text-xs font-semibold text-[#0D828E] tabular-nums shrink-0 pt-1"
                          >
                            -{activeVariant.savingsPercent}%
                          </span>
                        )}
                      </div>

                      <div className="mt-6 pb-5 border-b border-[#0B192C]/10">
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
                        <div className="mt-1 text-xs text-[#64748B] tabular-nums min-h-[16px]">
                          {activeVariant.months > 1 ? (
                            <>
                              {breakdown.finalTotalGel} ₾ / {t(activeVariant.label, lang)}
                              {breakdown.discountGel > 0 && (
                                <span className="text-[#0D828E] font-medium ml-1.5">
                                  · {lang === 'en' ? `save ${breakdown.discountGel} ₾` : `-${breakdown.discountGel} ₾`}
                                </span>
                              )}
                            </>
                          ) : (
                            <span>
                              {lang === 'en' ? 'Billed monthly' : 'თვიური გადახდა'}
                            </span>
                          )}
                        </div>
                      </div>

                      <dl className="mt-5 space-y-3 text-sm">
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[#64748B]">{t(UI_COPY.common.visits, lang)}</dt>
                          <dd className="font-medium text-[#0B192C] text-right">
                            {t(activeVariant.visitsLabel, lang)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[#64748B]">{t(UI_COPY.common.hours, lang)}</dt>
                          <dd className="font-medium text-[#0B192C] tabular-nums text-right">
                            {t(activeVariant.accessHours, lang)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[#64748B]">{t(UI_COPY.common.freeze, lang)}</dt>
                          <dd className="font-medium text-[#334155] tabular-nums text-right">
                            {pkg.freezeDays} {t(UI_COPY.common.days, lang)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[#64748B]">{t(UI_COPY.common.groupIncluded, lang)}</dt>
                          <dd
                            className={`inline-flex items-center gap-1 font-medium ${
                              pkg.includesGroupClasses ? 'text-[#0B192C]' : 'text-[#94A3B8]'
                            }`}
                          >
                            {pkg.includesGroupClasses ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#0D828E]" aria-hidden="true" />
                                <span>{t(UI_COPY.common.yes, lang)}</span>
                              </>
                            ) : (
                              <>
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t(UI_COPY.common.no, lang)}</span>
                              </>
                            )}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          `/memberships/${pkg.id}?duration=${activeVariant.duration}`
                        )
                      }
                      className={`mt-7 w-full py-3 px-4 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                        isFlagship
                          ? 'bg-[#0B192C] hover:bg-[#0D828E] text-white'
                          : 'bg-white border border-[#0B192C]/20 hover:bg-[#0B192C] hover:border-[#0B192C] hover:text-white text-[#0B192C]'
                      }`}
                    >
                      {t(UI_COPY.common.selectPackage, lang)}
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-6 border-t border-[#0B192C]/8">
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setShowCompare((prev) => !prev)}
                className="link-sweep text-sm font-semibold text-[#0B192C] hover:text-[#0D828E] transition-colors cursor-pointer"
              >
                {showCompare
                  ? t(UI_COPY.sections.hideComparison, lang)
                  : t(UI_COPY.sections.comparePackages, lang)}
              </button>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <button
                type="button"
                onClick={() => onNavigate('/memberships')}
                className="link-sweep inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0B192C] transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.sections.viewAllMemberships, lang)}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B]">
              {dropInRates.map((rate) => (
                <div key={rate.label} className="inline-flex items-baseline gap-1.5">
                  <dt>{rate.label}</dt>
                  <dd className="font-semibold text-[#0B192C] tabular-nums">{rate.price}</dd>
                </div>
              ))}
            </dl>
          </div>

          {showCompare && (
            <div className="mt-8 animate-fade-slide-up">
              <MembershipCompareTable
                packages={featuredMemberships}
                lang={lang}
                selectedDuration={selectedDuration}
                onSelectPackage={(id) =>
                  onNavigate(`/memberships/${id}?duration=${selectedDuration}`)
                }
              />
            </div>
          )}
        </div>
      </section>

      {/* 4. Become a Member of the Club */}
      <section
        id="become-member"
        className="py-16 sm:py-24 lg:py-28 bg-[#061120] text-white overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-medium text-[#7CF3E5] mb-3">
                {lang === 'en' ? 'Club Membership' : 'კლუბის წევრობა'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-[1.05] [text-wrap:balance]">
                {lang === 'en'
                  ? 'Become a member of the club'
                  : 'გახდი კლუბის წევრი'}
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed max-w-lg">
                {lang === 'en'
                  ? 'Membership at Vake Swimming Pool is a quiet daily habit built around great water, honest coaching, and unhurried recovery — welcoming individuals, morning swimmers, and families alike.'
                  : 'ვაკის საცურაო აუზის წევრობა არის მშვიდი ყოველდღიური რიტმი — ხარისხიანი წყალი, გამოცდილი მწვრთნელები და კომფორტული აღდგენა როგორც ინდივიდუალური სტუმრებისთვის, ისე ოჯახებისთვის.'}
              </p>

              <div className="mt-8 divide-y divide-white/12 border-y border-white/12">
                {memberBenefits.map((b) => (
                  <div
                    key={b.num}
                    className="py-4 grid grid-cols-12 gap-3 items-start"
                  >
                    <span className="col-span-2 sm:col-span-1 text-xs font-medium text-[#7CF3E5] tabular-nums pt-0.5">
                      {b.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="text-sm sm:text-[15px] font-semibold text-white">
                        {t(b.title, lang)}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                        {t(b.desc, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/memberships')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white hover:bg-[#EEF3F7] text-[#061120] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Join online' : 'გაწევრიანება'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-white/25 hover:border-white/50 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Book a private tour' : 'ტურის დაჯავშნა'}
                </button>
              </div>

              <p className="mt-5 text-xs text-[#94A3B8] tabular-nums">
                {lang === 'en'
                  ? 'Prefer to speak with reception? Call '
                  : 'გაქვთ კითხვა? დაგვიკავშირდით ნომერზე '}
                <a
                  href={`tel:${CLUB_CONTACT.phone}`}
                  className="text-white hover:text-[#7CF3E5] font-medium transition-colors"
                >
                  {CLUB_CONTACT.phone}
                </a>
              </p>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="space-y-4">
                <div className="aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-[#0B192C]">
                  <MediaImage
                    src={IMAGES.relaxationTerrace}
                    alt="Vake Swimming Pool sunlit veranda and member lounge"
                    className="w-full h-full object-cover"
                    fallbackTitle="Club Veranda"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#0B192C]">
                    <MediaImage
                      src={IMAGES.lobby}
                      alt="Vake Swimming Pool club reception and lobby"
                      className="w-full h-full object-cover"
                      fallbackTitle="Reception"
                    />
                  </div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#0B192C]">
                    <MediaImage
                      src={IMAGES.recreationZone}
                      alt="Vake Swimming Pool recreation lounge"
                      className="w-full h-full object-cover"
                      fallbackTitle="Member Lounge"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Redesigned Weekly Schedule — 3-Column Day-Part Rhythm Board */}
      <section
        id="schedule-section"
        className="scroll-mt-16 sm:scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-[#F7F8FA]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B192C] leading-[1.06]">
                  {lang === 'en' ? 'Club rhythm' : 'კვირის განრიგი'}
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] text-[#64748B]">
                  {lang === 'en'
                    ? 'Plan your day across morning lanes, midday sessions, and evening recovery.'
                    : 'დაგეგმეთ დღე დილის ცურვით, შუადღის ვარჯიშით და საღამოს საუნით.'}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter weekly schedule by area"
                className="flex flex-wrap items-center gap-1.5 bg-[#EEF3F7] p-1 rounded-lg self-start md:self-auto"
              >
                {scheduleFilters.map((f) => {
                  const active = scheduleFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setScheduleFilter(f.key)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white text-[#0B192C] shadow-xs'
                          : 'text-[#64748B] hover:text-[#0B192C]'
                      }`}
                    >
                      {t(f.label, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {scheduleColumns.map((col) => {
              const items = rhythmSlots.filter(
                (slot) =>
                  slot.part === col.part &&
                  (scheduleFilter === 'all' || slot.discipline === scheduleFilter)
              );

              return (
                <div
                  key={col.part}
                  className="bg-white border border-[#0B192C]/10 rounded-xl p-6 flex flex-col"
                >
                  <div className="pb-4 mb-4 border-b border-[#0B192C]/10 flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-medium text-[#0D828E] tabular-nums">
                        {col.num}
                      </span>
                      <h3 className="font-editorial text-2xl font-bold text-[#0B192C]">
                        {t(col.title, lang)}
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-[#64748B] tabular-nums whitespace-nowrap">
                      {col.range}
                    </span>
                  </div>

                  {items.length === 0 ? (
                    <div className="py-10 text-center text-xs text-[#94A3B8]">
                      {lang === 'en'
                        ? 'No sessions for this filter.'
                        : 'ამ ფილტრით სესია არ მოიძებნა.'}
                    </div>
                  ) : (
                    <div className="space-y-3 flex-1">
                      {items.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => onNavigate(`/services/${slot.discipline}`)}
                          className="group w-full text-left p-4 rounded-lg bg-[#F7F8FA] hover:bg-[#EEF3F7] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#0D828E] tabular-nums">
                              {slot.time}
                            </span>
                            <span className="text-[#64748B] truncate">
                              {t(slot.days, lang)}
                            </span>
                          </div>
                          <div className="mt-1.5 flex items-center justify-between gap-2">
                            <span className="font-editorial text-base sm:text-lg font-semibold text-[#0B192C] leading-snug">
                              {t(slot.title, lang)}
                            </span>
                            <ArrowUpRight
                              className="w-4 h-4 text-[#0B192C]/40 group-hover:text-[#0B192C] shrink-0 transition-colors"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="mt-1 text-xs text-[#64748B]">
                            {t(slot.note, lang)}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Scroll-Driven Heritage Morph (1965 → Today Mix Animation) */}
      <HeritageScrollMorph
        lang={lang}
        title={t(UI_COPY.sections.aboutTitle, lang)}
        body={t(UI_COPY.sections.aboutBody, lang)}
        readStoryLabel={t(UI_COPY.sections.readStory, lang)}
        onReadStory={() => onNavigate('/about')}
      />

      {/* 7. Quiet Coaches Portrait Gallery (Unchanged) */}
      <section className="py-16 sm:py-24 bg-[#F7F8FA] border-t border-[#0B192C]/8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B192C]">
                  {t(UI_COPY.sections.instructorsTitle, lang)}
                </h2>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  {t(UI_COPY.sections.instructorsLead, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/instructors')}
                className="link-sweep inline-flex items-center gap-1.5 text-sm font-medium text-[#0B192C] hover:text-[#0D828E] transition-colors shrink-0 cursor-pointer"
              >
                <span>{t(UI_COPY.sections.allInstructors, lang)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredInstructors.map((inst, idx) => (
              <Reveal key={inst.id} delayMs={idx * 65}>
                <button
                  type="button"
                  onClick={() => onNavigate('/instructors')}
                  className="group w-full text-left cursor-pointer"
                >
                  <div className="rounded-xl overflow-hidden bg-[#EEF3F7]">
                    <InstructorPortrait
                      instructor={inst}
                      lang={lang}
                      className="w-full aspect-[4/4] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-103"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl font-bold text-[#0B192C] group-hover:text-[#0D828E] transition-colors">
                      {t(inst.name, lang)}
                    </h3>
                    <span className="text-xs text-[#64748B] tabular-nums shrink-0">
                      {inst.experienceYears} {lang === 'en' ? 'yrs' : 'წ.'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    {t(inst.role, lang)}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Minimal Journal Strip (Unchanged) */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#0B192C]/8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-10">
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B192C]">
                {t(UI_COPY.sections.newsTitle, lang)}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/news')}
                className="link-sweep inline-flex items-center gap-1.5 text-sm font-medium text-[#0B192C] hover:text-[#0D828E] transition-colors shrink-0 cursor-pointer"
              >
                <span>{t(UI_COPY.sections.allNews, lang)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <article
              onClick={() => onNavigate(`/news/${leadNews.slug}`)}
              className="lg:col-span-7 group cursor-pointer"
            >
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#EEF3F7]">
                <MediaImage
                  src={leadNews.image || IMAGES.heroPool}
                  alt={t(leadNews.title, lang)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-103"
                  fallbackTitle={t(leadNews.title, lang)}
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
                <span>{t(leadNews.categoryLabel, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{leadNews.date}</span>
              </div>
              <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-bold text-[#0B192C] leading-snug group-hover:text-[#0D828E] transition-colors">
                {t(leadNews.title, lang)}
              </h3>
            </article>

            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#0B192C]/10 border-t lg:border-t-0 lg:border-l border-[#0B192C]/10 lg:pl-10">
              {secondaryNews.map((article) => (
                <article
                  key={article.slug}
                  onClick={() => onNavigate(`/news/${article.slug}`)}
                  className="group py-6 first:lg:pt-0 cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <span>{t(article.categoryLabel, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl font-bold text-[#0B192C] leading-snug group-hover:text-[#0D828E] transition-colors">
                    {t(article.title, lang)}
                  </h3>
                </article>
              ))}

              <div className="pt-6 flex items-center justify-between gap-4">
                <span className="text-sm text-[#475569]">
                  {lang === 'en' ? 'Visit the club for a quiet tour.' : 'დაათვალიერეთ კლუბი ადგილზე.'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="link-sweep text-sm font-semibold text-[#0B192C] hover:text-[#0D828E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'en' ? 'Book a visit' : 'ჩაწერა'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
