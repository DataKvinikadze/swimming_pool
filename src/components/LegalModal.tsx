import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Language } from '../types/club';
import { UI_COPY, t } from '../data/translations';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  lang: Language;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ doc, lang, onClose }) => {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-[#071324]/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-xl max-w-2xl w-full p-6 sm:p-8 border border-[#0B1B32]/15 shadow-xl max-h-[85vh] overflow-y-auto space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#0B1B32]/10 pb-4">
          <h2
            id="legal-modal-title"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B32]"
          >
            {isPrivacy ? t(UI_COPY.footer.privacy, lang) : t(UI_COPY.footer.terms, lang)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-9 h-9 rounded-md hover:bg-[#F7F9FB] flex items-center justify-center text-[#475569] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-[#334155] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                {lang === 'en'
                  ? 'Vake Swimming Pool (Autograph LLC, ID 416346635) collects only the personal contact details required to register your club access card, coordinate medical wellness clearance, and notify you of schedule updates.'
                  : 'ვაკის საცურაო აუზი (შპს „ავტოგრაფი“, ს/კ 416346635) ამუშავებს მხოლოდ საკლუბო ბარათის რეგისტრაციისა და სერვისის მიწოდებისთვის აუცილებელ პერსონალურ მონაცემებს.'}
              </p>
              <p>
                {lang === 'en'
                  ? 'We never sell or share member contact records with third-party advertisers. Inquiries or data removal requests may be sent to reception@vsp.ge or by calling *1515.'
                  : 'მონაცემები არ გადაეცემა მესამე პირებს მარკეტინგული მიზნებისთვის. მოთხოვნისთვის მოგვწერეთ: reception@vsp.ge ან დაგვიკავშირდით: *1515.'}
              </p>
            </>
          ) : (
            <>
              <p>
                {lang === 'en'
                  ? 'All members complete a brief medical safety check on their initial visit. Swim caps are required in both the 50m Olympic basin and children’s pool, and shower rinsing is mandatory before entering pools or saunas.'
                  : 'ყველა წევრი პირველ ვიზიტზე გადის მოკლე სამედიცინო შემოწმებას. აუზში სავალდებულოა საცურაო ქუდის ტარება და შხაპის მიღება აუზსა ან საუნაში შესვლამდე.'}
              </p>
              <p>
                {lang === 'en'
                  ? 'Memberships are personal and non-transferable. Freeze allowances may be activated by contacting reception at least 24 hours in advance.'
                  : 'აბონემენტი არის პერსონალური. გაყინვის სერვისი აქტიურდება მიმღებში წინასწარი მიმართვით.'}
              </p>
            </>
          )}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-md bg-[#0B1B32] text-white text-sm font-semibold cursor-pointer"
          >
            {lang === 'en' ? 'Close' : 'დახურვა'}
          </button>
        </div>
      </div>
    </div>
  );
};
