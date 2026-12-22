import React from 'react';
import { Instructor, Language } from '../types/club';
import { t } from '../data/translations';
import { MediaImage } from './MediaImage';

interface InstructorPortraitProps {
  instructor: Instructor;
  lang: Language;
  className?: string;
}

const TONE_MAP: Record<Instructor['accentTone'], string> = {
  navy: 'from-[#0B1B32] via-[#132A4A] to-[#1D3E69] text-white',
  turquoise: 'from-[#0B323D] via-[#0E5E6A] to-[#0E8F9D] text-white',
  slate: 'from-[#1E293B] via-[#2B3B52] to-[#3A4F6B] text-white',
};

export const InstructorPortrait: React.FC<InstructorPortraitProps> = ({
  instructor,
  lang,
  className = 'w-full aspect-[3/4]',
}) => {
  if (instructor.image) {
    return (
      <div className={`relative overflow-hidden bg-[#EAF2F8] ${className}`}>
        <MediaImage
          src={instructor.image}
          alt={t(instructor.name, lang)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackTitle={t(instructor.name, lang)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${TONE_MAP[instructor.accentTone]} flex flex-col justify-between p-6 ${className}`}
      aria-label={t(instructor.name, lang)}
    >
      <svg
        viewBox="0 0 240 320"
        className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M30 320 L30 130 A90 90 0 0 1 210 130 L210 320"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="120" cy="115" r="54" fill="none" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="260" x2="240" y2="260" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs tracking-wider uppercase text-white/70">
        <span>{instructor.certifications[0]}</span>
        <span className="tabular-nums">{instructor.experienceYears} yrs</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
        <div className="w-24 h-24 rounded-full border border-white/25 bg-white/10 flex items-center justify-center">
          <span className="font-editorial text-4xl font-semibold tracking-wider text-white">
            {instructor.initials}
          </span>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/15 pt-3 flex items-center justify-between text-xs text-white/80">
        <span>{t(instructor.role, lang)}</span>
      </div>
    </div>
  );
};
