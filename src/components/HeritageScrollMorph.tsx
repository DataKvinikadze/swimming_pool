import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language } from '../types/club';
import { IMAGES } from '../data/clubData';

interface HeritageScrollMorphProps {
  lang: Language;
  title: string;
  body: string;
  readStoryLabel: string;
  onReadStory: () => void;
}

export const HeritageScrollMorph: React.FC<HeritageScrollMorphProps> = ({
  lang,
  title,
  body,
  readStoryLabel,
  onReadStory,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const measure = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) {
        setProgress(rect.top < window.innerHeight * 0.4 ? 1 : 0);
        return;
      }
      // Map scrolled distance through the sticky section onto [0, 1]
      const raw = -rect.top / totalScrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      setManualOverride(null);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const p = manualOverride !== null ? manualOverride : progress;
  // Smooth ease-in-out curve for the photographic cross-dissolve mix
  const mix = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
  const easedMix = mix * mix * (3 - 2 * mix);

  const displayYear = Math.round(1965 + easedMix * (2026 - 1965));
  const isHistoric = easedMix < 0.35;
  const isMid = easedMix >= 0.35 && easedMix < 0.72;
  const isToday = easedMix >= 0.72;

  const milestones = [
    {
      year: '1965',
      label: { en: 'Founded in Vake', ka: 'დაარსდა ვაკეში' },
      active: isHistoric,
      jump: 0,
    },
    {
      year: '1999',
      label: { en: 'Historic dolphin show', ka: 'დელფინების შოუ' },
      active: isMid,
      jump: 0.55,
    },
    {
      year: '2026',
      label: { en: 'Olympic standard rebuilt', ka: 'ოლიმპიური სტანდარტი' },
      active: isToday,
      jump: 1,
    },
  ];

  const handleMilestoneClick = (jump: number) => {
    setManualOverride(jump);
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const totalScrollable = Math.max(0, rect.height - window.innerHeight);
    window.scrollTo({
      top: docTop + totalScrollable * jump,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={containerRef}
      id="heritage-section"
      data-testid="heritage-scroll-morph"
      data-morph-progress={easedMix.toFixed(2)}
      className="relative bg-white border-t border-[#0B192C]/8 h-[155vh] md:h-[190vh]"
    >
      <div className="sticky top-16 sm:top-[72px] min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-4.5rem)] flex flex-col justify-center py-5 sm:py-6 lg:py-8">
        <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
            <div className="max-w-xl">
              <h2 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold text-[#0B192C] leading-[1.06]">
                {title}
              </h2>
              <p className="mt-2 text-xs sm:text-[15px] text-[#64748B] leading-relaxed">
                {body}
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0">
              <span className="text-xs text-[#64748B] hidden sm:inline">
                {lang === 'en' ? 'Scroll to morph 1965 → Today' : 'გადაახვიეთ 1965 → დღეს'}
              </span>
              <button
                type="button"
                onClick={onReadStory}
                className="link-sweep inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#0D828E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{readStoryLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scroll-Driven Photographic Cross-Dissolve Stage */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[44vh] sm:max-h-[48vh] lg:max-h-[50vh] w-full rounded-xl overflow-hidden bg-[#0B192C] select-none">
            {/* Layer 1: Historic 1965 Photograph */}
            <img
              src={IMAGES.exterior1965}
              alt="Vake Swimming Pool historic 1965 photograph"
              style={{
                opacity: Number((1 - easedMix * 0.85).toFixed(4)),
                transform: `scale(${(1.04 - easedMix * 0.04).toFixed(4)})`,
              }}
              className="absolute inset-0 w-full h-full object-cover will-change-[opacity,transform]"
            />

            {/* Layer 2: Today Photograph Cross-Dissolving Seamlessly Across Full Frame */}
            <img
              src={IMAGES.exteriorToday}
              alt="Vake Swimming Pool exterior today"
              style={{
                opacity: Number(easedMix.toFixed(4)),
                transform: `scale(${(1.06 - easedMix * 0.06).toFixed(4)})`,
              }}
              className="absolute inset-0 w-full h-full object-cover will-change-[opacity,transform]"
            />

            {/* Soft edge atmospheric vignette so year counter always stays crisp */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061120]/75 via-[#061120]/25 to-transparent pointer-events-none"
            />

            {/* Minimal Live Era Counter */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 pointer-events-none">
              <div>
                <div className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-none tabular-nums drop-shadow-xs">
                  {displayYear}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-white/85 font-medium">
                  {isHistoric
                    ? lang === 'en'
                      ? 'Original 1965 complex'
                      : '1965 წლის ისტორიული შენობა'
                    : isMid
                    ? lang === 'en'
                      ? '1965 → 2026 · Six decades of water'
                      : '1965 → 2026 · ექვსი ათწლეულის ისტორია'
                    : lang === 'en'
                    ? 'Today’s Olympic complex'
                    : 'დღევანდელი ოლიმპიური კომპლექსი'}
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-white/80 tabular-nums">
                <span>1965</span>
                <span className="relative block w-20 h-[2px] bg-white/30 rounded-full overflow-hidden">
                  <span
                    className="absolute inset-0 bg-white origin-left"
                    style={{ transform: `scaleX(${easedMix})` }}
                  />
                </span>
                <span>2026</span>
              </div>
            </div>

            {/* Subtle Bottom Progress Hairline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2px] bg-white/20"
            >
              <div
                className="h-full bg-white origin-left"
                style={{ transform: `scaleX(${easedMix})` }}
              />
            </div>
          </div>

          {/* Interactive Timeline Milestones Synced With Scroll */}
          <div className="mt-4 sm:mt-5 grid grid-cols-3 gap-3 sm:gap-8">
            {milestones.map((m) => (
              <button
                key={m.year}
                type="button"
                onClick={() => handleMilestoneClick(m.jump)}
                className={`text-left pt-3 border-t transition-colors cursor-pointer ${
                  m.active
                    ? 'border-[#0B192C] text-[#0B192C]'
                    : 'border-[#0B192C]/15 text-[#94A3B8] hover:text-[#475569]'
                }`}
              >
                <div className="font-editorial text-xl sm:text-2xl font-bold tabular-nums">
                  {m.year}
                </div>
                <div className="mt-0.5 text-[11px] sm:text-sm leading-snug">
                  {m.label[lang]}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
