export const MENU_CATEGORIES = [
  {
    id: 'nonushta',
    image: '/images/menu-breakfast.jpg',
    titles: {
      uz: 'Nonushtalar',
      ru: 'Завтраки',
      en: 'Breakfast',
    },
    description: {
      uz: 'Har kuni soat 08:00 dan 13:00 gacha yangi pishirilgan kruassanlar, Benedikt tuxumlari va mualliflik kofelari.',
      ru: 'Ежедневно с 08:00 до 13:00: свежие круассаны, яйца Бенедикт и авторский кофе.',
      en: 'Daily from 08:00 to 13:00: freshly baked croissants, Eggs Benedict, and artisan coffee.',
    },
    sections: [
      {
        name: { uz: 'Mualliflik nonushtalari', ru: 'Авторские завтраки', en: 'Signature Breakfast' },
        items: [
          { name: { uz: 'Qizil ikra va losos bilan Benedikt tuxumi', ru: 'Яйца Бенедикт с лососем и красной икрой', en: 'Eggs Benedict with Salmon & Red Caviar' }, weight: '240 g', price: '185 000', image: '/images/menu-breakfast.jpg' },
          { name: { uz: 'Truffel moyli skrambl va briosh', ru: 'Скрэмбл с трюфельным маслом на бриоши', en: 'Truffle Scramble on Brioche' }, weight: '210 g', price: '145 000', image: '/images/menu-breakfast.jpg' },
          { name: { uz: 'Toshkentcha milliy nonushta to‘plami', ru: 'Ташкентский завтрак сет', en: 'Tashkent Heritage Breakfast Set' }, weight: '420 g', price: '260 000', image: '/images/menu-breakfast.jpg' },
          { name: { uz: 'Mevali vanil sirniklari va qaymoq', ru: 'Сырники с ягодами и фермерской сметаной', en: 'Cottage Cheese Pancakes with Berries' }, weight: '250 g', price: '125 000', image: '/images/menu-desserts.jpg' },
        ],
      },
    ],
  },
  {
    id: 'lanch',
    image: '/images/menu-lunch.jpg',
    titles: {
      uz: 'Biznes-lanch',
      ru: 'Обеды',
      en: 'Business Lunch',
    },
    description: {
      uz: 'Ish kunlari 12:00 dan 16:00 gacha muvozanatli ishbilarmon tushlik to‘plamlari.',
      ru: 'По будням с 12:00 до 16:00: сбалансированные деловые обеды от шеф-повара.',
      en: 'Weekdays 12:00 – 16:00: curated executive lunch courses by our Executive Chef.',
    },
    sections: [
      {
        name: { uz: 'Tushlik to‘plamlari', ru: 'Обеденные сеты', en: 'Executive Lunch Sets' },
        items: [
          { name: { uz: 'Salat, krem-sho‘rva va dengiz olabug‘asi', ru: 'Салат, крем-суп и дорадо на гриле', en: 'Salad, Velouté Soup & Grilled Sea Bream' }, weight: '580 g', price: '295 000', image: '/images/menu-lunch.jpg' },
          { name: { uz: 'Burrata salati va mol go‘shtidan medalyon', ru: 'Салат с бурратой и медальон из говядины', en: 'Burrata Salad & Beef Tenderloin Medallion' }, weight: '550 g', price: '320 000', image: '/images/menu-main.jpg' },
        ],
      },
    ],
  },
  {
    id: 'asosiy',
    image: '/images/menu-main.jpg',
    titles: {
      uz: 'Asosiy menyu',
      ru: 'Основное',
      en: 'Main Menu',
    },
    description: {
      uz: 'O‘rta Yer dengizi klassikasi, Josper ko‘mir pechida pishirilgan steyklar va Raw Bar.',
      ru: 'Средиземноморская классика, блюда на древесном угле Josper и свежий Raw Bar.',
      en: 'Modern Mediterranean classics, Josper charcoal-grilled prime cuts, and fresh Raw Bar.',
    },
    sections: [
      {
        name: { uz: 'Raw Bar va Sovuq gazaklar', ru: 'Raw Bar и Холодные закуски', en: 'Raw Bar & Cold Appetizers' },
        items: [
          { name: { uz: 'Truffel ponzu sousida sariqquyruq krudosi', ru: 'Крудо из хамачи с трюфельным понзу', en: 'Yellowtail Crudo with Truffle Ponzu' }, weight: '160 g', price: '285 000', image: '/images/menu-lunch.jpg' },
          { name: { uz: 'Qora ikra bilan marmar mol go‘shti tartari', ru: 'Тартар из мраморной говядины с черной икрой', en: 'Prime Beef Tartare with Oscietra Caviar' }, weight: '190 g', price: '340 000', image: '/images/about-cuisine.jpg' },
          { name: { uz: 'Strachattella va qovurilgan anjir salati', ru: 'Страчателла с печеным инжиром и фисташками', en: 'Stracciatella with Roasted Figs & Pistachio' }, weight: '220 g', price: '195 000', image: '/images/menu-lunch.jpg' },
          { name: { uz: 'Sashimi assortisi (Losos, Tunets, Grebeshok)', ru: 'Ассорти сашими (Лосось, Тунец, Гребешок)', en: 'Grand Sashimi Platter' }, weight: '280 g', price: '460 000', image: '/images/menu-lunch.jpg' },
        ],
      },
      {
        name: { uz: 'Ko‘mir grili va Asosiy taomlar', ru: 'Робата-гриль и Основные блюда', en: 'Robata Grill & Mains' },
        items: [
          { name: { uz: 'Anorli glazurda qo‘zi qovurg‘asi (Rack of Lamb)', ru: 'Каре ягненка на углях с гранатовой глазурью', en: 'Charcoal Rack of Lamb with Pomegranate Glaze' }, weight: '320 g', price: '390 000', image: '/images/about-cuisine.jpg' },
          { name: { uz: 'Quruq yetiltirilgan Ribeye steyki (Prime)', ru: 'Стейк Рибай сухой выдержки (Prime)', en: 'Dry-Aged Prime Ribeye Steak' }, weight: '350 g', price: '590 000', image: '/images/menu-main.jpg' },
          { name: { uz: 'Saffronli rizo bilan yovvoyi Sibas', ru: 'Дикий сибас с шафранным ризотто', en: 'Wild Sea Bass with Saffron Risotto' }, weight: '340 g', price: '420 000', image: '/images/menu-main.jpg' },
          { name: { uz: 'Qora truffelli uy talatellisi', ru: 'Домашнее тальятелле с черным трюфелем', en: 'Artisan Tagliatelle with Black Truffle' }, weight: '260 g', price: '290 000', image: '/images/menu-lunch.jpg' },
        ],
      },
    ],
  },
  {
    id: 'bolalar',
    image: '/images/menu-kids.jpg',
    titles: {
      uz: 'Bolalar menyusi',
      ru: 'Детское меню',
      en: 'Kids Menu',
    },
    description: {
      uz: 'Kichik mehmonlarimiz uchun tabiiy va mazali taomlar.',
      ru: 'Полезные и вкусные блюда из отборных продуктов для маленьких гостей.',
      en: 'Wholesome, joyful dishes crafted for our youngest guests.',
    },
    sections: [
      {
        name: { uz: 'Kichik gurmanlar uchun', ru: 'Для юных гурманов', en: 'For Little Gourmets' },
        items: [
          { name: { uz: 'Tovuq filesidan mini kotlet va kartoshka pyuresi', ru: 'Куриные котлетки с воздушным пюре', en: 'Tender Chicken Cutlets & Mashed Potato' }, weight: '220 g', price: '110 000', image: '/images/menu-kids.jpg' },
          { name: { uz: 'Qaymoqli mini pasta va parmezan', ru: 'Сливочная мини-паста с пармезаном', en: 'Creamy Mini Pasta with Parmesan' }, weight: '200 g', price: '95 000', image: '/images/menu-kids.jpg' },
        ],
      },
    ],
  },
  {
    id: 'desertlar',
    image: '/images/menu-desserts.jpg',
    titles: {
      uz: 'Desertlar',
      ru: 'Десерты',
      en: 'Desserts',
    },
    description: {
      uz: 'Qandolatchilik ustamizdan mualliflik desertlari va fransuz klassikasi.',
      ru: 'Авторские десерты от шеф-кондитера и безупречная французская классика.',
      en: 'Signature patisserie creations and timeless European classics.',
    },
    sections: [
      {
        name: { uz: 'Mualliflik shirinliklari', ru: 'Авторские десерты', en: 'Signature Patisserie' },
        items: [
          { name: { uz: 'Oltin bargli shokoladli fondan va vanil muzqaymoq', ru: 'Шоколадный фондан с сусальным золотом', en: 'Gold-Leaf Valrhona Chocolate Fondant' }, weight: '170 g', price: '145 000', image: '/images/menu-desserts.jpg' },
          { name: { uz: 'Pista va malinali Mille-Feuille', ru: 'Мильфей с фисташкой и свежей малиной', en: 'Pistachio & Fresh Raspberry Mille-Feuille' }, weight: '185 g', price: '155 000', image: '/images/menu-desserts.jpg' },
          { name: { uz: 'San-Sebastyan kuydirilgan chizkeyk', ru: 'Чизкейк Сан-Себастьян с соленой карамелью', en: 'Basque Burnt Cheesecake with Salted Caramel' }, weight: '200 g', price: '135 000', image: '/images/menu-desserts.jpg' },
        ],
      },
    ],
  },
  {
    id: 'bar',
    image: '/images/menu-bar.jpg',
    titles: {
      uz: 'Bar',
      ru: 'Бар',
      en: 'Bar',
    },
    description: {
      uz: 'Toshkent kechalari uchun yaratilgan mualliflik kokteyllari va noyob spirtli ichimliklar.',
      ru: 'Авторские коктейли, премиальные спирты и освежающие безалкогольные миксы.',
      en: 'Bespoke signature cocktails, rare spirits, and botanical zero-proof elixirs.',
    },
    sections: [
      {
        name: { uz: 'Mualliflik kokteyllari', ru: 'Авторские коктейли', en: 'Signature Cocktails' },
        items: [
          { name: { uz: 'Toshkent Sunset (Anor, Za’faron, Yuzu)', ru: 'Ташкентский Закат (Гранат, Шафран, Юдзу)', en: 'Tashkent Sunset (Pomegranate, Saffron, Yuzu)' }, weight: '160 ml', price: '150 000', image: '/images/menu-bar.jpg' },
          { name: { uz: 'Silk Road Negroni (Qora smorodina, Vermut)', ru: 'Шелковый Негрони', en: 'Silk Road Reserve Negroni' }, weight: '120 ml', price: '165 000', image: '/images/menu-bar.jpg' },
          { name: { uz: 'Velvet Espresso Martini', ru: 'Вельвет Эспрессо Мартини', en: 'Velvet Espresso Martini' }, weight: '140 ml', price: '155 000', image: '/images/menu-bar.jpg' },
        ],
      },
    ],
  },
  {
    id: 'vino',
    image: '/images/menu-wine.jpg',
    titles: {
      uz: 'Vino kartasi',
      ru: 'Винная карта',
      en: 'Wine List',
    },
    description: {
      uz: 'Fransiya, Italiya, Ispaniya va O‘zbekistonning sara kolleksion vinolari.',
      ru: 'Тщательно отобранная коллекция редких вин Старого и Нового Света.',
      en: 'Curated cellar of Grand Cru vintages and boutique Old & New World estates.',
    },
    sections: [
      {
        name: { uz: 'Shampan va Qizil vinolar', ru: 'Шампанское и Красные вина', en: 'Champagne & Reserve Reds' },
        items: [
          { name: { uz: 'Dom Pérignon Vintage Brut (Shisha)', ru: 'Dom Pérignon Vintage Brut (750 ml)', en: 'Dom Pérignon Vintage Brut (750 ml)' }, weight: '750 ml', price: '5 800 000', image: '/images/menu-wine.jpg' },
          { name: { uz: 'Antinori Tignanello Toscana IGT', ru: 'Antinori Tignanello Toscana IGT', en: 'Antinori Tignanello Toscana IGT' }, weight: '750 ml', price: '3 900 000', image: '/images/menu-wine.jpg' },
          { name: { uz: 'Chablis Premier Cru (Bokalla)', ru: 'Chablis Premier Cru (По бокалам)', en: 'Chablis Premier Cru (By the Glass)' }, weight: '150 ml', price: '240 000', image: '/images/menu-wine.jpg' },
        ],
      },
    ],
  },
  {
    id: 'lounge',
    image: '/images/menu-lounge.jpg',
    titles: {
      uz: 'Lounge & Choy',
      ru: 'Чайная карта',
      en: 'Tea & Lounge',
    },
    description: {
      uz: 'Noyob xitoy va tog‘ o‘tlaridan choy marosimlari hamda eksklyuziv lounge atmosferasi.',
      ru: 'Редкие сорта высокогорного чая, авторские сборы и атмосфера вечернего лаунжа.',
      en: 'Rare single-estate teas, botanical infusions, and late-evening terrace lounge.',
    },
    sections: [
      {
        name: { uz: 'Choy marosimi va Lounge', ru: 'Чайная коллекция', en: 'Artisan Tea Collection' },
        items: [
          { name: { uz: 'O‘zbek za’faroni va tog‘ asalidan choy', ru: 'Высокогорный чай с шафраном и медом', en: 'Saffron & Mountain Honey Infusion' }, weight: '700 ml', price: '130 000', image: '/images/menu-lounge.jpg' },
          { name: { uz: 'Da Hong Pao imperatorlik uluni', ru: 'Императорский улун Да Хун Пао', en: 'Imperial Da Hong Pao Oolong' }, weight: '600 ml', price: '175 000', image: '/images/menu-lounge.jpg' },
        ],
      },
    ],
  },
];

