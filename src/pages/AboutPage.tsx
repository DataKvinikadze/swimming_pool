import React, { useState } from 'react';
import { ArrowRight, Droplets, MoveHorizontal, ShieldCheck, Users } from 'lucide-react';
import { Language } from '../types/club';
import { UI_COPY, t } from '../data/translations';
import { IMAGES } from '../data/clubData';
import { MediaImage } from '../components/MediaImage';

interface AboutPageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  const [sliderPos, setSliderPos] = useState<number>(52);

  const pillars = [
    {
      icon: Droplets,
      title: { en: 'Euro 7 Water & Air Purity', ka: '„ევრო 7“ წყლის სტანდარტი' },
      body: {
        en: 'Our 50m Olympic pool (7.2m deep) and dedicated Kids’ Pool are purified with UV light and quartz sand to Euro 7 standard with minimal chlorine.',
        ka: '50-მეტრიანი (7.2მ სიღრმის) ოლიმპიური აუზი და საჭყუმპალაო იწმინდება UV სხივებითა და კვარცის ქვიშით ქლორის მინიმალური გამოყენებით.',
      },
    },
    {
      icon: Users,
      title: { en: '60 Years With Water (1965–2026)', ka: '60 წელი წყალთან ერთად' },
      body: {
        en: 'Built in 1965 in Vake, hosting national aquatics championships and the unforgettable 1999 dolphin show — now rebuilt as an Olympic-standard club.',
        ka: '1965 წელს აშენებულმა აუზმა უმასპინძლა არაერთ ჩემპიონატსა და 1999 წლის დელფინების შოუს, სრული რეკონსტრუქციის შემდეგ კი ოლიმპიურ კომპლექსად იქცა.',
      },
    },
    {
      icon: ShieldCheck,
      title: { en: 'Medical & Coaching Rigor', ka: 'სამედიცინო და სპორტული სტანდარტი' },
      body: {
        en: 'Every membership includes medical clearance, pediatricians for children aged 2+, 2 fresh towels per visit, and coaching by former Olympians.',
        ka: 'აბონემენტში შედის ექიმის ცნობა, პედიატრის შემოწმება 2 წლიდან ბავშვებისთვის, 2 პირსახოცი ყოველ ვიზიტზე და ოლიმპიელი მწვრთნელები.',
      },
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="relative bg-[#061120] text-white py-14 sm:py-20 lg:py-22 overflow-hidden">
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="animate-fade-slide-up text-xs font-medium text-[#94A3B8]">
              {lang === 'en' ? 'About · Est. 1965' : 'ჩვენ შესახებ · 1965 წლიდან'}
            </p>
            <h1 className="animate-fade-slide-up font-editorial text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] [text-wrap:balance]">
              {t(UI_COPY.sections.aboutTitle, lang)}
            </h1>
            <p
              style={{ animationDelay: '80ms' }}
              className="animate-fade-slide-up text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-lg"
            >
              {t(UI_COPY.sections.aboutBody, lang)}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-white/15">
              <MediaImage
                src={IMAGES.heroPool}
                alt="Vake Swimming Pool 50m Olympic pool"
                className="w-full h-full object-cover animate-hero-zoom"
                fallbackTitle="Vake Swimming Pool"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 1965 vs Today Heritage Comparison */}
      <section className="py-16 lg:py-20 bg-[#F7F9FB] border-b border-[#0B1B32]/8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0E8F9D] mb-2">
                {lang === 'en' ? '1965 vs Today' : '1965 და დღეს'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B1B32]">
                {lang === 'en'
                  ? 'Six decades on Chavchavadze Avenue'
                  : 'ექვსი ათწლეული ჭავჭავაძის გამზირზე'}
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              {lang === 'en'
                ? 'Drag the slider to compare the historic 1965 complex with today’s reconstructed Vake Swimming Pool.'
                : 'გადაადგილეთ სლაიდერი 1965 წლის ისტორიული კომპლექსისა და დღევანდელი შენობის შესადარებლად.'}
            </p>
          </div>

          <div className="relative aspect-[16/9] max-h-[540px] w-full rounded-xl overflow-hidden border border-[#0B1B32]/15 bg-[#0B1B32] select-none">
            {/* Base layer: Today */}
            <img
              src={IMAGES.exteriorToday}
              alt="Vake Swimming Pool exterior today"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Top clipped layer: 1965 */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={IMAGES.exterior1965}
                alt="Vake Swimming Pool historic 1965 photograph"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Corner Badges */}
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-md bg-[#0B1B32]/85 text-white text-xs font-bold backdrop-blur-xs pointer-events-none">
              1965
            </div>
            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-md bg-[#0E8F9D]/90 text-white text-xs font-bold backdrop-blur-xs pointer-events-none">
              {lang === 'en' ? 'Today' : 'დღეს'}
            </div>

            {/* Divider Handle Line */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-md pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#0B1B32] shadow-lg flex items-center justify-center border border-[#0B1B32]/15">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Accessible Range Slider Overlay */}
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              aria-label="Compare 1965 historic exterior and modern Vake Swimming Pool"
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#0B1B32]/10 rounded-xl p-7 space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#0E8F9D]" aria-hidden="true" />
                  <h3 className="font-editorial text-2xl font-semibold text-[#0B1B32]">
                    {t(pillar.title, lang)}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(pillar.body, lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden bg-[#EAF2F8]">
            <MediaImage
              src={IMAGES.relaxationTerrace}
              alt="Vake Swimming Pool Veranda & Café Refresh"
              className="w-full h-full object-cover"
              fallbackTitle="Veranda & Café Refresh"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B32]">
              {lang === 'en'
                ? 'Investing in health — from morning lanes to Café Refresh'
                : '„ინვესტირება ჯანმრთელობაში“ — ვარჯიშიდან დასვენებამდე'}
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              {lang === 'en'
                ? 'Start at 07:00 in our 50-metre Olympic pool, challenge yourself on Technogym Artis equipment overlooking the water, unwind in our Finnish and Turkish saunas or hot & cold Jacuzzis, play table tennis in the recreation zone, or meet friends on the summer Veranda with Café Refresh’s calorie-counted menu.'
                : 'დილის 07:00 საათზე ოლიმპიური აუზიდან დაწყებული, Technogym Artis-ის დარბაზით, ფინური და თურქული საუნებით, ჯაკუზებით, მაგიდის ჩოგბურთითა და ვერანდა კაფე „რეფრეშით“ გაგრძელებული — ვაკის საცურაო აუზი აერთიანებს მთელ ოჯახს.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/memberships')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0E8F9D] hover:bg-[#0A7480] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/instructors')}
                className="px-5 py-3 rounded-md border border-[#0B1B32]/20 hover:border-[#0B1B32] text-[#0B1B32] text-sm font-medium transition-colors cursor-pointer"
              >
                {t(UI_COPY.sections.allInstructors, lang)}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
