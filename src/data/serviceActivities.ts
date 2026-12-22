import { LocalizedText, ServiceSlug } from '../types/club';

export interface ActivityOptionRow {
  name: LocalizedText;
  detail: LocalizedText;
  price: LocalizedText;
}

export interface StructuredActivityGroup {
  id: string;
  num: string;
  title: LocalizedText;
  meta: LocalizedText;
  summary: LocalizedText;
  options: ActivityOptionRow[];
}

export const SERVICE_ACTIVITY_GROUPS: Record<ServiceSlug, StructuredActivityGroup[]> = {
  swimming: [
    {
      id: 'swim-lanes',
      num: '01',
      title: { en: 'Open Lane Swimming', ka: 'თავისუფალი ცურვა' },
      meta: { en: 'Daily · 07:00 – 23:00', ka: 'ყოველდღე · 07:00 – 23:00' },
      summary: {
        en: '50-metre Olympic lanes purified with Euro 7 UV and quartz-sand filtration.',
        ka: '50-მეტრიანი ოლიმპიური ბილიკები „ევრო 7“ UV და კვარცის ფილტრაციით.',
      },
      options: [
        {
          name: { en: 'Adult single visit', ka: 'ერთჯერადი ვიზიტი' },
          detail: { en: 'Pool, gym & saunas included', ka: 'აუზი, დარბაზი და საუნები' },
          price: { en: '120 ₾', ka: '120 ₾' },
        },
        {
          name: { en: 'Member guest entry', ka: 'კლუბის წევრის სტუმარი' },
          detail: { en: 'Accompanied by active member', ka: 'მოქმედი წევრის თანხლებით' },
          price: { en: '70 ₾', ka: '70 ₾' },
        },
        {
          name: { en: 'Youth drop-in', ka: 'მოზარდი (8–18 წელი)' },
          detail: { en: 'Ages 8–18 · Single visit', ka: '8–18 წელი · ერთჯერადი' },
          price: { en: '60 ₾', ka: '60 ₾' },
        },
      ],
    },
    {
      id: 'swim-lessons',
      num: '02',
      title: { en: 'Swimming Lessons', ka: 'ცურვის გაკვეთილები' },
      meta: { en: '45 min · Ages 8+ & Adults', ka: '45 წთ · 8+ წელი და უფროსები' },
      summary: {
        en: 'Structured technique and stroke coaching led by former Olympians.',
        ka: 'ცურვის ტექნიკის შესწავლა და გაუმჯობესება ოლიმპიელ მწვრთნელებთან.',
      },
      options: [
        {
          name: { en: 'Learning group', ka: 'სასწავლო ჯგუფი' },
          detail: { en: '12 lessons · or 8 weekend (240 ₾)', ka: '12 გაკვ. · შაბ-კვი 8 (240 ₾)' },
          price: { en: '320 ₾', ka: '320 ₾' },
        },
        {
          name: { en: 'Small group', ka: 'მინი ჯგუფი' },
          detail: { en: '8 lessons · or 12 lessons (420 ₾)', ka: '8 გაკვ. · ან 12 გაკვ. (420 ₾)' },
          price: { en: '310 ₾', ka: '310 ₾' },
        },
        {
          name: { en: 'Private 1-on-1', ka: 'პერსონალური გაკვეთილი' },
          detail: { en: '12 lessons · single lesson 65 ₾', ka: '12 გაკვ. · ერთჯერადი 65 ₾' },
          price: { en: '650 ₾', ka: '650 ₾' },
        },
      ],
    },
    {
      id: 'swim-kids',
      num: '03',
      title: { en: 'Kids’ Pool (საჭყუმპალაო)', ka: 'საბავშვო საჭყუმპალაო' },
      meta: { en: '30 / 45 min · Ages 2–10', ka: '30 / 45 წთ · 2–10 წელი' },
      summary: {
        en: 'Warm shallow basin with pediatrician clearance and synchronised swimming.',
        ka: 'თბილი საბავშვო აუზი პედიატრის შემოწმებითა და სინქრონული ცურვით.',
      },
      options: [
        {
          name: { en: 'Group class (45 min)', ka: 'ჯგუფური (45 წთ)' },
          detail: { en: 'Before 15:00 · after 15:00: 260–310 ₾', ka: '15:00-მდე · შემდეგ: 260–310 ₾' },
          price: { en: '240–250 ₾', ka: '240–250 ₾' },
        },
        {
          name: { en: 'Small group (30 min)', ka: 'მინი ჯგუფი (30 წთ)' },
          detail: { en: 'Focused attention · ages 2–10', ka: 'მცირე ჯგუფი · 2–10 წელი' },
          price: { en: '280–360 ₾', ka: '280–360 ₾' },
        },
        {
          name: { en: 'Private coaching', ka: 'ინდივიდუალური' },
          detail: { en: 'Tailored pace · ages 2–10', ka: 'პერსონალური პროგრამა' },
          price: { en: '280–550 ₾', ka: '280–550 ₾' },
        },
      ],
    },
    {
      id: 'swim-diving-aqua',
      num: '04',
      title: { en: 'Diving & Aqua Aerobics', ka: 'დაივინგი და აკვა აერობიკა' },
      meta: { en: '45 – 60 min · 7.2m Well', ka: '45 – 60 წთ · 7.2მ სიღრმე' },
      summary: {
        en: 'International scuba certification in Georgia’s deepest basin plus daily water aerobics.',
        ka: 'დაივინგის საერთაშორისო სერტიფიკატი და აკვა აერობიკის სესიები.',
      },
      options: [
        {
          name: { en: 'Scuba diving course', ka: 'დაივინგის კურსი' },
          detail: { en: 'With Paata Jmukhadze · Int’l cert', ka: 'პაატა ჯმუხაძესთან · სერტიფიკატი' },
          price: { en: 'By booking', ka: 'ჩაწერით' },
        },
        {
          name: { en: 'Aqua Aerobics', ka: 'აკვა აერობიკა' },
          detail: { en: 'Mon/Wed/Fri & Tue/Thu · Irma & Nino', ka: 'ორშ/ოთხ/პარ & სამ/ხუთ · ირმა, ნინო' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
      ],
    },
  ],
  fitness: [
    {
      id: 'fit-gym',
      num: '01',
      title: { en: 'Technogym Artis Hall', ka: 'Technogym Artis დარბაზი' },
      meta: { en: 'Daily · 07:00 – 23:00', ka: 'ყოველდღე · 07:00 – 23:00' },
      summary: {
        en: 'Sunlit strength and cardio floor overlooking the 50m Olympic swimming pool.',
        ka: 'ბუნებრივი განათებით სავსე ძალოვანი და კარდიო დარბაზი აუზის ხედით.',
      },
      options: [
        {
          name: { en: 'Open floor access', ka: 'თავისუფალი დაშვება' },
          detail: { en: 'Smart machines & free weights', ka: 'სმარტ ტრენაჟორები და თავისუფალი წონები' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
        {
          name: { en: '12+12 Midday Combo', ka: '12+12 დღის პაკეტი' },
          detail: { en: '12 visits + 12 coach · 13:00–17:00', ka: '12 ვიზიტი + 12 ვარჯიში · 13:00–17:00' },
          price: { en: '550 ₾', ka: '550 ₾' },
        },
        {
          name: { en: '12+12 All-Hours Combo', ka: '12+12 სრული პაკეტი' },
          detail: { en: '12 visits + 12 private coach sessions', ka: '12 ვიზიტი + 12 პერსონალური ვარჯიში' },
          price: { en: '750 ₾', ka: '750 ₾' },
        },
      ],
    },
    {
      id: 'fit-boxing',
      num: '02',
      title: { en: 'Boxing Conditioning', ka: 'კრივის პროგრამა' },
      meta: { en: '60 min · Mon – Sat', ka: '60 წთ · ორშ – შაბ' },
      summary: {
        en: 'Technical footwork, heavy-bag rounds, and high-output stamina training.',
        ka: 'კრივის ტექნიკა, ტომრებზე მუშაობა და ინტენსიური ფუნქციური მომზადება.',
      },
      options: [
        {
          name: { en: 'Evening classes', ka: 'საღამოს ჯგუფები' },
          detail: { en: 'Mon/Wed/Fri 17:00 & 20:00 · Tue/Thu 19:00', ka: 'ორშ/ოთხ/პარ 17:00, 20:00 · სამ/ხუთ 19:00' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
        {
          name: { en: 'Weekend session', ka: 'შაბათის ვარჯიში' },
          detail: { en: 'Sat 14:00 · Tamaz K. & Lekso G.', ka: 'შაბ 14:00 · თამაზ ქ. და ლექსო გ.' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
      ],
    },
    {
      id: 'fit-studio',
      num: '03',
      title: { en: 'Pilates, Yoga & Body Slim', ka: 'პილატესი, იოგა და ბოდი სლიმი' },
      meta: { en: '55 min · Group Studio', ka: '55 წთ · ჯგუფური სტუდიო' },
      summary: {
        en: 'Core stability, spine decompression, mobility, and rhythmic aerobic toning.',
        ka: 'ბალანსი, ხერხემლის მობილურობა, სუნთქვა და ტონუსის გაზრდა.',
      },
      options: [
        {
          name: { en: 'Pilates & Yoga', ka: 'პილატესი და იოგა' },
          detail: { en: 'Tue/Thu 10:00, 18:00 · Sat 12:00', ka: 'სამ/ხუთ 10:00, 18:00 · შაბ 12:00' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
        {
          name: { en: 'Body Slim & Aerobics', ka: 'ბოდი სლიმი და აერობიკა' },
          detail: { en: 'Mon/Wed/Fri 10:00 & 11:00', ka: 'ორშ/ოთხ/პარ 10:00 და 11:00' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
      ],
    },
  ],
  wellness: [
    {
      id: 'well-sauna',
      num: '01',
      title: { en: 'Finnish & Turkish Saunas', ka: 'ფინური და თურქული საუნები' },
      meta: { en: 'Daily · 07:00 – 23:00', ka: 'ყოველდღე · 07:00 – 23:00' },
      summary: {
        en: 'Authentic dry Nordic timber heat paired with dense aromatic steam cabins.',
        ka: 'კლასიკური მშრალი ფინური ხის საუნა და ევკალიპტის ორთქლის თურქული კაბინა.',
      },
      options: [
        {
          name: { en: 'Finnish dry sauna', ka: 'ფინური მშრალი საუნა' },
          detail: { en: 'High-heat cedar & stone stove', ka: 'მაღალი ტემპერატურის მშრალი სითბო' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
        {
          name: { en: 'Turkish steam room', ka: 'თურქული ორთქლის საუნა' },
          detail: { en: 'Deep eucalyptus vapor humidity', ka: 'ინტენსიური არომატული ორთქლი' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
      ],
    },
    {
      id: 'well-jacuzzi',
      num: '02',
      title: { en: 'Contrast Jacuzzi Circuit', ka: 'კონტრასტული ჯაკუზები' },
      meta: { en: 'Open circuit · Wknd until 22:00', ka: 'თავისუფალი წრე · შაბ-კვი 22:00-მდე' },
      summary: {
        en: 'Alternate heated hydro-massage immersion with crisp cold contrast right off the pool deck.',
        ka: 'თბილი ჰიდრომასაჟისა და ცივი კონტრასტული აბაზანების მონაცვლეობა აღდგენისთვის.',
      },
      options: [
        {
          name: { en: 'Hot hydro-massage basin', ka: 'ცხელი ჯაკუზი' },
          detail: { en: 'Targeted jet recovery post-swim', ka: 'კუნთების მოდუნება ვარჯიშის შემდეგ' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
        {
          name: { en: 'Cold contrast plunge', ka: 'ცივი კონტრასტული აუზი' },
          detail: { en: 'Circulation & nervous system reset', ka: 'სისხლის მიმოქცევის სტიმულირება' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
      ],
    },
    {
      id: 'well-veranda',
      num: '03',
      title: { en: 'Veranda, Café & Lounge', ka: 'ვერანდა, კაფე და დასვენება' },
      meta: { en: 'All day · Members & Guests', ka: 'მთელი დღე · წევრები და სტუმრები' },
      summary: {
        en: 'Step outdoors between rounds for healthy food, coffee, and friendly table tennis.',
        ka: 'დაისვენეთ ღია ვერანდაზე ჯანსაღი მენიუთი, ყავით და მაგიდის ჩოგბურთით.',
      },
      options: [
        {
          name: { en: 'Café Refresh', ka: 'კაფე „რეფრეში“' },
          detail: { en: 'Calorie-counted dishes & smoothies', ka: 'დათვლილი კალორაჟის ჯანსაღი კერძები' },
          price: { en: 'À la carte', ka: 'მენიუთი' },
        },
        {
          name: { en: 'Recreation & ping-pong', ka: 'მაგიდის ჩოგბურთი' },
          detail: { en: 'Open lounge & seasonal tournaments', ka: 'ღია ზონა და კლუბის ტურნირები' },
          price: { en: 'Included', ka: 'აბონემენტში' },
        },
      ],
    },
  ],
  massage: [
    {
      id: 'msg-core',
      num: '01',
      title: { en: 'Core Bodywork', ka: 'კლასიკური და სპორტული მასაჟი' },
      meta: { en: '30 / 60 min · Book via *1515', ka: '30 / 60 წთ · ჩაწერა *1515' },
      summary: {
        en: 'Targeted muscular relief and restorative pressure performed in quiet private suites.',
        ka: 'კუნთების აღდგენა და დაძაბულობის მოხსნა მშვიდ ინდივიდუალურ კაბინეტებში.',
      },
      options: [
        {
          name: { en: 'Relaxation massage', ka: 'სარელაქსაციო მასაჟი' },
          detail: { en: '30 min · 60 min option: 130 ₾', ka: '30 წთ · 60 წთ: 130 ₾' },
          price: { en: '85 ₾', ka: '85 ₾' },
        },
        {
          name: { en: 'Sports recovery', ka: 'სპორტული მასაჟი' },
          detail: { en: '30 min · 60 min option: 150 ₾', ka: '30 წთ · 60 წთ: 150 ₾' },
          price: { en: '90 ₾', ka: '90 ₾' },
        },
        {
          name: { en: 'Therapeutic / Anti-cellulite', ka: 'სამკურნალო / ანტიცელულიტური' },
          detail: { en: '30 min · 60 min anti-cellulite: 160 ₾', ka: '30 წთ · 60 წთ: 160 ₾' },
          price: { en: '95 ₾', ka: '95 ₾' },
        },
      ],
    },
    {
      id: 'msg-signature',
      num: '02',
      title: { en: 'Signature Spa Rituals', ka: 'სპა და არომატული რიტუალები' },
      meta: { en: '60 / 75 min · Private Suite', ka: '60 / 75 წთ · პრივატული კაბინეტი' },
      summary: {
        en: 'Long-form restorative ceremonies using heated volcanic stones, warm wax, and long strokes.',
        ka: 'ხანგრძლივი აღდგენის რიტუალები ცხელი ქვებით, თბილი სანთლითა და შვედური ტექნიკით.',
      },
      options: [
        {
          name: { en: 'Swedish massage', ka: 'შვედური მასაჟი' },
          detail: { en: '75 min · Full-body rhythm', ka: '75 წთ · სხეულის სრული მასაჟი' },
          price: { en: '185 ₾', ka: '185 ₾' },
        },
        {
          name: { en: 'Hot stone massage', ka: 'ცხელი ქვების მასაჟი' },
          detail: { en: '75 min · Deep thermal release', ka: '75 წთ · თერმული რელაქსაცია' },
          price: { en: '185 ₾', ka: '185 ₾' },
        },
        {
          name: { en: 'Warm candle / 4-Hands', ka: 'თბილი სანთელი / 4 ხელში' },
          detail: { en: '60 min · Aromatic oil blend', ka: '60 წთ · არომატული ზეთებით' },
          price: { en: '210 ₾', ka: '210 ₾' },
        },
      ],
    },
    {
      id: 'msg-peel',
      num: '03',
      title: { en: 'Sauna Rituals & Targeted Care', ka: 'საუნა-პილინგი და ლოკალური მოვლა' },
      meta: { en: '20 – 80 min · *1515', ka: '20 – 80 წთ · *1515' },
      summary: {
        en: 'Combine full-body exfoliation, steam heat, and focused facial, scalp, or foot relief.',
        ka: 'სრული სხეულის პილინგის, საუნისა და ლოკალური მასაჟების კომბინაცია.',
      },
      options: [
        {
          name: { en: 'Sauna, peeling & massage', ka: 'საუნა, პილინგი და მასაჟი' },
          detail: { en: '60 min · 80 min extended: 170 ₾', ka: '60 წთ · 80 წთ: 170 ₾' },
          price: { en: '140 ₾', ka: '140 ₾' },
        },
        {
          name: { en: 'Body peeling / Face & décolleté', ka: 'პილინგი / სახე და დეკოლტე' },
          detail: { en: '20 min peeling (90 ₾) · 45 min face (95 ₾)', ka: '20 წთ პილინგი · 45 წთ სახე' },
          price: { en: '90–95 ₾', ka: '90–95 ₾' },
        },
        {
          name: { en: 'Head or foot massage', ka: 'თავის ან ტერფის მასაჟი' },
          detail: { en: '25 min head · 30 min foot', ka: '25 წთ თავი · 30 წთ ტერფი' },
          price: { en: '75 ₾', ka: '75 ₾' },
        },
      ],
    },
  ],
};