export const BANQUET_ZONES = [
  {
    floor: { uz: 'Birinchi qavat', ru: 'Первый этаж', en: 'First Floor' },
    halls: [
      { name: { uz: 'Ipak Yo‘li zali', ru: 'Зал «Шелковый путь»', en: 'Silk Road Hall' }, capacity: { uz: '50 mehmongacha', ru: 'до 50 гостей', en: 'up to 50 guests' } },
      { name: { uz: 'Sharqona bog‘ zali', ru: 'Восточный сад', en: 'Oriental Garden Hall' }, capacity: { uz: '78 mehmongacha', ru: 'до 78 гостей', en: 'up to 78 guests' } },
      { name: { uz: 'Patio zal', ru: 'Патио', en: 'Patio Lounge' }, capacity: { uz: '44 mehmongacha', ru: 'до 44 гостей', en: 'up to 44 guests' } },
    ],
  },
  {
    floor: { uz: 'Ikkinchi qavat', ru: 'Второй этаж', en: 'Second Floor' },
    halls: [
      { name: { uz: 'Panoramali zal', ru: 'Панорамный зал', en: 'Panoramic Hall' }, capacity: { uz: '48 mehmongacha', ru: 'до 48 гостей', en: 'up to 48 guests' } },
      { name: { uz: 'Toshkent yozgi terrasasi', ru: 'Терраса Ташкент', en: 'Tashkent Grand Terrace' }, capacity: { uz: '86 mehmongacha', ru: 'до 86 гостей', en: 'up to 86 guests' } },
    ],
  },
  {
    floor: { uz: 'VIP xonalar', ru: 'VIP-пространства', en: 'Private VIP Suites' },
    halls: [
      { name: { uz: 'Buyuk Ipak VIP', ru: 'VIP Grand', en: 'Grand VIP Suite' }, capacity: { uz: '16 mehmongacha', ru: 'до 16 гостей', en: 'up to 16 guests' } },
      { name: { uz: 'Elit Lounge VIP', ru: 'VIP Lounge', en: 'Executive VIP Room' }, capacity: { uz: '12 mehmongacha', ru: 'до 12 гостей', en: 'up to 12 guests' } },
      { name: { uz: 'Shaxsiy kabinet VIP', ru: 'Приватный кабинет', en: 'Private Cabinet' }, capacity: { uz: '10 mehmongacha', ru: 'до 10 гостей', en: 'up to 10 guests' } },
    ],
  },
];

