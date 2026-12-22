import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Language } from '../types/club';
import { CLUB_CONTACT, UI_COPY, t } from '../data/translations';
import { validateContactForm, ValidationErrors } from '../utils/clubLogic';

interface ContactPageProps {
  lang: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Membership Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({
      name,
      email,
      phone,
      topic,
      message,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F9FB] min-h-screen">
      <section className="bg-[#0B1B32] text-white py-14 lg:py-18">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5EEAD4] mb-2">
            {lang === 'en' ? 'Contact & Location' : 'კონტაქტი და მდებარეობა'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            {lang === 'en'
              ? 'Visit us in Vake or send an inquiry'
              : 'გვეწვიეთ ვაკეში ან მოგვწერეთ'}
          </h1>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & District Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#0B1B32]/12 rounded-xl p-6 sm:p-7 space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-[#0B1B32]">
                {lang === 'en' ? 'Club reception' : 'კლუბის მიმღები'}
              </h2>

              <div className="space-y-4 text-sm text-[#334155]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0B1B32]">
                      {lang === 'en' ? 'Address' : 'მისამართი'}
                    </div>
                    <div>{t(UI_COPY.footer.address, lang)}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0B1B32]">
                      {lang === 'en' ? 'Phone' : 'ტელეფონი'}
                    </div>
                    <a
                      href={`tel:${CLUB_CONTACT.phone}`}
                      className="tabular-nums font-medium text-[#0B1B32] hover:text-[#0E8F9D] transition-colors"
                    >
                      {CLUB_CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0B1B32]">
                      {lang === 'en' ? 'Email' : 'ელფოსტა'}
                    </div>
                    <a
                      href={`mailto:${CLUB_CONTACT.email}`}
                      className="hover:text-[#0E8F9D] transition-colors"
                    >
                      {CLUB_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0E8F9D] shrink-0 mt-1" aria-hidden="true" />
                  <div className="tabular-nums">
                    <div className="font-semibold text-[#0B1B32]">
                      {lang === 'en' ? 'Working Hours' : 'სამუშაო საათები'}
                    </div>
                    <div>{t(UI_COPY.footer.hoursWeekdays, lang)}</div>
                    <div>{t(UI_COPY.footer.hoursWeekends, lang)}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Interactive Architectural Location Map */}
            <div className="bg-white border border-[#0B1B32]/12 rounded-xl overflow-hidden">
              <div className="relative h-64 bg-[#EAF2F8] overflow-hidden">
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-full"
                  role="img"
                  aria-label="Map of 49B Ilia Chavchavadze Avenue, Vake, Tbilisi"
                >
                  <rect width="600" height="320" fill="#EAF2F8" />
                  {/* Vake Park green belt */}
                  <path
                    d="M320 40 C420 20, 560 50, 580 180 C590 270, 480 300, 350 280 C300 240, 290 120, 320 40 Z"
                    fill="#D4E8DF"
                  />
                  {/* Vere river contour */}
                  <path
                    d="M0 240 C160 220, 310 265, 600 215"
                    fill="none"
                    stroke="#A6CEE3"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  {/* Ilia Chavchavadze Avenue */}
                  <path
                    d="M0 115 L600 85"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="16"
                  />
                  <path
                    d="M0 115 L600 85"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  {/* Side streets */}
                  <path d="M180 0 L205 230" fill="none" stroke="#FFFFFF" strokeWidth="8" />
                  <path d="M360 0 L375 180" fill="none" stroke="#FFFFFF" strokeWidth="8" />
                  {/* Labels */}
                  <text
                    x="70"
                    y="98"
                    fill="#475569"
                    fontSize="11"
                    fontWeight="600"
                    transform="rotate(-2.8 70 98)"
                  >
                    Ilia Chavchavadze Avenue
                  </text>
                  <text x="415" y="165" fill="#2E5E4E" fontSize="13" fontWeight="600">
                    Vake Park
                  </text>
                  {/* Club Marker */}
                  <circle cx="295" cy="112" r="22" fill="#0E8F9D" fillOpacity="0.18" />
                  <circle cx="295" cy="112" r="9" fill="#0B1B32" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="200" y="128" width="190" height="28" rx="6" fill="#0B1B32" />
                  <text
                    x="295"
                    y="146"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Vake Swimming Pool · 49B
                  </text>
                </svg>
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-[#0B1B32]/8 flex items-center justify-between text-xs text-[#475569]">
                <span>41.7096° N, 44.7562° E · Vake District</span>
                <a
                  href={CLUB_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#0E8F9D] hover:underline"
                >
                  {lang === 'en' ? 'Open Google Maps' : 'რუკაზე გახსნა'}
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#0B1B32]/12 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 space-y-4">
                <div className="flex items-center gap-3 text-[#0E8F9D]">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    {lang === 'en' ? 'Message Received' : 'შეტყობინება მიღებულია'}
                  </span>
                </div>
                <h2 className="font-editorial text-3xl font-semibold text-[#0B1B32]">
                  {lang === 'en'
                    ? `Thank you, ${name}`
                    : `მადლობა მოწერისთვის, ${name}`}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed max-w-lg">
                  {lang === 'en'
                    ? 'Our reception team will reply within two working hours (or call *1515 directly) to arrange your club tour or answer membership questions.'
                    : 'კლუბის მიმღები უახლოეს საათებში დაგიკავშირდებათ (ან დარეკეთ *1515-ზე).'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-4 py-2.5 rounded-md bg-[#0B1B32] text-white text-sm font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Send another message' : 'ახალი შეტყობინება'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B32]">
                    {lang === 'en' ? 'Send us a message' : 'მოგვწერეთ შეტყობინება'}
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    {lang === 'en'
                      ? 'Schedule a private facility tour, ask about swim lessons, or book spa treatments.'
                      : 'ჩაეწერეთ კლუბის ტურზე, ცურვის გაკვეთილებზე ან სპა პროცედურებზე.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                    >
                      {lang === 'en' ? 'Full name' : 'სახელი'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm focus:outline-2 focus:outline-[#0E8F9D]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                    >
                      {lang === 'en' ? 'Email' : 'ელფოსტა'}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm focus:outline-2 focus:outline-[#0E8F9D]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                    >
                      {lang === 'en' ? 'Phone (optional)' : 'ტელეფონი (არასავალდებულო)'}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm tabular-nums focus:outline-2 focus:outline-[#0E8F9D]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                    >
                      {lang === 'en' ? 'Topic' : 'თემა'}
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm bg-white focus:outline-2 focus:outline-[#0E8F9D]"
                    >
                      <option value="Membership Inquiry">
                        {lang === 'en' ? 'Membership Inquiry' : 'აბონემენტები'}
                      </option>
                      <option value="Private Tour">
                        {lang === 'en' ? 'Private Facility Tour' : 'კლუბის დათვალიერება'}
                      </option>
                      <option value="Children Swim Academy">
                        {lang === 'en' ? 'Children’s Swim Academy' : 'საბავშვო ცურვა'}
                      </option>
                      <option value="Massage & Spa">
                        {lang === 'en' ? 'Massage & Spa Booking' : 'მასაჟის ჯავშანი'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0B1B32] mb-1.5"
                  >
                    {lang === 'en' ? 'Message' : 'შეტყობინება'}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#0B1B32]/20 text-sm focus:outline-2 focus:outline-[#0E8F9D]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-md bg-[#0E8F9D] hover:bg-[#0A7480] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Submit inquiry' : 'შეტყობინების გაგზავნა'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
