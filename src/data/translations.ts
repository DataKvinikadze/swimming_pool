import { Language, LocalizedText } from '../types/club';

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export const CLUB_CONTACT = {
  phone: '*1515',
  email: 'reception@vsp.ge',
  facebookUrl: 'https://www.facebook.com/Vakepool',
  instagramUrl: 'https://www.instagram.com/vakeswimpool/',
  mapsUrl: 'https://maps.google.com/?q=Vake+Swimming+Pool+Tbilisi',
  legalId: '416346635',
};

export const UI_COPY = {
  brandName: { en: 'Vake Swimming Pool', ka: 'ვაკის საცურაო აუზი' },
  brandShort: { en: 'Vake Pool', ka: 'ვაკის აუზი' },
  brandFullName: {
    en: 'Vake Swimming Pool · Since 1965',
    ka: 'ვაკის საცურაო აუზი · 1965 წლიდან',
  },
  nav: {
    home: { en: 'Home', ka: 'მთავარი' },
    services: { en: 'Services', ka: 'სერვისები' },
    memberships: { en: 'Memberships', ka: 'აბონემენტები' },
    instructors: { en: 'Instructors', ka: 'ინსტრუქტორები' },
    about: { en: 'About Us', ka: 'ჩვენ შესახებ' },
    news: { en: 'News', ka: 'სიახლეები' },
    contact: { en: 'Contact', ka: 'კონტაქტი' },
    buyMembership: { en: 'Buy Online', ka: 'შეიძინე ონლაინ' },
  },
  hero: {
    eyebrow: {
      en: 'Vake, Tbilisi · Est. 1965',
      ka: 'ვაკე, თბილისი · 1965 წლიდან',
    },
    headline: {
      en: 'Swim. Train. Recover.',
      ka: 'ცურვა. ვარჯიში. აღდგენა.',
    },
    subheadline: {
      en: 'An Olympic-standard wellness club in Vake — designed for calm daily training, deep recovery, and family time.',
      ka: 'ოლიმპიური სტანდარტის სპორტული და გამაჯანსაღებელი კლუბი ვაკეში — ყოველდღიური ვარჯიშის, აღდგენისა და ოჯახური სიმშვიდისთვის.',
    },
    primaryCta: { en: 'View Memberships', ka: 'აბონემენტები' },
    secondaryCta: { en: 'Explore Club', ka: 'სივრცეები' },
    stats: [
      { value: '50 m', label: { en: 'Heated Olympic lanes', ka: 'თბილი ოლიმპიური ბილიკები' } },
      { value: '07:00 – 23:00', label: { en: 'Open weekdays', ka: 'სამუშაო დღეები' } },
      { value: '7.2 m', label: { en: 'Deepest pool in Georgia', ka: 'ყველაზე ღრმა საქართველოში' } },
      { value: '1965', label: { en: 'Tbilisi heritage', ka: 'თბილისის მემკვიდრეობა' } },
    ],
  },
  sections: {
    servicesTitle: {
      en: 'Four spaces, one rhythm',
      ka: 'ოთხი სივრცე, ერთი რიტმი',
    },
    servicesLead: {
      en: 'Aquatics, fitness, thermal recovery, and massage.',
      ka: 'ცურვა, ფიტნესი, თერმული ზონა და მასაჟი.',
    },
    exploreService: { en: 'Explore', ka: 'ნახვა' },
    facilitiesTitle: {
      en: 'The club',
      ka: 'კლუბის სივრცეები',
    },
    facilitiesLead: {
      en: 'Rebuilt to Olympic standard in the heart of Vake.',
      ka: 'ოლიმპიური სტანდარტი ვაკის გულში.',
    },
    membershipsTitle: {
      en: 'Memberships',
      ka: 'აბონემენტები',
    },
    membershipsLead: {
      en: 'Clear access hours, honest monthly rates, no hidden extras.',
      ka: 'გასაგები პირობები, გამჭვირვალე ფასები, ზედმეტი დეტალების გარეშე.',
    },
    comparePackages: { en: 'Compare plans', ka: 'შედარება' },
    hideComparison: { en: 'Hide comparison', ka: 'დამალვა' },
    viewAllMemberships: { en: 'All passes & lessons', ka: 'ყველა პაკეტი' },
    instructorsTitle: {
      en: 'Coaches',
      ka: 'მწვრთნელები',
    },
    instructorsLead: {
      en: 'Olympians, champions, and certified therapists.',
      ka: 'ოლიმპიელები, ჩემპიონები და თერაპევტები.',
    },
    allInstructors: { en: 'Full team', ka: 'მთელი გუნდი' },
    aboutTitle: {
      en: 'Sixty years on Chavchavadze Avenue',
      ka: '60 წელი ჭავჭავაძის გამზირზე',
    },
    aboutBody: {
      en: 'Opened in 1965 as Tbilisi’s flagship aquatics complex — thoughtfully rebuilt for today.',
      ka: '1965 წელს გახსნილი თბილისის მთავარი აუზი — განახლებული თანამედროვე სტანდარტით.',
    },
    readStory: { en: 'Our story', ka: 'ისტორია' },
    newsTitle: {
      en: 'Journal',
      ka: 'სიახლეები',
    },
    allNews: { en: 'All articles', ka: 'ყველა' },
  },
  common: {
    fromPrice: { en: 'From', ka: 'დან' },
    perMonth: { en: '/ mo', ka: '/ თვე' },
    selectPackage: { en: 'View details', ka: 'დეტალები' },
    buyNow: { en: 'Continue to checkout', ka: 'გადახდაზე გადასვლა' },
    backToHome: { en: 'Back to Home', ka: 'მთავარი' },
    visits: { en: 'Visits', ka: 'ვიზიტები' },
    hours: { en: 'Hours', ka: 'საათები' },
    duration: { en: 'Duration', ka: 'ვადა' },
    maxStay: { en: 'Visit length', ka: 'ხანგრძლივობა' },
    poolIncluded: { en: '50m & Kids Pool', ka: '50მ და საბავშვო აუზი' },
    gymIncluded: { en: 'Technogym Gym', ka: 'Technogym დარბაზი' },
    saunaIncluded: { en: 'Saunas & Jacuzzis', ka: 'საუნები და ჯაკუზი' },
    groupIncluded: { en: 'Group classes', ka: 'ჯგუფური ვარჯიშები' },
    towels: { en: 'Towels', ka: 'პირსახოცი' },
    medical: { en: 'Medical check', ka: 'ექიმის ცნობა' },
    freeze: { en: 'Freeze', ka: 'გაყინვა' },
    yes: { en: 'Yes', ka: 'კი' },
    no: { en: 'No', ka: 'არა' },
    days: { en: 'days', ka: 'დღე' },
  },
  footer: {
    tagline: {
      en: 'Swimming pool, Technogym Artis fitness hall, Finnish & Turkish saunas, Jacuzzis, and massage in Vake since 1965.',
      ka: '50-მეტრიანი ოლიმპიური აუზი, Technogym Artis დარბაზი, საუნები, ჯაკუზები და მასაჟი ვაკეში 1965 წლიდან.',
    },
    navigation: { en: 'Club', ka: 'კლუბი' },
    servicesHeading: { en: 'Services', ka: 'სერვისები' },
    visitHeading: { en: 'Visit & Hours', ka: 'კონტაქტი და საათები' },
    address: {
      en: '49B Ilia Chavchavadze Avenue, Tbilisi',
      ka: 'ილია ჭავჭავაძის გამზირი 49ბ, თბილისი',
    },
    hoursWeekdays: { en: 'Mon – Fri: 07:00 – 23:00', ka: 'ორშ – პარ: 07:00 – 23:00' },
    hoursWeekends: { en: 'Sat – Sun: 09:00 – 22:00', ka: 'შაბ – კვი: 09:00 – 22:00' },
    privacy: { en: 'Privacy Policy', ka: 'კონფიდენციალურობა' },
    terms: { en: 'Terms & Conditions', ka: 'წესები და პირობები' },
    copyright: {
      en: '© 1965–2026 Vake Swimming Pool · Autograph LLC, ID 416346635',
      ka: '© 1965–2026 ვაკის საცურაო აუზი · შპს „ავტოგრაფი“, ს/კ 416346635',
    },
  },
} as const;