export const NEWS_ITEMS = [
  {
    id: 1,
    date: '24 DEKABR • 20:00',
    image: '/images/news-jazz.jpg',
    title: {
      uz: 'Qishki Gala-kecha: Jonli Jazz va Somelye kechasi',
      ru: 'Зимний Гала-ужин: Живой джаз и вечер сомелье',
      en: 'Winter Gala Evening: Live Jazz & Sommelier Tasting',
    },
    summary: {
      uz: 'TOSHKENT restoranining asosiy zalida maxsus 5 bosqichli degustatsiya menyusi va jonli saksofon sadolari.',
      ru: 'Специальное дегустационное меню из 5 перемен блюд под аккомпанемент живого джаза в главном зале.',
      en: 'An intimate 5-course chef tasting paired with vintage pours and live saxophone in our main salon.',
    },
  },
  {
    id: 2,
    date: 'HAR JUMA • 21:00',
    image: '/images/news-chef.jpg',
    title: {
      uz: 'Toshkent City kechalari: Resident DJ & O‘rta Yer dengizi grili',
      ru: 'Вечера в Tashkent City: Resident DJ и блюда на углях',
      en: 'Tashkent City Nights: Resident DJ & Charcoal Showcase',
    },
    summary: {
      uz: 'Ikkinchi qavat terrasamizda mualliflik kokteyllari, chuqur lounge musiqasi va ochiq olovda taomlar.',
      ru: 'Авторские коктейли на террасе второго этажа, глубокий лаунж и открытый огонь кухни Josper.',
      en: 'Curated signature cocktails on our second-floor terrace with deep lounge sets and open-fire specials.',
    },
  },
  {
    id: 3,
    date: 'YANGI MAVSUM',
    image: '/images/about-cuisine.jpg',
    title: {
      uz: 'Bosh oshpazdan qishki menyu taqdimoti',
      ru: 'Презентация нового зимнего меню от шефа',
      en: 'New Winter Menu Debut by Our Executive Chef',
    },
    summary: {
      uz: 'Qora truffel, yovvoyi dengiz mahsulotlari va mahalliy organik masalliqlar uyg‘unligi.',
      ru: 'Сочетание черного трюфеля, свежих морепродуктов и отборных локальных продуктов.',
      en: 'A refined harmony of black truffle, wild-caught seafood, and prized Uzbek seasonal harvest.',
    },
  },
  {
    id: 4,
    date: '08:00 — 13:00',
    image: '/images/menu-breakfast.jpg',
    title: {
      uz: 'TOSHKENTda tonggi nonushtalar madaniyati',
      ru: 'Культура неспешных завтраков в TOSHKENT',
      en: 'The Art of Morning Breakfast at TOSHKENT',
    },
    summary: {
      uz: 'Shisha ayvonda quyosh nuri ostida yangi pishiriqlar va shahar markazidagi eng nafis tong.',
      ru: 'Свежая выпечка и авторский кофе под мягким утренним светом панорамного зала.',
      en: 'Artisan viennoiserie, specialty roasts, and sunlit mornings overlooking Tashkent City.',
    },
  },
];

