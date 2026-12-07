// Глобальні дані сайту. Усі факти взяті з оригінального сайту turkas.com.ua.

export const site = {
  url: 'https://turkas.com.ua',
  name: 'Адвокат Оксана Туркас',
  person: 'Оксана Туркас',
  tagline: 'Адвокат Оксана Туркас здійснює юридичний захист ваших прав, забезпечує правову підтримку ваших проєктів',
  defaultDescription:
    'Адвокат у Львові Оксана Туркас: сімейні, цивільні, господарські, кримінальні справи, військовий адвокат, ЄСПЛ, договори, юридичний аутсорсинг. Вартість — за домовленістю. Запис на консультацію.',
  address: {
    full: '79041, м. Львів, вул. Окружна 57А, каб. 412',
    street: 'вул. Окружна 57А, каб. 412',
    city: 'Львів',
    postal: '79041',
    mapUrl: 'https://maps.app.goo.gl/uVfwHhFDKNFK3Gzc6',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d10292.675145218549!2d24.03549!3d49.839286!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x93be5c8c0e94b5a6!2z0JDQtNCy0L7QutCw0YIg0YMg0JvRjNCy0L7QstGWINCe0LrRgdCw0L3QsCDQotGD0YDQutCw0YE!5e0!3m2!1suk!2sua!4v1588597416317!5m2!1suk!2sua',
    geo: { lat: 49.839286, lng: 24.03549 },
  },
  phones: [
    { label: 'Vodafone', display: '(095) 822-93-30', tel: '+380958229330', messenger: { name: 'WhatsApp', url: 'https://wa.me/380958229330' } },
    { label: 'Київстар', display: '(098) 387-38-62', tel: '+380983873862', messenger: { name: 'Viber', url: 'viber://chat?number=%2B380983873862' } },
  ],
  email: 'oksana.turkas@gmail.com',
  hours: { weekdays: 'Пн–Пт: 09:00–19:00', weekend: 'Сб–Нд: за домовленістю' },
  facebook: 'https://www.facebook.com/Адвокат-Оксана-Туркас-763701440435526/',
  // Куди відправляється форма заявки. За замовчуванням — PHP-обробник, що
  // постачається разом із сайтом (dist/api/send.php). Якщо хостинг не підтримує
  // PHP — вкажіть URL будь-якого сервісу форм (Formspree, Web3Forms тощо).
  // Якщо відправка недоступна, користувачу пропонуються телефон, месенджери та email.
  formEndpoint: '/api/send.php',
};

// Групи послуг — нова інформаційна архітектура (раніше всі 11 послуг були одним списком).
export const serviceGroups = [
  { id: 'personal', title: 'Особисті справи', short: 'Приватним особам',
    lead: 'Сімейні спори, захист у кримінальних та адміністративних справах, представництво в суді у цивільних справах.' },
  { id: 'military', title: 'Військовим', short: 'Військовослужбовцям',
    lead: 'Захист прав військовослужбовців та військових пенсіонерів: мобілізація, відстрочки, звільнення, виплати.' },
  { id: 'business', title: 'Бізнесу', short: 'Бізнесу',
    lead: 'Господарські спори, договори та юридичний аутсорсинг — супровід компаній і підприємців.' },
  { id: 'international', title: 'Міжнародні питання', short: 'Іноземцям та ЄСПЛ',
    lead: 'Представництво іноземних громадян в Україні, дистанційне оформлення спадщини, звернення до ЄСПЛ.' },
];

// Теми статей (для фільтрації у розділі «Статті»).
export const topics = [
  { id: 'military', title: 'Військовим' },
  { id: 'family', title: 'Сім’я та спадщина' },
  { id: 'property', title: 'Майно та договори' },
  { id: 'court', title: 'Судовий захист' },
  { id: 'foreigners', title: 'Іноземцям' },
  { id: 'work', title: 'Праця та бізнес' },
];

