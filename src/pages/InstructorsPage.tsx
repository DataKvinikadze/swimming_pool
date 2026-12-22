import React, { useEffect, useState } from 'react';
import { Award, Clock, Globe, X } from 'lucide-react';
import {
  Instructor,
  InstructorSpecialtyCategory,
  Language,
} from '../types/club';
import { t } from '../data/translations';
import { INSTRUCTORS } from '../data/clubData';
import { InstructorPortrait } from '../components/InstructorPortrait';

interface InstructorsPageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

export const InstructorsPage: React.FC<InstructorsPageProps> = ({
  lang,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<InstructorSpecialtyCategory>('all');
  const [activeInstructor, setActiveInstructor] = useState<Instructor | null>(null);

  useEffect(() => {
    if (!activeInstructor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveInstructor(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeInstructor]);

  const categories: {
    key: InstructorSpecialtyCategory;
    label: { en: string; ka: string };
  }[] = [
    { key: 'all', label: { en: 'All Specialists', ka: 'ყველა სპეციალისტი' } },
    { key: 'swimming', label: { en: 'Swimming & Aquatics', ka: 'ცურვა' } },
    { key: 'fitness', label: { en: 'Fitness & Pilates', ka: 'ფიტნესი და პილატესი' } },
    { key: 'wellness', label: { en: 'Aqua & Thermal', ka: 'აკვა და ველნესი' } },
    { key: 'massage', label: { en: 'Massage & Rehab', ka: 'მასაჟი და რეაბილიტაცია' } },
  ];

  const visible =
    filter === 'all'
      ? INSTRUCTORS
      : INSTRUCTORS.filter((inst) => inst.specialtyCategory === filter);

  return (
    <div className="bg-[#F7F9FB] min-h-screen">
      {/* Header */}
      <section className="bg-[#0B1B32] text-white py-14 lg:py-18">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5EEAD4] mb-2">
            {lang === 'en' ? 'Coaching & Therapy Team' : 'გუნდი'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold [text-wrap:balance]">
            {lang === 'en'
              ? 'Instructors & wellness specialists'
              : 'ინსტრუქტორები და თერაპევტები'}
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'Meet Vake Swimming Pool’s 15 Olympians, Masters of Sports, synchronised swimming coaches, diving specialists, aerobics leaders, and massage therapists.'
              : 'ვაკის საცურაო აუზის გუნდი — ოლიმპიელები, სპორტის ოსტატები, სინქრონული ცურვის, დაივინგის, აერობიკისა და მასაჟის სპეციალისტები.'}
          </p>
        </div>
      </section>

      {/* Filters & Directory */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="border-b border-[#0B1B32]/12 flex items-end justify-between gap-6">
          <div
            role="tablist"
            aria-label={lang === 'en' ? 'Filter instructors by specialty' : 'გუნდის ფილტრი'}
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mb-px"
          >
            {categories.map((cat) => {
              const active = filter === cat.key;
              const count =
                cat.key === 'all'
                  ? INSTRUCTORS.length
                  : INSTRUCTORS.filter((inst) => inst.specialtyCategory === cat.key)
                      .length;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.key)}
                  className={`relative pb-4 text-sm whitespace-nowrap shrink-0 flex items-baseline gap-1.5 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#0B1B32] font-semibold'
                      : 'text-[#64748B] font-medium hover:text-[#0B1B32]'
                  }`}
                >
                  <span>{t(cat.label, lang)}</span>
                  <span
                    className={`text-[11px] tabular-nums transition-colors ${
                      active ? 'text-[#0D828E]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {count}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 inset-x-0 h-[2px] transition-all duration-300 ${
                      active
                        ? 'bg-[#0D828E] opacity-100 scale-x-100'
                        : 'bg-[#0B1B32] opacity-0 scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-block pb-4 text-xs text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
            {visible.length}{' '}
            {lang === 'en'
              ? visible.length === 1
                ? 'specialist'
                : 'specialists'
              : 'სპეციალისტი'}
          </span>
        </div>

        <div
          key={filter}
          className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-facility-swap"
        >
          {visible.map((inst) => (
            <article
              key={inst.id}
              className="group bg-white border border-[#0B1B32]/12 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <InstructorPortrait
                  instructor={inst}
                  lang={lang}
                  className="w-full aspect-[4/4]"
                />
                <div className="p-6">
                  <div className="text-xs font-semibold text-[#0E8F9D]">
                    {t(inst.role, lang)}
                  </div>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#0B1B32]">
                    {t(inst.name, lang)}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {t(inst.bio, lang)}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#0B1B32]/8 text-xs text-[#64748B]">
                    {inst.specialties.map((s) => t(s, lang)).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#334155] tabular-nums">
                  {inst.experienceYears}{' '}
                  {lang === 'en' ? 'years experience' : 'წლის გამოცდილება'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveInstructor(inst)}
                  className="px-4 py-2 rounded-md bg-[#EAF2F8] hover:bg-[#0B1B32] text-[#0B1B32] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Full profile' : 'სრული პროფილი'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Instructor Profile Modal */}
      {activeInstructor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="instructor-modal-title"
          className="fixed inset-0 z-50 bg-[#071324]/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl max-w-2xl w-full overflow-hidden border border-[#0B1B32]/15 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0E8F9D]">
                    {t(activeInstructor.role, lang)}
                  </div>
                  <h2
                    id="instructor-modal-title"
                    className="mt-1 font-editorial text-3xl font-semibold text-[#0B1B32]"
                  >
                    {t(activeInstructor.name, lang)}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInstructor(null)}
                  aria-label="Close instructor profile"
                  className="w-10 h-10 rounded-md hover:bg-[#F7F9FB] flex items-center justify-center text-[#475569] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-[15px] text-[#334155] leading-relaxed">
                {t(activeInstructor.bio, lang)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F7F9FB] p-4 rounded-lg text-sm">
                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Credentials' : 'სერტიფიკატები'}
                    </div>
                    <div className="font-medium text-[#0B1B32]">
                      {activeInstructor.certifications.join(', ')}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Schedule' : 'სამუშაო საათები'}
                    </div>
                    <div className="font-medium text-[#0B1B32] tabular-nums">
                      {t(activeInstructor.availability, lang)}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Languages' : 'ენები'}
                    </div>
                    <div className="font-medium text-[#0B1B32]">
                      {activeInstructor.languages.join(', ')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#0B1B32]/10">
                <button
                  type="button"
                  onClick={() => setActiveInstructor(null)}
                  className="px-4 py-2.5 rounded-md border border-[#0B1B32]/20 text-sm font-medium text-[#334155] cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'დახურვა'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveInstructor(null);
                    onNavigate('/contact');
                  }}
                  className="px-5 py-2.5 rounded-md bg-[#0E8F9D] hover:bg-[#0A7480] text-white text-sm font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Book private session' : 'პერსონალური სესიის დაჯავშნა'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