export const GALLERY_IMAGES = [
  { id: 1, src: '/images/hero-interior.jpg', caption: { uz: 'Asosiy ikki qavatli zal interyeri', ru: 'Интерьер основного двухуровневого зала', en: 'Two-Story Main Dining Salon' } },
  { id: 2, src: '/images/banquet-hall.jpg', caption: { uz: 'Billur qandilli tantanali banket zali', ru: 'Банкетный зал с хрустальной люстрой', en: 'Crystal Chandelier Banquet Hall' } },
  { id: 3, src: '/images/gallery-bar.jpg', caption: { uz: 'Marmar peshtaxtali mualliflik bar zonasi', ru: 'Мраморная барная стойка и лаунж', en: 'Marble Cocktail Bar & Lounge' } },
  { id: 4, src: '/images/about-cuisine.jpg', caption: { uz: 'Josper ko‘mir pechida pishgan mualliflik taom', ru: 'Авторское блюдо с древесного угля', en: 'Josper Charcoal Signature Dish' } },
  { id: 5, src: '/images/gallery-terrace.jpg', caption: { uz: 'Toshkent City manzarali kechki terrasa', ru: 'Вечерняя терраса с видом на Tashkent City', en: 'Evening Terrace Overlooking Tashkent City' } },
  { id: 6, src: '/images/menu-wine.jpg', caption: { uz: 'Shaxsiy vino xonasi va kolleksiya', ru: 'Приватная винная комната и коллекция', en: 'Private Wine Cellar Collection' } },
];

export const HERO_VIDEOS = [
  '/videos/toshkent-hero-2.mp4',
  '/videos/toshkent-hero.mp4',
  '/videos/toshkent-hero-3.mp4',
];