export const postTopics = {
  'groshove-zabezpechennya-vijskovosluzhbovtsya-2': 'military',
  'groshove-zabezpechennya-vijskovosluzhbovtsya': 'military',
  'indeksatsiya-groshovogo-zabezpechennya-vijskovosluzhbovtsya': 'military',
  'indeksuvannya-pensiyi-osib-zvilnenyh-z-vijskovoyi-sluzhby-obmezhennya-maksymalnogo-rozmiru-pensiyi': 'military',
  'konsultatsiya-z-pryvodu-oskarzhennya-rishennya-komisiyi-ttsk-ta-sp-pro-vidmovu-u-nadanni-vidstrochky-shho-roboty-koly-ttsk-ta-sp-ignoruye-zayavu-pro-nadannya-vidstrochky': 'military',
  'odnorazova-groshova-dopomoga-pry-zagybeli-smerti': 'military',
  'odnorazova-groshova-dopomoga-v-razi-poranennya-kontuziyi-kalitstva-invalidnosti-poryadok-dij': 'military',
  'otrymannya-groshovogo-zabezpechennya-chlenamy-sim-yi-vijskovosluzhbovtsiv-yaki-rahuyutsya-znyklymy-bezvisty-perebuvayut-v-poloni': 'military',
  'pidgotovka-zvernennya-do-komisiyi-ttsk-ta-sp-pro-nadannya-vidstrochky': 'military',
  'pidstavy-dlya-vidmovy-u-vyplati-odnorazovoyi-groshovoyi-dopomogy': 'military',
  'pidstavy-zvilnennya-z-vijskovoyi-sluzhby': 'military',
  'povernennya-doplaty-2000-grn': 'military',
  'rozmiry-odnorazovoyi-groshovoyi-dopomogy-pry-poranenni-zahvoryuvanni': 'military',
  'vidstrochka-vid-pryzovu-pid-chas-mobilizatsiyi-zakonom-vstanovleni-pidstavy': 'military',
  'vyplaty-pry-zvilnenni-vijskovoyi-sluzhby': 'military',
  'podil-biznesu-podruzhzhyam': 'family',
  'povazhni-prychyny-propusku-stroku-pryjnyattya-spadshhyny': 'family',
  'rozrahunok-neustojky-peni-za-prostro': 'family',
  'simejni-vidnosyny-bez-reyestratsiyi-pravovyj-status-majna': 'family',
  'styagnennya-alimentiv-za-kordonom': 'family',
  'yak-zdijsnyty-reyestratsiyu-narodzhennya-dytyny': 'family',
  'osnovni-ryzyky-prydbannya-zhytla-na-poch': 'property',
  'ryzyky-ukladennya-poperednogo-dogov': 'property',
  'vydil-chastky-iz-spilnoyi-vlasnosti': 'property',
  'shhodo-mozhlyvosti-rozpodilu-osobovyh-rahunkiv-na-oplatu-zhytlovo-komunalnyh-poslug': 'property',
  'yak-zahystyty-svoyi-interesy-koly-prydbano-tovar-nenalezhnoyi-yakosti': 'property',
  'osoblyvosti-splaty-sudovogo-zboru-u-ts': 'court',
  'sudovi-vytraty-ta-pilgy-shhodo-splaty-s': 'court',
  'zrazok-zayavy-pro-vypravlennya-opysky-u': 'court',
  'nevykonannya-rishen-sudu-po-chornobylskym-pensiyam': 'court',
  'chy-mayut-pravo-na-vidshkoduvannya-shkody': 'court',
  'shho-potribno-pam-yataty-koly-vy-potrapyly-v-dtp': 'court',
  'legalne-perebuvannya-inozemtsiv-v-ukrayini': 'foreigners',
  'povernennya-ta-vydvorennya-inozemtsiv-za-mezhi-ukrayiny': 'foreigners',
  'vizd-gromadyan-rosii-na-terytoriyu-ukrayiny': 'foreigners',
  'perevirka-derzhpratsi-osnovni-momenty': 'work',
  'rozyasnennya-yurysta-shhodo-pratsevlashtu': 'work',
};

// Дублікати оригінального сайту: сторінка генерується (щоб не ламати посилання),
// але не показується у списках і має canonical на основну версію.
export const duplicates = {
  'groshove-zabezpechennya-vijskovosluzhbovtsya': 'groshove-zabezpechennya-vijskovosluzhbovtsya-2',
};

// Зображення для новин (з оригінального сайту).
export const newsImages = {
  'yespl-vyznav-porushennya-konventsiyi-u-spravi-makarenko-ta-inshi-proty-ukrayiny-vid-16-09-2021r': 'news-echr',
  'karantyn-fors-mazhor': 'news-quarantine',
  'zbilshennya-chastky-ukrayinskyh-pisen': 'news-songs',
  'verhovna-rada-pryjnyala-zakon-pro-amni': 'news-amnesty',
  'opublikovano-zminy-do-konstytutsiyi-uk': 'news-constitution',
};

// Переваги — дослівно з блоку «Чому варто обрати адвоката у м. Львів – Оксану Туркас?»
export const principles = [
  'Оперативність', 'Доступні ціни', 'Професіоналізм', 'Відповідальність у роботі', 'Чесність з клієнтами',
  'Уважність до деталей', 'Коректність у спілкуванні', 'Ефективність', 'Індивідуальний підхід', 'Конфіденційність',
];

// Три ключові переваги з блоку «Переваги».
export const advantages = [
  {
    icon: 'shield',
    title: 'Професіоналізм та відповідальність',
    short: 'Справа постійно на контролі адвоката',
    text: 'Високий рівень теоретичних знань, практичного досвіду та професійних навиків адвоката — важливі критерії вибору. Адвокат Оксана Туркас — юрист, що протягом тривалого часу працює у сфері юриспруденції, любить свою роботу, має здобутки в результаті своєї діяльності та відповідально ставиться до кожного клієнта. Обираючи співпрацю, ви завжди будете певні, що вашою справою займаються та постійно тримають її на контролі.',
  },
  {
    icon: 'map',
    title: 'Львів, уся Україна та іноземні клієнти',
    short: 'Відрядження в інші регіони за потреби',
    text: 'Основне місце діяльності — м. Львів, однак якщо інтереси клієнта потребують виїзду в інші регіони України, я завжди готова до відряджень. Окрім того, здійснюю представництво інтересів іноземних громадян в Україні.',
  },
  {
    icon: 'handshake',
    title: 'Надійність, чесність та індивідуальний підхід',
    short: 'Чесні прогнози й чесна оцінка вартості',
    text: 'Кожен клієнт для мене дуже важливий та особливий, тому я завжди намагаюсь віднайти індивідуальний підхід. Одна з моїх переваг — чесність у співпраці: чесність у вчинках, у прогнозах щодо руху справи та в оцінці вартості послуг адвоката. Зі мною надійно та оперативно.',
  },
];
