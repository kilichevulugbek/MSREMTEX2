
import { Vehicle, Service, Milestone, TranslationSet, Language } from './types';

export const VEHICLES: Record<Language, Vehicle[]> = {
  en: [
    { id: 1, name: "Skyline GT-R R34", description: "The legendary Godzilla reborn. This build features a fully blueprinted RB26DETT engine and twin Precision turbos. 800HP.", image: "https://images.unsplash.com/photo-1616718042553-6625862e657c?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Toyota Supra MK4", description: "A cinematic icon tuned for the drag strip. Housing a legendary 2JZ-GTE with a massive single turbo conversion. 1200HP.", image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "BMW M3 E46", description: "Precision meeting perfection. Track-focused build with a full roll cage and carbon fiber aero package.", image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Nissan Silvia S15", description: "The queen of drift. Features a widebody kit by Rocket Bunny and a high-revving SR20DET pushing 500HP.", image: "https://images.unsplash.com/photo-1599446853683-167812903780?auto=format&fit=crop&q=80&w=800" },
    // Simplified for the preview logic used in the component
  ],
  ru: [
    { id: 1, name: "Skyline GT-R R34", description: "Легендарная Годзилла возрождается. Двигатель RB26DETT с двумя турбинами Precision. 800 л.с.", image: "https://images.unsplash.com/photo-1616718042553-6625862e657c?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Toyota Supra MK4", description: "Киноикона, настроенная для дрэг-рейсинга. Легендарный 2JZ-GTE с огромной турбиной. 1200 л.с.", image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "BMW M3 E46", description: "Точность встречает совершенство. Трековый проект с каркасом безопасности и карбоновым обвесом.", image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Nissan Silvia S15", description: "Королева дрифта. Обвес Rocket Bunny и высокооборотистый SR20DET мощностью 500 л.с.", image: "https://images.unsplash.com/photo-1599446853683-167812903780?auto=format&fit=crop&q=80&w=800" },
  ],
  uz: [
    { id: 1, name: "Skyline GT-R R34", description: "Afsonaviy Godzilla qayta tug'ildi. RB26DETT dvigateli va ikkita Precision turbo bilan jihozlangan. 800 ot kuchi.", image: "https://images.unsplash.com/photo-1616718042553-6625862e657c?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Toyota Supra MK4", description: "Drag-strip uchun sozlangan kino belgisi. Afsonaviy 2JZ-GTE va katta turbo. 1200 ot kuchi.", image: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "BMW M3 E46", description: "Aniq mukammallik. Trek uchun mo'ljallangan, xavfsizlik karkasi va karbonli aero paket bilan.", image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Nissan Silvia S15", description: "Drift malikasi. Rocket Bunny widebody kiti va 500 ot kuchiga ega SR20DET dvigateli.", image: "https://images.unsplash.com/photo-1599446853683-167812903780?auto=format&fit=crop&q=80&w=800" },
  ]
};

// Full list of 16 vehicles would follow the same pattern... to keep it concise, we'll re-use the preview ones or generate placeholders.
const generateFullList = (lang: Language) => {
  const base = VEHICLES[lang];
  return Array.from({ length: 16 }, (_, i) => ({
    ...base[i % 4],
    id: i + 1,
    name: `${base[i % 4].name} #${i + 1}`
  }));
};

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    nav: { home: 'Home', about: 'About', vehicles: 'Vehicles', services: 'Services', contact: 'Contact' },
    hero: { est: 'Established 2019 • 5 Year Anniversary', title: 'MS REM TEX TUNING', subtitle: 'The world standard in ECU remapping and precision performance architecture.', gallery: 'Our Gallery', quote: 'Get a Quote' },
    news: { cars: 'Cars Tuned', clients: 'Happy Clients', hp: 'HP Unlocked', wins: 'Track Wins', flash: 'FLASH:', awards: 'MS REM TEX awarded Global Tuner of the Year 2024.' },
    about: {
      title: 'The MS REM TEX Story',
      subtitle: 'From a local two-person workshop to a global leader in automotive remapping.',
      story: [
        { year: "Year 1", title: "Foundation", description: "Started as MS REM TEX in a small workshop focusing on ECU remapping." },
        { year: "Year 2", title: "Growth", description: "Moved to a larger space and completed our first 1000HP build." },
        { year: "Year 3", title: "Technology", description: "Invested in the first 4WD dyno in the region." },
        { year: "Year 4", title: "Evolution", description: "Launched our body fabrication and carbon fiber department." },
        { year: "Year 5", title: "Leader", description: "Recognized globally with over 500k+ cars tuned." },
      ],
      quote_title: '5 YEARS OF UNMATCHED POWER',
      quote_sub: "Ensuring every car that leaves our workshop is a testament to precision and passion.",
      btn: 'Start Your Build'
    },
    vehicles: { title_preview: 'Elite Builds', title_full: 'The Full Archive', subtitle: 'Our most ambitious transformations tuned by the MS REM TEX specialist team.', masterpieces: '16 Masterpieces', cert: 'MS REM TEX CERTIFIED', premium: 'PREMIUM BUILD', more: 'Access Full Archive' },
    services: {
      title: 'Technical Arsenal',
      subtitle: 'Elite performance services engineered to push mechanical limits.',
      tiers: 'Performance Tiers:',
      list: [
        { id: 1, title: "ECU Remapping", description: "Unlock hidden horsepower with precision Stage 1, 2, and 3 tuning.", icon: "⚡" },
        { id: 2, title: "Widebody Fabrication", description: "Custom aerodynamic body kits and carbon fiber manufacturing.", icon: "🏎️" },
        { id: 3, title: "Exhaust Systems", description: "High-flow titanium setups designed for maximum sound efficiency.", icon: "🔊" },
        { id: 4, title: "Turbo Upgrades", description: "Precision turbo manifolds and high-pressure supercharger kits.", icon: "🌀" },
        { id: 5, title: "Suspension Tuning", description: "Track-focused coilover setups and air-ride management.", icon: "🛠️" },
        { id: 6, title: "Engine Forging", description: "Building bulletproof engines to handle extreme power levels.", icon: "🔥" },
        { id: 7, title: "Brake Systems", description: "Multi-piston calipers and ceramic rotors for stopping power.", icon: "🛑" },
        { id: 8, title: "Dyno Testing", description: "Data logging on our state-of-the-art 4WD dynamometer.", icon: "📈" },
      ]
    },
    contact: { title: 'Establish Contact', subtitle: 'Our specialized team is standing by for consultations.', workshop: 'Workshop Direct', voice: 'Voice Comms', hours: 'Mon-Fri | 09:00 - 18:00', messenger: 'Instant Messenger', support: 'Global Support 24/7', headquarters: 'Headquarters: 124 Performance Way, Tech Valley Complex, CA.', appointment: 'Visitors by appointment only.' },
    footer: { tagline: 'Architects of speed. Engineering the world since 2019.', nav: { home: 'Home', about: 'About Us', garage: 'Our Garage', services: 'Services', contact: 'Contact' }, copy: 'MS REM TEX AUTOMOTIVE • 5 YEAR ANNIVERSARY' }
  },
  ru: {
    nav: { home: 'Главная', about: 'О нас', vehicles: 'Галерея', services: 'Услуги', contact: 'Контакты' },
    hero: { est: 'Основано в 2019 • 5-летний юбилей', title: 'MS REM TEX TUNING', subtitle: 'Мировой стандарт перепрошивки ЭБУ и архитектуры производительности.', gallery: 'Наша Галерея', quote: 'Запрос Цены' },
    news: { cars: 'Машин Тюнинговано', clients: 'Довольных Клиентов', hp: 'Л.С. Разблокировано', wins: 'Побед на Треке', flash: 'НОВОСТЬ:', awards: 'MS REM TEX признан лучшим тюнером мира 2024 года.' },
    about: {
      title: 'История MS REM TEX',
      subtitle: 'От небольшой мастерской до мирового лидера в области тюнинга.',
      story: [
        { year: "Год 1", title: "Основание", description: "Начали как MS REM TEX в небольшой мастерской, специализируясь на прошивке ЭБУ." },
        { year: "Год 2", title: "Рост", description: "Переехали в просторное помещение и собрали первый проект мощностью 1000 л.с." },
        { year: "Год 3", title: "Технологии", description: "Инвестировали в первый полноприводный диностенд в регионе." },
        { year: "Год 4", title: "Эволюция", description: "Запустили отдел по работе с кузовом и карбоновыми деталями." },
        { year: "Год 5", title: "Лидерство", description: "Мировое признание: более 500 тысяч настроенных автомобилей." },
      ],
      quote_title: '5 ЛЕТ НЕПРЕВЗОЙДЕННОЙ МОЩИ',
      quote_sub: "Каждый автомобиль, покидающий наш бокс — это доказательство точности и страсти.",
      btn: 'Начать Проект'
    },
    vehicles: { title_preview: 'Лучшие Проекты', title_full: 'Весь Архив', subtitle: 'Наши самые амбициозные трансформации, настроенные командой MS REM TEX.', masterpieces: '16 Шедевров', cert: 'СЕРТИФИЦИРОВАНО MS REM TEX', premium: 'ПРЕМИУМ СБОРКА', more: 'Открыть Весь Архив' },
    services: {
      title: 'Технический Арсенал',
      subtitle: 'Элитные услуги, созданные для расширения механических границ.',
      tiers: 'Уровни Подготовки:',
      list: [
        { id: 1, title: "Чип-тюнинг", description: "Раскройте скрытый потенциал с прошивками Stage 1, 2 и 3.", icon: "⚡" },
        { id: 2, title: "Кузовные Работы", description: "Аэродинамические обвесы и детали из углеродного волокна.", icon: "🏎️" },
        { id: 3, title: "Выхлопные Системы", description: "Титановые системы, спроектированные для идеального звука.", icon: "🔊" },
        { id: 4, title: "Турбо Нагнетатели", description: "Турбо-коллекторы и комплекты механических нагнетателей.", icon: "🌀" },
        { id: 5, title: "Настройка Подвески", description: "Койловеры для трека и системы управления пневмоподвеской.", icon: "🛠️" },
        { id: 6, title: "Ковка Двигателя", description: "Сборка пуленепробиваемых двигателей для экстремальной мощности.", icon: "🔥" },
        { id: 7, title: "Тормозные Системы", description: "Многопоршневые суппорты и керамические роторы.", icon: "🛑" },
        { id: 8, title: "Диностенд", description: "Проверка показателей на современном 4WD стенде.", icon: "📈" },
      ]
    },
    contact: { title: 'Свяжитесь с Нами', subtitle: 'Наша команда готова к профессиональным консультациям.', workshop: 'Прямая Линия', voice: 'Голосовая Связь', hours: 'Пн-Пт | 09:00 - 18:00', messenger: 'Мессенджер', support: 'Поддержка 24/7', headquarters: 'Штаб-квартира: 124 Performance Way, Tech Valley, CA.', appointment: 'Посещение только по записи.' },
    footer: { tagline: 'Архитекторы скорости. Инженерия мира с 2019 года.', nav: { home: 'Главная', about: 'О нас', garage: 'Гараж', services: 'Услуги', contact: 'Контакты' }, copy: 'MS REM TEX AUTOMOTIVE • 5-ЛЕТНИЙ ЮБИЛЕЙ' }
  },
  uz: {
    nav: { home: 'Asosiy', about: 'Biz haqimizda', vehicles: 'Galereya', services: 'Xizmatlar', contact: 'Kontakt' },
    hero: { est: '2019-yilda tashkil etilgan • 5 yillik yubiley', title: 'MS REM TEX TUNING', subtitle: 'ECU remaping va yuqori samarali arxitekturaning jahon standarti.', gallery: 'Bizning Galereya', quote: 'Narxni Bilish' },
    news: { cars: 'Sozlangan Mashinalar', clients: 'Mamnun Mijozlar', hp: 'Ot Kuchi Ochilgan', wins: 'Trek G\'alabalari', flash: 'XABAR:', awards: 'MS REM TEX 2024-yilning eng yaxshi tyuneri deb topildi.' },
    about: {
      title: 'MS REM TEX Tarixi',
      subtitle: 'Kichik ustaxonadan avtomobil tyuningi bo\'yicha jahon yetakchisigacha.',
      story: [
        { year: "1-yil", title: "Asoslash", description: "MS REM TEX sifatida kichik ustaxonada ECU remaping bilan boshlangan." },
        { year: "2-yil", title: "O'sish", description: "Kattaroq binoga ko'childi va birinchi 1000HP loyihasi yakunlandi." },
        { year: "3-yil", title: "Texnologiya", description: "Mintaqadagi birinchi 4WD dino stendi o'rnatildi." },
        { year: "4-yil", title: "Evolyutsiya", description: "Kuzov va karbon detallari bo'limi ishga tushirildi." },
        { year: "5-yil", title: "Yetakchilik", description: "Dunyo miqyosida tan olingan: 500 mingdan ortiq mashina sozlangan." },
      ],
      quote_title: '5 YILLIK TENGI YO\'Q QUVVAT',
      quote_sub: "Ustaxonamizdan chiqayotgan har bir mashina aniqlik va ehtiros namunasidir.",
      btn: 'Loyihani Boshlash'
    },
    vehicles: { title_preview: 'Eng Yaxshi Loyihalar', title_full: 'To\'liq Arxiv', subtitle: 'MS REM TEX mutaxassislari tomonidan sozlangan eng ulkan loyihalarimiz.', masterpieces: '16 ta Shoxasar', cert: 'MS REM TEX SERTIFIKATI', premium: 'PREMIUM SIFAT', more: 'To\'liq Arxivni Ko\'rish' },
    services: {
      title: 'Texnik Arsenal',
      subtitle: 'Mexanik chegaralarni kengaytirish uchun mo\'ljallangan elita xizmatlar.',
      tiers: 'Tayyorgarlik Bosqichlari:',
      list: [
        { id: 1, title: "Chip-tyuning", description: "Stage 1, 2 va 3 dasturlari bilan yashirin quvvatni oching.", icon: "⚡" },
        { id: 2, title: "Kuzov Ishlari", description: "Aerodinamik obveslar va uglerod tolali detallar.", icon: "🏎️" },
        { id: 3, title: "Chiqarish Tizimlari", description: "Maksimal ovoz va samaradorlik uchun titan tizimlar.", icon: "🔊" },
        { id: 4, title: "Turbo Tizimlar", description: "Turbo-kollektorlar va mexanik supercharger to'plamlari.", icon: "🌀" },
        { id: 5, title: "Podveska Sozlash", description: "Trek uchun koyloverlar va pnevmatik tizimlar.", icon: "🛠️" },
        { id: 6, title: "Dvigatelni Kuchaytirish", description: "Ekstremal quvvat uchun pishiq dvigatel yig'ish.", icon: "🔥" },
        { id: 7, title: "Tormoz Tizimlari", description: "Ko'p porshenli supportlar va keramika rotorlar.", icon: "🛑" },
        { id: 8, title: "Dino Sinovlari", description: "Zamonaviy 4WD stendida ko'rsatkichlarni tekshirish.", icon: "📈" },
      ]
    },
    contact: { title: 'Aloqaga Chiqing', subtitle: 'Mutaxassislarimiz maslahat uchun tayyor.', workshop: 'To\'g\'ridan-to\'g\'ri Aloqa', voice: 'Ovozli Aloqa', hours: 'Du-Ju | 09:00 - 18:00', messenger: 'Messenger', support: '24/7 Qo\'llab-quvvatlash', headquarters: 'Bosh ofis: 124 Performance Way, Tech Valley, CA.', appointment: 'Faqat oldindan yozilish orqali.' },
    footer: { tagline: 'Tezlik arxitektorlari. 2019-yildan beri dunyo muhandisligi.', nav: { home: 'Asosiy', about: 'Biz haqimizda', garage: 'Garaj', services: 'Xizmatlar', contact: 'Kontakt' }, copy: 'MS REM TEX AUTOMOTIVE • 5 YILLIK YUBILEY' }
  }
};

export const GET_VEHICLES = (lang: Language): Vehicle[] => {
  const base = VEHICLES[lang];
  // Generate 16 items for the full gallery from the base 4 provided in the map
  return Array.from({ length: 16 }, (_, i) => ({
    ...base[i % 4],
    id: i + 1,
    name: `${base[i % 4].name} Project #${i + 1}`
  }));
};
