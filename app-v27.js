const EVENTS = [
  {
    id: "sibiryak-futsal-dec5",
    title: "Сибиряк — Норильск",
    venue: "Центр мини-футбола «Сибиряк»",
    address: "Аэропорт, 88/1",
    category: "sports",
    startsAt: "2026-12-05T15:00:00+07:00",
    description: "Футзал. Ответный матч четвертьфинала Кубка России. Билеты проданы. Ссылка на трансляцию есть в анонсе клуба.",
    availability: "sold_out",
    url: "https://pmfc-sibiryak.ru/news/5-dekabrya-otvetnyj-match-%C2%BC-finala-kubka-rossii-s-nikelem/"
  },

  {
    id: "new-drawings-opening",
    title: "Открытие выставки «Новые рисунки»",
    venue: "Центр культуры ЦК19",
    address: "ул. Свердлова, 13",
    category: "exhibitions",
    description: "Графика новосибирского художника Александра Беляева.",
    url: "https://cc19.ru/product/novye-risunki-aleksandr-belyaev/",
    startsAt: "2026-11-27T18:00:00+07:00"
  },
  {
    id: "eva-exoplanets",
    title: "Ева. В поисках экзопланет",
    venue: "Большой новосибирский планетарий",
    address: "ул. Ключ-Камышенское Плато, 1/1",
    category: "other",
    description: "Открывающая лекция о планетах у других звёзд и полнокупольный фильм. 12+.",
    url: "https://nebo-nsk.ru/events/4330",
    startsAt: "2026-11-27T18:00:00+07:00"
  },
  {
    id: "meshane",
    title: "Мещане",
    venue: "Театр «Красный факел»",
    address: "ул. Ленина, 19",
    category: "stage",
    description: "Пьеса Максима Горького о семейном конфликте на Большой сцене. 16+.",
    url: "https://red-torch.ru/program/info/meshane/",
    startsAt: "2026-11-27T18:30:00+07:00"
  },
  {
    id: "twenty-days-without-war",
    title: "Двадцать дней без войны",
    venue: "Театр «Красный факел»",
    address: "ул. Ленина, 19",
    category: "stage",
    description: "Спектакль по повести Константина Симонова на Малой сцене. 16+.",
    url: "https://red-torch.ru/program/info/dvadtsat_dney_bez_voyny/",
    startsAt: "2026-11-27T19:00:00+07:00"
  },
  {
    id: "earth-space-saturday",
    title: "Шоу экспериментов «Земля — космос»",
    venue: "Большой новосибирский планетарий",
    address: "ул. Ключ-Камышенское Плато, 1/1",
    category: "family",
    description: "Интерактивное научное шоу. 6+.",
    url: "https://nebo-nsk.ru/events/3882",
    startsAt: "2026-11-28T12:00:00+07:00",
    additionalStarts: ["2026-11-28T14:00:00+07:00", "2026-11-28T16:00:00+07:00"]
  },
  {
    id: "mosaic-with-adelaida-rosh",
    title: "Мозаика с Аделаидой Рош",
    venue: "Центр культуры ЦК19",
    address: "ул. Свердлова, 13",
    category: "workshops",
    description: "Создайте свою мозаику и поговорите с художницей о её работе. 16+.",
    photos: [{ url: "https://kulturansk.ru/upload/iblock/81c/f80h0ib8ftvlk94d0kcvsb9rbrqngmz8/0crHALskiBO8J7r0Lk0jaPcSugKy0Dev74ozq47EHBFgKHIlDRFZEGb0R5wnBVHja8dz2ow8yQrPMxK9j8YwaZ5M.jpg", alt: "Фото из анонса мастер-класса по мозаике" }],
    photoCredit: "Фото из анонса «Культуры Новосибирска»",
    photoSource: "https://kulturansk.ru/events/vstrechi-lektsii-master-klassy/master-klass-adelaidy-rosh-sozdanie-avtorskoy-mozaiki/",
    galleryUrl: "https://kulturansk.ru/projects/avtorskie-kolonki/smotret-znachit-chuvstvovat-i-trogat-mozaichnyy-mir-adelaidy-rosh/",
    galleryLabel: "Фото работ художницы с выставки",
    url: "https://cc19.ru/product/avtorskij-master-klass-hudozhnika-mozaichista-adelaidy-rosh/",
    startsAt: "2026-11-28T15:00:00+07:00",
    price: 5000
  },
  {
    id: "giselle",
    title: "Жизель, или Вилисы",
    venue: "НОВАТ",
    address: "Красный проспект, 36",
    category: "stage",
    description: "Романтический балет в двух действиях на Большой сцене. 6+.",
    url: "https://novat.ru/news/news_media/narodnaya_artistka_rossii_ekaterina_krysanova_ostalos_ne_tak_mnogo_spektakley_s_nastoyashchey_zhensk/",
    startsAt: "2026-11-28T15:00:00+07:00"
  },
  {
    id: "pygmalion",
    title: "Пигмалион",
    venue: "Театр «Красный факел»",
    address: "ул. Ленина, 19",
    category: "stage",
    description: "Постановка Кирилла Вытоптова по мотивам пьесы Бернарда Шоу. 16+.",
    url: "https://red-torch.ru/program/info/pigmalion/",
    startsAt: "2026-11-28T18:00:00+07:00"
  },
  {
    id: "christmas-traditions",
    title: "Рождественские традиции",
    venue: "Российско-Немецкий Дом",
    address: "ул. Ядринцевская, 68",
    category: "workshops",
    description: "Экскурсия, лекция об Адвенте и мастер-класс по созданию рождественского венка.",
    url: "https://nornd.ru/novosibirskij-oblastnoj-rossijsko-nemetskij-dom-predstavlyaet-kulturnye-sobytiya-po-pushkinskoj-karte/",
    startsAt: "2026-11-29T12:00:00+07:00",
    price: 1000
  },
  {
    id: "earth-space-sunday",
    title: "Шоу экспериментов «Земля — космос»",
    venue: "Большой новосибирский планетарий",
    address: "ул. Ключ-Камышенское Плато, 1/1",
    category: "family",
    description: "Интерактивное научное шоу. 6+.",
    url: "https://nebo-nsk.ru/events/3882",
    startsAt: "2026-11-29T12:00:00+07:00",
    additionalStarts: ["2026-11-29T14:00:00+07:00", "2026-11-29T16:00:00+07:00"]
  },
  {
    id: "novosibirsk-dictation",
    title: "Новосибирский диктант",
    venue: "Музей космонавтики им. Ю. В. Кондратюка",
    address: "ул. Советская, 24",
    category: "other",
    description: "Диктант и лекция об архитекторе Андрее Крячкове. Нужна предварительная регистрация. Для участников старше 12 лет.",
    url: "https://www.welcome-novosibirsk.ru/events/novosibirskiy_diktant_posvyatyat_150_letiyu_arkhitektora_andreya_kryachkova/",
    startsAt: "2026-11-29T14:00:00+07:00",
    additionalStarts: ["2026-11-29T16:00:00+07:00"],
    price: 0,
    priceLabel: "Бесплатно по регистрации"
  },
  {
    id: "cosmic-address",
    title: "Космический адрес землян",
    venue: "Большой новосибирский планетарий",
    address: "ул. Ключ-Камышенское Плато, 1/1",
    category: "other",
    description: "Лекция под куполом о месте Земли во Вселенной. 12+.",
    url: "https://nebo-nsk.ru/events/4816",
    startsAt: "2026-11-29T16:00:00+07:00"
  },
  {
    id: "prince-and-pauper",
    title: "Принц и нищий",
    venue: "Театр «Глобус»",
    address: "ул. Каменская, 1",
    category: "stage",
    description: "Спектакль по Марку Твену на Малой сцене. 12+, театр рекомендует зрителям от 14 лет.",
    url: "https://globus-nsk.ru/spektakli/prints-i-nishchiy/",
    startsAt: "2026-11-29T17:00:00+07:00"
  }
];

const PLACES = [
  {
    id: "rafael-versions",
    title: "Рафаэль. Версии",
    venue: "Новосибирский художественный музей",
    address: "ул. Свердлова, 10",
    category: "exhibitions",
    description: "Выставка работ, вдохновлённых творчеством Рафаэля.",
    url: "https://nsartmuseum.ru/events/exhibitions/detail/rafael-versii/",
    endsOn: "2027-03-14",
    scheduleLabel: "Вт–чт 11:00–19:00, пт–вс 11:00–20:00 · до 14 марта",
    price: 650,
    priceLabel: "650 ₽ полный · 550 ₽ льготный"
  },
  {
    id: "time-to-collect-stones",
    title: "Время собирать камни",
    venue: "Музей природы",
    address: "Вокзальная магистраль, 11",
    category: "exhibitions",
    description: "Выставка о коллекционировании минералов. 0+.",
    url: "https://youmuseum.ru/exhibitions/vremya-sobirat-kamni/",
    endsOn: "2026-12-06",
    scheduleLabel: "Ср–пт 10:00–18:00, сб–вс 11:00–19:00 · до 6 декабря",
    price: 100,
    priceLabel: "100 ₽ полный · 50 ₽ льготный"
  },
  {
    id: "ancient-siberia",
    title: "Сибирь в древности",
    venue: "Новосибирский краеведческий музей",
    address: "Красный проспект, 23",
    category: "exhibitions",
    description: "Постоянная экспозиция о ранней истории Сибири и жизни её коренных народов.",
    url: "https://youmuseum.ru/exhibitions/sibir-v-drevnosti/",
    scheduleLabel: "Ср, пт 10:00–18:00, чт 12:00–20:00, сб–вс 11:00–19:00"
  },
  {
    id: "delfinia-oceanarium",
    title: "Выставка морских рыб",
    venue: "Океанариум «Дельфиния»",
    address: "ул. Жуковского, 100/4",
    category: "family",
    description: "Морские аквариумы и подводный тоннель.",
    url: "https://delfinary.ru/oceanarium/",
    scheduleLabel: "Ежедневно 10:00–20:00, кроме санитарных дней"
  }
];

const FOOD_CUISINES = {
  panasian: "Паназиатская", japanese: "Японская", asian: "Азиатская",
  european: "Европейская", italian: "Итальянская", russian: "Русская", siberian: "Сибирская",
  georgian: "Грузинская", caucasian: "Кавказская", centralAsian: "Среднеазиатская",
  middleEastern: "Ближневосточная", maghreb: "Магрибская", mexican: "Мексиканская",
  american: "Американская", signature: "Авторская",
  vietnamese: "Вьетнамская", korean: "Корейская", thai: "Тайская", armenian: "Армянская",
  azerbaijani: "Азербайджанская", german: "Немецкая", mediterranean: "Средиземноморская",
  home: "Домашняя", buryat: "Бурятская",
  chinese: "Китайская", indian: "Индийская", uzbek: "Узбекская",
};

const BAR_FORMATS = {
  cocktail: "Коктейльный бар", wine: "Винный бар", pub: "Паб", craft: "Крафтовое пиво",
  brewery: "Бар-пивоварня", gastro: "Гастробар / рестобар", infusions: "Настойки и рюмочные",
  dance: "Танцевальный бар", music: "Бар с концертами", karaoke: "Караоке-бар",
  broadcast: "Спортивные трансляции",
  shopBar: "Магазин-бар", sparkling: "Бар игристого вина", lounge: "Лаундж-бар",
  lobby: "Лобби-бар", cafeBar: "Кафе-бар",
};

// Specializations are taken from the venue descriptions and linked menus.
const VENUE_CUISINES = {
  kardamon: ["middleEastern", "maghreb", "asian"],
  puppenhaus: ["siberian"], "sibir-sibir": ["siberian"], beerman: ["siberian"],
  "taqueria-del-centro": ["mexican"], "tehnikum-nsk": ["signature"],
  "yohoho-studencheskaya": ["siberian"], "kuragadivan-aura": ["centralAsian", "caucasian"],
  syrovarnya: ["italian"], "beerman-grill": ["european"], baranjar: ["centralAsian", "georgian"],
  "sparks-home": ["russian"], "gusi-akadem": ["european"],
  aziatish: ["panasian"], "mint-karas-center": ["panasian"], shikary: ["panasian"],
  "nemo-sov": ["panasian"], "sabai-akadem": ["panasian"],
  "aji-kitchen": ["japanese", "panasian"],
  morricone: ["italian"], bellucci: ["italian"], "testu-mesto": ["italian"],
  "perchini-aura": ["italian"], "gusi-pizza": ["italian"], chuchvara: ["centralAsian"],
  "adjiki-akadem": ["caucasian", "georgian"], tvishi: ["georgian"], "hleb-nino": ["georgian"],
  "marfa-akadem": ["european", "russian", "caucasian"], "spot-akadem": ["american"],
  "invino-kamenskaya": ["european", "signature"], "hygge-wine": ["european"],
};

const VENUE_BAR_FORMATS = {
  "friends-bar": ["cocktail"], "nobody-knows": ["cocktail"],
  "krysha-bar": ["cocktail", "dance", "music"],
  "yohoho-studencheskaya": ["craft", "brewery", "broadcast"], "druzya-studencheskaya": ["gastro", "karaoke"],
  "double-dog": ["pub", "craft", "brewery"], "artpub-akadem": ["pub", "music"], "art-pab-akadem": ["pub", "music"],
  "hands-up": ["dance"], "mishka-bar": ["dance"], "bar-ist": ["dance"], "dom-rm": ["music"],
  ryumkyy: ["infusions", "music"], "lozhkin-barmuseum": ["infusions"], "levsha-gastrobar": ["gastro", "infusions"],
  shamrock: ["pub"], "clever-center": ["pub", "music"], "clever-akadem": ["pub"],
  rooks: ["pub", "craft"], "harats-sovetskaya": ["pub"], "gusi-akadem": ["brewery"], maximilians: ["brewery", "music"],
  "premium-wine": ["wine"], "invino-kamenskaya": ["wine"], "hygge-wine": ["wine", "gastro"],
  "oblast-berdsk-parus-lobby": ["lobby", "cocktail"],
  "oblast-berdsk-clever-pub": ["pub"], "oblast-berdsk-nochnoy": ["karaoke", "dance"],
  "oblast-kuibyshev-johnny-b": ["karaoke"],
};

const CUISINE_GROUPS = {
  asian: ["panasian", "japanese", "vietnamese", "korean", "thai", "chinese", "indian"],
  european: ["italian", "german", "mediterranean"],
  caucasian: ["georgian", "armenian", "azerbaijani"],
  centralAsian: ["uzbek"],
};

const BAR_FORMAT_GROUPS = { wine: ["sparkling"] };
const foodCategories = ["dining", "coffee", "bars"];
const FOOD_FORMATS = {
  pizzeria: "Пиццерии", canteen: "Столовые", shawarma: "Шаурмичные",
  snackBar: "Закусочные", foodCourt: "Фуд-корты и фуд-холлы",
  cafe: "Кафе", restaurant: "Рестораны",
};
const FOOD_SERVICES = { dineIn: "Поесть на месте", takeaway: "Самовывоз", delivery: "Доставка" };

function venueFoodFormat(item) {
  if (item.foodFormat) return item.foodFormat;
  if (item.category !== "dining") return "";
  const type = item.venueType || "";
  if (/пиццери/i.test(type)) return "pizzeria";
  if (/столов|самообслуживан/i.test(type)) return "canteen";
  if (/шаурм/i.test(type)) return "shawarma";
  if (/фуд[- ]?(?:корт|холл)/i.test(type)) return "foodCourt";
  if (/закусоч|быстрого питания/i.test(type)) return "snackBar";
  if (/ресторан/i.test(type)) return "restaurant";
  return /кафе/i.test(type) ? "cafe" : "";
}

function venueMatchesFoodFormat(item, format) {
  return venueFoodFormat(item) === format;
}

function venueMatchesFoodService(item, service) {
  return Boolean(item.foodServices?.includes(service));
}

function venueFoodServiceLabels(item) {
  return (item.foodServices || []).map((key) => FOOD_SERVICES[key]).filter(Boolean);
}

function isFoodVenue(item) {
  return foodCategories.includes(item.category) || Boolean(venueBarFormats(item).length);
}

function venueCuisines(item) {
  return item.cuisines ?? VENUE_CUISINES[item.id] ?? [];
}

function venueBarFormats(item) {
  return item.barFormats ?? VENUE_BAR_FORMATS[item.id] ?? [];
}

function matchesFoodCategory(item, category) {
  return category === "all" || category === item.category ||
    (category === "bars" && venueBarFormats(item).length > 0);
}

function venueMatchesCuisine(item, cuisine) {
  return venueCuisines(item).some((key) => key === cuisine || CUISINE_GROUPS[cuisine]?.includes(key));
}

function venueMatchesBarFormat(item, format) {
  return venueBarFormats(item).some((key) => key === format || BAR_FORMAT_GROUPS[format]?.includes(key));
}

function venueCuisineLabels(item) {
  return venueCuisines(item).map((key) => FOOD_CUISINES[key]).filter(Boolean);
}

function venueBarLabels(item) {
  return venueBarFormats(item).map((key) => BAR_FORMATS[key]).filter(Boolean);
}

function setVenueProfileOptions(select, items, choices, matches, any, previous = select.value) {
  const available = Object.entries(choices).filter(([key]) => items.some((item) => matches(item, key)));
  select.replaceChildren(new Option(any, ""), ...available.map(([key, label]) => new Option(label, key)));
  select.value = available.some(([key]) => key === previous) ? previous : "";
  select.closest("label").hidden = !available.length;
  refreshChoiceSelect(select);
}

function venueFoodSearchLabels(item) {
  const broad = Object.keys(CUISINE_GROUPS).filter((key) => venueMatchesCuisine(item, key)).map((key) => FOOD_CUISINES[key]);
  return [...venueCuisineLabels(item), ...broad, ...venueBarLabels(item),
    FOOD_FORMATS[venueFoodFormat(item)], ...venueFoodServiceLabels(item)].filter(Boolean);
}

const FOOD = [
  {
    id: "kardamon",
    title: "Кардамон",
    venue: "Кардамон",
    address: "ул. Чаплыгина, 39",
    category: "dining",
    venueType: "Кафе",
    averageCheck: 800,
    checkSource: "https://www.restoclub.ru/nsk/place/kardamon-4/menu",
    description: "Кафе с кухней Магриба, Леванта и Азии. Фирменное блюдо с 2008 года — марокканский апельсиновый суп. На завтрак готовят шакшуку и кофе по-турецки.",
    photos: [
      { url: "https://kardamon.ru/k_overview-700w.webp", alt: "Зал кафе «Кардамон»" },
      { url: "https://kardamon.ru/k_room-700w.webp", alt: "Маджлис с витражными окнами в «Кардамоне»" },
      { url: "https://kardamon.ru/food_soup-700w.webp", alt: "Марокканский апельсиновый суп" }
    ],
    photoSource: "https://kardamon.ru/#gallery",
    photoCredit: "Фото кафе «Кардамон»",
    url: "https://kardamon.ru/",
    scheduleLabel: "Завтраки до 12:00"
  },
  {
    id: "teahupoo-coffee",
    title: "Teahupoo Coffee",
    venue: "Teahupoo Coffee",
    address: "Академгородок, ул. Ильича, 10",
    category: "coffee",
    venueType: "Кофейня",
    description: "Кофейня с сёрферской эстетикой, названная в честь деревни на Таити. В меню эспрессо на спешелти-зерне, напитки на колд-брю и вафли с беконовым джемом.",
    url: "https://friendsorchestra.ru/teahupoo_coffee"
  },
  {
    id: "friends-bar",
    title: "Friends",
    venue: "Friends",
    address: "Красный проспект, 22",
    category: "bars",
    venueType: "Коктейльный бар",
    description: "Коктейльный бар в старом особняке. После обновления в 2026 году здесь сохранили центральную стойку и добавили библиотеку виниловых пластинок.",
    url: "https://friendsorchestra.ru/friendsbar"
  },
  {
    id: "puppenhaus",
    title: "PuppenHaus",
    venue: "PuppenHaus",
    address: "ул. Чаплыгина, 65/1",
    category: "dining",
    venueType: "Ресторан",
    averageCheck: 2500,
    checkSource: "https://www.restoclub.ru/nsk/place/puppenhaus",
    description: "Гастрономический театр с блюдами из северной рыбы и сибирских дикоросов. В интерьере собрана коллекция старинных театральных марионеток.",
    url: "https://puppenhaus-nsk.ru/"
  },
  {
    id: "chisty-list",
    title: "Чистый Лист",
    venue: "Чистый Лист",
    address: "ул. Охотская, 86/5, 1 этаж",
    category: "dining",
    venueType: "Кафе",
    description: "Кафе в комплексе «Волна Сибири». Здесь подают завтраки весь день, есть отдельное детское меню и можно посидеть с ноутбуком.",
    url: "https://volnasib.ru/cafe",
    scheduleLabel: "Завтраки весь день"
  },
  {
    id: "academia-lenina",
    title: "Академия Кофе",
    venue: "Академия Кофе",
    address: "ул. Ленина, 3",
    category: "coffee",
    venueType: "Кофейня",
    description: "У местной сети, которая появилась в Новосибирске в 2014 году, есть фильтр дня, ручное заваривание кофе и завтраки в течение дня.",
    url: "https://deliverynsk.akademiacoffee.com/information/delivery-and-payment"
  },
  {
    id: "nobody-knows",
    title: "Nobody Knows I Suppose",
    venue: "Nobody Knows I Suppose",
    address: "Центр города, вход подскажет бар",
    category: "bars",
    venueType: "Коктейльный бар",
    description: "Камерный бар в гараже с интерьером в духе портового Порту. Команда каждую неделю составляет новую карту из пяти коктейлей, а музыку ставит на виниле.",
    url: "https://friendsorchestra.ru/nkis",
    scheduleLabel: "Ср–вс, с 20:00"
  },
  {
    id: "sibir-sibir",
    title: "#СибирьСибирь",
    venue: "#СибирьСибирь",
    address: "ул. Ленина, 21",
    category: "dining",
    venueType: "Ресторан",
    averageCheck: 3500,
    checkSource: "https://new.denisivanov.ru/project/sibirsibir-novosibirsk/",
    checkCredit: "По данным ресторана",
    description: "Ресторан современной сибирской кухни. В числе фирменных блюд — строганина из муксуна, пельмени с олениной и медовик с брусникой.",
    url: "https://new.denisivanov.ru/project/sibirsibir-novosibirsk/"
  },
  {
    id: "taqueria-del-centro",
    title: "Taqueria del Centro",
    venue: "Taqueria del Centro",
    address: "ул. Ленина, 9",
    category: "dining",
    venueType: "Ресторан",
    averageCheck: 1000,
    checkSource: "https://www.restoclub.ru/nsk/place/taqueria-del-centro/menu",
    description: "Мексиканская кантина с тако, кесадильями и буррито. Подойдёт для быстрого обеда в центре, а остроту можно добавить отдельным соусом.",
    url: "https://friendsorchestra.ru/taqueria_del_centro"
  },
  {
    id: "skuratov-geodezicheskaya",
    title: "Skuratov Coffee",
    venue: "Skuratov Coffee",
    address: "ул. Геодезическая, 2/1",
    category: "coffee",
    venueType: "Кофейня",
    description: "Брю-бар на левом берегу. Обжаривают собственное зерно, заваривают сезонные микролоты в V60 и готовят несколько видов кофе холодного заваривания.",
    url: "https://skuratovcoffee.ru/nsk",
    scheduleLabel: "С 06:55"
  },
  {
    id: "krysha-bar",
    title: "Крыша",
    venue: "Крыша",
    address: "ул. Военная, 1, 4 этаж",
    category: "bars",
    venueType: "Коктейльный бар",
    description: "Коктейльный бар с танцами. В афише бывают выступления групп, диджейские сеты и музыкальное лото. Вход с 21 года.",
    url: "https://krysha.bar/",
    scheduleLabel: "С 18:00"
  },
  {
    id: "tehnikum-nsk",
    title: "Техникум",
    venue: "Техникум",
    address: "ул. Советская, 18",
    category: "dining",
    venueType: "Ресторан",
    averageCheck: 2000,
    checkSource: "https://www.restoclub.ru/nsk/place/tehnikum-5/menu",
    checkNote: "Без напитков",
    description: "Гастробистро с авторскими закусками и большим маковым эклером. На фресках Дмитрия Аске можно разглядеть отсылки к авиационной истории Новосибирска.",
    url: "https://nsk.tehnikumbistro.ru/about"
  }
];

const WALKS = [
  {
    id: "pervomaysky",
    title: "Первомайский сквер",
    address: "площадь Ленина",
    description: "Короткий круг по аллеям у краеведческого музея. Сквер заложили на месте бывшей Базарной площади, а фонтан-каскад спроектировал городской архитектор Владимир Тейтель.",
    url: "https://welcome-novosibirsk.ru/place-to-visit/parks-gardens/pervomayskiy-skver/",
    foodIds: ["academia-lenina", "taqueria-del-centro"]
  },
  {
    id: "akademgorodok",
    title: "Сквер у ДК «Академия»",
    address: "Академгородок, ул. Ильича, 4",
    description: "Для короткой прогулки в верхней зоне Академгородка. У пересечения Ильича и Цветного проезда стоит памятник «Вальс Победы». За кофе удобно завернуть на той же улице.",
    url: "https://novo-sibirsk.ru/news/123543/",
    foodIds: ["teahupoo-coffee"]
  },
  {
    id: "mikhailovskaya",
    title: "Михайловская набережная",
    address: "ул. Большевистская, 12в",
    description: "Прогулка вдоль Оби от «Речного вокзала». На берегу можно посмотреть фрагмент первого железнодорожного моста, с которым связана история основания города.",
    url: "https://parkigoroda-nsk.ru/dostupnost_naberezhnaya",
    foodIds: [],
    scheduleLabel: "Территория открыта круглосуточно по данным дирекции парков"
  },
  {
    id: "arena",
    title: "Парк «Арена»",
    address: "ул. Немировича-Данченко, 162Б",
    description: "Левобережный парк у ледовой арены. С прогулочных дорожек можно выйти к Оби и посмотреть на центр города с другого берега.",
    url: "https://parkigoroda-nsk.ru/dostupnost_arena",
    foodIds: [],
    scheduleLabel: "Ближайшая станция метро — «Спортивная»"
  }
];

// Descriptions are editorial. Each winter venue links to its operator or municipal source.
const CITY_VENUES = [
  {
    id: "winter-energia",
    title: "Ледовая арена «Энергия»",
    category: "winter",
    venueType: "Крытый каток",
    address: "Часовая, 2 · ОбьГЭС",
    coords: [54.867150, 82.989214],
    tags: ["indoor-ice"],
    scheduleLabel: "Массовое катание по сеансам",
    description: "Крытая арена в Советском районе с искусственным льдом. Есть прокат коньков. Перед поездкой сверь сеансы для посетителей с расписанием арены.",
    url: "https://energia.ledokat.ru/",
  },
  {
    id: "winter-lokomotiv",
    title: "Ледовый комплекс «Локомотив»",
    category: "winter",
    venueType: "Крытый каток",
    address: "Первомайская, 154",
    coords: [54.970908, 83.090930],
    tags: ["indoor-ice"],
    scheduleLabel: "Массовое катание по сеансам",
    description: "Крытая арена в Первомайском районе. На странице комплекса есть раздел массового катания с расписанием.",
    url: "https://lsk-lokomotiv.ledokat.ru/",
  },
  {
    id: "winter-rodnik",
    title: "Ледовая арена «Родник»",
    category: "winter",
    venueType: "Крытый каток",
    address: "Тюленина, 10",
    coords: [55.107793, 82.948385],
    tags: ["indoor-ice"],
    scheduleLabel: "Массовое катание по сеансам",
    description: "Крытая арена на Родниках. Открой расписание массового катания, чтобы выбрать сеанс.",
    url: "https://rodnik.ledokat.ru/",
  },
  {
    id: "winter-flamingo",
    title: "Ледовая арена «Фламинго»",
    category: "winter",
    venueType: "Крытый каток",
    address: "Зорге, 82, корп. 3",
    coords: [54.932897, 82.912699],
    region: "left",
    tags: ["indoor-ice"],
    scheduleLabel: "Массовое катание по сеансам",
    description: "Крытая ледовая арена в Затулинском жилмассиве. Время ближайшего сеанса проверяй в расписании комплекса.",
    url: "https://ncvsm-flamingo.ledokat.ru/",
  },
  {
    id: "winter-lesnaya-skazka",
    title: "Открытый каток «Лесная сказка»",
    category: "winter",
    venueType: "Открытый каток",
    address: "Золотодолинская, 2",
    coords: [54.8329, 83.1037],
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "Уточни открытие и прокат",
    description: "Каток в Академгородке напротив фехтовального клуба «Виктория». В реестре прошлого сезона указан прокат и раздевалка. График на эту зиму уточни у площадки.",
    url: "https://novo-sibirsk.ru/adm/sovet/news/449434/",
    directoryOnly: true,
  },
  {
    id: "winter-central-park",
    title: "Каток в Центральном парке",
    category: "winter",
    venueType: "Открытый каток",
    address: "Мичурина, 8",
    coords: [55.03417, 82.923865],
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "Открытие анонсировано на декабрь",
    description: "Уличный каток в центре города. Мэрия анонсировала запуск в декабре 2026 года. Перед поездкой проверь объявление об открытии и часы катания.",
    url: "https://novo-sibirsk.ru/news/482475/",
    directoryOnly: true,
  },
  {
    id: "winter-narymsky",
    title: "Каток в Нарымском сквере",
    category: "winter",
    venueType: "Открытый каток",
    address: "Нарымский сквер, теннисный корт",
    coords: [55.0439, 82.9098],
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "Открытие анонсировано на декабрь",
    description: "Сезонный каток рядом с цирком. Мэрия анонсировала запуск в декабре 2026 года. Дату старта и часы катания проверяй у организатора.",
    url: "https://novo-sibirsk.ru/news/482475/",
    directoryOnly: true,
  },
  {
    id: "winter-zatulinsky",
    title: "Каток в Затулинском парке",
    category: "winter",
    venueType: "Открытый каток",
    address: "Зорге, 47",
    coords: [54.934447, 82.912316],
    region: "left",
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "Режим работы уточняй у парка",
    description: "Сезонный каток в парке на левом берегу. Телефон парка и актуальные объявления публикует Дирекция городских парков.",
    url: "https://parkigoroda-nsk.ru/contacts",
  },
  {
    id: "winter-ob-sea",
    title: "Каток в парке «У моря Обского»",
    category: "winter",
    venueType: "Открытый каток",
    address: "Софийская, 15",
    coords: [54.843426, 82.956427],
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "Уточни открытие и прокат",
    description: "Открытый каток в Советском районе. В прошлом сезоне мэрия указывала прокат, освещение и раздевалку. Перед поездкой сверь режим работы с парком.",
    url: "https://parkigoroda-nsk.ru/contacts",
  },
  {
    id: "winter-tulsky",
    title: "Лыжная база имени Алика Тульского",
    category: "winter",
    venueType: "Беговые лыжи",
    address: "Ионосферная, 3 · Академгородок",
    coords: [54.844010, 83.124374],
    tags: ["cross-country", "outdoors"],
    scheduleLabel: "Уточни состояние лыжни и время проката",
    description: "Лесные трассы для классического и конькового хода. На первом этаже базы работает пункт проката. В этом же здании находится база ИЯФ имени Пелеганчука.",
    url: "https://www.inp.nsk.su/binp/119-profsoyuz/ob-ekty",
  },
  {
    id: "winter-mamatov",
    title: "Лыжная база имени Виктора Маматова",
    category: "winter",
    venueType: "Беговые лыжи",
    address: "Охотская, 86/3",
    coords: [55.122, 82.8955],
    tags: ["cross-country", "outdoors"],
    scheduleLabel: "Уточни состояние лыжни у базы",
    description: "Лыжная база Центра зимних видов спорта. На трассе могут кататься горожане. Условия посещения уточняй у спортшколы.",
    url: "https://czvs.net/sportivnye-ob-ekty/lyzhnaya-baza-po-ul-okhotskaya-86-3/",
  },
  {
    id: "winter-red-banner",
    title: "Лыжная база «Красное знамя»",
    category: "winter",
    venueType: "Беговые лыжи",
    address: "Тимирязева, 5",
    coords: [55.0497, 82.8742],
    tags: ["cross-country", "outdoors"],
    scheduleLabel: "Уточни состояние лыжни у базы",
    description: "Городская лыжная база в Заельцовском районе. Проверь подготовку трассы и условия проката перед выездом.",
    url: "https://www.novo-sibirsk.ru/news/450097/",
    directoryOnly: true,
  },
  {
    id: "winter-korel-inya",
    title: "Горнолыжный клуб «Корел-Иня»",
    category: "winter",
    venueType: "Горные лыжи и сноуборд",
    address: "Ключ-Камышенское плато, 10/1",
    coords: [54.985029, 83.046823],
    tags: ["downhill-ski", "outdoors"],
    scheduleLabel: "Проверь открытие склонов",
    description: "Горнолыжные склоны в черте Новосибирска. Информацию о старте сезона, подъёмниках и прокате публикует клуб.",
    url: "https://inya-club.ru/",
  },
  {
    id: "winter-kluchi",
    title: "Горнолыжный комплекс «Ключи»",
    category: "winter",
    venueType: "Горные лыжи и сноуборд",
    locality: "kamenushka",
    address: "ГК Ключи, 1",
    coords: [54.850006, 83.233602],
    tags: ["downhill-ski", "outdoors"],
    scheduleLabel: "Проверь открытие склонов",
    description: "Горнолыжный комплекс примерно в 9 км от Академгородка. Есть трассы разной сложности, подъёмники и прокат. Организатор обновляет статус открытия на своём сайте.",
    url: "https://kluchi.neokom.ru/",
  },
  {
    id: "winter-koltsovo",
    title: "Горнолыжный склон в парке Кольцово",
    category: "winter",
    venueType: "Горные лыжи и сноуборд",
    locality: "koltsovo",
    address: "проспект Академика Сандахчиева, 1",
    coords: [54.946612, 83.199967],
    tags: ["downhill-ski", "outdoors"],
    scheduleLabel: "Проверь работу склона и подъёмника",
    description: "Горнолыжный склон в парке Кольцово. В сезон есть прокат горных лыж и сноубордов и подъёмник. Режим работы уточняй у парка.",
    url: "https://parkkolcovo.ru/services/zima/gornyie-lyizhi-i-snoubord/",
  },
  {
    id: "novat",
    title: "НОВАТ",
    category: "theatre",
    address: "Красный проспект, 36",
    description: "Опера и балет на Большой сцене, камерные программы в Малом зале.",
    coords: [55.030411, 82.924882],
    tags: ["stage"],
    url: "https://novat.ru/afisha/performances/",
  },
  {
    id: "globus",
    title: "Глобус",
    category: "theatre",
    address: "Каменская, 1а",
    description: "Молодёжный театр с двумя сценами и современной драматургией.",
    coords: [55.025189, 82.928343],
    tags: ["stage"],
    url: "https://globus-nsk.ru/",
  },
  {
    id: "red-torch",
    title: "Красный факел",
    category: "theatre",
    address: "Ленина, 19",
    description: "Драматический театр в историческом здании Коммерческого клуба.",
    coords: [55.028253, 82.908352],
    tags: ["stage"],
    url: "https://red-torch.ru/",
  },
  {
    id: "muzkom",
    title: "Новосибирский музыкальный театр",
    category: "theatre",
    address: "Каменская, 43",
    description: "Мюзиклы, оперетты и музыкальные сказки для семейного выхода.",
    coords: [55.035359, 82.926183],
    tags: ["stage"],
    url: "https://muzkom.ru/",
  },
  {
    id: "old-house",
    title: "Старый дом",
    category: "theatre",
    address: "Большевистская, 45",
    description: "Современная драматургия и работы приглашённых режиссёров.",
    coords: [55.007558, 82.938999],
    tags: ["stage"],
    url: "https://old-house.ru/",
  },
  {
    id: "afanasev",
    title: "Театр Афанасьева",
    category: "theatre",
    address: "Максима Горького, 52",
    description: "Городской драматический театр в бывшем кинотеатре «Пионер».",
    coords: [55.026739, 82.918624],
    tags: ["stage"],
    url: "https://ngdt.su/",
  },
  {
    id: "puppet-theatre",
    title: "Новосибирский театр кукол",
    category: "theatre",
    address: "Ленина, 22",
    description: "Кукольные спектакли для детей и семейного похода.",
    coords: [55.029409, 82.909441],
    tags: ["family"],
    url: "https://puppets-nsk.ru/",
  },
  {
    id: "tram-13",
    title: "Сибирский камерный театр (13 трамвай)",
    category: "theatre",
    address: "Дуси Ковальчук, 179/2",
    description: "Камерный театр с небольшим зрительным залом.",
    coords: [55.061828, 82.912852],
    tags: ["chamber"],
    url: "https://sibteatr.ru/",
  },
  {
    id: "first-theatre",
    title: "Первый театр",
    category: "theatre",
    address: "Бориса Богаткова, 266",
    description: "Молодёжная труппа и спектакли по современной прозе и пьесам.",
    coords: [55.042522, 82.986251],
    tags: ["chamber"],
    url: "https://1-teatr.ru/",
  },
  {
    id: "actor-house",
    title: "Дом актёра",
    category: "theatre",
    address: "Серебренниковская, 35",
    description: "Камерная сцена, где выступают разные театральные коллективы.",
    coords: [55.027744, 82.924825],
    tags: ["chamber"],
    url: "https://da-nsk.ru/",
  },
  {
    id: "drama-theatre",
    title: "Молодёжный театр «Драма»",
    category: "theatre",
    address: "Фрунзе, 19, вход со двора",
    description: "Интерактивные, кукольные и пластические спектакли на камерной сцене.",
    coords: [55.038292, 82.928689],
    tags: ["chamber", "family"],
    url: "https://theatredrama.ru/afisha",
    twoGisUrl: "https://2gis.ru/novosibirsk/firm/70000001092044180",
  },
  {
    id: "moy-theatre",
    title: "Мой театр",
    category: "theatre",
    address: "Вокзальная магистраль, 19",
    description: "Независимый театр с комедиями, драмами, баром и библиотекой.",
    coords: [55.032167, 82.914902],
    tags: ["chamber"],
    url: "https://moyteatr.ru/",
  },
  {
    id: "piligrims",
    title: "Театр кукол «Пилигримы»",
    category: "theatre",
    address: "Коммунистическая, 1",
    description: "Независимый театр кукол с постановками для взрослых и детей в Тихом центре.",
    coords: [55.02306, 82.911152],
    tags: ["chamber", "family"],
    url: "https://www.piligrims-teatr.ru/",
  },
  {
    id: "left-bank-theatre",
    title: "Театр «На левом берегу»",
    category: "theatre",
    address: "Вертковская, 10",
    coords: [54.976592, 82.891145],
    description: "Городской драматический театр в Доме радио с комедиями, классикой и семейными спектаклями.",
    tags: ["chamber", "family"],
    url: "https://www.culture.ru/institutes/10946/novosibirskii-dramaticheskii-teatr-na-levom-beregu",
    directoryOnly: true,
  },
  {
    id: "muza-theatre",
    title: "Поэтический театр «Муза»",
    category: "theatre",
    address: "Вокзальная магистраль, 8А",
    coords: [55.033429, 82.905516],
    description: "Независимая сцена для поэтических спектаклей, литературных вечеров и встреч.",
    tags: ["chamber"],
    url: "https://nsk.kassir.ru/teatry/poeticheskiy-teatr-muza",
    directoryOnly: true,
  },
  {
    id: "art-avenue-theatre",
    title: "Арт-Авеню",
    category: "theatre",
    address: "Бориса Богаткова, 266А",
    description: "Художественный театр Камиля Кунгурова с семейными и драматическими постановками.",
    coords: [55.042203, 82.985215],
    tags: ["chamber", "family"],
    url: "https://artaveney.ru/",
  },
  {
    id: "energiya-theatre",
    title: "Театральный центр «Энергия»",
    category: "theatre",
    address: "Красный проспект, 171/4",
    description: "Учебные и дипломные постановки студентов Новосибирского театрального института на двух сценах.",
    coords: [55.066816, 82.908765],
    tags: ["chamber"],
    url: "https://live.mts.ru/novosibirsk/venues/dom-kultury/dk-energiya",
    directoryOnly: true,
  },
  {
    id: "estrada-theatre",
    title: "Новосибирский театр эстрады",
    category: "theatre",
    address: "Челюскинцев, 15, корпус 2",
    coords: [55.040680, 82.903437],
    description: "Малый и большой залы для спектаклей в жанре кабаре, музыкальных комедий и гастролей.",
    tags: ["chamber", "live"],
    url: "https://estrada54.ru/",
  },
  {
    id: "katz-hall",
    title: "Концертный зал имени А. М. Каца",
    category: "music",
    address: "Красный проспект, 18/1",
    description: "Главный зал филармонии для оркестровых концертов и фестивалей.",
    coords: [55.021536, 82.924757],
    tags: ["classical"],
    url: "https://phil-nsk.ru/",
  },
  {
    id: "phil-chamber",
    title: "Камерный зал филармонии",
    category: "music",
    address: "Красный проспект, 32",
    description: "Камерные концерты, джаз и программы небольших составов.",
    coords: [55.028001, 82.922074],
    tags: ["jazz", "chamber"],
    url: "https://phil-nsk.ru/",
  },
  {
    id: "jazz-house",
    title: "Новосибирский Дом джаза",
    category: "music",
    address: "Вокзальная магистраль, 16",
    description: "Площадка джазовых концертов и джемов.",
    coords: [55.03156, 82.914373],
    tags: ["jazz", "chamber"],
    url: "https://misty.club/events",
  },
  {
    id: "scientists-house",
    title: "Дом учёных СО РАН",
    category: "music",
    address: "Морской проспект, 23",
    description: "Концертный зал Академгородка с гастролями, филармоническими программами и локальными событиями.",
    coords: [54.835726, 83.101398],
    tags: ["classical", "jazz"],
    url: "https://duso.ru/",
  },
  {
    id: "podzemka",
    title: "Лофт-парк «Подземка»",
    category: "music",
    address: "Красный проспект, 161Б",
    description: "Концертная площадка для клубных туров, тяжёлой музыки и вечеринок.",
    coords: [55.061962, 82.911419],
    tags: ["rock", "dance", "live"],
    url: "https://podzemka.site/",
  },
  {
    id: "brodyachaya-sobaka",
    title: "Бродячая собака",
    category: "bars",
    address: "Каменская, 32",
    description: "Кабаре-кафе в цоколе с музыкой, театром и литературными вечерами.",
    coords: [55.02996, 82.928921],
    tags: ["chamber", "live", "rock"],
    url: "https://sobaka.su/",
  },
  {
    id: "typography",
    title: "Руинпаб «Типография»",
    category: "music",
    address: "Красный проспект, 22",
    description: "Камерная сцена для инди-концертов и вечеринок.",
    coords: [55.022970, 82.922963],
    tags: ["live", "dance"],
    url: "https://nsk.afishagoroda.ru/places/ruinpab-tipografiya",
    directoryOnly: true,
  },
  {
    id: "sibir-arena",
    title: "Сибирь-Арена",
    category: "sports",
    secondaryCategory: "music",
    address: "Немировича-Данченко, 160",
    description: "Ледовая арена на левом берегу, где также проходят крупные шоу.",
    coords: [54.994274, 82.923201],
    tags: ["large"],
    url: "https://sibir-arena.ru/",
    region: "left",
  },
  {
    id: "sk-sever",
    title: "Спорткомплекс «Север»",
    category: "sports",
    address: "Учительская, 61",
    coords: [55.089663, 82.952746],
    description: "Домашние игры БК «Новосибирск» и БК «Динамо», тренировки и городские турниры.",
    url: "https://ncivs.ru/index/obekty/0-106",
  },
  {
    id: "futsal-sibiryak",
    title: "Центр мини-футбола «Сибиряк»",
    category: "sports",
    address: "Аэропорт, 88/1",
    coords: [55.080938, 82.903342],
    description: "Домашняя площадка новосибирского клуба «Сибиряк» и его академии.",
    url: "https://pmfc-sibiryak.ru/",
  },
  {
    id: "dkzh",
    title: "ДК железнодорожников",
    category: "music",
    address: "Челюскинцев, 11",
    description: "Гастрольная площадка для концертов, спектаклей и музыкальных шоу.",
    coords: [55.039035, 82.900767],
    tags: ["large"],
    url: "https://2gis.ru/novosibirsk/search/%D0%94%D0%9A%20%D0%B6%D0%B5%D0%BB%D0%B5%D0%B7%D0%BD%D0%BE%D0%B4%D0%BE%D1%80%D0%BE%D0%B6%D0%BD%D0%B8%D0%BA%D0%BE%D0%B2%2C%20%D0%A7%D0%B5%D0%BB%D1%8E%D1%81%D0%BA%D0%B8%D0%BD%D1%86%D0%B5%D0%B2%2C%2011",
    directoryOnly: true,
  },
  {
    id: "europa",
    title: "ККК имени Маяковского",
    category: "music",
    address: "Красный проспект, 15",
    description: "Центральный зал для гастролей, концертов и стендапов.",
    coords: [55.024976, 82.920409],
    tags: ["large"],
    url: "https://2gis.ru/novosibirsk/search/%D0%9A%D0%9A%D0%9A%20%D0%B8%D0%BC%D0%B5%D0%BD%D0%B8%20%D0%9C%D0%B0%D1%8F%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%20%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D1%8B%D0%B9%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C%2015",
    directoryOnly: true,
  },
  {
    id: "standup-room",
    title: "StandUp Room",
    category: "music",
    address: "Ленина, 10а",
    description: "Клуб стендапа с открытыми микрофонами и авторскими шоу.",
    coords: [55.030048, 82.91482],
    tags: ["chamber", "comedy"],
    url: "https://standupnsk.ru/",
  },
  {
    id: "pobeda",
    title: "Кинотеатр «Победа»",
    category: "culture",
    venueType: "Кинотеатр",
    address: "Ленина, 7",
    description: "Авторское кино, фестивальные показы и обсуждения в центре.",
    coords: [55.029196, 82.914797],
    tags: ["cinema"],
    url: "https://kinopobeda.ru/",
    cinemaSourceLabel: "Сеансы и билеты",
  },
  {
    id: "cc19",
    title: "Центр культуры ЦК19",
    category: "culture",
    address: "Свердлова, 13",
    description: "Современное искусство, выставки, лекции и мастерские.",
    coords: [55.022399, 82.921207],
    tags: ["art", "chamber"],
    url: "https://cc19.ru/",
  },
  {
    id: "art-museum",
    title: "Новосибирский художественный музей",
    category: "culture",
    address: "Свердлова, 10",
    description: "Постоянная коллекция и временные выставки в историческом здании Сибревкома.",
    coords: [55.021818, 82.921924],
    tags: ["art"],
    url: "https://nsartmuseum.ru/",
  },
  {
    id: "local-museum",
    title: "Краеведческий музей",
    category: "culture",
    address: "Красный проспект, 23",
    description: "История города и Сибири в бывшем Городском торговом корпусе.",
    coords: [55.02887, 82.920275],
    tags: ["history"],
    url: "https://youmuseum.ru/",
  },
  {
    id: "nature-museum",
    title: "Музей природы",
    category: "culture",
    address: "Вокзальная магистраль, 11",
    description: "Палеонтология, минералы и природа Новосибирской области.",
    coords: [55.034391, 82.909923],
    tags: ["history", "family"],
    url: "https://youmuseum.ru/",
  },
  {
    id: "rail-museum",
    title: "Музей железнодорожной техники",
    category: "culture",
    address: "Разъездная, 54/1",
    description: "Паровозы, локомотивы и вагоны под открытым небом в районе Сеятеля.",
    coords: [54.868761, 83.076515],
    tags: ["history", "family"],
    url: "https://2gis.ru/novosibirsk/search/%D0%9C%D1%83%D0%B7%D0%B5%D0%B9%20%D0%B6%D0%B5%D0%BB%D0%B5%D0%B7%D0%BD%D0%BE%D0%B4%D0%BE%D1%80%D0%BE%D0%B6%D0%BD%D0%BE%D0%B9%20%D1%82%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D0%B8%2C%20%D0%A0%D0%B0%D0%B7%D1%8A%D0%B5%D0%B7%D0%B4%D0%BD%D0%B0%D1%8F%2C%2054/1",
    directoryOnly: true,
  },
  {
    id: "central-park",
    title: "Центральный парк",
    category: "outdoors",
    address: "Мичурина, 8",
    description: "Городской парк для прогулок в центре.",
    coords: [55.03417, 82.923865],
    tags: ["outdoors", "family"],
    url: "https://2gis.ru/novosibirsk/search/%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BA%2C%20%D0%9C%D0%B8%D1%87%D1%83%D1%80%D0%B8%D0%BD%D0%B0%2C%208",
    directoryOnly: true,
  },
  {
    id: "mihailovskaya",
    title: "Михайловская набережная",
    category: "outdoors",
    address: "Большевистская улица",
    description: "Пешеходная набережная Оби рядом с метро «Речной вокзал».",
    coords: [55.006035, 82.936255],
    tags: ["outdoors"],
    url: "https://2gis.ru/novosibirsk/search/%D0%9C%D0%B8%D1%85%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BD%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F%2C%20%D0%91%D0%BE%D0%BB%D1%8C%D1%88%D0%B5%D0%B2%D0%B8%D1%81%D1%82%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0",
    region: "center",
    directoryOnly: true,
  },
  {
    id: "birch-grove",
    title: "Берёзовая роща",
    category: "outdoors",
    address: "проспект Дзержинского, 1а",
    description: "Городской парк с прогулочными дорожками на правом берегу.",
    coords: [55.043278, 82.953082],
    tags: ["outdoors", "family"],
    url: "https://2gis.ru/novosibirsk/search/%D0%91%D0%B5%D1%80%D1%91%D0%B7%D0%BE%D0%B2%D0%B0%D1%8F%20%D1%80%D0%BE%D1%89%D0%B0%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%94%D0%B7%D0%B5%D1%80%D0%B6%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%201%D0%B0",
    directoryOnly: true,
  },
  {
    id: "planetarium",
    title: "Большой новосибирский планетарий",
    category: "culture",
    address: "Ключ-Камышенское Плато, 1/1",
    description: "Купольные программы, астрономия и семейные шоу.",
    coords: [54.980829, 83.035172],
    tags: ["science", "family"],
    url: "https://nebo-nsk.ru/",
  },
  {
    id: "zoo",
    title: "Новосибирский зоопарк",
    category: "outdoors",
    venueType: "Зоопарк",
    relatedFoodSearch: "зоопарк",
    address: "Тимирязева, 71/1",
    description: "Зоопарк в сосновом бору с большой прогулочной территорией.",
    coords: [55.05668, 82.889033],
    tags: ["outdoors", "family"],
    url: "https://zoonovosib.ru/",
  },
  {
    id: "gastro-court",
    title: "Гастрокорт",
    category: "dining",
    venueType: "Фуд-холл",
    foodFormat: "foodCourt",
    foodServices: ["dineIn"],
    address: "Мичурина, 12",
    description: "Фуд-холл Центрального рынка с несколькими кухнями под одной крышей.",
    coords: [55.041612, 82.923514],
    tags: ["casual"],
    url: "https://2gis.ru/novosibirsk/search/%D0%93%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%BA%D0%BE%D1%80%D1%82%2C%20%D0%9C%D0%B8%D1%87%D1%83%D1%80%D0%B8%D0%BD%D0%B0%2C%2012",
    directoryOnly: true,
  },
  {
    id: "pardon",
    title: "Pardon My French",
    category: "bars",
    closureSource: "https://ngs.ru/text/business/2026/04/24/76382113/",
    address: "Коммунистическая, 34",
    description: "Камерный винный бар в центре.",
    coords: [55.022906, 82.919307],
    tags: ["wine", "chamber"],
    url: "https://2gis.ru/novosibirsk/search/Pardon%20My%20French%2C%20%D0%9A%D0%BE%D0%BC%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F%2C%2034",
    directoryOnly: true,
    averageCheck: 2070,
    checkSource: "https://rting.ru/novosibirsk/co/pardon_my_french/2050993",
    checkCredit: "По данным справочника",
  },
  {
    id: "jean",
    title: "Жан Хуан Лу",
    category: "bars",
    closureSource: "https://ngs.ru/text/business/2026/11/12/76760875/",
    address: "Ленина, 11",
    description: "Бар в формате японской изакаи.",
    coords: [55.029051, 82.913083],
    tags: ["cocktails"],
    url: "https://www.restoclub.ru/nsk/place/zhan-huan-lu",
    directoryOnly: true,
    averageCheck: 1500,
    checkSource: "https://www.restoclub.ru/nsk/place/zhan-huan-lu",
    checkCredit: "По данным Restoclub",
  },
  {
    id: "rooks",
    title: "The Rooks",
    category: "bars",
    address: "Коммунистическая, 45",
    description: "Паб с крафтовым пивом.",
    coords: [55.024074, 82.923538],
    tags: ["beer"],
    url: "https://2gis.ru/novosibirsk/search/The%20Rooks%2C%20%D0%9A%D0%BE%D0%BC%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F%2C%2045",
    directoryOnly: true,
  },
  {
    id: "maximilians",
    title: "Максимилианс",
    category: "bars",
    address: "Дуси Ковальчук, 1/1",
    description: "Ресторан-пивоварня с концертами и вечеринками.",
    coords: [55.049133, 82.882848],
    tags: ["beer", "live"],
    url: "https://maximilians.ru/novosibirsk/",
    averageCheck: 2000,
    checkSource: "https://maximilians.club/",
    checkCredit: "По данным заведения",
    checkLabel: "1 500–2 000 ₽",
  },
  {
    id: "bar-ist",
    title: "Истерика",
    category: "bars",
    address: "проспект Димитрова, 7",
    description: "Бар, который появляется в афишах вечеринок и стендапа.",
    coords: [55.034708, 82.911737],
    tags: ["dance"],
    url: "https://isterikansk.ru/",
  },
  {
    id: "beerman",
    title: "Beerman & Пельмени",
    category: "dining",
    address: "Каменская, 7",
    description: "Пельмени и сибирская кухня в центре.",
    coords: [55.026224, 82.928489],
    tags: ["local-food"],
    url: "https://beerman.ru/",
  },
  {
    id: "druzhba",
    title: "Музей на набережной",
    category: "culture",
    address: "Обская, 4",
    description: "Городские истории и экскурсии о развитии Новосибирска.",
    coords: [55.011703, 82.925458],
    tags: ["history"],
    url: "https://www.m-nsk.ru/",
  },
  {
    id: "kommunalka",
    title: "Музей «Контора инженера Г. М. Будагова»",
    category: "culture",
    address: "Большевистская, 7",
    description: "Музей в историческом деревянном доме, связанном со строительством железной дороги.",
    coords: [55.012182, 82.928178],
    tags: ["history", "chamber"],
    url: "https://2gis.ru/novosibirsk/search/%D0%9C%D1%83%D0%B7%D0%B5%D0%B9%20%C2%AB%D0%9A%D0%BE%D0%BD%D1%82%D0%BE%D1%80%D0%B0%20%D0%B8%D0%BD%D0%B6%D0%B5%D0%BD%D0%B5%D1%80%D0%B0%20%D0%93.%20%D0%9C.%20%D0%91%D1%83%D0%B4%D0%B0%D0%B3%D0%BE%D0%B2%D0%B0%C2%BB%2C%20%D0%91%D0%BE%D0%BB%D1%8C%D1%88%D0%B5%D0%B2%D0%B8%D1%81%D1%82%D1%81%D0%BA%D0%B0%D1%8F%2C%207",
    directoryOnly: true,
  },
  {
    id: "kondratyuk",
    title: "Музей космонавтики им. Ю. В. Кондратюка",
    category: "culture",
    address: "Советская, 24",
    description: "Камерный музей о Кондратюке, космонавтике и истории здания.",
    coords: [55.033163, 82.915981],
    tags: ["science", "history"],
    url: "https://www.m-nsk.ru/",
  },
  {
    id: "gmsib",
    title: "ГПНТБ СО РАН",
    category: "culture",
    secondaryCategory: "coworking",
    venueType: "Научная библиотека с читальными залами",
    address: "Восход, 15",
    description: "Читальные залы для самостоятельной работы с книгами и материалами. Для входа в читальные залы нужен читательский билет. Возможность разового визита уточняйте в библиотеке.",
    coords: [55.017463, 82.947432],
    tags: ["science", "quiet", "workspace-library"],
    priceLabel: "Базовое библиотечное обслуживание — бесплатно",
    priceSource: "https://www.spsl.nsc.ru/download/pravila.pdf",
    twoGisUrl: "https://2gis.ru/novosibirsk/firm/141265769360550",
    galleryUrl: "https://2gis.ru/novosibirsk/gallery/firm/141265769360550",
    galleryLabel: "Фото в 2ГИС",
    url: "https://www.spsl.nsc.ru/",
  },
  {
    id: "friends-above",
    title: "Friends Above",
    category: "bars",
    address: "Красный проспект, 22",
    description: "Бар группы Friends Orchestra с вечерней программой.",
    coords: [55.023291, 82.922798],
    tags: ["cocktails", "dance"],
    url: "https://2gis.ru/novosibirsk/search/Friends%20Above%20Красный%20проспект%2022",
    directoryOnly: true,
  },
  {
    id: "dom-kultury-bar",
    title: "Дом Культуры",
    category: "bars",
    address: "Коммунистическая, 45",
    description: "Бар во дворе на Коммунистической. Проверяйте программу конкретного вечера.",
    coords: [55.02412, 82.923645],
    tags: ["live"],
    url: "https://2gis.ru/novosibirsk/search/%D0%94%D0%BE%D0%BC%20%D0%9A%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D1%8B%2C%20%D0%9A%D0%BE%D0%BC%D0%BC%D1%83%D0%BD%D0%B8%D1%81%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F%2C%2045",
    directoryOnly: true,
  },
  {
    id: "harats-sovetskaya",
    title: "Harat’s Pub",
    category: "bars",
    address: "Советская, 18",
    description: "Паб на Советской улице.",
    coords: [55.03044, 82.916567],
    tags: ["beer"],
    url: "https://2gis.ru/novosibirsk/search/Harat%E2%80%99s%20Pub%2C%20%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B0%D1%8F%2C%2018",
    directoryOnly: true,
  },
  {
    id: "spot-akadem",
    title: "Spot & Choo’s Burgers",
    category: "dining",
    address: "Ильича, 10",
    description: "Бургерная в Академгородке.",
    coords: [54.840875, 83.092697],
    tags: ["casual"],
    url: "https://2gis.ru/novosibirsk/search/Spot%20%26%20Choo%E2%80%99s%20Burgers%2C%20%D0%98%D0%BB%D1%8C%D0%B8%D1%87%D0%B0%2C%2010",
    directoryOnly: true,
  },
  {
    id: "hleb-nino",
    title: "Хлеб и Нино",
    category: "dining",
    address: "Терешковой, 12а",
    description: "Грузинская кухня в Академгородке.",
    coords: [54.841778, 83.103531],
    tags: ["family"],
    url: "https://2gis.ru/novosibirsk/search/%D0%A5%D0%BB%D0%B5%D0%B1%20%D0%B8%20%D0%9D%D0%B8%D0%BD%D0%BE%2C%20%D0%A2%D0%B5%D1%80%D0%B5%D1%88%D0%BA%D0%BE%D0%B2%D0%BE%D0%B9%2C%2012%D0%B0",
    directoryOnly: true,
  },
  {
    id: "skuratov-morskoy",
    title: "Skuratov Coffee · Морской",
    category: "coffee",
    address: "Морской проспект, 54",
    description: "Брю-бар в Академгородке.",
    coords: [54.8351, 83.097127],
    tags: ["coffee"],
    url: "https://skuratovcoffee.ru/nsk",
  },
  {
    id: "akademia-tereshkovoy",
    title: "Академия Кофе · Терешковой",
    category: "coffee",
    address: "Терешковой, 30",
    description: "Кофейня в Академгородке.",
    coords: [54.841054, 83.110666],
    tags: ["coffee", "breakfast"],
    url: "https://akademiacoffee.com/",
  },
  {
    id: "city-happiness",
    title: "Музей счастья",
    category: "culture",
    address: "1905 года, 13",
    description: "Частный музей с коллекцией талисманов и предметов о счастье.",
    coords: [55.040129, 82.895485],
    tags: ["chamber"],
    url: "https://museumofhappiness.ru/",
  },
  {
    id: "pervomaysky",
    title: "Первомайский сквер",
    category: "outdoors",
    address: "Красный проспект",
    description: "Сквер рядом с краеведческим музеем для короткой прогулки в центре.",
    coords: [55.028123, 82.919706],
    tags: ["outdoors"],
    url: "https://2gis.ru/novosibirsk/search/%D0%9F%D0%B5%D1%80%D0%B2%D0%BE%D0%BC%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9%20%D1%81%D0%BA%D0%B2%D0%B5%D1%80%2C%20%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D1%8B%D0%B9%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82",
    directoryOnly: true,
  },
  {
    id: "museum-soran",
    title: "Музей истории СО РАН",
    category: "culture",
    address: "Золотодолинская, 77",
    description: "Академгородок и история Сибирского отделения Академии наук.",
    coords: [54.826114, 83.100735],
    tags: ["science", "history"],
    url: "https://2gis.ru/novosibirsk/search/%D0%9C%D1%83%D0%B7%D0%B5%D0%B9%20%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D0%B8%20%D0%A1%D0%9E%20%D0%A0%D0%90%D0%9D%2C%20%D0%97%D0%BE%D0%BB%D0%BE%D1%82%D0%BE%D0%B4%D0%BE%D0%BB%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F%2C%2077",
    directoryOnly: true,
  },
  {
    id: "mahogany-circus",
    title: "Новосибирский цирк",
    category: "culture",
    venueType: "Цирк",
    relatedFoodSearch: "цирк",
    address: "Челюскинцев, 21",
    description: "Гастрольные цирковые программы рядом с Нарымским сквером.",
    coords: [55.042019, 82.909546],
    tags: ["family"],
    url: "https://circus-novosibirsk.ru/",
  },
  {
    id: "lokomotiv-arena",
    title: "Локомотив-Арена",
    category: "sports",
    secondaryCategory: "music",
    address: "Ипподромская, 18",
    description: "Крупная арена для гастрольных концертов и волейбольных матчей.",
    coords: [55.035716, 82.946157],
    tags: ["live"],
    url: "https://lokovolley.com/",
  },
  {
    id: "lds-sibir",
    title: "ЛДС «Сибирь»",
    category: "music",
    address: "Богдана Хмельницкого, 23",
    description: "Ледовый дворец в Калининском районе. Здесь также проходят гастрольные концерты.",
    coords: [55.071892, 82.942922],
    tags: ["live"],
    url: "https://afisha.yandex.ru/novosibirsk/concert/places/ledovyi-dvorets-sibir",
    directoryOnly: true,
  },
  {
    id: "dom-rm",
    title: "Дом RM",
    category: "bars",
    address: "Каменская, 55",
    description: "Рок-бар с кавер-вечерами, клубными концертами и поэтическими выступлениями.",
    coords: [55.048729, 82.922914],
    tags: ["rock", "live"],
    url: "https://gorodsobitiy.ru/venues/rok-bar-dom-rm-novosibirsk",
    directoryOnly: true,
  },
  {
    id: "fasol-club",
    title: "Клуб «Фасоль»",
    category: "music",
    address: "Немировича-Данченко, 142, 5-й этаж",
    description: "Клубная сцена на левом берегу.",
    coords: [54.988246, 82.914682],
    tags: ["live"],
    url: "https://okrestmap.ru/place/3521-fasol",
    directoryOnly: true,
  },
  {
    id: "uzdechka",
    title: "Клуб «Уzдечка»",
    category: "music",
    address: "Крылова, 26, ТЦ «Москва»",
    description: "Клубная площадка для рок-концертов и независимых групп.",
    tags: ["rock", "live"],
    url: "https://nsk.afishagoroda.ru/places/klub-uzdechka",
    directoryOnly: true,
  },
  {
    id: "club-otdykh",
    title: "Клуб «Отдых»",
    category: "music",
    address: "Гоголя, 15",
    description: "Концертный и танцевальный зал в торговом центре «Юпитер».",
    coords: [55.043262, 82.923811],
    tags: ["dance", "live"],
    url: "https://nsk.kassy.ru/venue/klub-otdykh-59/134/",
    directoryOnly: true,
  },
  {
    id: "art-liga-hall",
    title: "Арт-Лига",
    category: "music",
    address: "Вокзальная магистраль, 1/1",
    description: "Концертный зал и галерея рядом с вокзалом.",
    coords: [55.03588, 82.901102],
    tags: ["chamber", "art", "live"],
    url: "https://gefestevent.ru/pages/art-liga",
  },
  {
    id: "red-mill",
    title: "Красная мельница",
    category: "theatre",
    address: "Галущака, 1А",
    description: "Гастротеатр с посадкой за столиками. В программе спектакли, джаз и поэтические вечера.",
    coords: [55.050013, 82.899995],
    tags: ["chamber", "live", "jazz"],
    url: "https://red-mill.ru/",
  },
  {
    id: "sibiro-nsmsh",
    title: "Новосибирская специальная музыкальная школа",
    category: "music",
    address: "Комсомольский проспект, 20",
    description: "Зал для камерных концертов, открытых занятий и событий SIBIRO Forum.",
    coords: [55.031954, 82.906066],
    tags: ["classical", "chamber"],
    url: "https://afisha.yandex.ru/novosibirsk/concert/sibiro-fiesta",
    directoryOnly: true,
  },
  {
    id: "transfiguration-organ",
    title: "Собор Преображения Господня",
    category: "music",
    address: "Максима Горького, 100",
    description: "Католический кафедральный собор, где проходят концерты органной музыки.",
    coords: [55.027587, 82.928592],
    tags: ["classical", "live"],
    url: "https://nsk.afishagoroda.ru/events/organ-v-sobore-viii-vserossiiskii-den-organa",
    directoryOnly: true,
  },
  {
    id: "dk-october",
    title: "ДК имени Октябрьской революции",
    category: "music",
    address: "Ленина, 24",
    description: "Городской зал для гастрольных концертов, спектаклей и стендапа.",
    coords: [55.0293, 82.908252],
    tags: ["live", "comedy"],
    url: "https://nsk.afishagoroda.ru/places/dk-im-oktyabrskoj-revolyucii",
    directoryOnly: true,
  },
];

const CITY_MAP_METADATA = {
  "kardamon": {"coords": [55.025687, 82.915565], "tags": ["quiet", "chamber", "breakfast"]},
  "teahupoo-coffee": {"coords": [54.840903, 83.09266], "tags": ["coffee", "breakfast"]},
  "friends-bar": {"coords": [55.02301, 82.922871], "tags": ["cocktails"]},
  "puppenhaus": {"coords": [55.026087, 82.920516], "tags": ["local-food", "chamber"]},
  "academia-lenina": {"coords": [55.02962, 82.91766], "tags": ["coffee", "breakfast"]},
  "sibir-sibir": {"coords": [55.029563, 82.905026], "tags": ["local-food"]},
  "taqueria-del-centro": {"coords": [55.029215, 82.913526], "tags": ["cocktails"]},
  "skuratov-geodezicheskaya": {"coords": [54.990658, 82.90225], "region": "left", "tags": ["coffee"]},
  "krysha-bar": {"coords": [55.030206, 82.93526], "tags": ["dance", "cocktails", "live"]},
  "tehnikum-nsk": {"coords": [55.030472, 82.916604], "tags": ["casual"]},
  "nobody-knows": {"tags": ["chamber", "cocktails"]},
  "chisty-list": {"tags": ["breakfast", "family"]},
};

const REGIONAL_VENUES = [
  {
    id: "oblast-krasnoobsk-more-coffee",
    title: "More Coffee",
    category: "coffee",
    locality: "krasnoobsk",
    address: "6-й микрорайон, 1",
    coords: [54.927767, 82.985671],
    description: "Кофейня в 6-м микрорайоне. Меню и часы работы есть в карточке.",
    url: "https://yandex.com/maps/org/more_coffee/61190207594/",
    yandexUrl: "https://yandex.com/maps/org/more_coffee/61190207594/",
  },
  {
    id: "oblast-krasnoobsk-science-house",
    title: "Концертный зал Дома учёных",
    category: "music",
    locality: "krasnoobsk",
    address: "Центральная, 10",
    coords: [54.916851, 82.985791],
    description: "Большой зал Дома учёных, где проходят концерты и спектакли.",
    url: "https://www.culture.ru/institutes/104983/koncertnyi-zal-doma-uchenykh-r-p-krasnoobska",
    yandexUrl: "https://yandex.com/maps/org/dom_uchyonykh/1393848065/",
  },
  {
    id: "oblast-krasnoobsk-sinyagin-park",
    title: "Лесопарк имени академика Синягина",
    category: "outdoors",
    locality: "krasnoobsk",
    address: "Дендропарк имени академика Синягина",
    coords: [54.935074, 82.977415],
    description: "Лесной массив с прогулочными тропами и статусом природной заповедной территории.",
    url: "https://novo-sibirsk.ru/news/356662/",
    yandexUrl: "https://yandex.com/maps/org/lesopark_imeni_akademika_sinyagina/117787943151/",
  },
  {
    id: "oblast-koltsovo-svoboda",
    title: "Свобода.рест",
    category: "dining",
    locality: "koltsovo",
    address: "проспект Академика Сандахчиева, 1/1",
    coords: [54.945126, 83.198174],
    description: "Ресторан на берегу озера. Есть завтраки, гриль, детское меню и вечера живой музыки по афише.",
    url: "https://svoboda.rest/",
  },
  {
    id: "oblast-koltsovo-basilik",
    title: "Базилик",
    category: "dining",
    locality: "koltsovo",
    address: "Векторное шоссе, 5",
    coords: [54.945709, 83.206122],
    description: "Кафе с пиццей, горячими блюдами и десертами. Меню опубликовано на сайте.",
    url: "https://cafe-basilik.ru/",
    yandexUrl: "https://yandex.com/maps/org/bazilik/71065581944/",
  },
  {
    id: "oblast-koltsovo-spot-choos",
    title: "Spot & Choo’s",
    category: "dining",
    locality: "koltsovo",
    address: "проспект Академика Сандахчиева, 5",
    coords: [54.941734, 83.192472],
    description: "Бургерная сети, основанной в Академгородке. В меню бургеры и закуски.",
    url: "https://spotandchoos.com/about",
    yandexUrl: "https://yandex.com/maps/org/spot_choo_s/218548729951/",
  },
  {
    id: "oblast-koltsovo-park",
    title: "Парк Кольцово",
    category: "outdoors",
    locality: "koltsovo",
    address: "проспект Академика Сандахчиева, 1",
    coords: [54.946612, 83.199967],
    description: "Прогулки у озера. Летом есть пляж, зимой парк предлагает сезонный прокат и активный отдых.",
    url: "https://parkkolcovo.ru/",
    yandexUrl: "https://yandex.com/maps/org/park_koltsovo/1131893630/",
  },
  {
    id: "oblast-koltsovo-culture-house",
    title: "Дом культуры «Кольцово»",
    category: "culture",
    venueType: "Дом культуры с кинозалом",
    locality: "koltsovo",
    address: "Центральная, 10А",
    coords: [54.943251, 83.178084],
    description: "Муниципальная площадка с концертами и кинопоказами. Проверяй фильмы и даты в афише Дома культуры.",
    tags: ["cinema"],
    cinemaSourceLabel: "Афиша площадки",
    scheduleLabel: "Кинопоказы по афише ДК",
    url: "https://kolcovo.ru/SocialSphere/Culture/DK/",
  },
  {
    id: "oblast-ob-krylya-sibiri",
    title: "Дворец культуры «Крылья Сибири»",
    category: "culture",
    locality: "ob",
    address: "ЖКО Аэропорта, 25/1",
    coords: [54.996060, 82.692686],
    description: "Городская сцена с концертами и программами для детей. Ближайшие события есть в афише.",
    url: "https://dk-obcity.ru/",
    yandexUrl: "https://yandex.com/maps/org/krylya_sibiri/1024769068/",
  },
  {
    id: "oblast-kuibyshev-local-history",
    title: "Краеведческий музей Куйбышева",
    category: "culture",
    locality: "kuibyshev",
    address: "Коммунистическая, 29",
    coords: [55.448541, 78.306548],
    description: "Музей в здании бывшего Каинского уездного училища. В экспозиции история Каинска и Куйбышева.",
    url: "https://museumcomplexnso.ru/item/2306903",
  },
  {
    id: "oblast-kuibyshev-johnny-b",
    title: "Johnny B",
    category: "bars",
    locality: "kuibyshev",
    address: "Партизанская, 15",
    coords: [55.445006, 78.321151],
    description: "Бар с караоке. Часы работы и контакт для бронирования есть в карточке.",
    url: "https://vk.com/johnnybbar",
    yandexUrl: "https://yandex.com/maps/org/dzhonni_bi/87919218806/",
  },
  {
    id: "oblast-toguchin-hot-tog",
    title: "Хот-Тог",
    category: "dining",
    locality: "toguchin",
    address: "Комсомольская, 1Г",
    coords: [55.236548, 84.403529],
    description: "Кафе с пиццей, бургерами и закусками. Меню и контакты кафе публикует в своём канале.",
    url: "https://t.me/HotTogToguchin",
    yandexUrl: "https://yandex.com/maps/org/khot_tog/43593115042/",
  },
  {
    id: "oblast-toguchin-cultural-center",
    title: "Тогучинский культурно-досуговый центр",
    category: "culture",
    locality: "toguchin",
    address: "Садовая, 25",
    coords: [55.236527, 84.406730],
    description: "Муниципальная площадка с концертами, кинопоказами и семейными программами.",
    url: "https://www.culture.ru/institutes/64373/toguchinskii-kulturno-dosugovyi-centr",
    yandexUrl: "https://yandex.com/maps/org/toguchinskiy_kdts/1817557730/",
  },
];

const BERDSK_ISKITIM_VENUES = [
  {
    id: "oblast-berdsk-lowenburg",
    title: "Лёвенбург",
    category: "dining",
    locality: "berdsk",
    address: "Ясная Поляна, 16, 2 этаж",
    coords: [54.793454, 83.047681],
    description: "Ресторан на втором этаже ТРК «Ясная Поляна». В меню блюда европейской, грузинской и азиатской кухни. Есть детская зона.",
    url: "https://lowenburg.ru/",
    cuisines: ["german", "european"], barFormats: ["pub"],
    averageCheck: 1250, checkSource: "https://2gis.ru/novosibirsk/firm/141266769570398", checkCredit: "Ориентир по данным 2ГИС",
    twoGisUrl: "https://2gis.ru/novosibirsk/firm/141266769570398",
    galleryUrl: "https://2gis.ru/novosibirsk/gallery/firm/141266769570398", galleryLabel: "Фото в 2ГИС",
  },
  {
    id: "oblast-berdsk-parusa",
    title: "Ресторан «Паруса»",
    category: "dining",
    locality: "berdsk",
    address: "Красный Сокол, 29",
    coords: [54.773652, 83.066801],
    description: "Ресторан при санатории «Парус». В меню блюда с указанной калорийностью и составом.",
    url: "https://parusberdsk.ru/restaurants/",
    yandexUrl: "https://yandex.com/maps/org/parusa/165671900926/",
  },
  {
    id: "oblast-berdsk-akademia-coffee",
    title: "Академия кофе",
    category: "coffee",
    locality: "berdsk",
    address: "Ленина, 90, корп. 1",
    coords: [54.758807, 83.107942],
    description: "Кофейня в центре Бердска. Кофе, завтраки и десерты можно выбрать по меню на сайте.",
    url: "https://deliveryberdsk.akademiacoffee.com/",
    yandexUrl: "https://yandex.com/maps/org/akademiya_kofe/7621661657/",
  },
  {
    id: "oblast-berdsk-altcafe",
    title: "AltCAFE",
    category: "coffee",
    locality: "berdsk",
    address: "Свердлова, 4",
    coords: [54.759805, 83.101802],
    description: "Кофейня недалеко от городского парка. В карточке на карте есть фотографии, контакты и часы работы.",
    url: "https://yandex.com/maps/org/altcafe/223609813456/",
    yandexUrl: "https://yandex.com/maps/org/altcafe/223609813456/",
  },
  {
    id: "oblast-berdsk-parus-lobby",
    title: "Лобби-бар санатория «Парус»",
    category: "bars",
    locality: "berdsk",
    address: "Красный Сокол, 29",
    coords: [54.773652, 83.066801],
    description: "Бар в холле санатория. В меню кофе, коктейли и смузи.",
    url: "https://parusberdsk.ru/restaurants/lobbi-bar/",
  },
  {
    id: "oblast-berdsk-clever-pub",
    title: "Clever Irish Pub",
    category: "bars",
    locality: "berdsk",
    address: "Ленина, 29",
    coords: [54.763441, 83.095636],
    description: "Пивной паб с закусками. В карточке на карте можно найти часы работы и забронировать столик.",
    url: "https://www.afisha.ru/berdsk/restaurant/clever-irish-pub-75145/",
    yandexUrl: "https://yandex.com/maps/org/klever/1657969424/",
  },
  {
    id: "oblast-berdsk-nochnoy",
    title: "Караоке-бар «Ночной»",
    category: "nightlife",
    locality: "berdsk",
    address: "Лелюха, 28",
    coords: [54.762886, 83.098639],
    description: "Караоке-бар с танцполом. Контакты и часы работы указаны в карточке на карте.",
    url: "https://yandex.com/maps/org/nochnoy/157497781279/",
    yandexUrl: "https://yandex.com/maps/org/nochnoy/157497781279/",
  },
  {
    id: "oblast-berdsk-hvoya-termy",
    title: "Термы «Хвоя»",
    category: "wellness",
    locality: "berdsk",
    address: "Речкуновская зона отдыха, 7",
    coords: [54.797528, 83.110495],
    description: "Два термальных комплекса у Бердского залива с горячими уличными бассейнами и банями. Есть дневные билеты.",
    url: "https://hvoya-park.ru/termy",
    yandexUrl: "https://yandex.com/maps/org/khvoya/11665481895/",
  },
  {
    id: "oblast-berdsk-morozovo",
    title: "Парк-отель «Морозово»",
    category: "outdoors",
    locality: "berdsk",
    address: "Урочище Морозовское, кварталы 18 и 43",
    coords: [54.779, 83.1765],
    description: "Загородная площадка для отдыха у Бердского залива. Услуги и доступные развлечения перечислены на сайте отеля.",
    url: "https://morozovo.com/services/razvlecheniya/",
  },
  {
    id: "oblast-berdsk-city-park",
    title: "Городской парк культуры и отдыха",
    category: "outdoors",
    locality: "berdsk",
    address: "Между улицами Ленина и Свердлова",
    coords: [54.757727, 83.103355],
    description: "Городской парк для прогулок с игровыми площадками и сезонными мероприятиями.",
    url: "https://www.culture.ru/institutes/48382/park-kultury-i-otdykha-g-berdska",
    yandexUrl: "https://yandex.com/maps/org/gorodskoy_park_kultury_i_otdykha/1290504065/",
  },
  {
    id: "oblast-berdsk-rodina",
    title: "Дворец культуры «Родина»",
    category: "culture",
    locality: "berdsk",
    address: "Лунная, 1",
    coords: [54.745423, 83.056391],
    description: "Городской дворец культуры, где проходят спектакли, концерты и семейные программы. Ближайшие события в афише на сайте.",
    url: "https://rodinaberdsk.ru/",
  },
  {
    id: "oblast-berdsk-museum",
    title: "Бердский историко-художественный музей",
    category: "culture",
    locality: "berdsk",
    address: "Спортивная, 11/1",
    coords: [54.750814, 83.118516],
    description: "Выставочные залы с экспозициями об истории Бердска и Бердского радиозавода. Расписание и билеты есть в афише музея.",
    url: "https://quicktickets.ru/berdsk-ih-muzej",
    yandexUrl: "https://yandex.com/maps/org/berdskiy_istoriko_khudozhestvenny_muzey_ekspozitsionno_vystavochnyye_zaly/75886335562/",
  },
  {
    id: "oblast-iskitim-domino-coffee",
    title: "Кофейня «Домино»",
    category: "coffee",
    locality: "iskitim",
    address: "Советская, 283",
    coords: [54.631571, 83.308098],
    description: "Кофейня с десертами. Фотографии и часы работы есть в карточке на карте.",
    url: "https://yandex.com/maps/org/domino/238828162348/",
    yandexUrl: "https://yandex.com/maps/org/domino/238828162348/",
  },
  {
    id: "oblast-iskitim-dodo-pizza",
    title: "Додо Пицца",
    category: "dining",
    locality: "iskitim",
    address: "Пушкина, 81А/3",
    coords: [54.634251, 83.305687],
    description: "Пиццерия с залом. Меню пиццы, закусок и напитков доступно на сайте сети.",
    url: "https://dodopizza.ru/iskitim",
    yandexUrl: "https://yandex.com/maps/org/dodo_pitstsa/38049994050/",
  },
  {
    id: "oblast-iskitim-chaika",
    title: "Кафе «Чайка»",
    category: "dining",
    locality: "iskitim",
    address: "Черепановская, 15",
    coords: [54.628936, 83.308864],
    description: "Кафе на Черепановской. Актуальный график можно уточнить по телефону в карточке на карте.",
    url: "https://www.afisha.ru/iskitim/restaurant/chaika-74420/",
    yandexUrl: "https://yandex.com/maps/org/chayka/1329769395/",
  },
  {
    id: "oblast-iskitim-selena",
    title: "Банкетный зал «Селена»",
    category: "dining",
    locality: "iskitim",
    address: "Индустриальный микрорайон, 17А",
    coords: [54.622841, 83.305690],
    description: "Зал для банкетов и частных праздников. Условия бронирования можно уточнить по телефону площадки.",
    url: "https://yandex.com/maps/org/selena/12714691065/",
    yandexUrl: "https://yandex.com/maps/org/selena/12714691065/",
  },
  {
    id: "oblast-iskitim-museum",
    title: "Искитимский историко-художественный музей",
    category: "culture",
    locality: "iskitim",
    address: "Коротеева, 28",
    coords: [54.636815, 83.306720],
    description: "Городской музей с историческими и художественными экспозициями. Анонсы выставок и режим работы есть на сайте музея.",
    url: "https://iskmuseum.ru/",
    yandexUrl: "https://yandex.com/maps/org/iskitimskiy_istoriko_khudozhestvenny_muzey/1037692501/",
  },
  {
    id: "oblast-iskitim-koroteev-park",
    title: "Парк культуры и отдыха имени И. В. Коротеева",
    category: "outdoors",
    locality: "iskitim",
    address: "Городской сад имени Коротеева",
    coords: [54.639444, 83.306944],
    description: "Городской парк с прогулочными дорожками, детскими площадками и сценой для городских праздников.",
    url: "https://park-iskitim.ru/",
    yandexUrl: "https://yandex.com/maps/org/gorodskoy_sad_imeni_koroteyeva/33002571150/",
  },
  {
    id: "oblast-iskitim-molodost",
    title: "Дом культуры «Молодость»",
    category: "culture",
    locality: "iskitim",
    address: "Литейная, 5",
    coords: [54.621117, 83.303218],
    description: "Городской дом культуры с концертами, детскими и семейными программами. Расписание публикуют в афише учреждения.",
    url: "https://www.dkmolodost.ru/",
    yandexUrl: "https://yandex.com/maps/org/dom_kultury_molodost/48660747006/",
  },
];

const REGIONAL_RINKS = [
  {
    id: "winter-chkalovets",
    title: "Каток на стадионе «Чкаловец»",
    category: "winter",
    venueType: "Открытый каток",
    address: "Республиканская, 12/1",
    coords: [55.068393, 82.971316],
    description: "Муниципальный сезонный каток для массового катания в Дзержинском районе. На стадионе также есть хоккейная коробка.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://www.stadion54.ru/component/spsimpleportfolio/item/260-ul-respublikanskaya-12-1",
  },
  {
    id: "winter-polevaya",
    title: "Каток на Полевой",
    category: "winter",
    venueType: "Открытый каток",
    address: "Полевая, 8/1",
    region: "academy",
    description: "Муниципальная хоккейная коробка в микрорайоне Щ Академгородка. МАУ «Стадион» указывает хоккей и массовое катание.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://stadion54.ru/component/spsimpleportfolio/item/121-ul-polevaya-8-1",
  },
  {
    id: "winter-academ-rainbow",
    title: "Каток «Радуга»",
    category: "winter",
    venueType: "Открытый каток",
    address: "Жемчужная, 20А",
    coords: [54.8384, 83.0927],
    region: "academy",
    description: "Постоянная хоккейная коробка в верхней зоне Академгородка. На сезон 2026–2027 анонсировали возобновление заливки и проката.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://t.me/academy_town/25360",
  },
  {
    id: "winter-mihailovskaya",
    title: "Каток на Михайловской набережной",
    category: "winter",
    venueType: "Открытый каток",
    address: "Большевистская, 12В",
    coords: [55.006035, 82.936255],
    region: "center",
    description: "Ежегодная ледовая дорожка на нижнем променаде, рядом с метро «Речной вокзал». У катка есть тёплый пункт проката.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://katok54.ru/",
  },
  {
    id: "winter-spartak",
    title: "Каток на стадионе «Спартак»",
    category: "winter",
    venueType: "Открытый каток",
    address: "Мичурина, 10",
    coords: [55.039299, 82.922921],
    description: "Большой сезонный каток в центре Новосибирска. График, цены и прокат публикует стадион.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://katok.spartak-nsk.ru/",
  },
  {
    id: "winter-zvezdny",
    title: "Ледовый дворец «Звёздный»",
    category: "winter",
    venueType: "Крытый каток",
    address: "Новосибирская, 17",
    coords: [54.989059, 82.847071],
    description: "Крытая арена в Ленинском районе. Условия и сеансы массового катания уточняй в центре зимних видов спорта.",
    tags: ["indoor-ice"],
    url: "https://czvs.net/sportivnye-ob-ekty/lds-zvezdnyy/",
  },
  {
    id: "winter-berdsk-ice-palace",
    title: "Ледовый дворец спорта «Бердск»",
    category: "winter",
    venueType: "Крытый каток",
    locality: "berdsk",
    address: "Боровая, 103А",
    coords: [54.740922, 83.042106],
    description: "Крытая арена с массовым катанием. Проверяй расписание сеансов на странице ледового дворца.",
    tags: ["indoor-ice"],
    url: "https://berdsk.ledokat.ru/",
  },
  {
    id: "winter-berdsk-hvoya",
    title: "Каток «неМальдивы» у Больших Терм",
    category: "winter",
    venueType: "Открытый каток",
    locality: "berdsk",
    address: "Речкуновская зона отдыха, 7",
    coords: [54.797528, 83.110495],
    description: "Каток фестиваля «ЛёдФест» у парковки Больших Терм. Организатор заявляет прокат и тёплую раздевалку. График сверяй на странице фестиваля.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://hvoya-park.ru/zimniy-festival/",
  },
  {
    id: "winter-koltsovo-ice",
    title: "Ледовый спортивный комплекс «Кольцово»",
    category: "winter",
    venueType: "Крытый каток",
    locality: "koltsovo",
    address: "Центральная, 12А",
    coords: [54.94383, 83.176522],
    description: "Крытая арена с сеансами массового катания. По данным администрации Кольцово, нужно взять свои коньки.",
    tags: ["indoor-ice"],
    url: "https://kolcovo.ru/Municipality/Administration/ODMKiS/Sport/?PAGEN_1=7",
    yandexUrl: "https://yandex.com/maps/org/ledovy_sportivny_kompleks_koltsovo/186534122733/",
  },
  {
    id: "winter-koltsovo-park-ice",
    title: "Открытый каток в парке Кольцово",
    category: "winter",
    venueType: "Открытый каток",
    locality: "koltsovo",
    address: "проспект Академика Сандахчиева, 1",
    coords: [54.946612, 83.199967],
    description: "Сезонный каток на территории парка. Парк публикует условия катания и проката коньков.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://parkkolcovo.ru/services/zima/katok/",
  },
  {
    id: "winter-krasnoobsk-kolos",
    title: "Ледовый дворец «Колос»",
    category: "winter",
    venueType: "Крытый каток",
    locality: "krasnoobsk",
    address: "Восточная, 31",
    coords: [54.923464, 82.997385],
    description: "Крытый дворец спорта, где проходят хоккейные тренировки. Перед поездкой уточни у комплекса, есть ли сеансы для посетителей.",
    tags: ["indoor-ice"],
    url: "https://olympia.edusite.ru/sveden/objects",
  },
  {
    id: "winter-ob-aviator",
    title: "Хоккейная коробка «Авиатор»",
    category: "winter",
    venueType: "Сезонный каток под крышей",
    locality: "ob",
    address: "Геодезическая, 23",
    coords: [54.989165, 82.686969],
    description: "Крытая уличная площадка на территории спорткомплекса в Геодезии. Здесь организовывали массовое катание. Дату заливки и доступ на лёд нужно уточнить.",
    tags: ["outdoor-ice", "outdoors"],
    url: "https://aero-sity.ru/massovym-kataniem-i-hokkejnym-turnirom-otkrojut-krytuju-hokkejnuju-korobku-v-gorode-ob/",
  },
  {
    id: "winter-iskitim-arena",
    title: "Ледовый дворец «Арена 300»",
    category: "winter",
    venueType: "Крытый каток",
    locality: "iskitim",
    address: "микрорайон Южный, 55Б",
    coords: [54.615905, 83.272897],
    description: "Крытая ледовая арена в Южном микрорайоне. Телефон ледового дворца есть в справочнике Федерации хоккея России.",
    tags: ["indoor-ice"],
    url: "https://dfo.fhr.ru/arenas/arena-300-440955/",
  },
  {
    id: "winter-kuibyshev-fakel",
    title: "Ледовая арена «Факел»",
    category: "winter",
    venueType: "Крытый каток",
    locality: "kuibyshev",
    address: "Молодёжная, 12",
    coords: [55.441897, 78.300547],
    description: "Муниципальная крытая арена с искусственным льдом. Сеансы для посетителей публикует «Факел».",
    tags: ["indoor-ice"],
    url: "https://vk.com/la_fakel",
    yandexUrl: "https://yandex.com/maps/org/ledovaya_arena_fakel/158306068597/",
  },
];

const rinkStatusLabels = {
  open: "Открыт",
  sessions: "По расписанию",
  planned: "Готовится к открытию",
  unconfirmed: "Режим уточняется",
};

const WINTER_RINK_STATUS = {
  "winter-energia": {
    state: "sessions", checkedOn: "2026-12-05", source: "https://energia.ledokat.ru/",
    note: "Массовое катание проходит отдельными сеансами. Время ближайшего выхода на лёд уточняй в расписании."
  },
  "winter-lokomotiv": { state: "sessions", checkedOn: "2026-12-05", source: "https://lsk-lokomotiv.ledokat.ru/" },
  "winter-rodnik": { state: "sessions", checkedOn: "2026-12-05", source: "https://rodnik.ledokat.ru/" },
  "winter-flamingo": { state: "sessions", checkedOn: "2026-12-05", source: "https://ncvsm-flamingo.ledokat.ru/" },
  "winter-lesnaya-skazka": {
    state: "planned", checkedOn: "2026-12-05", source: "https://www.academ.info/news/sport/51724/",
    note: "Открытие ожидается в этом сезоне. Точную дату площадка пока не объявила."
  },
  "winter-central-park": {
    state: "planned", checkedOn: "2026-12-05", source: "https://max.ru/nsk_adm/AaI7BlzydXo",
    note: "Мэрия сообщила 3 декабря, что открыть каток планируют после 7 декабря. День открытия пока не назвали."
  },
  "winter-narymsky": {
    state: "planned", checkedOn: "2026-12-05", source: "https://novo-sibirsk.ru/news/482475/",
    note: "Открытие запланировано на декабрь. Точный день пока не объявлен."
  },
  "winter-zatulinsky": {
    state: "open", checkedOn: "2026-12-05", source: "https://t.me/gorodskieparki/9788",
    note: "По анонсу Дирекции городских парков, сезон стартует 5 декабря. Текущие часы катания уточняй у парка."
  },
  "winter-ob-sea": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://parkigoroda-nsk.ru/contacts",
    note: "Это постоянная сезонная площадка. Уточни у парка, готов ли лёд и работает ли прокат."
  },
  "winter-chkalovets": {
    state: "planned", checkedOn: "2026-12-05", source: "https://novo-sibirsk.ru/dep/culture/news/482475/",
    note: "Мэрия включила стадион в план декабрьских открытий. Точную дату пока не объявили."
  },
  "winter-polevaya": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://stadion54.ru/component/spsimpleportfolio/item/121-ul-polevaya-8-1",
    note: "Муниципальная площадка для хоккея и массового катания. Дату заливки в этом сезоне уточняй у оператора."
  },
  "winter-academ-rainbow": {
    state: "planned", checkedOn: "2026-12-05",
    source: "https://atas.info/news/2026-12-04/katok-raduga-vnov-otkroyut-na-zhemchuzhnoy-v-novosibirske-reshili-problemu-s-vodoy-5749930",
    note: "В декабре сообщили о подготовке катка на Жемчужной и планах организовать прокат. Точной даты открытия пока нет."
  },
  "winter-mihailovskaya": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://katok54.ru/",
    note: "Постоянная зимняя локация на набережной. Подтверждённой даты старта этого сезона пока нет."
  },
  "winter-berdsk-ice-palace": { state: "sessions", checkedOn: "2026-12-05", source: "https://berdsk.ledokat.ru/" },
  "winter-berdsk-hvoya": {
    state: "open", checkedOn: "2026-12-05", source: "https://hvoya-park.ru/zimniy-festival/",
    note: "Организатор объявил технический запуск 5 декабря и переход к полному режиму с 10 декабря. Актуальные часы публикуются на сайте фестиваля."
  },
  "winter-koltsovo-ice": {
    state: "sessions", checkedOn: "2026-12-05", source: "https://t.me/s/lskkolcovo",
    note: "Перед поездкой проверь объявление о массовом катании. Возможность проката уточняй у комплекса."
  },
  "winter-koltsovo-park-ice": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://parkkolcovo.ru/services/zima/katok/",
    note: "Парк публикует условия катания и проката. Дату старта сезона уточни у парка."
  },
  "winter-krasnoobsk-kolos": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://olympia.edusite.ru/sveden/objects",
    note: "Ледовая арена действует как спортивный объект. Доступность массового катания уточняй у арены."
  },
  "winter-ob-aviator": {
    state: "unconfirmed", checkedOn: "2026-12-05",
    source: "https://aero-sity.ru/massovym-kataniem-i-hokkejnym-turnirom-otkrojut-krytuju-hokkejnuju-korobku-v-gorode-ob/",
    note: "Массовое катание проводилось в прошлые сезоны. Уточни актуальный график у спорткомплекса."
  },
  "winter-iskitim-arena": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://novosibirsk.fhr.ru/arenas/arena-300-440955/",
    note: "Тренировочная ледовая арена. Актуальное расписание массового катания нужно уточнить у площадки."
  },
  "winter-spartak": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://katok.spartak-nsk.ru/",
    note: "У стадиона есть постоянная сезонная площадка и прокат. Уточни дату начала массового катания у оператора."
  },
  "winter-zvezdny": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://czvs.net/sportivnye-ob-ekty/lds-zvezdnyy/",
    note: "Крытый ледовый дворец. Время ближайшего массового катания уточняй у площадки."
  },
  "winter-kuibyshev-fakel": {
    state: "unconfirmed", checkedOn: "2026-12-05", source: "https://vk.com/la_fakel",
    note: "Крытая ледовая арена Куйбышева. Актуальные объявления о сеансах публикует площадка."
  },
};

function rinkAvailability(item, now = new Date()) {
  if (!item.tags?.some((tag) => tag === "indoor-ice" || tag === "outdoor-ice")) return null;
  const record = WINTER_RINK_STATUS[item.id];
  if (!record) return { state: "unconfirmed" };
  if (["open", "planned"].includes(record.state) && now >= new Date("2027-04-01T00:00:00+07:00")) {
    return { state: "unconfirmed", source: record.source };
  }
  return record;
}

// Coordinates are from OpenStreetMap, with address-level coordinates from Yandex Maps for two locations.
const VENUE_ADDITIONS = [
  {
    id: "premium-wine",
    title: "Premium Wine",
    category: "bars",
    venueType: "Винный бар",
    address: "Красный проспект, 11",
    description: "Винный бар в Доме с часами. В меню вино по бокалам, сыры и горячие блюда. Проводят камерные дегустации.",
    coords: [55.023274, 82.921806],
    tags: ["wine", "chamber"],
    url: "https://bar-premium-wine.ru/",
  },
  {
    id: "invino-kamenskaya",
    title: "InVino",
    category: "bars",
    venueType: "Винный бар и винотека",
    address: "Каменская, 7",
    description: "Винотека и бар при DoubleTree by Hilton с европейскими блюдами, закусками и тематическими дегустациями.",
    coords: [55.026299, 82.929009],
    tags: ["wine"],
    url: "https://invino.shop/invino/invino-novosibirsk/",
  },
  {
    id: "hygge-wine",
    title: "Хюгге. Вино и сыр",
    category: "bars",
    venueType: "Винный гастробар",
    address: "Советская, 75",
    description: "Винный гастробар с сырными блюдами и завтраками по выходным.",
    coords: [55.037428, 82.913593],
    tags: ["wine", "quiet", "breakfast"],
    url: "https://www.hyggewine.ru/",
  },
  {
    id: "sabai-akadem",
    title: "Sabai · Академгородок",
    category: "dining",
    venueType: "Ресторан",
    address: "Инженерная, 7",
    description: "Паназиатский ресторан в Академгородке с том ямом, роллами и азиатской лапшой.",
    coords: [54.858823, 83.108752],
    tags: ["asian"],
    url: "https://sabaibar.ru/map",
  },
  {
    id: "aji-kitchen",
    title: "Aji Japan Kitchen Bar",
    category: "dining",
    venueType: "Японский ресторан",
    address: "Красный проспект, 104",
    description: "Японский ресторан с роллами, раменом, гёдза и бенто.",
    coords: [55.055737, 82.91437],
    region: "right",
    tags: ["asian"],
    directoryOnly: true,
    url: "https://www.restoclub.ru/nsk/place/aji",
  },
  {
    id: "yohoho-studencheskaya",
    title: "Йохохо · Студенческая",
    category: "bars",
    venueType: "Крафтовый бар",
    address: "Геодезическая, 2/1",
    description: "Крафтовый бар с собственной пивоварней, сибирской кухней и спортивными трансляциями.",
    coords: [54.990539, 82.902270],
    region: "left",
    tags: ["beer", "live"],
    averageCheck: 1800,
    checkSource: "https://tomesto.ru/novosibirsk/places/yohoho",
    checkCredit: "Средний чек по данным ТоМесто",
    url: "https://yohbar.ru/hello",
  },
  {
    id: "druzya-studencheskaya",
    title: "Друзья · Студенческая",
    category: "bars",
    venueType: "Рестобар",
    address: "проспект Карла Маркса, 37/2, 4 этаж",
    description: "Рестобар с кухней, коктейлями и отдельными залами для караоке.",
    coords: [54.989126, 82.904905],
    region: "left",
    tags: ["cocktails", "dance"],
    url: "https://bardruzia.ru/",
  },
  {
    id: "kuragadivan-aura",
    title: "Курагадиван · Аура",
    category: "dining",
    venueType: "Ресторан",
    address: "Военная, 5, ТРЦ «Аура», 4 этаж",
    description: "Восточный ресторан с открытой кухней и тандыром.",
    coords: [55.028439, 82.936490],
    tags: ["family", "grill"],
    url: "https://kuragadivan.ru/about/",
  },
  {
    id: "the-bull-aura",
    title: "The Бык · Аура",
    category: "dining",
    venueType: "Мясной ресторан",
    address: "Военная, 5, ТРЦ «Аура», 4 этаж",
    description: "Мясное меню, безбарьерный вход через торговый центр и лифт на четвёртый этаж.",
    coords: [55.028439, 82.936490],
    tags: ["grill"],
    url: "https://nvsk-voen.thebull.ru/",
  },
  {
    id: "skuratov-lenina",
    title: "Skuratov Coffee · Ленина",
    category: "coffee",
    venueType: "Кофейня",
    address: "Ленина, 25",
    description: "Кофейня рядом с «Красным факелом» и театром кукол.",
    coords: [55.029435, 82.902771],
    url: "https://skuratovcoffee.ru/nsk",
  },
  {
    id: "gorynich",
    title: "Горыныч",
    category: "dining",
    venueType: "Ресторан",
    address: "Кирова, 50",
    description: "Ресторан открытого огня. Стейки, хлеб из печи и блюда на углях.",
    coords: [55.017381, 82.941262],
    tags: ["grill"],
    url: "https://nsk.rest.gorynich.com/",
  },
  {
    id: "syrovarnya",
    title: "Сыроварня",
    category: "dining",
    venueType: "Ресторан",
    address: "Ленина, 25",
    description: "Итальянская кухня в деревенском стиле, собственные сыры и дровяная печь.",
    coords: [55.030139, 82.904878],
    tags: ["family"],
    url: "https://www.syrovarnya.com/novosibirsk",
  },
  {
    id: "goodman",
    title: "GOODMAN",
    category: "dining",
    venueType: "Ресторан",
    address: "Советская, 5",
    description: "Стейк-хаус в центре, с выбором отрубов и винной картой.",
    coords: [55.021769, 82.917942],
    tags: ["grill"],
    url: "https://www.goodman-nsk.ru/",
  },
  {
    id: "baranjar",
    title: "Баранжар",
    category: "dining",
    venueType: "Ресторан",
    address: "Советская, 18",
    description: "Чайхона с пловом, мантами и блюдами из тандыра и с мангала.",
    coords: [55.03005, 82.916707],
    tags: ["family"],
    url: "https://baranjar.ru/",
  },
  {
    id: "beerman-grill",
    title: "Beerman & Grill",
    category: "dining",
    venueType: "Ресторан",
    address: "Вокзальная магистраль, 1",
    description: "Пивной ресторан рядом с главным вокзалом, с грилем и блюдами европейской кухни.",
    coords: [55.035313, 82.900621],
    tags: ["grill"],
    url: "https://new.denisivanov.ru/project/beerman-grill/",
  },
  {
    id: "beerman-river",
    title: "Beerman на Речке",
    category: "dining",
    venueType: "Ресторан",
    address: "Добролюбова, 2а",
    description: "Ресторан в комплексе у Речного вокзала с видом на Обь.",
    coords: [55.002289, 82.943157],
    tags: ["river"],
    url: "https://denisivanov.com/restaurants/",
  },
  {
    id: "beerman-roof",
    title: "Beerman на Крыше",
    category: "dining",
    venueType: "Ресторан",
    address: "Добролюбова, 2а",
    description: "Ресторан с панорамой Оби и сезонной террасой.",
    coords: [55.002289, 82.943157],
    tags: ["river"],
    url: "https://denisivanov.com/restaurants/",
  },
  {
    id: "aziatish",
    title: "Aziatish",
    category: "dining",
    venueType: "Ресторан",
    address: "Ленина, 21",
    description: "Паназиатское меню в центре города.",
    coords: [55.029323, 82.905209],
    tags: ["asian"],
    url: "https://aziatish.ru/",
  },
  {
    id: "morricone",
    title: "Morricone Pizza & Wine",
    category: "dining",
    venueType: "Ресторан",
    address: "Ленина, 6",
    description: "Пицца, паста и вино в центре рядом с площадью Ленина.",
    coords: [55.029934, 82.916935],
    tags: ["wine"],
    url: "https://morricone.pizza/",
  },
  {
    id: "bellucci",
    title: "У Беллуччи круче",
    category: "dining",
    venueType: "Ресторан",
    address: "Ленина, 3",
    description: "Итальянское бистро с пастой и пиццей.",
    coords: [55.029592, 82.917148],
    tags: ["family"],
    url: "https://2gis.ru/novosibirsk/search/У%20Беллуччи%20круче%2C%20Ленина%2C%203",
    directoryOnly: true,
  },
  {
    id: "mint-karas-center",
    title: "Мятный Карась",
    category: "dining",
    venueType: "Ресторан",
    address: "Красный проспект, 37",
    description: "Паназиатское кафе с воком, супами и суши.",
    coords: [55.034516, 82.918809],
    tags: ["asian"],
    url: "https://mintkaras.ru/",
  },
  {
    id: "adjiki-akadem",
    title: "Аджикинежаль",
    category: "dining",
    venueType: "Ресторан",
    address: "Ильича, 6",
    description: "Кавказская кухня и хачапури в Академгородке.",
    coords: [54.839303, 83.095591],
    tags: ["family"],
    url: "https://adjiki.ru/",
  },
  {
    id: "shamrock",
    title: "Шемрок Restopub",
    category: "dining",
    venueType: "Ресторан",
    address: "Нарымская, 23",
    description: "Рестопаб с грилем и пивной картой.",
    coords: [55.044006, 82.904933],
    tags: ["beer"],
    url: "https://shamrock.ru/",
  },
  {
    id: "tbk-lounge",
    title: "ТБК Лонж",
    category: "dining",
    venueType: "Ресторан",
    address: "Золотодолинская, 11",
    description: "Ресторан в зелёной части Академгородка.",
    coords: [54.836269, 83.105897],
    tags: ["chamber"],
    url: "https://tbklounge.ru/",
  },
  {
    id: "gusi-akadem",
    title: "Gusi в Академе",
    category: "dining",
    venueType: "Ресторан",
    address: "Николаева, 12/2",
    description: "Ресторан-пивоварня в Академпарке.",
    coords: [54.857847, 83.112497],
    tags: ["beer"],
    url: "https://gusi.rest/gusivacademe",
  },
  {
    id: "sparks-home",
    title: "Sparks Home Kitchen",
    category: "dining",
    venueType: "Ресторан",
    address: "Ильича, 8",
    description: "Ресторан Friends Orchestra в Академгородке.",
    coords: [54.840898, 83.093137],
    tags: ["chamber"],
    url: "https://friendsorchestra.ru/sparks_home_kitchen",
  },
  {
    id: "testu-mesto",
    title: "Тесту место",
    category: "dining",
    venueType: "Ресторан",
    address: "Некрасова, 65/1",
    description: "Пицца, паста и другие блюда в итальянском стиле.",
    coords: [55.046985, 82.938164],
    tags: ["family"],
    url: "https://testymesto.ru/",
  },
  {
    id: "chuchvara",
    title: "Чучвара",
    category: "dining",
    venueType: "Ресторан",
    address: "Вокзальная магистраль, 16",
    description: "Восточная кухня с лагманом, мантами и пловом.",
    coords: [55.031507, 82.914388],
    tags: ["family"],
    url: "https://2gis.ru/novosibirsk/search/Чучвара%2C%20Вокзальная%20магистраль%2C%2016",
    directoryOnly: true,
  },
  {
    id: "shikary",
    title: "Шикари",
    category: "dining",
    venueType: "Ресторан",
    address: "Военная, 5",
    description: "Паназиатский ресторан в ТРЦ «Аура».",
    coords: [55.026887, 82.93562],
    tags: ["asian"],
    url: "https://www.shikary.ru/",
  },
  {
    id: "perchini-aura",
    title: "Перчини",
    category: "dining",
    venueType: "Ресторан",
    address: "Военная, 5",
    description: "Итальянское кафе с пиццей и пастой в ТРЦ «Аура».",
    coords: [55.028525, 82.936947],
    tags: ["family"],
    url: "https://perchini.ru/",
  },
  {
    id: "nemo-sov",
    title: "Nemo",
    category: "dining",
    venueType: "Ресторан",
    address: "Советская, 18",
    description: "Бистро с паназиатскими блюдами.",
    coords: [55.030385, 82.916606],
    tags: ["asian"],
    url: "https://dnkfood.ru/nemo",
  },
  {
    id: "now-cafe",
    title: "NOW Café",
    category: "coffee",
    venueType: "Кондитерская",
    address: "Чаплыгина, 28",
    description: "Кондитерская в Тихом центре. Готовят «Наполеон», эклеры и торты на заказ.",
    coords: [55.025176, 82.914906],
    tags: ["breakfast"],
    url: "https://now-cafe.ru/",
    averageCheck: 1500,
    checkSource: "https://www.restoclub.ru/nsk/place/now-cafe",
  },
  {
    id: "hygge-coffee",
    title: "Хюгге",
    category: "coffee",
    venueType: "Кофейня",
    address: "Красный проспект, 24",
    description: "Кофе, десерты и завтраки на Красном проспекте.",
    coords: [55.023876, 82.922812],
    tags: ["breakfast"],
    url: "https://www.hyggecoffee.ru/",
  },
  {
    id: "biscuit-house",
    title: "Biscuit House",
    category: "coffee",
    venueType: "Кофейня",
    address: "Ильича, 6",
    description: "Кофейня-кондитерская в Академгородке.",
    coords: [54.839091, 83.096071],
    tags: ["breakfast"],
    url: "https://biscuit-house.ru/",
  },
  {
    id: "prime-fabrika",
    title: "Прайм Тайм",
    category: "coffee",
    venueType: "Кофейня",
    address: "Фабричная, 31/3",
    description: "Кофейня с выпечкой, завтраками и десертами.",
    coords: [55.019059, 82.912684],
    tags: ["breakfast"],
    url: "https://primetimecoffee.ru/",
  },
  {
    id: "coffee-brut",
    title: "Кофе Брют",
    category: "coffee",
    venueType: "Кофейня",
    address: "Станиславского, 17",
    description: "Кофейня на левом берегу, рядом с площадью Станиславского.",
    coords: [54.981655, 82.872437],
    tags: ["breakfast"],
    url: "https://2gis.ru/novosibirsk/search/Кофе%20Брют%2C%20Станиславского%2C%2017",
    directoryOnly: true,
  },
  {
    id: "travelers-marks",
    title: "Traveler’s Coffee",
    category: "coffee",
    venueType: "Кофейня",
    address: "площадь Карла Маркса, 7",
    description: "Кофейня у метро «Площадь Маркса».",
    coords: [54.980444, 82.897619],
    tags: ["breakfast"],
    url: "https://www.travelerscoffee.ru/",
  },
  {
    id: "murchim-cafe",
    title: "Мурчим",
    category: "dining",
    venueType: "Котокафе",
    address: "Коммунистическая, 45",
    description: "Котокафе в центре. На сайте можно посмотреть правила визита.",
    coords: [55.02395, 82.923688],
    tags: ["family"],
    url: "https://murchim-cafe.ru/",
  },
  {
    id: "nordruna",
    title: "Nordruna",
    category: "bars",
    venueType: "Бар",
    address: "Ленина, 12",
    description: "Тематический бар в деревянном доме в центре Новосибирска.",
    coords: [55.029868, 82.912954],
    tags: ["cocktails"],
    url: "https://nordruna.com/",
  },
  {
    id: "double-dog",
    title: "DoubleDog BrewPub",
    category: "bars",
    venueType: "Бар",
    address: "Мусы Джалиля, 11",
    description: "Паб-пивоварня в нижней зоне Академгородка.",
    coords: [54.86322, 83.089051],
    tags: ["beer"],
    url: "https://doubledog.ru/",
  },
  {
    id: "artpub-akadem",
    title: "Арт П.А.Б.",
    category: "bars",
    venueType: "Бар",
    address: "Терешковой, 12а",
    description: "Камерный паб и концертная площадка Академгородка.",
    coords: [54.841744, 83.103451],
    tags: ["live"],
    url: "https://artpub.club/",
  },
  {
    id: "hands-up",
    title: "Руки ВВерх! Бар",
    category: "bars",
    venueType: "Бар",
    address: "Красный проспект, 37",
    description: "Танцевальный бар с поп-музыкой 90-х и 2000-х.",
    coords: [55.03437, 82.918788],
    tags: ["dance"],
    url: "https://nsk.rvbar.ru/",
  },
  {
    id: "ryumkyy",
    title: "Рюмки",
    category: "bars",
    venueType: "Бар",
    address: "Народная, 1",
    description: "Закуски и настойки в баре на правом берегу.",
    coords: [55.06331, 82.936074],
    tags: ["cocktails"],
    url: "https://ryumkyybar.ru/",
  },
  {
    id: "mira-termy",
    title: "Мира Термы",
    category: "wellness",
    venueType: "Термы",
    address: "Окружная, 33",
    description: "Термальный комплекс в сосновом бору с бассейнами, банями и зонами отдыха.",
    coords: [55.081581, 82.938827],
    tags: ["pools", "baths"],
    url: "https://www.miratermy.ru/",
  },
  {
    id: "sanduny",
    title: "Сандуны Сибирь",
    category: "wellness",
    venueType: "Банный комплекс",
    address: "Каменская, 19а",
    description: "Исторический банный формат с парными, разрядами и процедурами в центре.",
    coords: [55.02724, 82.928722],
    tags: ["baths"],
    url: "https://sibir.sanduny.ru/",
  },
  {
    id: "fedorov-baths",
    title: "Фёдоровские бани",
    category: "wellness",
    venueType: "Общественные бани",
    address: "Советская, 36",
    description: "Общественные бани с парениями и отдельными программами ухода.",
    coords: [55.036737, 82.914889],
    tags: ["baths"],
    url: "https://fedorovskiebany.ru/",
  },
  {
    id: "aquaworld",
    title: "Аквамир",
    category: "wellness",
    venueType: "Аквапарк",
    relatedFoodSearch: "Аквамир",
    address: "Яринская, 8",
    description: "Крытый аквапарк с горками, бассейнами и термальной зоной.",
    coords: [55.020301, 82.885913],
    tags: ["pools", "family"],
    url: "https://akvaparknsk.ru/",
  },
  {
    id: "siberian-riviera",
    title: "Сибирская Ривьера",
    category: "wellness",
    venueType: "Бани и отдых",
    address: "Фабричный переулок, 7а/1",
    description: "Бани и домики у Оби с летней площадкой.",
    coords: [55.020346, 82.902751],
    tags: ["baths", "river"],
    url: "https://siberian-riviera.ru/",
  },
  {
    id: "akadem-baths",
    title: "Академические общественные бани",
    category: "wellness",
    venueType: "Общественные бани",
    address: "Мусы Джалиля, 14",
    description: "Бани в нижней зоне Академгородка.",
    coords: [54.861192, 83.091635],
    tags: ["baths"],
    url: "https://sibbani.ru/",
  },
  {
    id: "banya-emelya",
    title: "Баня «Емеля»",
    category: "wellness",
    venueType: "Банный комплекс",
    address: "Карьерный Лог, 41",
    description: "Банный комплекс с отдельными залами.",
    coords: [55.037271, 82.948736],
    tags: ["baths"],
    url: "https://www.banya-emelya.ru/",
  },
  {
    id: "tvishi",
    title: "Твиши",
    category: "dining",
    venueType: "Ресторан",
    address: "Ленина, 12",
    description: "Грузинский ресторан с дровяной печью в зале и музыкальными вечерами.",
    coords: [55.029671, 82.913436],
    tags: ["wine", "live"],
    url: "https://tvishi54.ru/",
  },
  {
    id: "bochkari",
    title: "Бочкари",
    category: "dining",
    venueType: "Ресторан",
    address: "Челюскинцев, 21",
    description: "Семейный ресторан возле цирка с блюдами на углях и детским меню.",
    coords: [55.042019, 82.909546],
    tags: ["grill", "family"],
    url: "https://bochkari-group.ru/",
  },
  {
    id: "mira-spa",
    title: "Мира СПА",
    category: "wellness",
    venueType: "Спа",
    address: "Окружная, 33, 2 этаж",
    description: "Салон массажа и спа-программ в здании «Мира Термы».",
    coords: [55.081581, 82.938827],
    tags: ["spa"],
    url: "https://miraspa.ru/",
  },
  {
    id: "oasis-spa",
    title: "Oasis Spa",
    category: "wellness",
    venueType: "Спа",
    address: "Орджоникидзе, 31",
    description: "Спа и массаж в отеле Grand Autograph.",
    coords: [55.031581, 82.92356],
    tags: ["spa"],
    url: "https://www.oasis-spa.ru/",
  },
  {
    id: "gusi-pizza",
    title: "Gusi и Пицца",
    category: "dining",
    venueType: "Пиццерия",
    address: "Ильича, 8",
    description: "Пицца с воздушными бортиками и паста ручной работы в бывшем пространстве Red Rabbit.",
    coords: [54.840419, 83.093599],
    tags: ["casual", "beer"],
    url: "https://tomesto.ru/novosibirsk/places/gusi-i-pitstsa",
    region: "academy",
    directoryOnly: true,
  },
  {
    id: "lebedi-bistro",
    title: "Лебеди",
    category: "dining",
    venueType: "Гастробистро",
    address: "Николаева, 11/5",
    description: "Завтраки и бистро-меню в Академпарке.",
    coords: [54.858639, 83.111488],
    tags: ["breakfast"],
    url: "https://gastrolebedi.ru/",
    region: "academy",
  },
  {
    id: "marfa-akadem",
    title: "Марфа",
    category: "dining",
    venueType: "Ресторан",
    address: "проспект Строителей, 19",
    description: "Ресторан в Академгородке с блюдами европейской, русской и кавказской кухни.",
    coords: [54.859901, 83.085271],
    tags: ["family"],
    url: "https://www.restoclub.ru/nsk/place/marfa",
    region: "academy",
    directoryOnly: true,
  },
  {
    id: "na-kryshe-akadem",
    title: "На Крыше · Академгородок",
    category: "dining",
    venueType: "Ресторан",
    address: "Кутателадзе, 4/4, 4-й этаж",
    description: "Ресторан на крыше ТРК «Эдем» с грилем, летней террасой и вечерами живой музыки.",
    coords: [54.85995, 83.10512],
    tags: ["grill", "live", "cocktails"],
    url: "https://edagda.ru/novosibirsk/restaurant/na-kryshe",
    region: "academy",
    directoryOnly: true,
    averageCheck: 1500,
    checkSource: "https://edagda.ru/novosibirsk/restaurant/na-kryshe",
    checkCredit: "По данным edagda",
  },
  {
    id: "shurubor-akadem",
    title: "Shurubor Coffeeshop",
    category: "coffee",
    venueType: "Кофейня",
    address: "Ильича, 6",
    description: "Кофейня в переходе торгового центра Академгородка. Есть завтраки.",
    coords: [54.839738, 83.094628],
    tags: ["breakfast"],
    url: "https://welcome-novosibirsk.ru/place-to-visit/gastronomy/",
    region: "academy",
    directoryOnly: true,
  },
  {
    id: "clever-akadem",
    title: "Clever · Академгородок",
    category: "bars",
    venueType: "Ирландский паб",
    address: "Морской проспект, 54/1",
    description: "Паб у Дома учёных с пивом и блюдами на гриле.",
    coords: [54.835358, 83.097712],
    tags: ["beer", "grill"],
    url: "https://yandex.com/maps/org/clever_irish_pub/1712813956/menu/",
    region: "academy",
    directoryOnly: true,
  },
  {
    id: "art-pab-akadem",
    title: "Арт П.А.Б.",
    category: "bars",
    venueType: "Паб и концертная площадка",
    address: "Терешковой, 12А",
    description: "Бар с концертной площадкой в Академгородке.",
    coords: [54.841744, 83.103451],
    tags: ["live", "beer"],
    url: "https://www.kinoafisha.info/russia/nsk/places/type-chamber-theaters/",
    region: "academy",
    directoryOnly: true,
  },
  {
    id: "lozhkin-barmuseum",
    title: "Бармузей Васи Ложкина",
    category: "bars",
    venueType: "Рюмочная и чебуречная",
    address: "Красный проспект, 17",
    description: "Чебуреки, настойки и интерьер с репродукциями Васи Ложкина.",
    coords: [55.026361, 82.920979],
    tags: ["art", "cocktails"],
    url: "https://www.barmuzey.ru/",
  },
  {
    id: "matreshka-grill",
    title: "Матрёшка",
    category: "dining",
    venueType: "Гриль-бар",
    address: "Челюскинцев, 21, вход со стороны сквера",
    description: "Гриль-бар с открытой кухней и окнами в Нарымский сквер. В меню блюда с огня и из коптильни.",
    coords: [55.042197, 82.910288],
    tags: ["grill", "local-food"],
    url: "https://ngs.ru/text/business/2026/10/30/76733958/",
    directoryOnly: true,
  },
  {
    id: "mishka-bar",
    title: "Мишка",
    category: "bars",
    venueType: "Танцевальный бар",
    address: "Вокзальная магистраль, 16",
    description: "Танцевальный бар с диджейскими сетами на месте бывшего Alpen Grotte.",
    coords: [55.03143, 82.91393],
    tags: ["dance", "cocktails"],
    url: "https://nadvizh.ru/events/post/otkrytiemishkabartimuruvidimsianavkhodeisettie/",
    directoryOnly: true,
  },
  {
    id: "say-it-coffee",
    title: "Say It Coffee",
    category: "coffee",
    venueType: "Кофейня",
    address: "Большевистская, 35",
    description: "Кофейня в районе Речного вокзала.",
    coords: [55.010777, 82.931271],
    tags: ["casual"],
    url: "https://www.menunsk.ru/reviews/about/6-novyh-zavedeniy-130826.html",
    directoryOnly: true,
  },
  {
    id: "levsha-gastrobar",
    title: "Левша",
    category: "bars",
    venueType: "Гастробар",
    address: "Красный проспект, 22",
    description: "Гастробар с настойками в центре города.",
    coords: [55.02297, 82.922963],
    tags: ["cocktails"],
    url: "https://www.menunsk.ru/reviews/about/6-novyh-zavedeniy-130826.html",
    directoryOnly: true,
  },
  {
    id: "clever-center",
    title: "Clever · Тихий центр",
    category: "bars",
    venueType: "Ирландский паб",
    address: "Коммунистическая, 6",
    description: "Ирландский паб в бизнес-центре «Антарес». Бывают выступления кавер-групп и работает летняя веранда.",
    coords: [55.023404, 82.913205],
    tags: ["beer", "live"],
    url: "https://cleverpub-nsk.ru/",
  },
  {
    id: "skomorohi-restaurant",
    title: "Скоморохи",
    category: "dining",
    venueType: "Ресторан и кулинария",
    address: "Челюскинцев, 21",
    description: "Исторический ресторан у Нарымского сквера. Рядом работает кафе-кулинария.",
    coords: [55.04205, 82.91019],
    tags: ["family"],
    url: "https://skomorohi.su/",
  },
];

const CINEMA_VENUES = [
  {
    id: "kino-karo-galereya", title: "КАРО 10 Галерея", address: "Гоголя, 13, ТРЦ «Галерея Новосибирск»",
    coords: [55.043802, 82.921600], gisId: "70000001046538377",
    url: "https://afisha.yandex.ru/novosibirsk/cinema/places/karo-10-galereia",
    description: "Многозальный кинотеатр в ТРЦ «Галерея Новосибирск» рядом с метро «Сибирская».",
  },
  {
    id: "kino-cinema-park-aura", title: "Синема Парк · Аура", address: "Военная, 5, ТРЦ «Аура»",
    coords: [55.028191, 82.936133], gisId: "141265770824119",
    url: "https://nsk.burocultura.ru/cinemas/sinema-park-aura",
    description: "Кинотеатр в ТРЦ «Аура» с несколькими залами. Выбери фильм и время в расписании.",
  },
  {
    id: "kino-cinema-park-royal", title: "Синема Парк · Ройял Парк", address: "Красный проспект, 101, ТРК «Ройял Парк»",
    coords: [55.055832, 82.912301], gisId: "141265769663876",
    url: "https://nsk.burocultura.ru/cinemas/sinema-park-royyal-park",
    description: "Многозальный кинотеатр на Красном проспекте рядом с метро «Гагаринская».",
  },
  {
    id: "kino-cinema-park-sun-city", title: "Синема Парк · Сан Сити", address: "Площадь Карла Маркса, 7, ТРК «Сан Сити»",
    coords: [54.980526, 82.898458], gisId: "141265770538610",
    url: "https://nsk.burocultura.ru/cinemas/sinema-park-san-siti",
    description: "Кинотеатр в «Сан Сити» у метро «Площадь Маркса».",
  },
  {
    id: "kino-cinema-park-kontinent", title: "Синема Парк · Континент", address: "Троллейная, 130А, ТРЦ «Континент»",
    coords: [54.966840, 82.852420], gisId: "141265769880187",
    url: "https://nsk.burocultura.ru/cinemas/sinema-park-kontinent",
    description: "Кинотеатр в ТРЦ «Континент» на левом берегу. В расписании есть дневные и вечерние показы.",
  },
  {
    id: "kino-cinemacity-frunze", title: "КиноСити · Сибирский Молл", address: "Фрунзе, 238, ТРЦ «Сибирский Молл»",
    coords: [55.038728, 82.960291], gisId: "141265769983481",
    url: "https://nsk.burocultura.ru/cinemas/kinositi-novosibirsk",
    description: "Многозальный кинотеатр в «Сибирском Молле» на улице Фрунзе.",
  },
  {
    id: "kino-cinemapublic-roshcha", title: "Синемапаблик · Роща", address: "Проспект Дзержинского, 2/2, ТЦ «Роща»",
    coords: [55.043990, 82.953329], gisId: "70000001032409707",
    url: "https://nsk.burocultura.ru/cinemas/cinema-public",
    description: "Кинотеатр у метро «Берёзовая роща». Сеансы проходят в ТЦ «Роща».",
  },
  {
    id: "kino-rassvet", title: "Рассвет", address: "Рихарда Зорге, 47/2",
    coords: [54.934997, 82.913886], gisId: "141265769360714", region: "left",
    url: "https://kino-city.ru/theatre/rassvet/schedule",
    description: "Кинотеатр в Затулинском жилмассиве у парка. Расписание публикует оператор.",
  },
  {
    id: "kino-kinoatlas", title: "Киноатлас", address: "Гребенщикова, 2, ТЦ «Атлас»",
    coords: [55.106974, 82.938623], gisId: "70000001032947852",
    url: "https://nsk.burocultura.ru/cinemas/kinoatlas",
    description: "Кинотеатр в ТЦ «Атлас» в микрорайоне Родники.",
  },
  {
    id: "kino-sinema-kainskaya", title: "Синема", venueType: "Кинозал", address: "Каинская, 4",
    coords: [55.018587, 82.924394], gisId: "141265769360889",
    url: "https://kino-nso.ru/",
    description: "Камерный кинозал с авторским и документальным кино, ретроспективами и специальными показами.", tags: ["art"],
  },
  {
    id: "kino-edem", title: "Киномир · Эдем", locality: "academy", address: "Кутателадзе, 4/4, ТРК «Эдем»",
    coords: [54.859934, 83.104245], gisId: "70000001026842530",
    url: "https://afisha.yandex.ru/novosibirsk/cinema/places/edem",
    description: "Кинотеатр в ТРК «Эдем» в нижней зоне Академгородка.",
  },
  {
    id: "kino-dk-akademiya", title: "Кинозал ДК «Академия»", locality: "academy", venueType: "Кинозал при ДК", address: "Ильича, 4",
    coords: [54.837972, 83.097063],
    url: "https://nsk.burocultura.ru/cinemas/kinozal-dk-akademiya",
    description: "Кинопоказы в Доме культуры «Академия» в верхней зоне Академгородка.",
  },
  {
    id: "kino-orion-berdsk", title: "Орион", locality: "berdsk", address: "Островского, 69",
    coords: [54.756771, 83.103255],
    gisId: "141265769531144", gisCity: "berdsk",
    url: "https://www.afisha.ru/berdsk/cinema/orion-berdsk-2746/",
    description: "Кинотеатр в Бердске с прокатом новых фильмов. Цены зависят от фильма и времени.",
  },
  {
    id: "kino-rossiya-iskitim", title: "Кинотеатр ДК «Россия»", locality: "iskitim", venueType: "Кинозал при ДК", address: "Юбилейный проспект, 15",
    coords: [54.619348, 83.287546],
    gisId: "141265769940038", gisCity: "iskitim",
    url: "https://afisha.yandex.ru/iskitim/cinema/places/rossia-iskitim",
    description: "Кинотеатр с двумя залами во Дворце культуры «Россия». В большом зале проходят также концерты и спектакли.",
  },
  {
    id: "kino-kosmos-karasuk", title: "Космос", locality: "karasuk", venueType: "Киноконцертный зал", address: "Октябрьская, 8",
    coords: [53.730185, 78.046138],
    url: "https://r.cinemapublic.ru/theatre/kosmos-3/schedule",
    description: "Киноконцертный зал в Карасуке. Сеансы и адрес указаны на странице продажи билетов.",
  },
  {
    id: "kino-dk-kuibysheva", title: "Кинозал ДК им. Куйбышева", locality: "kuibyshev", venueType: "Кинозал при ДК", address: "Партизанская, 95",
    coords: [55.443992, 78.334898],
    url: "https://nsk.burocultura.ru/cinemas/kinozal-dk-im-kuybysheva-kuybyshev",
    description: "Кинопоказы в Доме культуры имени В. В. Куйбышева на Партизанской.",
  },
  {
    id: "kino-kdc-kuibyshev", title: "Кинозал КДЦ", locality: "kuibyshev", venueType: "Кинозал при ДК", address: "Краскома, 3",
    coords: [55.447413, 78.304825],
    url: "https://nsk.burocultura.ru/cinemas/kinozal-kdts-kuybyshev",
    description: "Кинозал культурно-досугового центра в Куйбышеве на улице Краскома.",
  },
  {
    id: "kino-sibir-kupino", title: "Сибирь", locality: "kupino", address: "Розы Люксембург, 7",
    coords: [54.371081, 77.315782],
    url: "https://premierzal.ru/theatre/sibir/schedule",
    description: "Городской кинотеатр Купинского района. Сеансы публикуются на сайте оператора.",
  },
  {
    id: "kino-rodina-tatarsk", title: "Родина", locality: "tatarsk", venueType: "Кинозал при ДК", address: "Ленина, 94",
    url: "https://xn----7sbbobylnphsd8a.xn--p1ai/novosibirsk",
    description: "Кинозал в Доме культуры «Родина». Афиша площадки включает новинки проката и тематические показы.",
  },
  {
    id: "kino-zhdanko-cherepanovo", title: "Кинотеатр им. С. А. Жданько", locality: "cherepanovo", address: "Партизанская, 10Б",
    url: "https://www.kinoafisha.info/russia/cherepanovo/cinema/8327378/schedule/",
    description: "Городской кинотеатр Черепаново. Репертуар и цены публикуются для конкретного дня.",
  },
  {
    id: "kino-rdk-bolotnoye", title: "Кинозал ДК им. Кирова", locality: "bolotnoye", venueType: "Кинозал при ДК", address: "Ленина, 4",
    coords: [55.670984, 84.389491],
    url: "https://nsk.burocultura.ru/cinemas/kinozal-rdk-bolotnoe",
    description: "Районный кинозал в Болотном. Перед поездкой проверь наличие показов на выбранную дату.",
  },
  {
    id: "kino-kdc-toguchin", title: "Кинозал Тогучинского КДЦ", locality: "toguchin", venueType: "Кинозал при ДК", address: "Садовая, 25",
    url: "https://www.culture.ru/institutes/64373/toguchinskii-kulturno-dosugovyi-centr",
    cinemaSourceLabel: "Афиша площадки", scheduleLabel: "Показы по афише КДЦ",
    description: "Кинопоказы в культурно-досуговом центре Тогучина. Ближайшие события уточняй в афише площадки.",
  },
  {
    id: "kino-suzun-culture", title: "Кинозал ЦКиДМ", locality: "suzun", venueType: "Кинозал при ДК", address: "Строительная, 35",
    coords: [53.799983, 82.315168],
    url: "https://kino-city.ru/suzun",
    description: "Кинозал Центра культуры и досуга молодёжи Сузуна. Фильмы и мультфильмы в форматах 2D и 3D.",
  },
  {
    id: "kino-kolyvan-yunost", title: "Кинозал ДК «Юность»", locality: "kolyvan", venueType: "Кинозал при ДК", address: "Московская, 48",
    url: "https://klvnso.ru/afisha/dk-yunost/",
    cinemaSourceLabel: "Афиша площадки", scheduleLabel: "Показы по афише ДК",
    description: "Цифровой кинозал в Колыванском Доме культуры «Юность».",
  },
  {
    id: "kino-maslyanino-dk", title: "Кинозал Дворца культуры", locality: "maslyanino", venueType: "Кинозал при ДК", address: "Коммунистическая, 4",
    url: "https://www.culture.ru/institutes/100772/dvorec-kultury-maslyaninskogo-municipalnogo-okruga",
    cinemaSourceLabel: "Афиша площадки", scheduleLabel: "Показы по афише ДК",
    description: "Кинозал в здании Дворца культуры Маслянинского округа.",
  },
  {
    id: "kino-kinogalaktika-bagan", title: "КиноГалактика", locality: "bagan", venueType: "Кинозал при ДК", address: "Максима Горького, 30",
    coords: [54.099865, 77.662263],
    url: "https://nsk.burocultura.ru/cinemas/kinogalaktika-bagan",
    description: "Кинозал в селе Баган. В программе бывают художественные фильмы и мультфильмы.",
  },
  {
    id: "kino-sozvezdie-chany", title: "Созвездие", locality: "chany", venueType: "Кинозал при ДК", address: "Советская, 120",
    coords: [55.308003, 76.763968],
    url: "https://www.kinoafisha.info/russia/chani/cinema/8325754/",
    description: "Кинозал Чановского районного Дома культуры. Время ближайших показов смотри в афише.",
  },
  {
    id: "kino-culture-chistoozyornoye", title: "Чистоозёрный", locality: "chistoozyornoye", venueType: "Кинозал при ДК", address: "Покрышкина, 12",
    coords: [54.706683, 76.573614],
    url: "https://nsk.burocultura.ru/cinemas/kinozal-dk-chistoozernoe",
    description: "Кинозал Чистоозёрного культурно-досугового центра.",
  },
  {
    id: "kino-krasnozerskoye-dk", title: "Кинозал Краснозёрского ДК", locality: "krasnozerskoye", venueType: "Кинозал при ДК", address: "Советская, 2",
    coords: [53.977201, 79.240730],
    url: "https://nsk.burocultura.ru/cinemas/kinozal-dk-krasnozerskoe",
    description: "Кинозал в Краснозёрском Доме культуры. Перед поездкой проверь даты показов.",
  },
  {
    id: "kino-gorny-kdc", title: "Кинозал Горновского КДЦ", locality: "gorny", venueType: "Кинозал при ДК", address: "Советская, 15А",
    url: "https://www.culture.ru/institutes/85530/gornovskii-kulturno-dosugovyi-centr",
    cinemaSourceLabel: "Афиша площадки", scheduleLabel: "Показы по афише КДЦ",
    description: "Кинозал культурно-досугового центра рабочего посёлка Горный в Тогучинском районе.",
  },
].map(({ tags = [], ...place }) => ({
  category: "culture",
  venueType: "Кинотеатр",
  cinemaSourceLabel: "Расписание сеансов",
  ...place,
  tags: ["cinema", ...tags],
}));

const NOVOSIBIRSK_FOOD_CHAINS = [
  {
    key: "dodo", title: "Додо Пицца", venueType: "Пиццерия", foodFormat: "pizzeria",
    foodServices: ["dineIn", "takeaway", "delivery"], cuisines: ["italian"],
    url: "https://dodopizza.ru/novosibirsk", onlineOrder: true,
    description: "Пицца, додстеры и закуски. Адрес доставки и доступность самовывоза можно проверить при заказе.",
    branches: [
      ["70000001029081600", "Красный проспект, 17", [55.026320, 82.921083], 550],
      ["70000001045428306", "Гоголя, 33/1", [55.043918, 82.935265], 550],
      ["70000001047218154", "Кирова, 46/1", [55.018248, 82.939670], 550],
      ["70000001029081568", "Геодезическая, 4/1, ТЦ «Амстердам»", [54.990115, 82.903164], 550],
      ["70000001060431473", "Ватутина, 31", [54.982559, 82.898152], 550],
      ["70000001038580884", "Кошурникова, 33", [55.039003, 82.974810], 550],
      ["70000001052197058", "Богдана Хмельницкого, 1, ТД «Калининский»", [55.066526, 82.934583], 550],
      ["70000001040067677", "Кошурникова, 7/2", [55.042941, 82.956689], 550],
      ["70000001038806644", "Выборная, 144, ТЦ «Тетрис»", [55.002969, 83.021955], 500],
      ["70000001036198628", "Новосибирская, 19А", [54.989153, 82.843877], 550],
      ["70000001036855919", "Громова, 8/1", [54.937750, 82.908725], 550, "left"],
      ["70000001040098699", "Объединения, 27", [55.097418, 82.964950], 550],
    ],
  },
  {
    key: "sinitsa", title: "Пицца Синица", venueType: "Пиццерия", foodFormat: "pizzeria",
    foodServices: ["takeaway", "delivery"], cuisines: ["italian"],
    url: "https://pizzasinizza.ru/novosibirsk", onlineOrder: true,
    description: "Новосибирская сеть пиццерий. В меню пицца и закуски. Доставка и самовывоз оформляются на сайте.",
    branches: [
      ["70000001007515032", "Бориса Богаткова, 213", [55.039075, 82.972007], 600],
      ["70000001047526438", "Кирова, 113А", [55.013174, 82.953417], 600],
      ["141266769712941", "Ватутина, 12", [54.988802, 82.885841], 600],
      ["70000001025535253", "Дуси Ковальчук, 238", [55.053039, 82.898868], 600],
      ["70000001041287921", "Челюскинцев, 18/1", [55.038879, 82.904869], 600],
      ["70000001033789589", "Сибиряков-Гвардейцев, 62", [54.938897, 82.896417], 600, "left"],
      ["70000001058788854", "Титова, 258", [54.979033, 82.796236], 600],
    ],
  },
  {
    key: "sunny-day", title: "Солнечный день", venueType: "Столовая", foodFormat: "canteen",
    foodServices: ["dineIn"], cuisines: ["russian", "european"],
    description: "Ресторан самообслуживания. Для обеда можно выбрать суп, салат и горячее на линии раздачи.",
    branches: [
      ["70000001042849242", "Вокзальная магистраль, 16", [55.031292, 82.915324]],
      ["70000001088189336", "Семьи Шамшиных, 56", [55.038750, 82.930703]],
      ["70000001034435628", "Писарева, 1", [55.048563, 82.912315]],
      ["70000001061356335", "Сибиряков-Гвардейцев, 22", [54.978910, 82.895926]],
      ["141265771723464", "Красина, 62", [55.046673, 82.961469]],
      ["141265770415573", "Проспект Димитрова, 7", [55.034666, 82.911678]],
      ["70000001022101091", "Немировича-Данченко, 165", [54.988218, 82.913104]],
      ["141265770938467", "Восход, 3", [55.013008, 82.941236]],
      ["70000001029598290", "Дуси Ковальчук, 260", [55.057833, 82.909288]],
      ["70000001061356358", "Бориса Богаткова, 208/1", [55.036352, 82.976643]],
      ["70000001043920273", "Красный проспект, 13", [55.023655, 82.921772]],
      ["70000001068523653", "Дуси Ковальчук, 185", [55.062871, 82.920579]],
    ],
  },
  {
    key: "vilka-lozhka", title: "Вилка Ложка", venueType: "Столовая", foodFormat: "canteen",
    foodServices: ["dineIn", "delivery"], cuisines: ["russian", "home"],
    description: "Кафе самообслуживания с супами, гарнирами и горячими блюдами. Способ доставки уточняйте в карточке филиала.",
    branches: [
      ["70000001020004779", "Вокзальная магистраль, 4А", [55.034051, 82.901925], 350],
      ["141265769356629", "Ленина, 1", [55.029388, 82.918683], 350],
      ["141265769356632", "Большевистская, 12", [55.007959, 82.936139], 410],
      ["70000001033631757", "Кирова, 108", [55.012382, 82.953343], 350],
      ["141265769942290", "Проспект Карла Маркса, 37", [54.988390, 82.904513], 350],
      ["70000001089727234", "Кошурникова, 39/1, ТЦ «Нива-Центр»", [55.038504, 82.976219], 500],
      ["141265769484737", "Красный проспект, 157/1", [55.059092, 82.910665], 350],
      ["141265769440740", "Станиславского, 17", [54.981520, 82.872370], 350],
      ["70000001017207685", "Мичурина, 10/1, ТД «Центральный»", [55.041054, 82.921951], 350],
      ["70000001028143573", "Покрышкина, 6", [54.982245, 82.891735], 410],
      ["141265770802797", "Богдана Хмельницкого, 1, ТД «Калининский»", [55.066405, 82.934347], 410],
      ["70000001083990691", "Челюскинцев, 3", [55.036830, 82.897255], 350],
    ],
  },
];

const DIRECTORY_VENUES = [
  ...CINEMA_VENUES,
  ...NOVOSIBIRSK_FOOD_CHAINS.flatMap(({ key, branches, ...profile }) =>
    branches.map(([gisId, address, coords, averageCheck, region]) => ({
      ...profile, id: key + "-" + gisId, gisId, category: "dining", address, coords, averageCheck, region,
    }))
  ),
  {
    id: "nsk-gorchitsa-dzhonni-ordzhonikidze", title: "Горчица Джонни", category: "dining", venueType: "Кафе быстрого питания", foodFormat: "shawarma",
    address: "Орджоникидзе, 35", coords: [55.031727, 82.926508], gisId: "70000001024766507", averageCheck: 650,
    description: "Кафе со шаурмой, лапшой вок, супами и кесадильей в центре Новосибирска.",
  },
  {
    id: "nsk-mgrill-kirova", title: "Mgrill", category: "dining", venueType: "Закусочная", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Кирова, 27 к3", coords: [55.017300, 82.945715], gisId: "70000001063573959", averageCheck: 200,
    description: "Точка быстрого питания с шаурмой, бургерами и картофелем фри.",
  },
  {
    id: "nsk-habibi-frunze", title: "Habibi Food", category: "dining", venueType: "Киоск с шаурмой", foodFormat: "shawarma", foodServices: ["takeaway"],
    address: "Фрунзе, 51, киоск", coords: [55.038246, 82.935842], gisId: "70000001031665994", averageCheck: 350,
    description: "Киоск на Фрунзе, где можно взять шаурму, хот-дог и блюда с гриля.",
  },
  {
    id: "nsk-grill-1-eurobereg", title: "Гриль №1", category: "dining", venueType: "Кафе быстрого питания", foodFormat: "snackBar",
    address: "Большевистская, 132/1, ТЦ «Евроберег»", coords: [54.990878, 82.978449], gisId: "70000001068914329", averageCheck: 350,
    description: "Точка сети в ТЦ «Евроберег». Меню и условия заказа доступны в карточке филиала.",
  },
  {
    id: "nsk-bezumno-vybornaya", title: "Безумно. Крутая шаурма", category: "dining", venueType: "Шаурмичная", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Выборная, 142/3", coords: [55.002719, 83.021050], gisId: "70000001117231514", averageCheck: 350,
    description: "Шаурма и кофе на Выборной. У точки указана доставка.",
  },
  {
    id: "nsk-jungle-chef-ordzhonikidze", title: "Jungle Chef", category: "dining", venueType: "Кафе быстрого питания", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Орджоникидзе, 30А к1", coords: [55.031794, 82.930267], gisId: "70000001055459781", averageCheck: 550,
    description: "В меню шаурма, картофель фри и наггетсы. Точка находится на Орджоникидзе.",
  },
  {
    id: "nsk-imba-sovetskaya", title: "Имба", category: "dining", venueType: "Шаурмичная", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Советская, 58", coords: [55.045993, 82.912333], gisId: "70000001101879301", averageCheck: 450,
    description: "Кафе с шаурмой, обедами и молочными коктейлями на Советской.",
  },
  {
    id: "nsk-amber-grill-bkh", title: "Amber Grill", category: "dining", venueType: "Гриль-закусочная", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Богдана Хмельницкого, 4А", coords: [55.066113, 82.935638], gisId: "70000001094511365", averageCheck: 600,
    description: "Точка с шаурмой, бургерами и сэндвичами в районе площади Калинина.",
  },
  {
    id: "nsk-urbanfire-marksa", title: "UrbanFire", category: "dining", venueType: "Шаурмичная", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Проспект Карла Маркса, 51", coords: [54.991372, 82.909556], gisId: "70000001106064483", averageCheck: 400,
    description: "Шаурма на углях, шашлык и другие блюда с гриля на проспекте Карла Маркса.", tags: ["grill"],
  },
  {
    id: "nsk-machete-guryevskaya", title: "Machete", category: "dining", venueType: "Закусочная", foodFormat: "shawarma", foodServices: ["delivery"],
    address: "Гурьевская, 64/1", coords: [55.013651, 82.952461], gisId: "70000001068294462", averageCheck: 550,
    description: "Шаурма, крылышки и картофель фри на Гурьевской.",
  },
  {
    id: "nsk-klp-food-hall", title: "Фуд-холл 6/1", category: "dining", venueType: "Фуд-холл", foodFormat: "foodCourt", foodServices: ["dineIn"],
    address: "Площадь Карла Маркса, 6/1, ТРЦ KLP", coords: [54.980858, 82.894464], gisId: "70000001080701560",
    description: "Несколько десятков гастрономических точек и общий зал на третьем этаже ТРЦ KLP.", url: "https://klp.shopping/",
  },
  {
    id: "nsk-nemirovicha-food-hall", title: "Вкусные точки", category: "dining", venueType: "Фуд-холл", foodFormat: "foodCourt", foodServices: ["dineIn"],
    address: "Немировича-Данченко, 144Б", coords: [54.990232, 82.914199], gisId: "70000001093035186",
    description: "Общий зал с несколькими точками питания на левом берегу. Время работы зависит от точки.",
  },
  {
    id: "nsk-reka-food-market", title: "Гастромаркет в ТК «РЕКА»", category: "dining", venueType: "Фуд-корт", foodFormat: "foodCourt", foodServices: ["dineIn"],
    address: "Большевистская, 45/1, ТК «РЕКА»", coords: [55.007280, 82.937645], gisId: "70000001062477283",
    description: "Общий зал с кухнями на выбор в торговом комплексе рядом с Речным вокзалом.",
  },
  {
    id: "nsk-bierhof-voshod", title: "Bierhof", category: "bars", venueType: "Пивной ресторан", barFormats: ["pub"],
    address: "Восход, 24", coords: [55.012980, 82.942699], gisId: "141265769428234",
    description: "Ресторанный комплекс на Восходе. Контакты и меню есть в карточке заведения.", tags: ["beer"],
  },
  {
    id: "nsk-amsterdam-krasny", title: "Амстердам", category: "bars", venueType: "Паб", barFormats: ["pub"],
    address: "Красный проспект, 17", coords: [55.026664, 82.920992], gisId: "70000001019280177",
    description: "Городской паб напротив часовни с пивом и блюдами на гриле.", tags: ["beer", "grill"],
  },
  {
    id: "nsk-emkost-marksa", title: "Ёмкость", category: "bars", venueType: "Магазин-бар", barFormats: ["shopBar"],
    address: "Проспект Карла Маркса, 5", coords: [54.984399, 82.897885], gisId: "70000001099362253",
    description: "Магазин-бар на проспекте Карла Маркса. Ассортимент и часы работы уточняйте в карточке.", tags: ["beer"],
  },
  {
    id: "nsk-lucky-toucan", title: "Lucky Toucan Irish Pub", category: "bars", venueType: "Ирландский паб", barFormats: ["pub"],
    address: "Коммунистическая, 52", coords: [55.023623, 82.925437], gisId: "70000001055533859",
    description: "Паб на Коммунистической улице. Меню и контакты собраны в карточке заведения.", tags: ["beer"],
  },
  {
    id: "nsk-barbara-bus", title: "Barbara bus", category: "bars", venueType: "Пивной бар-магазин", barFormats: ["shopBar"],
    address: "Красный проспект, 22", coords: [55.023170, 82.922975], gisId: "70000001030552071",
    description: "Пивной бар-магазин в центре. Текущий ассортимент можно проверить у заведения.", tags: ["beer"],
  },
  {
    id: "nsk-ugolok-patrika", title: "Уголок Святого Патрика", category: "bars", venueType: "Бар", barFormats: ["pub"],
    address: "Ленина, 8", coords: [55.029664, 82.915475], gisId: "141265769333564",
    description: "Паб на улице Ленина. Контакты и часы работы указаны в карточке.", tags: ["beer"],
  },
  {
    id: "nsk-pivofactory", title: "Пивофэктори", category: "bars", venueType: "Пивной ресторан", barFormats: ["gastro"], averageCheck: 1750,
    address: "Красный проспект, 22", coords: [55.022490, 82.923122], gisId: "70000001006936913",
    description: "Пивной ресторан на Красном проспекте. Меню и контакты доступны в карточке.", tags: ["beer"],
  },
  {
    id: "nsk-avstriya-michurina", title: "Австрия", category: "dining", venueType: "Ресторан-бар", foodServices: ["dineIn"], averageCheck: 2000,
    address: "Мичурина, 12А, Центральный рынок", coords: [55.041675, 82.921698], gisId: "70000001020273881",
    description: "Ресторан-бар в комплексе Центрального рынка. Можно пообедать или встретиться вечером.",
  },
  {
    id: "nsk-druzhba-niva", title: "Дружба", category: "dining", venueType: "Гриль-бар", foodFormat: "restaurant", foodServices: ["dineIn"], averageCheck: 2000,
    address: "Кошурникова, 39/1, ТЦ «Нива-Центр»", coords: [55.038624, 82.975998], gisId: "70000001006977857",
    description: "Гриль-бар в торговом центре «Нива-Центр» у метро «Золотая Нива».", tags: ["grill"],
  },
  {
    id: "nsk-utepils", title: "Utepils", category: "dining", venueType: "Ресторан северной кухни", barFormats: ["gastro"], foodServices: ["dineIn"],
    address: "Красный проспект, 24", coords: [55.023730, 82.922708], gisId: "70000001100610684",
    description: "Гастробар северной кухни на Красном проспекте. Меню уточняйте у заведения.",
  },
  {
    id: "nsk-osteria-mario-aura", title: "Остерия Марио", category: "dining", venueType: "Итальянский ресторан", foodServices: ["dineIn"], cuisines: ["italian"],
    address: "Военная, 5, ТРЦ «Аура»", coords: [55.028484, 82.935864], gisId: "70000001110196698", averageCheck: 2000,
    description: "Итальянский ресторан в ТРЦ «Аура» с пиццей, пастой и другими блюдами.",
  },
  {
    id: "nsk-na-zemle", title: "На Земле", category: "dining", venueType: "Семейный ресторан", foodServices: ["dineIn"], averageCheck: 1500,
    address: "Николая Островского, 195/2", coords: [55.052656, 82.947169], gisId: "70000001093391957",
    description: "Семейный ресторан на улице Николая Островского. Условия посещения с детьми есть в карточке.", tags: ["family"],
  },
  {
    id: "nsk-ribka-chelyuskintsev", title: "Рыбка среди морей", category: "dining", venueType: "Рыбное кафе", foodServices: ["dineIn", "delivery"], averageCheck: 1400,
    address: "Челюскинцев, 23", coords: [55.042258, 82.910920], gisId: "70000001088982110",
    description: "Рыбное кафе возле цирка и Нарымского сквера. В меню супы, салаты и горячие блюда.", cuisines: ["european"],
  },
  {
    id: "nsk-kadril-kirova", title: "Кадриль", category: "dining", venueType: "Кафе", foodServices: ["dineIn", "delivery"], averageCheck: 1350,
    address: "Кирова, 44А, Закаменский сквер", coords: [55.018925, 82.936156], gisId: "141265769640519",
    description: "Кафе у Закаменского сквера с блюдами русской и европейской кухни. В будни можно уточнить меню ланча.", cuisines: ["russian", "european"],
  },
  {
    id: "nsk-aura-food-hall", title: "Фудхолл «Аура»", category: "dining", venueType: "Фуд-холл", foodFormat: "foodCourt", foodServices: ["dineIn"],
    address: "Военная, 5, ТРЦ «Аура»", coords: [55.028484, 82.935864],
    description: "Фуд-холл в ТРЦ «Аура» с точками разных кухонь, кофейнями и общими столами.", url: "https://foodparkaura.ru/",
  },
  {
    id: "nsk-zoo-sushimake", title: "Суши Make в зоопарке", category: "dining", venueType: "Кафе", foodServices: ["dineIn"], cuisines: ["japanese", "panasian"],
    address: "Тимирязева, 71/1, внутри зоопарка", coords: [55.056680, 82.889033],
    description: "Кафе на территории Новосибирского зоопарка. В меню роллы, блюда вок, якитори и десерты.", url: "https://www.zoonovosib.ru/services/",
  },
  {
    id: "nsk-aquaworld-volna", title: "Волна · Аквамир", category: "dining", venueType: "Кафе", foodServices: ["dineIn"], cuisines: ["home"],
    address: "Яринская, 8, внутри аквапарка", coords: [55.020301, 82.885913],
    description: "Горячие блюда домашней кухни для посетителей аквапарка «Аквамир».", url: "https://akvaparknsk.ru/cafe-del", tags: ["family"],
  },
  {
    id: "nsk-aquaworld-pirat", title: "Пират · Аквамир", category: "dining", venueType: "Детское кафе", foodServices: ["dineIn"], foodFormat: "snackBar",
    address: "Яринская, 8, внутри аквапарка, зона «Акваплей»", coords: [55.020301, 82.885913],
    description: "Детское кафе в аквапарке «Аквамир» с пиццей, мороженым и закусками.", url: "https://akvaparknsk.ru/cafe-del", tags: ["family"],
  },
  {
    id: "nsk-aquaworld-second-floor", title: "Кафе на втором этаже · Аквамир", category: "dining", venueType: "Кафе", foodServices: ["dineIn"],
    address: "Яринская, 8, внутри аквапарка, 2-й этаж", coords: [55.020301, 82.885913],
    description: "Кафе для посетителей «Аквамира» с видом на атриум и волновой бассейн.", url: "https://akvaparknsk.ru/cafe-del",
  },
  {
    id: "nsk-banya-zhara", title: "Жара", category: "wellness", venueType: "Банный комплекс",
    address: "Ударная, 40", coords: [54.966412, 82.860295], gisId: "141265769843707",
    description: "Банный комплекс на левом берегу. В карточке указаны парные, хаммам и тёплый бассейн.", tags: ["baths", "pools"],
  },
  {
    id: "nsk-emelya-leskova", title: "Емеля · Лескова", category: "wellness", venueType: "Банная усадьба",
    address: "Лескова, 66", coords: [55.022828, 82.947428], gisId: "70000001097839704",
    description: "Банная усадьба на улице Лескова. Условия бронирования и состав залов можно уточнить у площадки.", tags: ["baths"],
  },
  {
    id: "nsk-sibirsky-terem", title: "Сибирский терем", category: "wellness", venueType: "Сауна",
    address: "Толстого, 242", coords: [55.009105, 82.970677], gisId: "70000001026573829",
    description: "Сауна на улице Толстого. Контакты для предварительного бронирования есть в карточке.", tags: ["baths"],
  },
  {
    id: "nsk-vodoley-dzerzhinskogo", title: "Водолей", category: "wellness", venueType: "Сауна",
    address: "Проспект Дзержинского, 18", coords: [55.052413, 82.968394], gisId: "141265769444920",
    description: "Сауна на проспекте Дзержинского. Уточняйте тариф к нужному времени у администратора.", tags: ["baths"],
  },
  {
    id: "nsk-russkaya-kupel", title: "Русская купель", category: "wellness", venueType: "Баня на дровах",
    address: "Советское шоссе, 12 к2", coords: [54.904410, 83.009282], gisId: "70000001059285700", region: "left",
    description: "Баня на дровах с тёплым бассейном и отдельным гриль-домиком.", tags: ["baths", "pools"],
  },
  {
    id: "nsk-chernyshevsky-banya", title: "Чернышевский", category: "wellness", venueType: "Банный комплекс",
    address: "Чернышевский спуск, 16", coords: [55.027834, 82.896779], gisId: "70000001037286040",
    description: "Банный комплекс с парной на дровах, чаном и кухней. Программы и цены зависят от бронирования.", tags: ["baths"],
  },
  {
    id: "nsk-sibirsky-harakter", title: "Сибирский характер", category: "wellness", venueType: "Бани и беседки",
    address: "Корчагина, 8/1", coords: [54.985466, 82.979328], gisId: "70000001029841639",
    description: "Загородный формат отдыха в городе. Можно забронировать баню, гриль-домик или беседку.", tags: ["baths"],
  },
  {
    id: "nsk-sauna-nb", title: "НБ", category: "wellness", venueType: "Сауна",
    address: "Гоголя, 224 к2", coords: [55.051094, 82.973399], gisId: "70000001075807752",
    description: "Сауна в Дзержинском районе. Время и условия бронирования есть в карточке.", tags: ["baths"],
  },
  {
    id: "nsk-niva-par", title: "Нива Пар", category: "wellness", venueType: "Банный комплекс",
    address: "Кошурникова, 23/3", coords: [55.040592, 82.970008], gisId: "70000001105743220",
    description: "Банный комплекс в районе «Золотой Нивы». Подробности по залам уточняйте у площадки.", tags: ["baths"],
  },
  {
    id: "nsk-sibir-usadba", title: "Сибирь", category: "wellness", venueType: "Банная усадьба",
    address: "12-й Порт-Артурский переулок, 46", coords: [54.984603, 82.789304], gisId: "70000001095618076",
    description: "Отдельные банные номера на дровах, купели, бассейны и беседки в Ленинском районе.", tags: ["baths", "pools"],
  },
  {
    id: "nsk-ostrov-111", title: "Остров 111", category: "wellness", venueType: "Банный комплекс",
    address: "Николая Островского, 111 к5", coords: [55.052661, 82.938585], gisId: "141265769433667",
    description: "Банный комплекс с отдельными залами и тёплыми бассейнами.", tags: ["baths", "pools"],
  },
  {
    id: "nsk-organik-spa", title: "Органик СПА", category: "wellness", venueType: "Спа-салон",
    address: "Красный проспект, 222/2", coords: [55.070284, 82.910369], gisId: "70000001066679899",
    description: "Салон массажа и спа-программ в жилом комплексе «Красный проспект».", tags: ["spa"],
  },
  {
    id: "nsk-altai-spa", title: "Алтайская здравница", category: "wellness", venueType: "Спа-салон",
    address: "Семьи Шамшиных, 66", coords: [55.042790, 82.929750], gisId: "70000001087594974",
    description: "Спа-салон на Семьи Шамшиных. Список процедур и запись доступны у площадки.", tags: ["spa"],
  },
  {
    id: "nsk-thaiki-uritskogo", title: "Тай-ки", category: "wellness", venueType: "Салон тайского массажа и спа",
    address: "Урицкого, 19", coords: [55.027568, 82.912741], gisId: "70000001112175254",
    description: "Салон тайского массажа и спа на Урицкого. Посещение по записи.", tags: ["spa"],
  },
  {
    id: "nsk-svet-spa", title: "Свет", category: "wellness", venueType: "Спа-салон",
    address: "Октябрьская, 40", coords: [55.023839, 82.918951], gisId: "70000001110282084",
    description: "Спа-салон на Октябрьской в центре Новосибирска. Программы можно уточнить в карточке.", tags: ["spa"],
  },
  {
    id: "nsk-tvoe-telo", title: "Tvoe telo", category: "wellness", venueType: "Спа-салон",
    address: "Котовского, 2Б", coords: [54.992294, 82.876813], gisId: "70000001096963775",
    description: "Салон спа-процедур на левом берегу. Контакты для записи указаны в карточке.", tags: ["spa"],
  },
  {
    id: "nsk-massante", title: "Massante", category: "wellness", venueType: "Спа-студия",
    address: "Вокзальная магистраль, 10", coords: [55.032641, 82.908068], gisId: "70000001075206428",
    description: "Спа-студия на Вокзальной магистрали. Программы и условия записи уточняйте у площадки.", tags: ["spa"],
  },
  {
    id: "nsk-royal-thai-lenina", title: "Royal Thai", category: "wellness", venueType: "Салон тайского массажа и спа",
    address: "Ленина, 9", coords: [55.029243, 82.913427], gisId: "70000001020849847",
    description: "Салон тайского массажа и спа на улице Ленина. Контакты есть в карточке площадки.", tags: ["spa"],
  },
  {
    id: "nsk-oazis-spa-sovetskaya", title: "Оазис-СПА · Советская", category: "wellness", venueType: "Салон тайского массажа",
    address: "Советская, 19", coords: [55.025177, 82.916635], gisId: "141265771054823",
    description: "Салон тайского массажа на Советской. Условия и запись уточняйте у площадки.", tags: ["spa"],
  },
  {
    id: "office-vne-ofisa", title: "Офис вне офиса · НГОНБ", category: "coworking", venueType: "Рабочий зал библиотеки",
    address: "Советская, 6", coords: [55.022506, 82.919055], gisId: "70000001107333170",
    description: "Рабочий зал областной научной библиотеки рядом с улицей Октябрьской. Можно прийти со своим ноутбуком или воспользоваться компьютером библиотеки.",
    tags: ["workspace-library", "quiet"], url: "https://ngonb.ru/readers/services/",
    priceLabel: "Работа за компьютером библиотеки — бесплатно", priceSource: "https://ngonb.ru/readers/services/",
  },
  {
    id: "cowork-tolstoy", title: "Библиотека имени Л. Н. Толстого", category: "coworking", venueType: "Места в читальном зале",
    address: "Восход, 26", coords: [55.013574, 82.943180], gisId: "141265769360540",
    description: "Рабочие места в читальном зале районной библиотеки рядом с метро «Октябрьская». Время визита можно сверить на сайте библиотеки.",
    tags: ["workspace-library", "quiet"], url: "https://cbstolstoy.ru/",
  },
  {
    id: "cowork-marx-frunze", title: "Библиотека имени К. Маркса", category: "coworking", venueType: "Библиотека с рабочими местами",
    address: "Фрунзе, 3", coords: [55.036438, 82.915603], gisId: "141265769510658",
    description: "Центральная городская библиотека на Фрунзе с пространством для чтения и работы. Порядок посещения уточняйте в библиотеке.",
    tags: ["workspace-library", "quiet"],
  },
  {
    id: "cowork-marx-red-avenue", title: "Библиотека имени К. Маркса · Красный проспект", category: "coworking", venueType: "Библиотека с рабочими местами",
    address: "Красный проспект, 163", coords: [55.063004, 82.911143], gisId: "141265769368351",
    description: "Филиал городской библиотеки на Красном проспекте. Здесь можно выбрать место для чтения и индивидуальной работы.",
    tags: ["workspace-library", "quiet"],
  },
  {
    id: "cowork-bogatkov", title: "Библиотека имени Б. А. Богаткова", category: "coworking", venueType: "Библиотека с рабочими местами",
    address: "Никитина, 70", coords: [55.014994, 82.963936], gisId: "141265769360439",
    description: "Библиотека Октябрьского района. Есть зона, где можно почитать или поработать со своими материалами.",
    tags: ["workspace-library", "quiet"], url: "https://cbstolstoy.ru/",
  },
  {
    id: "cowork-lavrov", title: "Библиотека имени И. М. Лаврова", category: "coworking", venueType: "Библиотека с рабочими местами",
    address: "Стофато, 1А", coords: [55.029513, 82.977634], gisId: "141265769360464",
    description: "Районная библиотека у метро «Золотая Нива» с местами для чтения и индивидуальной работы.",
    tags: ["workspace-library", "quiet"], url: "https://cbstolstoy.ru/",
  },
  {
    id: "dom-da-vinci", title: "Дом да Винчи", category: "culture", secondaryCategory: "coworking", venueType: "Арт-платформа областной библиотеки",
    address: "Коммунистическая, 34", coords: [55.023111, 82.919191], gisId: "70000001047749767",
    description: "Открытые фонды по искусству, галереи и арт-зал. Условия работы над проектом или организации встречи лучше согласовать с площадкой.",
    tags: ["workspace-public", "art"], url: "https://domdavinci.ngonb.ru/",
  },
  {
    id: "cowork-praktik-center", title: "Практик · Ситицентр", category: "coworking", venueType: "Коворкинг и сервисные офисы",
    address: "Депутатская, 46", coords: [55.029398, 82.926265], gisId: "70000001036008520",
    description: "Рабочие места на день или более длительный срок, переговорные и отдельные офисы рядом с оперным театром.",
    tags: ["workspace-office"], url: "https://novosib.praktik.work/",
    priceLabel: "Дневной тариф — 1 700 ₽", priceSource: "https://novosib.praktik.work/",
  },
  {
    id: "cowork-praktik-river", title: "Практик · Европейский берег", category: "coworking", venueType: "Коворкинг и сервисные офисы",
    address: "Владимира Заровного, 28", coords: [54.990826, 82.966882], gisId: "70000001096881433",
    description: "Сервисные офисы и переговорные в бизнес-центре «Скала Евроберег». Тариф зависит от выбранного места и срока.",
    tags: ["workspace-office"], url: "https://evrobereg.praktik.work/",
  },
  {
    id: "cowork-sip", title: "СИП-коворкинг", category: "coworking", venueType: "Офисный коворкинг",
    address: "Дуси Ковальчук, 173", coords: [55.057316, 82.905874], gisId: "70000001060666348",
    description: "Рабочие места в общем зале и отдельные кабинеты. В сервис входят интернет, оргтехника и напитки.",
    tags: ["workspace-office"], url: "https://coworking-novosibirsk.ru/",
    priceLabel: "Общий зал — 400 ₽ за 2 часа или 900 ₽ за день", priceSource: "https://coworking-novosibirsk.ru/",
  },
  {
    id: "cowork-delo-vremeni", title: "ДелоВремени", category: "coworking", venueType: "Коворкинг",
    address: "Большевистская, 14", coords: [55.003650, 82.946353], gisId: "70000001119570553",
    description: "Коворкинг для работы и встреч на Большевистской. Контакт для бронирования указан в карточке площадки.",
    tags: ["workspace-office"],
  },
  {
    id: "cowork-greenwood", title: "Гринвуд Клуб", category: "coworking", venueType: "Коворкинг",
    address: "Ленина, 20", coords: [55.029262, 82.910509], gisId: "70000001114276291",
    description: "Рабочее пространство в центре Новосибирска. Условия разового посещения и часы работы уточняйте у клуба.",
    tags: ["workspace-office", "quiet"],
  },
  {
    id: "cowork-tsokol", title: "Цоколь", category: "culture", secondaryCategory: "coworking", venueType: "Арт-пространство",
    address: "Вокзальная магистраль, 16", coords: [55.031471, 82.914321], gisId: "70000001059945265",
    description: "Арт-пространство рядом с центром. Для работы или встречи проверьте программу и условия посещения на выбранный день.",
    tags: ["workspace-public", "art"],
  },
  {
    id: "cowork-etazh", title: "Этаж", category: "culture", secondaryCategory: "coworking", venueType: "Культурный центр",
    address: "Ленина, 71", coords: [55.037254, 82.897406], gisId: "70000001018727087",
    description: "Культурное пространство у вокзала Новосибирск-Главный. Возможность поработать в зале уточняйте с учётом программы центра.",
    tags: ["workspace-public", "art"],
  },
  {
    id: "cowork-lab-pro", title: "Лаборатория Про", category: "coworking", venueType: "Молодёжный проектный офис",
    address: "Трудовая, 3", coords: [55.032521, 82.917508], gisId: "70000001079018399",
    description: "Проектный офис для молодёжных команд. Перед визитом стоит уточнить, доступна ли площадка для вашего проекта.",
    tags: ["workspace-public"],
  },
  {
    id: "cowork-dacha", title: "Дача", category: "coworking", venueType: "Открытое молодёжное пространство",
    address: "Бориса Богаткова, 201", coords: [55.035187, 82.973904], gisId: "70000001064881001",
    description: "Пространство при молодёжном центре, где можно проводить встречи и работать над проектами. Время визита согласуйте с площадкой.",
    tags: ["workspace-public"],
  },
  {
    id: "cowork-queens", title: "Queens", category: "coworking", venueType: "Коворкинг",
    address: "Большевистская, 88", coords: [54.991589, 82.977605], gisId: "70000001087524466",
    description: "Коворкинг в квартале «Европейский берег». Формат места и тариф уточняйте при бронировании.",
    tags: ["workspace-office"],
  },
  {
    id: "cowork-tochka-akadempark", title: "Точка кипения · Академпарк", category: "coworking", locality: "academy", venueType: "Центр коллективной работы",
    address: "Николаева, 11, 13-й этаж", coords: [54.857925, 83.110365], gisId: "70000001029420869",
    description: "Площадка для рабочих встреч, лекций и командных проектов. Для мероприятий обычно нужна предварительная регистрация.",
    tags: ["workspace-public"], url: "https://tknsk.fondnid.ru/organizatoram",
  },
  {
    id: "cowork-tochka-nsueu", title: "Точка кипения НГУЭУ", category: "coworking", venueType: "Университетский коворкинг",
    address: "Каменская, 52/1", coords: [55.034406, 82.928959], gisId: "70000001040714528",
    description: "Площадка НГУЭУ для совместной работы и мероприятий. Правила входа на конкретную встречу стоит проверить заранее.",
    tags: ["workspace-public"],
  },
  {
    id: "tom-yumnaya-vokzal", title: "TOM YUM’ная", category: "dining", venueType: "Азиатское кафе",
    address: "Вокзальная магистраль, 1", coords: [55.035078, 82.901788], gisId: "70000001100578348", averageCheck: 750,
    description: "Кафе у вокзала. В меню супы фо-бо и том-ям, лапша и рис вок.", cuisines: ["vietnamese"],
  },
  {
    id: "pho-luu", title: "Pho Luu", category: "dining", venueType: "Вьетнамское кафе",
    address: "Гурьевская, 93", coords: [55.016497, 82.955150], gisId: "70000001035170999", averageCheck: 300,
    description: "Небольшое кафе с вьетнамскими супами и горячими блюдами из лапши и риса.", cuisines: ["vietnamese"],
  },
  {
    id: "phu-quoc-reka", title: "Фукуок", category: "dining", venueType: "Вьетнамская закусочная",
    address: "Большевистская, 45/1, ТК «РЕКА»", coords: [55.007106, 82.938094], gisId: "70000001100868616", averageCheck: 320,
    description: "Точка с фо-бо, том-ямом и напитками в торговом комплексе «РЕКА».", cuisines: ["vietnamese"],
  },
  {
    id: "bumbum-vatutina", title: "Bumbum · Ватутина", category: "dining", venueType: "Вьетнамское кафе",
    address: "Ватутина, 27", coords: [54.983824, 82.895903], gisId: "70000001075293185", averageCheck: 570,
    description: "Левобережное кафе сети с выбором вьетнамских супов. В карточке есть меню с ценами.", cuisines: ["vietnamese"],
  },
  {
    id: "bumbum-frunze", title: "Bumbum · Фрунзе", category: "dining", venueType: "Вьетнамское кафе",
    address: "Фрунзе, 3", coords: [55.036447, 82.915700], gisId: "70000001089401814", averageCheck: 1200,
    description: "Филиал сети в центре. Готовят том-ям, фо-бо, горячие блюда и салаты.", cuisines: ["vietnamese"],
  },
  {
    id: "vietnam-vilyuyskaya", title: "Вьетнам", category: "dining", venueType: "Вьетнамское кафе",
    address: "Вилюйская, 17", coords: [54.999517, 83.007351], gisId: "70000001089026434", averageCheck: 900,
    description: "Кафе в жилом комплексе «Гринвилл». Основные блюда — вьетнамские супы и горячее.", cuisines: ["vietnamese"],
  },
  {
    id: "cuc-zyryanovskaya", title: "Cuc", category: "dining", venueType: "Вьетнамское кафе",
    address: "Зыряновская, 32", coords: [55.010109, 82.939264], gisId: "70000001085761139", averageCheck: 600,
    description: "Кафе с супами фо-бо и том-ям, рисом, лапшой и салатами.", cuisines: ["vietnamese"],
  },
  {
    id: "huong-sen-frunze", title: "Huong Sen", category: "dining", venueType: "Вьетнамское кафе",
    address: "Фрунзе, 19/1", coords: [55.037739, 82.930113], gisId: "70000001038049470", averageCheck: 400,
    description: "Повседневное кафе на Фрунзе с фо-бо, том-ямом и кофе навынос.", cuisines: ["vietnamese"],
  },
  {
    id: "bambuk-central-market", title: "Бамбук", category: "dining", venueType: "Вьетнамское кафе",
    address: "Мичурина, 12, Центральный рынок", coords: [55.041697, 82.923232], gisId: "70000001067908206", averageCheck: 800,
    description: "Вьетнамские супы и закуски на Центральном рынке. Из напитков есть бабл-ти и свежевыжатые соки.", cuisines: ["vietnamese"],
  },
  {
    id: "pho-lenina", title: "Pho · Ленина", category: "dining", venueType: "Вьетнамская закусочная",
    address: "Ленина, 25", coords: [55.030865, 82.904045], gisId: "70000001034514159", averageCheck: 400,
    description: "Закусочная в центре со вьетнамскими супами и рисом вок.", cuisines: ["vietnamese"],
  },
  {
    id: "pho-nem-river", title: "Pho Nem", category: "dining", venueType: "Вьетнамское кафе",
    address: "Владимира Заровного, 34", coords: [54.989054, 82.970831], gisId: "70000001089803488", averageCheck: 850,
    description: "Кафе на Европейском берегу с фо-бо, том-ямом и лапшой вок.", cuisines: ["vietnamese"],
  },
  {
    id: "pho-loan", title: "Pho Loan", category: "dining", venueType: "Вьетнамское кафе",
    address: "Ипподромская, 46", coords: [55.059237, 82.938686], gisId: "70000001092713595", averageCheck: 500,
    description: "Кафе в «Атриуме». Есть вьетнамские супы, блюда из риса и лапши, бабл-ти.", cuisines: ["vietnamese"],
  },
  {
    id: "chingu-yoossi-vokzal", title: "Chingu Yoossi", category: "dining", venueType: "Корейское кафе",
    address: "Вокзальная магистраль, 6А", coords: [55.033654, 82.904462], gisId: "70000001037616311", averageCheck: 1150,
    description: "Кафе у вокзала с корейскими и японскими блюдами. Подойдёт для быстрого обеда.", cuisines: ["korean", "japanese"],
  },
  {
    id: "ptichka-novikov", title: "Птичка by Novikov", category: "dining", venueType: "Грузинская хинкальная",
    address: "Ленина, 1", coords: [55.029375, 82.918535], gisId: "70000001088201721", averageCheck: 1100,
    description: "Хинкальная в центре. Кроме хинкали, подают хачапури, супы и блюда с гриля.", cuisines: ["georgian"],
  },
  {
    id: "khinkaltsy-red-avenue", title: "Хинкальцы", category: "dining", venueType: "Грузинское кафе",
    address: "Красный проспект, 157/1", coords: [55.058862, 82.910147], gisId: "70000001098207360", averageCheck: 800,
    description: "Кафе на Красном проспекте, специализирующееся на хинкали.", cuisines: ["georgian"],
  },
  {
    id: "khachapuri-mariko", title: "Хачапури Марико", category: "dining", venueType: "Грузинский ресторан",
    address: "Советская, 64", coords: [55.048462, 82.911175], gisId: "70000001086729360", averageCheck: 1200,
    description: "На Советской подают хачапури, хинкали и горячие блюда на гриле.", cuisines: ["georgian"],
  },
  {
    id: "mishiko-pesto", title: "Вах какое песто в Mishiko", category: "dining", venueType: "Ресторан",
    address: "Красный проспект, 42А", coords: [55.032848, 82.921054], gisId: "70000001103702570", averageCheck: 1300,
    description: "Грузинские и итальянские блюда в одном меню: хинкали, хачапури и пицца.", cuisines: ["georgian", "italian"],
  },
  {
    id: "hochu-puri-market", title: "Хочу Пури · Центральный рынок", category: "dining", venueType: "Грузинский ресторан",
    address: "Мичурина, 12, Центральный рынок", coords: [55.042297, 82.924005], gisId: "70000001098320274", averageCheck: 1400,
    description: "Грузинский ресторан на Мичурина. В меню хинкали, хачапури, шашлык и люля-кебаб.", cuisines: ["georgian"],
  },
  {
    id: "gusto-pryano-dzerzhinskogo", title: "ГУСТО&ПРЯНО", category: "dining", venueType: "Ресторан",
    address: "проспект Дзержинского, 28/1", coords: [55.055406, 82.974679], gisId: "141265769782042", averageCheck: 1100,
    description: "Ресторан с широким меню. Среди основных позиций пицца, хинкали, хачапури и блюда на гриле.", cuisines: ["georgian", "european"],
  },
  {
    id: "koza-i-loza", title: "Коза и Лоза", category: "dining", venueType: "Грузинский ресторан",
    address: "Красный проспект, 17", coords: [55.026993, 82.920504], gisId: "70000001083495333", averageCheck: 1500,
    description: "Ресторан с хачапури, хинкали и мясом на углях рядом с центром города.", cuisines: ["georgian"],
  },
  {
    id: "yuzhane-gorozhane", title: "ЮжанеГорожане", category: "dining", venueType: "Грузинский ресторан",
    address: "Кирова, 23", coords: [55.019107, 82.939884], gisId: "70000001067416836", averageCheck: 1400,
    description: "Ресторан у метро «Октябрьская». Готовят грузинскую выпечку, хинкали и блюда с мангала.", cuisines: ["georgian"],
  },
  {
    id: "bar-puzyriki", title: "Пузырики", category: "bars", venueType: "Бар игристого вина",
    address: "Ленина, 3 к1", coords: [55.029348, 82.917850], gisId: "70000001046801305",
    description: "Винный бар в центре со специализацией на игристом. Актуальную винную карту стоит посмотреть перед визитом.", barFormats: ["sparkling"],
  },
  {
    id: "bar-emkost-proletarskaya", title: "Ёмкость", category: "bars", venueType: "Магазин-бар",
    address: "Пролетарская, 48/1", coords: [55.025093, 82.955203], gisId: "70000001092663901",
    description: "Бар и магазин напитков на Пролетарской. Часы работы и ассортимент есть в его карточке.", barFormats: ["shopBar"],
  },
  {
    id: "bar-hilton-lobby", title: "Лобби-бар DoubleTree by Hilton", category: "bars", venueType: "Лобби-бар",
    address: "Каменская, 7/1", coords: [55.026423, 82.928428], gisId: "141265770308848",
    description: "Бар в холле гостиницы DoubleTree. Подойдёт для кофе или встречи в центре.", barFormats: ["lobby"],
  },
  {
    id: "bar-istina-bokal", title: "Истина в бокале", category: "bars", venueType: "Винный бар",
    address: "Мичурина, 12, Центральный рынок", coords: [55.041868, 82.922785], gisId: "70000001076478942",
    description: "Небольшая точка на Центральном рынке, где можно выбрать вино к блюдам с фудкорта.", barFormats: ["wine"],
  },
  {
    id: "nebar-red-avenue", title: "Nebar", category: "nightlife", venueType: "Ночной бар",
    address: "Красный проспект, 42А", coords: [55.032834, 82.921167], gisId: "70000001034950773",
    description: "Вечерний бар в центре Новосибирска. Программу и время открытия проверяйте на выбранную дату.",
    barFormats: ["dance"], tags: ["dance"],
  },
  {
    id: "leps-bar-lenina", title: "Leps Bar", category: "bars", venueType: "Караоке-бар",
    address: "Ленина, 25", coords: [55.030063, 82.904865], gisId: "70000001044875678",
    description: "Караоке-бар на Ленина. Перед визитом уточните, нужна ли бронь и какой действует депозит.", barFormats: ["karaoke"],
  },
  {
    id: "redclub-nsk", title: "Redclub", category: "nightlife", venueType: "Ночной клуб",
    address: "Красный проспект, 50", coords: [55.034910, 82.920193], gisId: "70000001116012412",
    description: "Ночной клуб на Красном проспекте. Актуальную программу и условия входа уточняйте у клуба.", tags: ["dance"],
  },
  {
    id: "akadem-chashka-coffee", title: "Чашка кофе · Морской проспект", category: "coffee", locality: "academy", venueType: "Кофейня",
    address: "Морской проспект, 54", coords: [54.835145, 83.097162], gisId: "141265770563445", averageCheck: 1600,
    description: "Кофейня в верхней зоне Академгородка. В меню кофе, десерты и блюда кафе.",
  },
  {
    id: "akadem-sloyka", title: "Слойка", category: "coffee", locality: "academy", venueType: "Кафе-пекарня",
    address: "Иванова, 29", coords: [54.868666, 83.091673], gisId: "70000001036772988", averageCheck: 1000,
    description: "Кафе на Иванова, куда можно зайти за выпечкой и кофе.",
  },
  {
    id: "akadem-dyadya-vano", title: "Дядя Вано", category: "dining", locality: "academy", venueType: "Грузинское кафе",
    address: "Кутателадзе, 4/4, ТРК «Эдем»", coords: [54.859914, 83.104980], gisId: "70000001090418904", averageCheck: 1000,
    description: "Грузинское кафе в торговом комплексе «Эдем». Меню и время работы есть в карточке.", cuisines: ["georgian"],
  },
  {
    id: "akadem-tata-tomato", title: "Тата Томато", category: "dining", locality: "academy", venueType: "Пиццерия",
    address: "Иванова, 29", coords: [54.868573, 83.091411], gisId: "70000001038464487", averageCheck: 1000,
    description: "Пиццерия с итальянскими и европейскими блюдами на Иванова.", cuisines: ["italian", "european"],
  },
  {
    id: "akadem-korobok", title: "Коробок", category: "bars", locality: "academy", venueType: "Гастробар",
    address: "проспект Академика Лаврентьева, 19", coords: [54.840278, 83.114277], gisId: "70000001097013118",
    description: "Гастробар в «Мирополисе» на проспекте Лаврентьева. Меню и время работы — в карточке.", barFormats: ["gastro"],
  },
  {
    id: "akadem-kulturno", title: "Культурно", category: "bars", locality: "academy", venueType: "Бар",
    address: "Морской проспект, 22", coords: [54.839152, 83.106388], gisId: "70000001110556572",
    description: "Бар на Морском проспекте. Актуальные условия бронирования можно уточнить по контактам заведения.",
  },
  {
    id: "akadem-sakura", title: "Сакура", category: "nightlife", locality: "academy", venueType: "Ночной клуб и караоке",
    address: "Мусы Джалиля, 14/1", coords: [54.861069, 83.092102], gisId: "70000001102827721",
    description: "Ночной клуб с караоке в нижней зоне Академгородка. Программу и условия входа уточняйте на выбранную дату.",
    barFormats: ["karaoke", "dance"], tags: ["dance"],
  },
  {
    id: "berdsk-wood-restaurant", title: "Wood Wood Wood", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "Морская, 50/24", coords: [54.785236, 83.034308], gisId: "70000001103261067",
    description: "Ресторан у воды. В меню есть сибирская рыба, блюда из печи и гриля.", cuisines: ["siberian", "signature"],
    url: "https://wood-wood-wood.ru/restaurant/", priceLabel: "Борщ — 890 ₽ по меню ресторана",
    priceSource: "https://wood-wood-wood.ru/wp-content/Основное%20меню%20WOOD.pdf",
  },
  {
    id: "berdsk-prichal", title: "Причал", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "2-я Линейная, 5/2 к1", coords: [54.785189, 83.077981], gisId: "70000001007101652", averageCheck: 2000,
    description: "Ресторан на 2-й Линейной с суши, блюдами на гриле и морепродуктами.", cuisines: ["japanese", "european"],
  },
  {
    id: "berdsk-khashlavash", title: "ХашЛаваш", category: "dining", locality: "berdsk", venueType: "Семейный ресторан",
    address: "Ленина, 90", coords: [54.758908, 83.108653], gisId: "70000001043769883", averageCheck: 800,
    description: "Семейный ресторан с блюдами армянской и кавказской кухни. В меню есть выпечка и шашлык.", cuisines: ["armenian", "caucasian"], tags: ["family"],
  },
  {
    id: "berdsk-sunrise", title: "Sunrise", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "Ленина, 27", coords: [54.763559, 83.095054], gisId: "141265769760800", averageCheck: 1000,
    description: "Ресторан в центре Бердска. Есть пицца, роллы, блюда вок и позиции на гриле.",
  },
  {
    id: "berdsk-vremena-goda", title: "Времена года", category: "dining", locality: "berdsk", venueType: "Дом-ресторан",
    address: "Зелёная Роща, 10/1", coords: [54.721073, 83.025202], gisId: "70000001042849440", averageCheck: 2000,
    description: "Загородный ресторан с блюдами из сибирских продуктов и сырами собственного производства.",
    cuisines: ["signature", "siberian"], url: "https://r-vremenagoda.ru/",
  },
  {
    id: "berdsk-hvoya-les", title: "Лес · Хвоя", category: "dining", locality: "berdsk", venueType: "Ресторан парк-отеля",
    address: "Речкуновская Зона Отдыха, 6/10", coords: [54.792751, 83.109631], gisId: "70000001048207586", averageCheck: 1450,
    description: "Ресторан с панорамными залами, верандой и столиками в отдельных прозрачных сферах.",
    cuisines: ["european"], url: "https://hvoya-park.ru/restoran/",
  },
  {
    id: "berdsk-nar", title: "Nar", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "Красная Сибирь, 1/1", coords: [54.765356, 83.083913], gisId: "70000001033103613", averageCheck: 1000,
    description: "Азербайджанский ресторан. В меню люля-кебаб, плов и горячие блюда.", cuisines: ["azerbaijani"],
  },
  {
    id: "berdsk-four-seasons", title: "4 сезона", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "территория санатория Речкуновский, 5", coords: [54.791599, 83.099815], gisId: "70000001066658187", averageCheck: 2000,
    description: "Ресторан в Речкуновской зоне отдыха с европейской и средиземноморской кухней.", cuisines: ["european", "mediterranean"],
  },
  {
    id: "berdsk-panorama", title: "Панорама", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "Речкуновская Зона Отдыха, 4/6", coords: [54.792741, 83.101806], gisId: "70000001051951720", averageCheck: 1100,
    description: "Ресторан при парк-отеле с пиццей, горячими блюдами и обеденным меню.", cuisines: ["european"],
  },
  {
    id: "berdsk-borvikha", title: "Борвиха", category: "dining", locality: "berdsk", venueType: "Ресторан",
    address: "Морская, 3 к1", coords: [54.790749, 83.048629], gisId: "70000001065182547", averageCheck: 1500,
    description: "Ресторан в загородном комплексе. В меню салаты, рыба, стейки и блюда с гриля.", cuisines: ["european"],
  },
  {
    id: "krasnoobsk-link-kitchen", title: "Link Kitchen", category: "dining", locality: "krasnoobsk", venueType: "Кафе",
    address: "3-й микрорайон, 20", coords: [54.923051, 82.971961], gisId: "70000001098704290", averageCheck: 500,
    description: "Кафе в 3-м микрорайоне с поздними завтраками, лапшой вок и супами.", cuisines: ["european", "signature"], tags: ["breakfast"],
  },
  {
    id: "krasnoobsk-54-pozy", title: "54 позы", category: "dining", locality: "krasnoobsk", venueType: "Кафе",
    address: "Краснообск, 244 к4", coords: [54.919942, 82.984720], gisId: "70000001110501744", averageCheck: 350,
    description: "Кафе с буузами, пельменями, супами и простыми домашними блюдами.", cuisines: ["home", "russian"],
  },
  {
    id: "krasnoobsk-pauza", title: "Пауза", category: "coffee", locality: "krasnoobsk", venueType: "Кафе и кофе",
    address: "3-й микрорайон, 1", coords: [54.918648, 82.973165], gisId: "70000001103624209", averageCheck: 400,
    description: "Кафе с завтраками, сэндвичами и горячими напитками. В карточке указано, что можно прийти с ноутбуком.", tags: ["breakfast"],
  },
  {
    id: "krasnoobsk-vyshe-gor", title: "Выше Гор", category: "dining", locality: "krasnoobsk", venueType: "Кавказское кафе",
    address: "Центральная, 1 к1", coords: [54.918034, 82.978844], gisId: "70000001018924346", averageCheck: 800,
    description: "Армянские и кавказские блюда с акцентом на шашлык и гриль.", cuisines: ["armenian"], tags: ["grill"],
  },
  {
    id: "krasnoobsk-zamok", title: "Замок", category: "dining", locality: "krasnoobsk", venueType: "Кафе",
    address: "Краснообск, 244/2", coords: [54.919432, 82.984132], gisId: "70000001090557906", averageCheck: 800,
    description: "Кафе с домашней кухней, обедами и шашлыком.", cuisines: ["home", "russian"],
  },
  {
    id: "koltsovo-pro-testo", title: "Про-Тесто", category: "dining", locality: "koltsovo", venueType: "Пельменная",
    address: "Вознесенская, 3", coords: [54.936380, 83.190073], gisId: "70000001026882678", averageCheck: 300,
    description: "Пельменная в Кольцове с русской домашней кухней.", cuisines: ["russian", "home"],
  },
  {
    id: "koltsovo-freeman", title: "Freeman", category: "bars", locality: "koltsovo", venueType: "Лаундж-бар",
    address: "Никольский проспект, 12", coords: [54.940456, 83.200834], gisId: "70000001100384869",
    description: "Лаундж на Никольском проспекте. Условия посещения и контакты для бронирования есть в карточке.", barFormats: ["lounge"],
  },
  {
    id: "koltsovo-foks", title: "Ф.О.К.С.", category: "dining", locality: "koltsovo", venueType: "Кафе",
    address: "Центральная, 12Б", coords: [54.943947, 83.177183], gisId: "70000001110635491", averageCheck: 1500,
    description: "Кафе на Центральной улице. Актуальное меню и фотографии можно посмотреть в карточке заведения.",
  },
  {
    id: "iskitim-sunrise", title: "Sunrise", category: "dining", locality: "iskitim", venueType: "Ресторан",
    address: "Юбилейная, 4", coords: [54.632711, 83.303493], gisId: "70000001084083705", averageCheck: 1000,
    description: "Ресторан сети в центре Искитима. В карточке есть меню, часы работы и контакты.",
  },
  {
    id: "iskitim-neon", title: "Неон", category: "dining", locality: "iskitim", venueType: "Кафе",
    address: "Южный микрорайон, 59", coords: [54.615965, 83.288335], gisId: "70000001105602840", averageCheck: 500,
    description: "Кафе в Южном микрорайоне с позициями тайской и европейской кухни.", cuisines: ["thai", "european"],
  },
  {
    id: "iskitim-panda", title: "Panda", category: "dining", locality: "iskitim", venueType: "Семейное кафе",
    address: "Радиаторная, 5", coords: [54.646109, 83.305206], gisId: "70000001029211596", averageCheck: 650,
    description: "Кафе для семейного визита. Меню и условия для детских компаний уточняются в карточке.", tags: ["family"],
  },
  {
    id: "iskitim-art-coffee", title: "Арт Кофе", category: "coffee", locality: "iskitim", venueType: "Кофейня",
    address: "Индустриальный микрорайон, 42А, ТЦ «Оазис»", coords: [54.629406, 83.305126], gisId: "70000001102210538",
    description: "Кофейня в торговом центре «Оазис». Подходит для короткой остановки за кофе.",
  },
  {
    id: "iskitim-chaika", title: "Чайка", category: "dining", locality: "iskitim", venueType: "Кафе",
    address: "Черепановская, 15", coords: [54.628955, 83.308957], gisId: "141265769918263", averageCheck: 300,
    description: "Кафе на Черепановской с русскими и европейскими горячими блюдами.", cuisines: ["russian", "european"],
  },
  {
    id: "ob-cafe-6-12-24", title: "Кафе-бар 6–12–24", category: "dining", locality: "ob", venueType: "Кафе-бар",
    address: "проспект Мозжерина, 101", coords: [55.008033, 82.672700], gisId: "70000001037845967", averageCheck: 950,
    description: "Кафе рядом с аэропортом. Русская и европейская кухня, можно поесть перед вылетом или после встречи рейса.", cuisines: ["russian", "european"],
  },
  {
    id: "ob-chateau-tamagne", title: "Chateau Tamagne", category: "bars", locality: "ob", venueType: "Гастробар",
    address: "проспект Мозжерина, 100, терминал B", coords: [55.009549, 82.670087], gisId: "70000001099308338", averageCheck: 1000,
    description: "Винный гастробар в аэропорту Толмачёво. Перед визитом проверьте, где находится вход относительно зоны вылета.", barFormats: ["wine", "gastro"],
  },
  {
    id: "ob-grey-wall", title: "Grey Wall", category: "bars", locality: "ob", venueType: "Лаундж-бар",
    address: "проспект Мозжерина, 100А, терминал C", coords: [55.008655, 82.667335], gisId: "70000001079687701", averageCheck: 1450,
    description: "Лаундж-бар в терминале аэропорта Толмачёво. Возможность зайти зависит от зоны посадки.", barFormats: ["lounge"],
  },
  {
    id: "ob-amir", title: "Амир", category: "dining", locality: "ob", venueType: "Чайхана",
    address: "ЖКО аэропорта, 24 к3", coords: [54.998032, 82.682667], gisId: "70000001117340648",
    description: "Чайхана в жилом районе Оби. Часы работы и меню уточняйте по карточке.",
  },
  {
    id: "barabinsk-noy", title: "Ной", category: "dining", locality: "barabinsk", venueType: "Ресторан",
    address: "Карла Маркса, 100", coords: [55.350555, 78.350253], gisId: "70000001077727888",
    description: "Ресторан на улице Карла Маркса. Перед визитом можно посмотреть фото и уточнить условия бронирования.",
  },
  {
    id: "barabinsk-sem-pyatnits", title: "Семь пятниц", category: "dining", locality: "barabinsk", venueType: "Кафе",
    address: "Островского, 1", coords: [55.351356, 78.343835], gisId: "70000001045036672", averageCheck: 300,
    description: "Кафе на Островского с невысоким ориентиром по чеку. Часы работы указаны в 2ГИС.",
  },
  {
    id: "barabinsk-zhemchuzhina", title: "Жемчужина", category: "dining", locality: "barabinsk", venueType: "Кафе",
    address: "Комарова, 16", coords: [55.348330, 78.356299], gisId: "70000001057725684", averageCheck: 300,
    description: "Городское кафе на Комарова. Контакты и информация о посещении доступны в карточке.",
  },
  {
    id: "cherepanovo-skalka", title: "Скалка да Скакалка", category: "dining", locality: "cherepanovo", venueType: "Кафе",
    address: "Партизанская, 103/9", coords: [54.219199, 83.372997], gisId: "70000001103686291", averageCheck: 500,
    description: "Кафе на Партизанской. Фотографии и часы работы собраны в карточке 2ГИС.",
  },
  {
    id: "cherepanovo-tsentr-vkusa", title: "Центр вкуса", category: "dining", locality: "cherepanovo", venueType: "Кафе",
    address: "Кирова, 1А/2", coords: [54.225525, 83.373832], gisId: "70000001103547264",
    description: "Кафе на Кирова. Актуальные условия посещения можно уточнить по контактам заведения.",
  },
  {
    id: "ordynskoye-matryoshki", title: "Матрёшки", category: "dining", locality: "ordynskoye", venueType: "Кафе",
    address: "проспект Революции, 22", coords: [54.367409, 81.902098], gisId: "70000001027493482", averageCheck: 300,
    description: "Кафе домашней кухни на проспекте Революции в Ордынском.", cuisines: ["home"],
  },
  {
    id: "ordynskoye-barakat", title: "Баракат", category: "dining", locality: "ordynskoye", venueType: "Кафе восточной кухни",
    address: "Октябрьская, 44Г", coords: [54.361101, 81.901069], gisId: "70000001088719579", averageCheck: 280,
    description: "Кафе восточной кухни на Октябрьской. В 2ГИС отмечено халяльное меню.", tags: ["halal"],
  },
  {
    id: "ordynskoye-zhar", title: "Жарь", category: "dining", locality: "ordynskoye", venueType: "Кафе-гриль",
    address: "проспект Ленина, 1/1 к2", coords: [54.362959, 81.907921], gisId: "70000001032892046", averageCheck: 300,
    description: "Кафе с блюдами на гриле в Ордынском. Актуальное меню — в карточке заведения.", tags: ["grill"],
  },
  {
    id: "toguchin-ivan-ivanovich", title: "У Иван Ивановича", category: "dining", locality: "toguchin", venueType: "Ресторан",
    address: "Бригадная, 30", coords: [55.229233, 84.399426], gisId: "70000001028471556", averageCheck: 900,
    description: "Ресторан русской кухни в Тогучине. Контакт для бронирования есть в карточке.", cuisines: ["russian"],
  },
  {
    id: "toguchin-firuza", title: "Фируза", category: "dining", locality: "toguchin", venueType: "Кафе",
    address: "Островского, 17/2", coords: [55.238581, 84.404491], gisId: "70000001053029813", averageCheck: 200,
    description: "Кафе на Островского с узбекскими и русскими блюдами.", cuisines: ["centralAsian", "russian"],
  },
  {
    id: "kuibyshev-memories", title: "Memories kitchen & coffee & love", category: "coffee", locality: "kuibyshev", venueType: "Кафе и кофе",
    address: "Коммунистическая, 74", coords: [55.445634, 78.315778], gisId: "70000001100990045", averageCheck: 600,
    description: "Кафе в центре Куйбышева. В меню кофе и блюда кафе, условия посещения уточняйте у команды.",
  },
  {
    id: "kuibyshev-sushi-house", title: "Суши Хаус", category: "dining", locality: "kuibyshev", venueType: "Кафе",
    address: "Володарского, 33", coords: [55.448048, 78.323816], gisId: "70000001077486909", averageCheck: 700,
    description: "Кафе на Володарского с суши и роллами.", cuisines: ["japanese"],
  },
  {
    id: "kuibyshev-buzovarnya", title: "Бузоварня", category: "dining", locality: "kuibyshev", venueType: "Кафе бурятской кухни",
    address: "Партизанская, 2А", coords: [55.445228, 78.324530], gisId: "70000001077492225", averageCheck: 450,
    description: "Кафе бурятской кухни, куда можно зайти за буузами.", cuisines: ["buryat"],
  },
  {
    id: "yummy-chu", title: "Yummy Chu", category: "dining", venueType: "Азиатское гастробистро",
    address: "Красный проспект, 17", coords: [55.026301, 82.921088], gisId: "70000001103338177", averageCheck: 800,
    description: "Гастробистро в центре с китайской кухней. Меню и цены конкретных блюд собраны в карточке.", cuisines: ["chinese"],
  },
  {
    id: "sinlun-cafe", title: "Sinlun Cafe", category: "dining", venueType: "Кафе китайской кухни",
    address: "Кирова, 29", coords: [55.016351, 82.948523], gisId: "70000001006770365", averageCheck: 1400,
    description: "Китайское кафе рядом с ГПНТБ. Удобно совместить визит с библиотекой или прогулкой по Октябрьскому району.", cuisines: ["chinese"],
  },
  {
    id: "dao-gogolya", title: "Dao", category: "dining", venueType: "Ресторан китайской кухни",
    address: "Гоголя, 42", coords: [55.043825, 82.939103], gisId: "70000001039789590", averageCheck: 1400,
    description: "Китайский ресторан на улице Гоголя. В карточке есть меню и контакты для бронирования.", cuisines: ["chinese"],
  },
  {
    id: "kuhnya-li", title: "Кухня Ли", category: "dining", venueType: "Китайское бистро",
    address: "Ленина, 3", coords: [55.029615, 82.917355], gisId: "70000001056476869", averageCheck: 1250,
    description: "Китайское бистро у гостиницы «Центральная» на Ленина.", cuisines: ["chinese"],
  },
  {
    id: "aziya-kommunisticheskaya", title: "Азия", category: "dining", venueType: "Ресторан китайской кухни",
    address: "Коммунистическая, 35", coords: [55.023559, 82.920604], gisId: "70000001119411130", averageCheck: 2000,
    description: "Ресторан с китайской кухней на Коммунистической. Фотографии и меню доступны в карточке заведения.", cuisines: ["chinese"],
  },
  {
    id: "namaste-india-1905", title: "Намасте Индия", category: "dining", venueType: "Индийский ресторан",
    address: "1905 года, 69", coords: [55.044080, 82.906959], gisId: "70000001116000510", averageCheck: 1100,
    description: "Ресторан индийской кухни на улице 1905 года. В карточке опубликованы меню и часы работы.", cuisines: ["indian"],
  },
  {
    id: "namaste-market-nsk", title: "Намасте · Центральный рынок", category: "dining", venueType: "Индийская закусочная",
    address: "Мичурина, 12, Центральный рынок", coords: [55.041772, 82.923219], gisId: "70000001052609703", averageCheck: 550,
    description: "Точка с индийскими блюдами на фудкорте Центрального рынка. Можно зайти на быстрый обед.", cuisines: ["indian"],
  },
  {
    id: "no-spicy-please", title: "No Spicy Please", category: "dining", venueType: "Азиатский гастробар",
    address: "Орджоникидзе, 18", coords: [55.030623, 82.917113], gisId: "70000001033369106", averageCheck: 700,
    description: "Азиатский бар на Орджоникидзе. В каталоге есть паназиатское меню; остроту выбранного блюда лучше уточнить при заказе.",
    cuisines: ["panasian"], barFormats: ["gastro"],
  },
  {
    id: "tatarsk-shaman", title: "Шаман", category: "dining", locality: "tatarsk", venueType: "Кафе",
    address: "Володарского, 40", coords: [55.217712, 75.957967], gisId: "70000001081874143", averageCheck: 250,
    description: "Кафе русской кухни на Володарского.", cuisines: ["russian"],
  },
  {
    id: "tatarsk-stary-zamok", title: "Старый замок", category: "dining", locality: "tatarsk", venueType: "Кафе",
    address: "Ленина, 100", coords: [55.218697, 75.967962], gisId: "70000001067824248", averageCheck: 300,
    description: "Кафе в Татарске на улице Ленина. Контакты и часы работы есть в карточке.",
  },
  {
    id: "tatarsk-dvorik", title: "Дворик", category: "dining", locality: "tatarsk", venueType: "Кафе",
    address: "Светланский переулок, 2", coords: [55.220452, 75.973866], gisId: "70000001103676076", averageCheck: 300,
    description: "Кафе с русской кухней в Светланском переулке.", cuisines: ["russian"],
  },
  {
    id: "tatarsk-museum-savchenko", title: "Историко-краеведческий музей им. Н. Я. Савченко", category: "culture", locality: "tatarsk", venueType: "Краеведческий музей",
    address: "Телегина, 52", coords: [55.230156, 75.987288], gisId: "70000001053564585",
    description: "Музей о прошлом Татарска и района. В фондах собраны предметы местного быта и материалы по истории города.", tags: ["history"],
  },
  {
    id: "suzun-vkus-vostoka", title: "Вкус Востока", category: "dining", locality: "suzun", venueType: "Ресторан",
    address: "Ленина, 23", coords: [53.783165, 82.317171], gisId: "70000001067976656", averageCheck: 700,
    description: "Ресторан с восточными и европейскими блюдами. Находится рядом с музейными площадками Сузуна.", cuisines: ["european"],
  },
  {
    id: "suzun-galateya", title: "Галатея", category: "dining", locality: "suzun", venueType: "Кафе",
    address: "Ленина, 54", coords: [53.775762, 82.320833], gisId: "70000001054347572", averageCheck: 300,
    description: "Кафе русской кухни в Сузуне на улице Ленина.", cuisines: ["russian"],
  },
  {
    id: "suzun-mayak", title: "Маяк", category: "dining", locality: "suzun", venueType: "Кафе",
    address: "Ленина, 52/4", coords: [53.776139, 82.319796], gisId: "70000001104366826", averageCheck: 450,
    description: "Кафе на Ленина с русской кухней. Меню и часы работы указаны в карточке.", cuisines: ["russian"],
  },
  {
    id: "suzun-monetny-dvor", title: "Монетный двор", category: "culture", locality: "suzun", venueType: "Музей",
    address: "Ленина, 22В", coords: [53.786000, 82.314071], gisId: "70000001063209358",
    description: "Экспозиция о сибирской монете и её изготовлении. Входит в музейный комплекс «Сузун-завод. Монетный двор».", tags: ["history"],
  },
  {
    id: "suzun-medny-zavod", title: "Медеплавильный завод", category: "culture", locality: "suzun", venueType: "Музей промышленной истории",
    address: "Ленина, 22Б", coords: [53.786671, 82.313609], gisId: "70000001053171784",
    description: "Музей на территории бывшего завода. Экспозиция показывает, как обрабатывали медную руду и работало производство.", tags: ["history"],
  },
  {
    id: "suzun-folk-icons", title: "Музей сибирской народной иконы", category: "culture", locality: "suzun", venueType: "Музей",
    address: "Калинина, 7", coords: [53.782885, 82.317496], gisId: "70000001056686879",
    description: "Музей сузунских иконописцев в здании бывшей церковно-приходской школы. Здесь показывают работы местных мастеров.",
    url: "https://suzunturizm.ru/muzej-sibirskoj-narodnoj-ikony", tags: ["art", "history"],
  },
  {
    id: "kolyvan-local-history", title: "Колыванский краеведческий музей", category: "culture", locality: "kolyvan", venueType: "Краеведческий музей",
    address: "Карла Маркса, 66", coords: [55.304607, 82.751295], gisId: "70000001020435762",
    description: "Музей в историческом здании купеческой Колывани. Экспозиция знакомит с бытом, ремёслами и историей посёлка.", tags: ["history"],
    url: "https://kolyvan-museum.ru/", priceLabel: "Взрослый билет — 100 ₽, детский (7–16 лет) — 50 ₽",
    priceSource: "https://www.kolyvan-museum.ru/index.php/deyatelnost-uchrezhdeniya/stoimost-uslug",
  },
  {
    id: "kolyvan-sports-museum", title: "Музей спорта Колыванского района", category: "culture", locality: "kolyvan", venueType: "Музей",
    address: "Карла Маркса, 64 к1", coords: [55.303279, 82.751518], gisId: "70000001034186609",
    description: "Музей об истории районного спорта. Перед поездкой уточните режим посещения.", tags: ["history"],
  },
  {
    id: "kolyvan-traktir-moskovskaya", title: "Трактиръ на Московской", category: "dining", locality: "kolyvan", venueType: "Закусочная",
    address: "Московская, 41", coords: [55.306428, 82.743234], gisId: "70000001020439032", averageCheck: 800,
    description: "Закусочная с русской кухней на Московской улице в Колывани.", cuisines: ["russian"],
  },
  {
    id: "kolyvan-pizza-asia", title: "Пицца и Азия", category: "dining", locality: "kolyvan", venueType: "Кафе",
    address: "Советская, 58/1", coords: [55.305866, 82.736165], gisId: "70000001045421353",
    description: "Кафе на Советской. Ассортимент и условия заказа уточняйте в карточке.",
  },
  {
    id: "kochenevo-local-history", title: "Коченёвский краеведческий музей", category: "culture", locality: "kochenevo", venueType: "Краеведческий музей",
    address: "Мало-Кузнецкая, 27А", coords: [55.024460, 82.202789], gisId: "70000001022553441",
    description: "Районный музей с выставками об истории Коченёва, жителях района и повседневной жизни в Сибири.",
    url: "https://kochenev-muzey.ru/", tags: ["history"],
  },
  {
    id: "kochenevo-edem", title: "Эдем", category: "dining", locality: "kochenevo", venueType: "Кафе-ресторан",
    address: "Лермонтова, 45/1", coords: [55.019120, 82.192648], gisId: "70000001030254216", averageCheck: 1700,
    description: "Кафе-ресторан европейской кухни на улице Лермонтова. Условия бронирования можно уточнить по контактам заведения.", cuisines: ["european"],
  },
  {
    id: "kochenevo-flagman", title: "Флагман", category: "dining", locality: "kochenevo", venueType: "Кафе",
    address: "Победы, 5А", coords: [55.020737, 82.207430], gisId: "70000001022402617", averageCheck: 400,
    description: "Кафе русской кухни на улице Победы.", cuisines: ["russian"],
  },
  {
    id: "maslyanino-local-history", title: "Маслянинский историко-краеведческий музей", category: "culture", locality: "maslyanino", venueType: "Краеведческий музей",
    address: "Пролетарская, 14", coords: [54.347703, 84.209175], gisId: "70000001035103497",
    description: "Музей с исторической, этнографической и природной экспозициями Маслянинского района.", tags: ["history"],
  },
  {
    id: "maslyanino-vo-blin", title: "Во блин", category: "dining", locality: "maslyanino", venueType: "Кафе",
    address: "Озёрная, 75/1", coords: [54.337675, 84.211801], gisId: "70000001069254216", averageCheck: 700,
    description: "Кафе русской кухни на Озёрной улице.", cuisines: ["russian"],
  },
  {
    id: "maslyanino-magiya-vkusa", title: "Магия вкуса", category: "dining", locality: "maslyanino", venueType: "Кафе",
    address: "Пролетарская, 12А/1", coords: [54.347876, 84.209759], gisId: "70000001075078146", averageCheck: 350,
    description: "Кафе на Пролетарской улице, в нескольких минутах от краеведческого музея.",
  },
  {
    id: "karasuk-veranda", title: "Веранда", category: "dining", locality: "karasuk", gisCity: "karasuk", venueType: "Кафе",
    address: "Кутузова, 42А/1", coords: [53.727857, 78.056814], gisId: "70000001085592584", averageCheck: 350,
    description: "Кафе на Кутузова с супами, салатами и бургерами. Есть бизнес-ланч.", cuisines: ["russian", "european"],
  },
  {
    id: "karasuk-meduza", title: "Meduza", category: "dining", locality: "karasuk", gisCity: "karasuk", venueType: "Кафе",
    address: "Ленина, 7", coords: [53.726478, 78.035144], gisId: "70000001078821214", averageCheck: 1350,
    description: "Кафе с роллами, том-ямом, пиццей и напитками. Есть доставка.", cuisines: ["panasian"],
  },
  {
    id: "karasuk-pobeda", title: "Победа", category: "dining", locality: "karasuk", gisCity: "karasuk", venueType: "Кафе",
    address: "Луначарского, 17", coords: [53.730182, 78.048799], gisId: "70000001045827077", averageCheck: 850,
    description: "Кафе на Луначарского с роллами, шаурмой, пиццей, супами и салатами.",
  },
  {
    id: "karasuk-otdykh", title: "Отдых", category: "dining", locality: "karasuk", gisCity: "karasuk", venueType: "Кафе",
    address: "Деповская, 1Б", coords: [53.748279, 78.027092], gisId: "70000001116429509",
    description: "Кафе на Деповской с шашлыком, стейками и салатами.", cuisines: ["european"], tags: ["grill"],
  },
  {
    id: "karasuk-nyam", title: "Ням-ням", category: "dining", locality: "karasuk", gisCity: "karasuk", venueType: "Экспресс-кафе",
    address: "Чапаева, 31", coords: [53.728767, 78.031562], gisId: "70000001116201450", averageCheck: 200,
    description: "Кафе на Чапаева с пловом, мантами, лагманом, супами и выпечкой.", cuisines: ["uzbek", "russian"],
  },
  {
    id: "karasuk-alisa", title: "Алиса", category: "bars", locality: "karasuk", gisCity: "karasuk", venueType: "Кафе-бар",
    address: "Октябрьская, 1А", coords: [53.730260, 78.045392], gisId: "70000001053279682",
    description: "Кафе-бар на Октябрьской улице. Контакты и часы работы есть в карточке 2ГИС.", barFormats: ["cafeBar"],
  },
  {
    id: "karasuk-ladushki", title: "Ладушки", category: "dining", locality: "karasuk", gisCity: "karasuk", venueType: "Детское кафе",
    address: "Кутузова, 44/1", coords: [53.728597, 78.056693], gisId: "70000001053411710",
    description: "Детское кафе на Кутузова. Режим работы и условия посещения указаны в карточке площадки.", tags: ["family"],
  },
  {
    id: "karasuk-local-history", title: "Карасукский краеведческий музей", category: "culture", locality: "karasuk", gisCity: "karasuk", venueType: "Краеведческий музей",
    address: "Октябрьская, 14", coords: [53.730913, 78.049226], gisId: "70000001045826886",
    description: "Музей истории Карасука и его окрестностей. В экспозиции казахская юрта, предметы быта переселенцев и коллекция старинных монет.",
    url: "https://vmuzey.com/museum/karasukskiy-kraevedcheskiy-muzey", tags: ["history"],
  },
  {
    id: "barabinsk-local-history", title: "Барабинский краеведческий музей", category: "culture", locality: "barabinsk", gisCity: "barabinsk", venueType: "Краеведческий музей",
    address: "Кирова, 3/1", coords: [55.348564, 78.360499], gisId: "70000001065547304",
    description: "Музей о природе Барабы и истории города. В залах воссозданы крестьянская изба и интерьеры горожан разных эпох.",
    url: "https://www.culture.ru/institutes/11022/barabinskii-kraevedcheskii-muzei", tags: ["history"],
  },
  {
    id: "barabinsk-modern", title: "Модерн", category: "culture", locality: "barabinsk", gisCity: "barabinsk", venueType: "Кинотеатр",
    address: "Ульяновская, 70", coords: [55.348948, 78.354300], gisId: "70000001101365062",
    description: "Городской кинозал на Ульяновской. Расписание и цены зависят от фильма и сеанса.", tags: ["cinema"],
    url: "https://nsk.burocultura.ru/cinemas/modern-barabinsk", cinemaSourceLabel: "Расписание сеансов",
  },
].map(({ gisId, gisCity = "novosibirsk", url, ...place }) => {
  const twoGisBase = "https://2gis.ru/" + gisCity;
  const twoGisUrl = gisId ? twoGisBase + "/firm/" + gisId : undefined;
  return {
    ...place, url: url || twoGisUrl, directoryOnly: !url,
    ...(gisId ? { twoGisUrl, galleryUrl: twoGisBase + "/gallery/firm/" + gisId, galleryLabel: "Фото в 2ГИС" } : {}),
    ...(!place.averageCheck && !place.priceLabel ? { priceNote: "Стоимость уточняйте у площадки." } : {}),
    ...(place.averageCheck && gisId ? { checkSource: twoGisUrl, checkCredit: "Ориентир по данным 2ГИС" } : {}),
  };
});

// Verified public image URLs, with images matched visually to their venue sources.
const VENUE_PHOTOS = {
  gmsib: {
    source: "https://commons.wikimedia.org/wiki/File:Novosibirsk_State_Public_Scientific_and_Technological_Library_2024.01.09_01.jpg",
    credit: "Фото Msgevans00 · CC BY 4.0",
    license: "https://creativecommons.org/licenses/by/4.0/",
    photos: [{ url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Novosibirsk_State_Public_Scientific_and_Technological_Library_2024.01.09_01.jpg/960px-Novosibirsk_State_Public_Scientific_and_Technological_Library_2024.01.09_01.jpg", alt: "Здание ГПНТБ СО РАН на улице Восход" }],
  },
  "office-vne-ofisa": {
    source: "https://commons.wikimedia.org/wiki/File:The_building_of_the_Novosibirsk_State_Regional_Scientific_Library.jpg",
    credit: "Фото Andrew Warhola · CC0",
    license: "https://creativecommons.org/publicdomain/zero/1.0/",
    photos: [{ url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/The_building_of_the_Novosibirsk_State_Regional_Scientific_Library.jpg/960px-The_building_of_the_Novosibirsk_State_Regional_Scientific_Library.jpg", alt: "Здание областной научной библиотеки со стороны Советской" }],
  },
  "teahupoo-coffee": {
    source: "https://friendsorchestra.ru/teahupoo_coffee",
    photos: [
      { url: "https://thb.tildacdn.com/tild3762-3139-4633-b965-363665353561/-/resize/820x/-/format/webp/SVM07871.jpg", alt: "Зал кофейни с рисунком волны" },
      { url: "https://thb.tildacdn.com/tild3366-3437-4430-b639-356130626434/-/resize/820x/-/format/webp/SVM07906.jpg", alt: "Интерьер кофейни" },
      { url: "https://thb.tildacdn.com/tild3533-3033-4064-a437-663334663661/-/resize/820x/-/format/webp/SVM07912.jpg", alt: "Кофе Teahupoo" },
    ],
  },
  "friends-bar": {
    source: "https://friendsorchestra.ru/friendsbar",
    photos: [
      { url: "https://thb.tildacdn.com/tild3337-6266-4236-b031-353735313366/-/resize/820x/-/format/webp/friends_2403-02.jpg", alt: "Барная стойка Friends" },
      { url: "https://thb.tildacdn.com/tild3738-3937-4530-b338-636235646131/-/resize/820x/-/format/webp/friends_2403-03.jpg", alt: "Столы у стойки Friends" },
    ],
  },
  "puppenhaus": {
    source: "https://puppenhaus-nsk.ru/",
    photos: [
      { url: "https://cdn-ru.bitrix24.ru/b13570066/landing/4ed/4edd63b8bc8d04998ace579092329550/fasad_1x.jpg", alt: "Фасад PuppenHaus" },
      { url: "https://cdn-ru.bitrix24.ru/b13570066/landing/974/9748db784167562b7ab044241d08bc81/dsc06470_1x.jpg", alt: "Подача блюд в PuppenHaus" },
      { url: "https://cdn-ru.bitrix24.ru/b13570066/landing/aac/aac1a43939843f16ffe192e249411cc7/severnaya_sterlyadka_iz_sobstvennoy_koptilni_1x.jpg", alt: "Рыба из меню PuppenHaus" },
    ],
  },
  "chisty-list": {
    source: "https://volnasib.ru/cafe",
    photos: [
      { url: "https://thb.tildacdn.com/tild3961-6334-4261-b536-623965366236/-/resize/820x/-/format/webp/1.jpg", alt: "Блюдо кафе «Чистый Лист»" },
      { url: "https://thb.tildacdn.com/tild3932-3062-4666-b763-346232666134/-/resize/820x/-/format/webp/Slide_16_9_-_85.jpg", alt: "Блюдо из меню" },
    ],
  },
  "nobody-knows": {
    source: "https://friendsorchestra.ru/nkis",
    photos: [
      { url: "https://thb.tildacdn.com/tild3033-3464-4332-a462-326631613830/-/resize/820x/-/format/webp/SVM07800.jpg", alt: "Зал бара Nobody Knows I Suppose" },
      { url: "https://thb.tildacdn.com/tild3539-6238-4662-b939-303031303532/-/resize/820x/-/format/webp/SVM07832.jpg", alt: "Барная стойка" },
      { url: "https://thb.tildacdn.com/tild6537-6435-4531-b533-653036303730/-/resize/820x/-/format/webp/SVM07806.jpg", alt: "Интерьер бара" },
    ],
  },
  "taqueria-del-centro": {
    source: "https://friendsorchestra.ru/taqueria_del_centro",
    photos: [
      { url: "https://thb.tildacdn.com/tild6332-3731-4231-a239-383261656632/-/resize/820x/-/format/webp/SVM08153.jpg", alt: "Зал и стойка Taqueria del Centro" },
      { url: "https://thb.tildacdn.com/tild6166-3637-4134-b061-313137393038/-/resize/820x/-/format/webp/SVM08157.jpg", alt: "Интерьер Taqueria del Centro" },
      { url: "https://thb.tildacdn.com/tild3430-6133-4464-b361-643931393035/-/resize/820x/-/format/webp/SVM08207.jpg", alt: "Деталь интерьера" },
    ],
  },
  "krysha-bar": {
    source: "https://krysha.bar/",
    photos: [
      { url: "https://thb.tildacdn.com/tild6365-3364-4631-a263-396565393135/-/resize/820x/-/format/webp/vB0TK4i5QsA.jpg", alt: "Барная стойка «Крыши»" },
      { url: "https://thb.tildacdn.com/tild3237-3565-4130-b661-666465326262/-/resize/820x/-/format/webp/eZfpmktUGpPlZ0W1LT-P.jpg", alt: "Вечеринка в баре «Крыша»" },
      { url: "https://thb.tildacdn.com/tild6633-3362-4032-a534-636633613731/-/resize/820x/-/format/webp/IMG_4371.JPG", alt: "Блюда и напитки бара" },
    ],
  },
  "tehnikum-nsk": {
    source: "https://nsk.tehnikumbistro.ru/about",
    photos: [
      { url: "https://thb.tildacdn.com/tild6331-3633-4439-b735-323964666631/-/resize/820x/-/format/webp/DSC07235_resized.jpg", alt: "Зал бистро «Техникум»" },
      { url: "https://thb.tildacdn.com/tild3233-3130-4131-b430-303361323761/-/resize/820x/-/format/webp/DSC07239_resized.jpg", alt: "Интерьер бистро" },
      { url: "https://thb.tildacdn.com/tild3036-6664-4430-a538-343533393139/-/resize/820x/-/format/webp/DSC07205_resized.jpg", alt: "Один из залов бистро" },
    ],
  },
  "sibir-sibir": {
    source: "https://sibirsibir.ru/",
    photos: [
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/sibirsibir_nsk__hn2a0276.jpg", alt: "Барная стойка ресторана #СибирьСибирь" },
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/sibirsibir_nsk__kamin-pech-ogon-donor.jpg", alt: "Зал ресторана с камином" },
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/sibirsibir_nsk__pelmeni.jpg", alt: "Пельмени и закуски ресторана" },
    ],
  },
  "beerman": {
    source: "https://new.denisivanov.ru/project/beerman-pelmeni/",
    photos: [
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/beerman_pelmeni__-25-at-11.19.09.jpeg", alt: "Зал ресторана Beerman & Пельмени" },
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/beerman_pelmeni__23.jpg", alt: "Интерьер ресторана" },
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/beerman_pelmeni__2e4a624.jpg", alt: "Блюдо из меню" },
    ],
  },
  "typography": {
    source: "https://ruinpub.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3738-3530-4931-a538-623535663237/-/resize/820x/-/format/webp/_1.jpg", alt: "Концерт в «Типографии»" },
      { url: "https://thb.tildacdn.com/tild6337-3034-4132-b664-666331336662/-/resize/820x/-/format/webp/Image-3.jpg", alt: "Выступление в «Типографии»" },
    ],
  },
  "bar-ist": {
    source: "https://isterikansk.ru/",
    photos: [
      { url: "https://isterikansk.ru/wp-content/uploads/2025/02/photo1719413490-2-1.jpeg", alt: "Неоновая вывеска в баре «Истерика»" },
    ],
  },
  "jazz-house": {
    source: "https://misty.club/",
    photos: [
      { url: "https://misty.club/wp-content/uploads/slider/cache/5a2ffb462f8c8cc15fdf7fdffcb16448/-%D0%B4%D0%B6%D0%B0%D0%B7%D0%B0.jpg", alt: "Зрительный зал Новосибирского Дома джаза" },
      { url: "https://misty.club/wp-content/uploads/slider/cache/13b52bbafc8197adbc8e792eff085e5a/IMG_9184-1_1_1.jpg", alt: "Выступление в Доме джаза" },
      { url: "https://misty.club/wp-content/uploads/slider/cache/7aa87fd8672002e13280d1d0ed0e03b0/IMG_0420-1_1_1.jpg", alt: "Пианист на сцене Дома джаза" },
    ],
  },
  "gorynich": {
    source: "https://nsk.rest.gorynich.com/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3938-6134-4533-a266-373163343166/-/resize/820x/-/format/webp/DSC03002_1.png", alt: "Интерьер ресторана «Горыныч» в Новосибирске" },
    ],
  },
  "syrovarnya": {
    source: "https://www.syrovarnya.com/novosibirsk",
    photos: [
      { url: "https://api.syrovarnya.com/sites/default/files/2026-01/img_8553%20%281%29%20%281%29%20%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D0%BE%D0%B5.jpg", alt: "Основной зал «Сыроварни» в Новосибирске" },
      { url: "https://api.syrovarnya.com/sites/default/files/styles/image_1460x820/public/2026-01/BON_5357%20%281%29%202.jpg?itok=CFPG918B", alt: "Интерьер «Сыроварни»" },
      { url: "https://api.syrovarnya.com/sites/default/files/styles/image_1460x820/public/2025-02/IMG_6811%20%281%29%20%281%29%201.jpg?itok=fG2FSIrf", alt: "Фасад новосибирской «Сыроварни»" },
    ],
  },
  "baranjar": {
    source: "https://baranjar.ru/",
    photos: [
      { url: "https://baranjar.ru/upload/resize_cache/iblock/ae0/1000_450_1/uy0qhkjsc6v7fz49vmypmu9rqlkiu4b0.JPEG", alt: "Блюдо из меню «Баранжара»" },
      { url: "https://baranjar.ru/upload/resize_cache/iblock/b08/1000_450_1/ql7on17cwq22ziwv2kqqkz9p0p948krp.JPEG", alt: "Блюдо из меню «Баранжара»" },
      { url: "https://baranjar.ru/upload/resize_cache/iblock/926/1000_450_1/xgabm3xu83noc09ocan0aarelygrwp8g.JPEG", alt: "Салат «Ташкент»" },
    ],
  },
  "beerman-grill": {
    source: "https://new.denisivanov.ru/project/beerman-grill/",
    photos: [
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/beerman_grill__img_0011_2.jpg", alt: "Зал ресторана Beerman & Grill" },
      { url: "https://new.denisivanov.ru/wp-content/uploads/2026/02/beerman_grill__img_6661.jpg", alt: "Интерьер ресторана Beerman & Grill" },
    ],
  },
  "aziatish": {
    source: "https://aziatish.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tila6537-3135-4136-b233-626636623861/-/resize/820x/-/format/webp/DSC01384.jpg", alt: "Блюдо из меню Aziatish" },
    ],
  },
  "morricone": {
    source: "https://morricone.pizza/",
    photos: [
      { url: "https://morricone.pizza/.template_settings/images/og-image/cover.png", alt: "Пицца Morricone" },
      { url: "https://morricone.pizza/upload/resize_cache/iblock/bb4/1000_450_1/dzpmw3s7z8c8vvag78rorv9zuht09lx3.PNG", alt: "Чёрная паста с гребешками" },
      { url: "https://morricone.pizza/upload/resize_cache/iblock/be5/1000_450_1/0e53on8a4ys5jlvpgj8xy0eyi9yweg0j.PNG", alt: "Маковый эклер" },
    ],
  },
  "mint-karas-center": {
    source: "https://mintkaras.ru/",
    photos: [
      { url: "https://content.cdn.starterapp.ru/images/mintkaras/13844d822fc67026436e0555192255352aecb64e-3200x1052.jpg", alt: "Суши из меню «Мятного Карася»" },
    ],
  },
  "gusi-akadem": {
    source: "https://gusi.rest/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3931-3035-4137-a162-396263323461/-/resize/820x/-/format/webp/__GUSI-min.jpg", alt: "Пиво ресторанов GUSI" },
    ],
  },
  "sparks-home": {
    source: "https://friendsorchestra.ru/sparks_home_kitchen",
    photos: [
      { url: "https://thb.tildacdn.com/tild3438-3437-4261-a431-653662306563/-/resize/820x/-/format/webp/SVM08015.jpg", alt: "Интерьер Sparks Home Kitchen" },
      { url: "https://thb.tildacdn.com/tild3663-6464-4236-b038-363032336531/-/resize/820x/-/format/webp/SVM08039.jpg", alt: "Веранда Sparks" },
      { url: "https://thb.tildacdn.com/tild3432-3365-4961-b032-303862343563/-/resize/820x/-/format/webp/SVM07982.jpg", alt: "Стойка и зал Sparks" },
    ],
  },
  "perchini-aura": {
    source: "https://perchini.ru/",
    photos: [
      { url: "https://perchini.ru/upload/resize_cache/webp/600_600_1/1bsdh4h4zf0np2vp5rhgomr3sbwi9io2.webp", alt: "Блюда из меню «Перчини»" },
      { url: "https://perchini.ru/upload/resize_cache/webp/faf/4m20ae103lnl140lamv7pxcg9zfimulc.webp", alt: "Пицца из меню «Перчини»" },
    ],
  },
  "now-cafe": {
    source: "https://now-cafe.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3235-3839-4933-a537-343331363235/-/resize/820x/-/format/webp/B76A6457.jpg", alt: "Торт из кондитерской NOW" },
      { url: "https://thb.tildacdn.com/tild3835-3762-4833-a562-333663303037/-/resize/820x/-/format/webp/B76A6241.jpg", alt: "Десерт NOW" },
      { url: "https://thb.tildacdn.com/tild3530-6437-4566-a133-633064653330/-/resize/820x/-/format/webp/IMG_8460.jpeg", alt: "Витрина десертов" },
    ],
  },
  "hygge-coffee": {
    source: "https://www.hyggecoffee.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3835-6164-4932-b831-353233353830/-/resize/820x/-/format/webp/IMG_5268-min.jpg", alt: "Десерт и чай из меню «Хюгге»" },
      { url: "https://thb.tildacdn.com/tild3532-3639-4130-b332-626237663637/-/resize/820x/-/format/webp/_.JPG", alt: "Завтрак из меню «Хюгге»" },
      { url: "https://thb.tildacdn.com/tild3435-6231-4337-a463-643466363432/-/resize/820x/-/format/webp/IMG_3962.JPG", alt: "Блюдо из меню «Хюгге»" },
    ],
  },
  "prime-fabrika": {
    source: "https://primetimecoffee.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild6136-3963-4331-a335-356565623633/-/resize/820x/-/format/webp/DSC_9642_1.jpg", alt: "Обжарка кофе Primetime" },
    ],
  },
  "murchim-cafe": {
    source: "https://murchim-cafe.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3166-6565-4038-b263-373937373230/-/resize/820x/-/format/webp/photo_2025-09-20_13-.jpg", alt: "Зал котокафе «Мурчим»" },
      { url: "https://thb.tildacdn.com/tild3234-3163-4331-b236-646434653638/-/resize/820x/-/format/webp/R_gT0mFxbww.jpg", alt: "Кот в «Мурчим»" },
    ],
  },
  "nordruna": {
    source: "https://nordruna.com/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3361-3733-4365-b532-313831633366/-/resize/820x/-/format/webp/2.jpg", alt: "Интерьер рок-бара Nordruna" },
      { url: "https://thb.tildacdn.com/tild3132-6134-4238-a638-626663376563/-/resize/820x/-/format/webp/1.jpg", alt: "Концерт в Nordruna" },
    ],
  },
  "hands-up": {
    source: "https://nsk.rvbar.ru/",
    photos: [
      { url: "https://nsk.rvbar.ru/wp-content/uploads/2023/07/kbzm_0eeqfg-700x446.jpg", alt: "Концерт в новосибирском «Руки ВВерх! Баре»" },
      { url: "https://nsk.rvbar.ru/wp-content/uploads/2023/07/edzuypa2bpa-700x446.jpg", alt: "Интерьер и посетительница бара" },
    ],
  },
  "mira-termy": {
    source: "https://www.miratermy.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3734-3035-4336-b434-663365353835/-/resize/820x/-/format/webp/JBPH5128-min.webp", alt: "Бассейн в комплексе «Мира Термы»" },
      { url: "https://firsts3.ru/termy/quiz/pool-bar-mobile-termalnyy-kompleks-velnes-tsentr-termy-mira-novosibirsk.jpg", alt: "Бар у бассейна «Мира Термы»" },
      { url: "https://thb.tildacdn.com/tild3663-6562-4635-b335-363131616464/-/resize/820x/-/format/webp/054-min.webp", alt: "Зона отдыха «Мира Термы»" },
    ],
  },
  "sanduny": {
    source: "https://sibir.sanduny.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3637-3363-4232-a661-333031393764/-/resize/820x/-/format/webp/1_2.jpg", alt: "Зал отдыха в «Сандунах Сибирь»" },
      { url: "https://thb.tildacdn.com/tild6638-6164-4934-a664-656431376562/-/resize/820x/-/format/webp/2_3.jpg", alt: "Места для отдыха в «Сандунах Сибирь»" },
    ],
  },
  "fedorov-baths": {
    source: "https://fedorovskiebany.ru/",
    photos: [
      { url: "https://fedorovskiebany.ru/image/cache/catalog/homebanner/koll-675x475.jpg", alt: "Парная Фёдоровских бань" },
      { url: "https://fedorovskiebany.ru/image/cache/catalog/gallery/34-1800x1200.jpg", alt: "Купель в Фёдоровских банях" },
      { url: "https://fedorovskiebany.ru/image/cache/catalog/homebanner/individ-675x475.jpg", alt: "Парение в Фёдоровских банях" },
    ],
  },
  "siberian-riviera": {
    source: "https://siberian-riviera.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3164-3166-4730-b936-313762353534/-/resize/820x/-/format/webp/_1.jpeg", alt: "Домик у воды в «Сибирской Ривьере»" },
      { url: "https://thb.tildacdn.com/tild6561-6362-4631-b361-336633316433/-/resize/820x/-/format/webp/-___4__.jpeg", alt: "Внутри парной «Сибирской Ривьеры»" },
    ],
  },
  "akadem-baths": {
    source: "https://sibbani.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild3464-3663-4139-b837-393464616333/-/resize/820x/-/format/webp/zhenskoe-otdelenie-a.webp", alt: "Общее отделение Академических бань" },
      { url: "https://thb.tildacdn.com/tild6663-3163-4534-b662-316534356137/-/resize/820x/-/format/webp/2obshchestvennaia-ba.webp", alt: "Парная Академических бань" },
    ],
  },
  "banya-emelya": {
    source: "https://www.banya-emelya.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild6566-3162-4531-b430-356432623632/-/resize/820x/-/format/webp/baner.jpg", alt: "Зона отдыха в бане «Емеля»" },
      { url: "https://thb.tildacdn.com/tila3466-6464-4936-b632-386364643937/-/resize/820x/-/format/webp/3H2A9652_2.jpg", alt: "Территория бани «Емеля»" },
      { url: "https://thb.tildacdn.com/tild6238-6564-4362-b865-373234626531/-/resize/820x/-/format/webp/image-2.jpg", alt: "Детали парной" },
    ],
  },
  "tvishi": {
    source: "https://tvishi54.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild6235-3936-4465-a130-343131343263/-/resize/820x/-/format/webp/197A4229.jpg", alt: "Блюда грузинской кухни ресторана «Твиши»" },
      { url: "https://thb.tildacdn.com/tild3534-3738-4434-a338-346163633461/-/resize/820x/-/format/webp/197A4310.jpg", alt: "Блюда ресторана «Твиши»" },
    ],
  },
  "bochkari": {
    source: "https://bochkari-group.ru/",
    photos: [
      { url: "https://thb.tildacdn.com/tild6531-3936-4164-a530-353030393231/-/resize/820x/-/format/webp/background.jpg", alt: "Зал ресторана «Бочкари»" },
      { url: "https://thb.tildacdn.com/tild3665-3236-4163-b933-383534623262/-/resize/820x/-/format/webp/_.jpg", alt: "Закуски из меню «Бочкарей»" },
      { url: "https://thb.tildacdn.com/tild6639-6635-4365-b561-396563336235/-/resize/820x/-/format/webp/photo.jpg", alt: "Суп из меню ресторана" },
    ],
  },
  "mira-spa": {
    source: "https://miraspa.ru/",
    photos: [
      { url: "https://miraspa.ru/storage/landing/cert/beauty.jpg", alt: "Детали пространства «Мира СПА»" },
      { url: "https://miraspa.ru/storage/landing/cert/her.jpg", alt: "СПА-программа «Мира СПА»" },
    ],
  },
  "oasis-spa": {
    source: "https://www.oasis-spa.ru/",
    photos: [
      { url: "https://www.oasis-spa.ru/images/gallery/hotel/gall-ga_18.jpg", alt: "Кабинет Oasis Spa" },
      { url: "https://www.oasis-spa.ru/images/slideshow/slide-2024_5.jpg", alt: "Бассейн в отеле Grand Autograph" },
    ],
  },
};

function photographedVenue(item) {
  const editorial = VENUE_PHOTOS[item.id];
  if (!editorial) return item;
  return { ...item, photos: editorial.photos, photoSource: editorial.source,
    photoCredit: editorial.credit || "Фото с официального сайта", photoLicense: editorial.license };
}

function venuePhoto(item, className, { decorative = false, eager = false } = {}) {
  const photo = item.photos?.[0];
  if (!photo) return null;
  const image = document.createElement("img");
  image.className = className;
  image.src = photo.url;
  image.alt = decorative ? "" : photo.alt || "Фото «" + item.title + "»";
  image.loading = eager ? "eager" : "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    const backup = item.photos?.[1];
    if (backup && image.getAttribute("src") !== backup.url) {
      image.src = backup.url;
      image.alt = decorative ? "" : backup.alt || "Фото «" + item.title + "»";
    } else {
      const frame = image.closest(".venue-card-media, .city-spot-media");
      if (frame) frame.remove();
      else image.remove();
    }
  });
  return image;
}

const cityKinds = {
  wellness: "Спа и термы", theatre: "Театры", cinema: "Кинотеатры и кинозалы", sports: "Спортивные площадки", winter: "Зимний отдых", music: "Концертные площадки", culture: "Музеи и арт", outdoors: "Прогулки",
  dining: "Кафе и рестораны", coffee: "Кофейни", bars: "Бары", nightlife: "Ночные клубы", coworking: "Коворкинги", food: "Кафе, рестораны и бары"
};
const winterFormats = {
  "indoor-ice": "Крытые катки", "outdoor-ice": "Открытые катки", "cross-country": "Лыжные базы", "downhill-ski": "Горные лыжи"
};
const cityTags = {
  chamber: "Камерно", quiet: "Спокойная атмосфера", live: "Живая музыка", jazz: "Джаз",
  rock: "Рок", classical: "Классика", dance: "Танцы", wine: "Вино", cocktails: "Коктейли",
  beer: "Пиво", breakfast: "Завтраки", family: "С детьми", art: "Современное искусство",
  cinema: "Кино", history: "История", science: "Наука", outdoors: "На воздухе",
  "local-food": "Локальная кухня", comedy: "Стендап", pools: "Бассейн", baths: "Бани и сауны",
  river: "У воды", grill: "Гриль", asian: "Паназиатская кухня", spa: "Спа-процедуры", halal: "Халяль",
  "workspace-library": "Рабочие места в библиотеке", "workspace-office": "Офисный коворкинг",
  "workspace-public": "Общественное пространство", ...winterFormats
};
const cityRegions = { center: "Центр", right: "Правый берег за центром", left: "Левый берег", academy: "Академгородок и рядом" };
const cityLocalities = {
  nsk: "Новосибирск", academy: "Академгородок и рядом", berdsk: "Бердск", krasnoobsk: "Краснообск",
  koltsovo: "Кольцово", iskitim: "Искитим", ob: "Обь", kamenushka: "Каменушка", kuibyshev: "Куйбышев", toguchin: "Тогучин",
  barabinsk: "Барабинск", karasuk: "Карасук", cherepanovo: "Черепаново", ordynskoye: "Ордынское",
  tatarsk: "Татарск", suzun: "Сузун", kolyvan: "Колывань", kochenevo: "Коченёво", maslyanino: "Маслянино",
  bagan: "Баган", bolotnoye: "Болотное", gorny: "Горный", krasnozerskoye: "Краснозёрское",
  kupino: "Купино", chany: "Чаны", chistoozyornoye: "Чистоозёрное",
};

function venueLocality(item) {
  return item.locality || "nsk";
}

function venueInLocality(item, area) {
  const placeArea = venueLocality(item);
  return !area || placeArea === area || (area === "nsk" && placeArea === "academy") ||
    (area === "academy" && cityRegion(item) === "academy");
}

function venueMatchesKind(item, kind) {
  return !kind || kind === item.category || kind === item.secondaryCategory ||
    (kind === "food" && isFoodVenue(item)) ||
    (kind === "cinema" && item.tags?.includes("cinema")) ||
    (kind === "bars" && matchesFoodCategory(item, kind));
}

function cityMapLink(item, service = "2gis") {
  if (!item.address || /вход подскажет/i.test(item.address)) return null;
  const locality = venueLocality(item);
  const query = [item.venue || item.title, item.address, item.mapLocality ?? cityLocalities[locality]].filter(Boolean).join(", ");
  if (service === "2gis") {
    return item.twoGisUrl || "https://2gis.ru/novosibirsk/search/" + encodeURIComponent(query);
  }
  if (item.yandexUrl) return item.yandexUrl;
  const url = new URL(locality === "nsk" ? "https://yandex.ru/maps/65/novosibirsk/" : "https://yandex.ru/maps/");
  url.searchParams.set("text", query);
  return url.href;
}

function cardDetailLink(item, showDetails, label, className) {
  const link = document.createElement("a");
  link.className = className;
  link.textContent = label;
  link.setAttribute("aria-label", "Открыть карточку «" + item.title + "»");
  link.href = listingDetailUrl(item.id);
  link.addEventListener("click", (event) => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showDetails(item, link);
  });
  return link;
}

function cityRegion(item) {
  if (venueLocality(item) === "academy") return "academy";
  if (venueLocality(item) !== "nsk") return "";
  if (item.region) return item.region;
  const [lat, lng] = item.coords || [];
  if (lat < 54.94) return "academy";
  if (lat < 55.025 && lng < 82.9) return "left";
  if (lat >= 54.998 && lat <= 55.055 && lng >= 82.887 && lng <= 82.961) return "center";
  return Number.isFinite(lat) ? "right" : "";
}

function cityVisible(items, state) {
  const words = state.query.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").trim().split(/\s+/);
  return items.filter((item) => {
    const locality = venueLocality(item);
    if (!venueInLocality(item, state.locality) || !venueMatchesKind(item, state.kind)) return false;
    if (state.region && state.region !== cityRegion(item)) return false;
    if (state.tag && !item.tags?.includes(state.tag)) return false;
    if (state.cuisine && !venueMatchesCuisine(item, state.cuisine)) return false;
    if (state.barFormat && !venueMatchesBarFormat(item, state.barFormat)) return false;
    if (state.foodFormat && !venueMatchesFoodFormat(item, state.foodFormat)) return false;
    if (state.foodService && !venueMatchesFoodService(item, state.foodService)) return false;
    if (state.rinkStatus && rinkAvailability(item)?.state !== state.rinkStatus) return false;
    if (state.onlySaved && !state.saved.has("place:" + item.id)) return false;
    if (state.budget && (!Number.isFinite(item.guestCheck ?? item.averageCheck) || (item.guestCheck ?? item.averageCheck) > state.budget)) return false;
    const haystack = [item.title, item.venueType, item.address, cityLocalities[locality], item.description, cityKinds[item.category],
      ...venueFoodSearchLabels(item), ...(item.tags || []).map((tag) => cityTags[tag])].join(" ").toLocaleLowerCase("ru-RU").replaceAll("ё", "е");
    return words.every((word) => haystack.includes(word));
  });
}

function installCityMap(getData, showDetails, toggleSaved) {
  const root = document.getElementById("map");
  const heading = document.getElementById("city-map-title");
  const description = document.getElementById("city-map-description");
  const canvas = document.getElementById("city-map-canvas");
  const list = document.getElementById("city-map-list");
  const selected = document.getElementById("city-map-selected");
  const query = document.getElementById("city-map-search");
  const locality = document.getElementById("city-map-locality");
  const kind = document.getElementById("city-map-kind");
  const tag = document.getElementById("city-map-tag");
  const cuisine = document.getElementById("city-map-cuisine");
  const barFormat = document.getElementById("city-map-bar-format");
  const foodFormat = document.getElementById("city-map-food-format");
  const foodService = document.getElementById("city-map-food-service");
  const region = document.getElementById("city-map-region");
  const rinkStatus = document.getElementById("city-rink-status");
  const budget = document.getElementById("city-map-budget");
  const mode = [...root.querySelectorAll("[data-city-view]")];
  const saved = document.getElementById("city-map-saved");
  const total = document.getElementById("city-map-count");
  const fit = document.getElementById("city-map-fit");
  const panel = document.getElementById("city-map-panel");
  const expand = document.getElementById("city-map-expand");
  const academy = document.getElementById("city-map-academy");
  const winterFilters = document.getElementById("city-map-winter-filters");
  const winterButtons = [...winterFilters.querySelectorAll("button[data-winter-tag]")];
  let restoreSwipes = false;
  function setExpanded(expanded) {
    panel.classList.toggle("city-map-expanded", expanded);
    document.body.classList.toggle("city-map-lock", expanded);
    expand.setAttribute("aria-expanded", String(expanded));
    expand.textContent = expanded ? "Свернуть карту" : "Развернуть карту";
    const app = window.Telegram?.WebApp;
    if (expanded) {
      restoreSwipes = Boolean(app?.initData && app.isVerticalSwipesEnabled);
      if (restoreSwipes) app.disableVerticalSwipes?.();
      app?.initData && app.expand?.();
    } else if (restoreSwipes) {
      app?.enableVerticalSwipes?.();
      restoreSwipes = false;
    }
    if (expanded) map?.scrollWheelZoom.enable();
    else map?.scrollWheelZoom.disable();
    requestAnimationFrame(() => map?.invalidateSize({ animate: false }));
    expand.focus({ preventScroll: true });
  }
  expand.addEventListener("click", () => setExpanded(!panel.classList.contains("city-map-expanded")));
  academy.addEventListener("click", () => {
    locality.value = "academy";
    refreshChoiceSelect(locality);
    locality.dispatchEvent(new Event("change"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("city-map-expanded") && !document.querySelector("dialog[open]")) setExpanded(false);
  });
  const params = new URLSearchParams(location.search);
  const asked = params.get("places");
  query.value = params.get("q") ?? "";
  saved.setAttribute("aria-pressed", String(params.get("placesSaved") === "1"));
  window.addEventListener("hashchange", () => {
    if (location.hash !== "#map" && panel.classList.contains("city-map-expanded")) setExpanded(false);
  });
  const toneButtons = [...panel.querySelectorAll("button[data-map-tone]")];
  function setTone(tone) {
    panel.dataset.mapTone = tone;
    for (const button of toneButtons) button.setAttribute("aria-pressed", String(button.dataset.mapTone === tone));
  }
  try { setTone(localStorage.getItem("mesto:map-tone") === "day" ? "day" : "night"); } catch {}
  for (const button of toneButtons) button.addEventListener("click", () => {
    setTone(button.dataset.mapTone);
    try { localStorage.setItem("mesto:map-tone", button.dataset.mapTone); } catch {}
  });
  let map, markers;
  let active, visible = [], mapKey = "";
  let view = "map";
  let listLimit = 24;
  let profileScope;
  const labels = new Intl.NumberFormat("ru-RU");

  function node(name, className, label) {
    const element = document.createElement(name);
    if (className) element.className = className;
    if (label) element.textContent = label;
    return element;
  }

  function options(control, values) {
    for (const [key, label] of Object.entries(values)) control.add(new Option(label, key));
  }
  options(kind, cityKinds);
  options(tag, cityTags);
  options(region, cityRegions);
  const localitiesWithPlaces = new Set(getData().items.map(venueLocality));
  localitiesWithPlaces.add("academy");
  options(locality, Object.fromEntries(Object.entries(cityLocalities).filter(([id]) => localitiesWithPlaces.has(id))));
  options(rinkStatus, rinkStatusLabels);
  const requestedCity = params.get("city");
  locality.value = localitiesWithPlaces.has(requestedCity) ? requestedCity : (requestedCity === "all" || params.get("placesSaved") === "1" ? "" : "nsk");
  if (Object.hasOwn(cityKinds, asked)) kind.value = asked;
  const requestedRegion = params.get("region");
  if (locality.value === "nsk" && Object.hasOwn(cityRegions, requestedRegion)) region.value = requestedRegion;

  function showSelection(item) {
    active = item.id;
    const card = spot(item, true);
    const dismiss = node("button", "city-map-dismiss", "✕");
    dismiss.type = "button";
    dismiss.setAttribute("aria-label", "Свернуть место");
    dismiss.addEventListener("click", () => {
      active = null;
      selected.hidden = true;
    });
    selected.replaceChildren(card, dismiss);
    selected.hidden = false;
  }

  function spot(item, selection = false) {
    const article = node("article", "city-spot");
    const title = node(selection ? "h3" : "h4", "", item.title);
    const itemLocality = venueLocality(item);
    const info = [item.venueType || cityKinds[item.category], itemLocality === "nsk" ? "" : cityLocalities[itemLocality], item.address].filter(Boolean);
    const value = item.guestCheck ?? item.averageCheck;
    if (value) info.push((!item.guestCheck && item.checkLabel) || "≈ " + labels.format(value) + " ₽");
    else if (item.priceLabel) info.push(item.priceLabel);
    const actions = node("div", "city-spot-actions");
    const more = cardDetailLink(item, showDetails, "Открыть карточку", "listing-link listing-detail-link");
    const booked = getData().saved.has("place:" + item.id);
    const bookmark = node("button", "bookmark-button", booked ? "★" : "☆");
    bookmark.type = "button";
    bookmark.setAttribute("aria-label", (booked ? "Убрать из сохранённых «" : "Сохранить «") + item.title + "»");
    bookmark.setAttribute("aria-pressed", String(booked));
    bookmark.addEventListener("click", () => toggleSaved("place:" + item.id));
    actions.append(more, bookmark);
    if (item.cinemaSourceLabel && item.link) {
      const source = node("a", "listing-link", item.cinemaSourceLabel);
      source.href = item.link;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      actions.append(source);
    }
    const directions = cityMapLink(item);
    if (directions) {
      const mapLink = node("a", "listing-link map-link", "В 2ГИС ↗");
      mapLink.href = directions;
      mapLink.target = "_blank";
      mapLink.rel = "noopener noreferrer";
      mapLink.setAttribute("aria-label", "Открыть в 2ГИС «" + item.title + "»");
      actions.append(mapLink);
    }
    if (item.galleryUrl) {
      const gallery = node("a", "listing-link", item.galleryLabel || "Фотографии");
      gallery.href = item.galleryUrl;
      gallery.target = "_blank";
      gallery.rel = "noopener noreferrer";
      actions.append(gallery);
    }
    if (!selection) {
      const cover = venuePhoto(item, "city-spot-photo", { decorative: true });
      if (cover) {
        const frame = node("div", "city-spot-media");
        frame.append(cover);
        article.append(frame);
      }
    }
    article.append(title, node("p", "city-spot-meta", info.join(" · ")));
    const status = rinkAvailability(item);
    if (status) article.append(node("p", "city-spot-meta rink-status", rinkStatusLabels[status.state]));
    else if ((item.category === "winter" || item.tags?.includes("cinema")) && item.scheduleLabel) {
      article.append(node("p", "city-spot-meta", item.scheduleLabel));
    }
    const profile = [...venueCuisineLabels(item).map((label) => label + " кухня"), ...venueBarLabels(item)]
      .filter((label) => label !== item.venueType);
    if (profile.length) article.append(node("p", "food-profiles", profile.join(" · ")));
    if (selection && item.description) article.append(node("p", "", item.description));
    article.append(actions);
    return article;
  }

  function initializeMap() {
    if (map || !window.L || panel.hidden) return;
    const focus = region.value === "academy" ? [54.845, 83.093] : [55.009, 82.952];
    map = L.map(canvas, { scrollWheelZoom: false, touchZoom: true, minZoom: 6, maxZoom: 19, zoomSnap: 0.5 })
      .setView(focus, region.value === "academy" ? 13.5 : 11.5);
    map.on("click", () => { active = null; selected.hidden = true; });
    map.attributionControl.setPrefix(false);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(map);
    markers = L.layerGroup().addTo(map);
    map.on("zoomend", drawMarkers);
    fit.hidden = false;
    expand.hidden = false;
    academy.hidden = locality.value !== "nsk" && locality.value !== "";
  }

  function fitMarkers() {
    if (!map) return;
    const coords = visible.flatMap((item) => item.coords ? [item.coords] : []);
    if (coords.length === 1) map.setView(coords[0], 16);
    else if (coords.length) map.fitBounds(coords, { padding: [24, 24], maxZoom: 15, animate: false });
  }

  function drawMarkers() {
    if (!map || panel.hidden) return;
    const zoom = map.getZoom();
    const key = zoom + ":" + visible.map((item) => item.id).join("|");
    if (mapKey === key) return;
    mapKey = key;
    markers.clearLayers();
    const groups = new Map();
    for (const item of visible.filter((entry) => entry.coords)) {
      const point = map.project(item.coords, zoom);
      const cell = [Math.floor(point.x / 32), Math.floor(point.y / 32)].join(":");
      if (!groups.has(cell)) groups.set(cell, []);
      groups.get(cell).push(item);
    }
    for (const group of groups.values()) {
      const [first] = group;
      if (group.length > 1) {
        const center = L.latLngBounds(group.map((item) => item.coords)).getCenter();
        const count = node("span", "", String(group.length));
        count.setAttribute("aria-hidden", "true");
        const icon = L.divIcon({ className: "city-cluster", html: count, iconSize: [32, 32], iconAnchor: [16, 16] });
        const label = "Мест рядом: " + group.length;
        L.marker(center, { icon, title: label, alt: label }).on("click", () => {
          if (zoom < 18) map.setView(center, Math.min(19, zoom + 2));
          else {
            active = null;
            selected.replaceChildren(...group.map((item) => spot(item, true)));
            selected.hidden = false;
          }
        }).addTo(markers);
      } else {
        const icon = L.divIcon({ className: "city-pin city-pin-" + first.category,
          iconSize: [27, 27], iconAnchor: [13, 13] });
        L.marker(first.coords, { icon, title: first.title, alt: first.title, riseOnHover: true })
          .on("click", () => showSelection(first)).addTo(markers);
      }
    }
  }

  function update() {
    academy.hidden = !map || (locality.value !== "nsk" && locality.value !== "");
    const cinemas = kind.value === "cinema";
    heading.textContent = cinemas ? "Кинотеатры и кинозалы" : "Карта мест";
    description.textContent = cinemas ? "Выбери населённый пункт и проверь расписание у площадки." : "Кафе, бары и отдых в Новосибирске и области.";
    winterFilters.hidden = kind.value !== "winter";
    rinkStatus.closest("label").hidden = kind.value !== "winter";
    region.closest("label").hidden = locality.value !== "nsk";
    for (const button of winterButtons) button.setAttribute("aria-pressed", String(button.dataset.winterTag === tag.value));
    const data = getData();
    const scope = [locality.value, kind.value, region.value].join(":");
    if (profileScope !== scope) {
      const first = profileScope === undefined;
      profileScope = scope;
      const items = data.items.filter((item) => venueInLocality(item, locality.value) && venueMatchesKind(item, kind.value) &&
        (!region.value || cityRegion(item) === region.value));
      setVenueProfileOptions(cuisine, items, FOOD_CUISINES, venueMatchesCuisine, "Любая кухня", first ? params.get("cuisine") : cuisine.value);
      setVenueProfileOptions(barFormat, items, BAR_FORMATS, venueMatchesBarFormat, "Любой формат", first ? params.get("barFormat") : barFormat.value);
      setVenueProfileOptions(foodFormat, items, FOOD_FORMATS, venueMatchesFoodFormat, "Любой формат", first ? params.get("format") : foodFormat.value);
      setVenueProfileOptions(foodService, items, FOOD_SERVICES, venueMatchesFoodService, "Любой способ", first ? params.get("service") : foodService.value);
    }
    visible = cityVisible(data.items, { locality: locality.value, kind: kind.value, query: query.value, tag: tag.value, region: region.value,
      cuisine: cuisine.value, barFormat: barFormat.value, foodFormat: foodFormat.value, foodService: foodService.value,
      rinkStatus: rinkStatus.value,
      budget: Number(budget.value), onlySaved: saved.getAttribute("aria-pressed") === "true", saved: data.saved });
    const count = visible.length;
    const word = new Intl.PluralRules("ru-RU").select(count);
    total.textContent = count + " " + ({ one: "место", few: "места", many: "мест", other: "мест" }[word]);
    const oldActive = visible.find((item) => item.id === active);
    if (oldActive) showSelection(oldActive);
    else { selected.hidden = true; selected.replaceChildren(); }
    list.replaceChildren(...visible.slice(0, listLimit).map((item) => spot(item)));
    if (!count) list.append(node("p", "notice", "Под эти фильтры пока ничего не подходит."));
    if (count > listLimit) {
      const more = node("button", "button neutral", "Показать ещё");
      more.type = "button";
      more.addEventListener("click", () => {
        const next = listLimit;
        listLimit += 24;
        update();
        list.children[next]?.querySelector("a")?.focus({ preventScroll: true });
      });
      list.append(more);
    }
    if (view === "map") map?.invalidateSize();
    drawMarkers();
  }

  function setView(next) {
    view = next;
    if (view !== "map" && panel.classList.contains("city-map-expanded")) setExpanded(false);
    panel.hidden = view !== "map";
    list.hidden = view !== "list";
    for (const button of mode) button.setAttribute("aria-pressed", String(button.dataset.cityView === view));
    if (view === "map") {
      if (!window.L) { setView("list"); return; }
      initializeMap();
      map?.invalidateSize();
      drawMarkers();
    }
  }

  const shareableFilters = [locality, region, kind, cuisine, barFormat, foodFormat, foodService];
  for (const control of [...shareableFilters, tag, budget, query, rinkStatus]) control.addEventListener(control === query ? "input" : "change", () => {
    if (control === kind && kind.value !== "winter" && Object.hasOwn(winterFormats, tag.value)) {
      tag.value = "";
      refreshChoiceSelect(tag);
    }
    if (control === kind && kind.value !== "winter") {
      rinkStatus.value = "";
      refreshChoiceSelect(rinkStatus);
    }
    if (control === locality && locality.value !== "nsk") {
      region.value = "";
      refreshChoiceSelect(region);
    }
    listLimit = 24;
    update();
    if (shareableFilters.includes(control)) {
      const url = new URL(location.href);
      url.searchParams.set("city", locality.value || "all");
      for (const [key, value] of Object.entries({ region: region.value, places: kind.value, cuisine: cuisine.value,
        barFormat: barFormat.value, format: foodFormat.value, service: foodService.value })) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      history.replaceState(history.state, "", url);
    }
    if (view === "map") fitMarkers();
  });
  for (const button of winterButtons) button.addEventListener("click", () => {
    tag.value = button.dataset.winterTag;
    refreshChoiceSelect(tag);
    tag.dispatchEvent(new Event("change"));
  });
  saved.addEventListener("click", () => {
    saved.setAttribute("aria-pressed", String(saved.getAttribute("aria-pressed") !== "true"));
    update();
  });
  for (const button of mode) button.addEventListener("click", () => {
    setView(button.dataset.cityView);
    if (view === "map" && (["winter", "cinema"].includes(kind.value) || locality.value !== "nsk" || region.value)) fitMarkers();
  });
  fit.addEventListener("click", fitMarkers);
  if (params.get("view") !== "map" && (params.get("placesSaved") === "1" || ["winter", "coworking", "cinema"].includes(asked) || requestedCity)) setView("list");
  else if (window.L) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      if (view === "map") {
        setView("map");
        if (region.value || params.get("view") === "map") fitMarkers();
      }
      observer.disconnect();
    });
    observer.observe(panel);
  } else setView("list");
  return update;
}

const CONCERT_GENRES = {
  jazz: "Джаз", rock: "Рок", classical: "Классика", indie: "Инди", electronic: "Электроника",
  hiphop: "Хип-хоп", pop: "Поп", folk: "Фолк", blues: "Блюз", metal: "Метал"
};

function concertGenres(item) {
  if (Array.isArray(item.genres)) return item.genres;
  const text = [item.title, item.description].join(" ").toLowerCase();
  const patterns = {
    jazz: /джаз|диксиленд|\bjazz\b/i,
    rock: /(?:^|[^\p{L}])(?:рок(?:[^\p{L}]|[оаев])|пост-панк)|\brock\b/iu,
    classical: /классическ(?:ая|ой) музык|симфоническ|барокко|фортепиан|органн(?:ый|ая)|\bбах\b/i,
    indie: /(?:^|[^\p{L}])инди(?:[^\p{L}]|$)|\bindie\b/iu,
    electronic: /электронн(?:ая|ой) музык|\btechno\b|техно-вечерин/i,
    hiphop: /хип[- ]хоп|(?:^|[^\p{L}])рэп(?:[^\p{L}]|$)|\bhip[- ]hop\b/iu,
    pop: /поп-музык|поп-концерт|эстрадн(?:ая|ой) музык/i,
    folk: /фолк|народн(?:ая|ой) музык|\bfolk\b/i,
    blues: /блюз|\bblues\b/i,
    metal: /хеви-метал|метал-групп|метал-фест|\b(?:death|heavy|black) metal\b/i
  };
  return Object.keys(patterns).filter((name) => patterns[name].test(text));
}

const musicVenues = [
  [/локомотив.?арена/i, "Локомотив-Арена", "Ипподромская, 18"],
  [/сибирь.?арена/i, "Сибирь-Арена", "Немировича-Данченко, 160"],
  [/(?:лдс|ледовый дворец).*сибирь/i, "ЛДС «Сибирь»", "Богдана Хмельницкого, 23"],
  [/подземка/i, "Подземка", "Красный проспект, 161Б"],
  [/типография/i, "Руинпаб «Типография»", "Красный проспект, 22"],
  [/железнодорожников|^дк ж[дд]/i, "ДК железнодорожников", "Челюскинцев, 11"],
  [/камерный зал.*филармони|филармони.*камерный зал/i, "Камерный зал филармонии", "Красный проспект, 32"],
  [/каца/i, "Концертный зал имени Каца", "Красный проспект, 18/1"],
  [/дом уч[её]ных/i, "Новосибирский Дом учёных", "Морской проспект, 23"],
  [/специальная музыкальная школа/i, "Специальная музыкальная школа", "Комсомольский проспект, 20"],
  [/маяковского/i, "ККК имени Маяковского", "Красный проспект, 15"],
  [/октябрьской революции/i, "ДК имени Октябрьской революции", "Ленина, 24"],
  [/дом джаза/i, "Новосибирский Дом джаза", "Вокзальная магистраль, 16"],
  [/бродячая собака/i, "Бродячая собака", "Каменская, 32"],
  [/преображения господня/i, "Собор Преображения Господня", "Максима Горького, 100"],
  [/клуб.{0,3}отдых/i, "Клуб «Отдых»", "Гоголя, 15"],
  [/арт.?лига/i, "Зал «Арт-Лига»", "Вокзальная магистраль, 1/1"],
  [/фасоль|fasolь/i, "Клуб «Фасоль»", "Немировича-Данченко, 142"],
  [/у[зz]дечка/i, "Клуб «Уzдечка»", "Крылова, 26"],
  [/the rooks/i, "The Rooks", "Коммунистическая, 45"],
  [/дом rm/i, "Дом RM", "Каменская, 55"]
];

function concertVenue(name, address) {
  const known = musicVenues.find(([pattern]) => pattern.test(name));
  return known ? { venue: known[1], address: known[2] } : { venue: name, address };
}

function concertKeyPart(value) {
  return (value || "").toLowerCase().replaceAll("ё", "е").replace(/[^\p{L}\p{N}]+/gu, "");
}

function concertTitleKey(title) {
  const clean = concertKeyPart(title);
  if (/дискач90/.test(clean)) return "дискач90";
  if (/кадышева.*кадышев/.test(clean)) return "кадышевакадышев";
  if (/^nю(?:юрийниколаенко)?$/.test(clean)) return "nю";
  if (/луна54/.test(clean)) return "луна54";
  if (/^мураками/.test(clean)) return "мураками";
  if (/^(?:сольныйконцерт)?trueтень/.test(clean)) return "trueтень";
  return clean;
}

function concertOccurrenceKey(item) {
  return [concertTitleKey(item.title), concertKeyPart(concertVenue(item.venue).venue), item.startsAt?.slice(0, 16)].join("|");
}

function mergeConcerts(events) {
  const concerts = new Map();
  const result = [];
  for (const item of events) {
    if (item.category !== "concerts") {
      result.push(item);
      continue;
    }
    const key = concertOccurrenceKey(item);
    const index = concerts.get(key);
    if (index === undefined) {
      concerts.set(key, result.length);
      result.push(item);
      continue;
    }
    const earlier = result[index];
    result[index] = {
      ...item,
      ...earlier,
      description: earlier.description || item.description,
      address: earlier.address || item.address,
      bookingUrl: earlier.availability === "sold_out" ? undefined : earlier.bookingUrl || item.bookingUrl,
      genres: [...new Set([...concertGenres(earlier), ...concertGenres(item)])],
      localArtist: earlier.localArtist || item.localArtist
    };
  }
  return result;
}

const CONCERT_EDITORIAL = [
  {
    id: "diskach-arena-nov29",
    title: "Дискач 90-х",
    venue: "Локомотив-Арена",
    address: "Ипподромская, 18",
    category: "concerts",
    startsAt: "2026-11-29T19:00:00+07:00",
    genres: ["pop"],
    description: "На фестивале выступают артисты, чьи песни звучали на дискотеках девяностых.",
    url: "https://diskach.ru/",
    bookingUrl: "https://nsk.kassir.ru/koncert/diskach-90-h-13",
  },
  {
    id: "ragged-boots-nov29",
    title: "Ragged Boots",
    venue: "Руинпаб «Типография»",
    address: "Красный проспект, 22",
    category: "concerts",
    startsAt: "2026-11-29T17:00:00+07:00",
    genres: ["indie", "folk", "rock", "blues"],
    description: "Инди-группа «Рваные ботинки» соединяет фолк, блюз и гитарный рок.",
    url: "https://nsk.kassir.ru/koncert/ragged-boots",
    bookingUrl: "https://nsk.kassir.ru/koncert/ragged-boots",
  },
  {
    id: "version-narodnaya-nov29",
    title: "Версия народная",
    venue: "Бродячая собака",
    address: "Каменская, 32",
    category: "concerts",
    startsAt: "2026-11-29T16:00:00+07:00",
    genres: ["folk"],
    description: "Гастрольная программа музыкального кабаре с фолком и юмором. 18+.",
    url: "https://sobaka.su/dose-sobaki/rr/itemlist/date/2026/11/29?catid%5B0%5D=1",
    bookingUrl: "https://nsk.afishagoroda.ru/events/versiia-narodnaia-2026",
  },
  {
    id: "version-narodnaya-evening-nov29",
    title: "Версия народная",
    venue: "Бродячая собака",
    address: "Каменская, 32",
    category: "concerts",
    startsAt: "2026-11-29T19:00:00+07:00",
    genres: ["folk"],
    description: "Вечерний показ гастрольной программы музыкального кабаре. 18+.",
    url: "https://sobaka.su/item/3105-versiya-narodnaya",
    bookingUrl: "https://nsk.afishagoroda.ru/events/versiia-narodnaia-2026",
  },
  {
    id: "sole-concerts-nov29",
    title: "Sole Concerts. Мировые хиты",
    venue: "ДК имени Октябрьской революции",
    address: "Ленина, 24",
    category: "concerts",
    startsAt: "2026-11-29T18:00:00+07:00",
    genres: ["classical"],
    description: "Музыка из кино в исполнении квартета. Организатор перенёс этот сеанс из Marins Park Hotel в ДК на Ленина, 24.",
    url: "https://novosibirsk.qtickets.events/262924-immersionnyy-kontsert-mirovye-khity",
    bookingUrl: "https://novosibirsk.qtickets.events/262924-immersionnyy-kontsert-mirovye-khity",
  },
  {
    id: "gorod-312-dkzh-nov30",
    title: "Город 312",
    venue: "ДК железнодорожников",
    address: "Челюскинцев, 11",
    category: "concerts",
    startsAt: "2026-11-30T19:00:00+07:00",
    genres: ["rock", "pop"],
    description: "Гастрольное выступление группы «Город 312».",
    url: "https://nsk.afishagoroda.ru/events/gorod-312-2026",
    bookingUrl: "https://nsk.afishagoroda.ru/events/gorod-312-2026",
  },
  {
    id: "tri-dnya-dozhdya-lds-dec2",
    title: "Три дня дождя",
    venue: "ЛДС «Сибирь»",
    address: "Богдана Хмельницкого, 23",
    category: "concerts",
    startsAt: "2026-12-02T20:00:00+07:00",
    genres: ["rock"],
    description: "Концерт в рамках тура с презентацией альбома «У».",
    url: "https://afisha.yandex.ru/novosibirsk/concert/tri-dnia-dozhdia-tour",
    bookingUrl: "https://afisha.yandex.ru/novosibirsk/concert/tri-dnia-dozhdia-tour",
  },
  {
    id: "kino-lokomotiv-dec4",
    title: "Кино",
    venue: "Локомотив-Арена",
    address: "Ипподромская, 18",
    category: "concerts",
    startsAt: "2026-12-04T19:00:00+07:00",
    genres: ["rock"],
    description: "Гастрольный концерт группы «Кино».",
    url: "https://nsk.kassir.ru/koncert/gruppa-kino-bolshoy-kontsert",
    bookingUrl: "https://nsk.kassir.ru/koncert/gruppa-kino-bolshoy-kontsert",
  },
  {
    id: "kadysheva-arena-dec5",
    title: "Надежда Кадышева и Григорий Кадышев",
    venue: "Сибирь-Арена",
    address: "Немировича-Данченко, 160",
    category: "concerts",
    startsAt: "2026-12-05T19:00:00+07:00",
    genres: ["folk", "pop"],
    description: "Новогодняя программа с участием ансамбля «Золотое кольцо».",
    url: "https://nsk.kassir.ru/koncert/nadejda-kadyisheva-i-grigoriy-kadyishev-plyivet-venochek-1",
    bookingUrl: "https://nsk.kassir.ru/koncert/nadejda-kadyisheva-i-grigoriy-kadyishev-plyivet-venochek-1",
  },
  {
    id: "nyu-lokomotiv-dec5",
    title: "NЮ",
    venue: "Локомотив-Арена",
    address: "Ипподромская, 18",
    category: "concerts",
    startsAt: "2026-12-05T20:00:00+07:00",
    genres: ["pop"],
    description: "Сольный концерт Юрия Николаенко.",
    url: "https://nsk.kassir.ru/koncert/nyu",
    bookingUrl: "https://nsk.kassir.ru/koncert/nyu",
  },
  {
    id: "murakami-podzemka-dec5",
    title: "Мураками",
    venue: "Подземка",
    address: "Красный проспект, 161Б",
    category: "concerts",
    startsAt: "2026-12-05T19:00:00+07:00",
    genres: ["rock"],
    description: "Группа представит альбом «Невеста хочет домой». Время начала указано организатором.",
    url: "https://www.uconcerts.ru/murakami_nsk_2026",
    bookingUrl: "https://nsk.kassir.ru/koncert/loft-park-podzemka/murakami-nevesta-hochet_2026-12-05",
  },
  {
    id: "luna54-sobaka-dec-3", title: "Луна54", venue: "Бродячая собака", address: "Каменская, 32",
    category: "concerts", startsAt: "2026-12-03T19:00:00+07:00", genres: ["rock"], localArtist: true,
    description: "Новосибирская группа с программой «Романтика с кодом региона». 16+. Цену уточняет площадка.",
    url: "https://sobaka.su/item/2673-gr-luna54"
  },
  {
    id: "nasledie-dixie-academy", title: "Наследие традиций", venue: "Новосибирский Дом учёных", address: "Морской проспект, 23",
    category: "concerts", startsAt: "2026-12-02T19:00:00+07:00", genres: ["jazz"], localArtist: true, price: 500, priceLabel: "От 500 ₽",
    description: "«Сибирский диксиленд» исполняет пьесы Армстронга, Гершвина и других авторов джазовой классики. 12+.",
    url: "https://phil-nsk.ru/afisha/nasledie-traditsiy021226/?date=02.12.2026",
    bookingUrl: "https://nsk.kassy.ru/events/filarmoniya/54-70015315/"
  },
  {
    id: "nasledie-dixie-chamber", title: "Наследие традиций", venue: "Камерный зал филармонии", address: "Красный проспект, 32",
    category: "concerts", startsAt: "2026-12-03T19:00:00+07:00", genres: ["jazz"], localArtist: true, price: 500, priceLabel: "От 500 ₽",
    description: "«Сибирский диксиленд» исполняет пьесы Армстронга, Гершвина и других авторов джазовой классики. 12+.",
    url: "https://phil-nsk.ru/afisha/nasledie-traditsiy021226/",
    bookingUrl: "https://nsk.kassy.ru/events/filarmoniya/54-70015174/"
  },
  {
    id: "theodor-bastard-podzemka", title: "Theodor Bastard", venue: "Подземка", address: "Красный проспект, 161Б",
    category: "concerts", startsAt: "2026-11-29T20:00:00+07:00", genres: ["electronic", "rock", "folk"], price: 2600, priceLabel: "От 2 600 ₽",
    description: "Пост-панк, этнические мотивы и тёмная электроника.",
    url: "https://podzemka.site/catalog/3047/",
    bookingUrl: "https://madstreambooking.com/theodorbastard/"
  }
];

const theatreAliases = [
  [/новат|театр.*оперы и балета/i, "novat"],
  [/музыкальный театр/i, "muzkom"],
  [/глобус/i, "globus"],
  [/красный факел/i, "red-torch"],
  [/старый дом/i, "old-house"],
  [/афанасьева/i, "afanasev"],
  [/театр кукол(?!.*пилигрим)/i, "puppet-theatre"],
  [/камерный театр|13 трамвай/i, "tram-13"],
  [/первый театр/i, "first-theatre"],
  [/дом акт[её]ра/i, "actor-house"],
  [/красная мельница/i, "red-mill"],
  [/театра?\s*[«"]драма|молод[её]жный театр.*драма/i, "drama-theatre"],
  [/мой театр/i, "moy-theatre"],
  [/пилигримы/i, "piligrims"],
  [/на левом берегу/i, "left-bank-theatre"],
  [/поэтический театр.*муза/i, "muza-theatre"],
  [/арт[–-]авеню/i, "art-avenue-theatre"],
  [/центр.*энергия/i, "energiya-theatre"],
  [/театр эстрады/i, "estrada-theatre"],
  [/nobody knows/i, "nobody-knows"],
  [/дкж|дк железнодорожников|дворец культуры железнодорожников/i, "dkzh"]
];

function theatrePlace(title, id) {
  const placeId = id || theatreAliases.find(([pattern]) => pattern.test(title))?.[1];
  return placeId ? CITY_VENUES.find((place) => place.id === placeId) : undefined;
}

function isTheatreEvent(event) {
  return event.category === "stage" || event.category === "musical";
}

function theatreOccurrenceKey(event) {
  const title = event.title.toLowerCase().replaceAll("ё", "е")
    .replace(/^(?:балет|опера|мюзикл|спектакль|оперетта)\s+[«"]/i, "")
    .replace(/\s*\((?:хореография|постановка|режисс[её]р|редакция)[^)]*\)\s*$/i, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
  return [theatrePlace(event.venue, event.theatreId)?.id || event.venue, title, event.startsAt?.slice(0, 16)].join("|");
}

function mergeTheatreEvents(events) {
  const occurrences = new Map();
  const merged = [];
  for (const item of events) {
    if (!isTheatreEvent(item)) {
      merged.push(item);
      continue;
    }
    const key = theatreOccurrenceKey(item);
    const index = occurrences.get(key);
    if (index === undefined) {
      occurrences.set(key, merged.length);
      merged.push(item);
      continue;
    }
    const saved = merged[index];
    const [primary, secondary] = saved.theatreDirectory && !item.theatreDirectory ? [item, saved] : [saved, item];
    merged[index] = {
      ...secondary, ...primary,
      bookingUrl: primary.availability === "sold_out" ? undefined : primary.bookingUrl || secondary.bookingUrl,
      description: primary.description || secondary.description
    };
  }
  return merged;
}

function installSavedSync(getLocal, applyRemote) {
  const telegram = window.Telegram?.WebApp;
  const account = telegram?.initDataUnsafe?.user?.id;
  if (!telegram?.initData || !Number.isSafeInteger(account)) return { start() {}, change() {} };
  const auth = "tma " + telegram.initData;
  const outboxKey = "mesto-nsk:saved-outbox:v1:" + account;
  const storageAccount = "mesto-nsk:saved-account:v1";
  const pending = new Map();
  let flushing = false;
  let loaded = false;

  try {
    for (const [target, value] of JSON.parse(localStorage.getItem(outboxKey) || "[]")) {
      if (typeof target === "string" && typeof value?.saved === "boolean") pending.set(target, value);
    }
  } catch {
    // Fall back to the current session when browser storage is unavailable.
  }

  function persist() {
    try { localStorage.setItem(outboxKey, JSON.stringify([...pending])); } catch {}
  }

  async function flush() {
    if (!loaded || flushing) return;
    flushing = true;
    let complete = false;
    try {
      for (const [target, value] of [...pending]) {
        const response = await fetchAppApi("/api/favorites", {
          method: "PUT", headers: { authorization: auth, "content-type": "application/json" },
          body: JSON.stringify({ target, ...value })
        });
        if (!response.ok) return;
        if (pending.get(target) === value) pending.delete(target);
      }
      complete = true;
    } catch {
      // Pending changes can be retried when the client comes online.
    } finally {
      flushing = false;
      persist();
      if (complete && pending.size) flush();
    }
  }

  async function start() {
    try {
      const result = await fetchAppApi("/api/favorites", { headers: { authorization: auth } });
      if (!result.ok) return;
      const data = await result.json();
      if (!Array.isArray(data.marks)) return;
      const remote = new Map(data.marks.map(({target, saved}) => [target, Boolean(saved)]));
      let mayImport = true;
      try {
        const previousAccount = localStorage.getItem(storageAccount);
        mayImport = previousAccount === null || previousAccount === String(account);
        localStorage.setItem(storageAccount, String(account));
      } catch {}
      if (mayImport) {
        for (const key of getLocal()) {
          if (!remote.has(key) && !pending.has(key)) pending.set(key, { saved: true, initial: true });
        }
      }
      for (const [target, value] of pending) {
        if (!value.initial || !remote.has(target)) remote.set(target, value.saved);
      }
      applyRemote(new Set([...remote].filter(([, on]) => on).map(([key]) => key)));
      loaded = true;
      persist();
      flush();
    } catch {
      // The local list remains usable.
    }
  }

  window.addEventListener("online", () => loaded ? flush() : start());
  return {
    start,
    change(target, saved) {
      pending.set(target, { saved });
      persist();
      flush();
    }
  };
}

// Walking minutes from FOSSGIS OSRM, based on OpenStreetMap contributors’ data.
// The matrix is precomputed for venue pairs within walking distance in Novosibirsk.
const walkingRoutes = {
  "novat": {"kardamon":14,"friends-bar":15,"puppenhaus":11,"sibir-sibir":21,"taqueria-del-centro":13,"krysha-bar":16,"kuragadivan-aura":17,"the-bull-aura":17,"skuratov-lenina":23,"baranjar":11,"beerman-grill":28,"morricone":10,"beerman":12},
  "globus": {"kardamon":14,"friends-bar":9,"puppenhaus":9,"sibir-sibir":25,"taqueria-del-centro":18,"krysha-bar":18,"kuragadivan-aura":17,"the-bull-aura":17,"baranjar":16,"morricone":15,"beerman":4},
  "red-torch": {"kardamon":12,"friends-bar":21,"puppenhaus":16,"sibir-sibir":6,"taqueria-del-centro":6,"skuratov-lenina":8,"baranjar":9,"beerman-grill":19,"morricone":9,"beerman":23},
  "muzkom": {"kardamon":22,"friends-bar":23,"puppenhaus":19,"sibir-sibir":27,"taqueria-del-centro":19,"krysha-bar":15,"kuragadivan-aura":20,"the-bull-aura":20,"skuratov-lenina":30,"baranjar":16,"beerman-grill":31,"morricone":16,"testu-mesto":29,"beerman":17},
  "old-house": {"beerman-river":12,"beerman-roof":12},
  "afanasev": {"kardamon":5,"friends-bar":10,"puppenhaus":5,"sibir-sibir":16,"taqueria-del-centro":9,"krysha-bar":22,"kuragadivan-aura":21,"the-bull-aura":21,"skuratov-lenina":18,"baranjar":7,"beerman-grill":27,"morricone":7,"beerman":13},
  "puppet-theatre": {"kardamon":11,"friends-bar":20,"puppenhaus":14,"sibir-sibir":6,"taqueria-del-centro":5,"krysha-bar":27,"skuratov-lenina":8,"baranjar":8,"beerman-grill":19,"morricone":8,"beerman":22},
  "actor-house": {"kardamon":11,"friends-bar":10,"puppenhaus":6,"sibir-sibir":21,"taqueria-del-centro":14,"krysha-bar":16,"kuragadivan-aura":15,"the-bull-aura":15,"skuratov-lenina":24,"baranjar":12,"morricone":11,"beerman":7},
  "drama-theatre": {"kardamon":32,"puppenhaus":29,"taqueria-del-centro":29,"krysha-bar":22,"kuragadivan-aura":27,"the-bull-aura":27,"baranjar":26,"morricone":26,"testu-mesto":23,"beerman":27},
  "moy-theatre": {"kardamon":12,"friends-bar":18,"puppenhaus":14,"sibir-sibir":13,"taqueria-del-centro":8,"krysha-bar":20,"kuragadivan-aura":26,"the-bull-aura":26,"skuratov-lenina":16,"baranjar":5,"beerman-grill":17,"morricone":5,"beerman":20},
  "piligrims": {"kardamon":9,"friends-bar":13,"puppenhaus":13,"sibir-sibir":14,"taqueria-del-centro":14,"skuratov-lenina":17,"baranjar":17,"beerman-grill":28,"morricone":17,"beerman":20},
  "left-bank-theatre": {"druzya-studencheskaya":29},
  "muza-theatre": {"kardamon":18,"friends-bar":26,"puppenhaus":21,"sibir-sibir":10,"taqueria-del-centro":12,"skuratov-lenina":11,"baranjar":12,"beerman-grill":9,"morricone":13},
  "estrada-theatre": {"sibir-sibir":24,"taqueria-del-centro":28,"skuratov-lenina":25,"baranjar":26,"beerman-grill":14,"morricone":27},
  "katz-hall": {"kardamon":16,"friends-bar":6,"puppenhaus":12,"sibir-sibir":29,"taqueria-del-centro":22,"krysha-bar":25,"kuragadivan-aura":24,"the-bull-aura":24,"skuratov-lenina":31,"baranjar":19,"morricone":19,"beerman":11},
  "phil-chamber": {"kardamon":10,"friends-bar":10,"puppenhaus":6,"sibir-sibir":20,"taqueria-del-centro":12,"krysha-bar":18,"kuragadivan-aura":18,"the-bull-aura":18,"skuratov-lenina":22,"baranjar":9,"beerman-grill":28,"morricone":9,"beerman":11},
  "jazz-house": {"kardamon":12,"friends-bar":18,"puppenhaus":13,"sibir-sibir":12,"taqueria-del-centro":6,"krysha-bar":21,"kuragadivan-aura":26,"the-bull-aura":26,"skuratov-lenina":15,"baranjar":4,"beerman-grill":17,"morricone":5,"beerman":20},
  "scientists-house": {"teahupoo-coffee":13,"sparks-home":12},
  "brodyachaya-sobaka": {"kardamon":18,"friends-bar":16,"puppenhaus":13,"sibir-sibir":24,"taqueria-del-centro":16,"krysha-bar":9,"kuragadivan-aura":11,"the-bull-aura":11,"baranjar":14,"morricone":13,"beerman":9},
  "typography": {"kardamon":11,"friends-bar":1,"puppenhaus":7,"sibir-sibir":24,"taqueria-del-centro":17,"krysha-bar":26,"kuragadivan-aura":24,"the-bull-aura":24,"skuratov-lenina":27,"baranjar":15,"morricone":14,"beerman":10},
  "sibir-arena": {"skuratov-geodezicheskaya":28,"yohoho-studencheskaya":28,"druzya-studencheskaya":26,"beerman-river":50,"beerman-roof":50},
  "dkzh": {"sibir-sibir":19,"taqueria-del-centro":25,"skuratov-lenina":20,"baranjar":26,"beerman-grill":9,"morricone":27},
  "europa": {"kardamon":7,"friends-bar":7,"puppenhaus":5,"sibir-sibir":20,"taqueria-del-centro":13,"krysha-bar":26,"kuragadivan-aura":24,"the-bull-aura":24,"skuratov-lenina":23,"baranjar":12,"morricone":11,"beerman":12},
  "standup-room": {"kardamon":10,"friends-bar":16,"puppenhaus":11,"sibir-sibir":11,"taqueria-del-centro":3,"krysha-bar":22,"kuragadivan-aura":26,"the-bull-aura":26,"skuratov-lenina":13,"baranjar":3,"beerman-grill":20,"morricone":3,"beerman":18},
  "pobeda": {"kardamon":9,"friends-bar":16,"puppenhaus":11,"sibir-sibir":10,"taqueria-del-centro":2,"krysha-bar":22,"kuragadivan-aura":25,"the-bull-aura":25,"skuratov-lenina":13,"baranjar":3,"beerman-grill":21,"morricone":3,"beerman":18},
  "cc19": {"kardamon":11,"friends-bar":3,"puppenhaus":8,"sibir-sibir":24,"taqueria-del-centro":17,"krysha-bar":28,"kuragadivan-aura":25,"the-bull-aura":25,"skuratov-lenina":27,"baranjar":15,"morricone":15,"beerman":13},
  "art-museum": {"kardamon":12,"friends-bar":3,"puppenhaus":8,"sibir-sibir":25,"taqueria-del-centro":18,"krysha-bar":28,"kuragadivan-aura":25,"the-bull-aura":25,"skuratov-lenina":28,"baranjar":16,"morricone":15,"beerman":13},
  "local-museum": {"kardamon":9,"friends-bar":10,"puppenhaus":6,"sibir-sibir":16,"taqueria-del-centro":8,"krysha-bar":18,"kuragadivan-aura":20,"the-bull-aura":20,"skuratov-lenina":19,"baranjar":6,"beerman-grill":25,"morricone":5,"beerman":12},
  "nature-museum": {"kardamon":18,"friends-bar":25,"puppenhaus":20,"sibir-sibir":12,"taqueria-del-centro":11,"skuratov-lenina":15,"baranjar":11,"beerman-grill":14,"morricone":12,"beerman":27},
  "central-park": {"kardamon":20,"friends-bar":20,"puppenhaus":16,"sibir-sibir":25,"taqueria-del-centro":16,"krysha-bar":15,"kuragadivan-aura":21,"the-bull-aura":21,"skuratov-lenina":27,"baranjar":13,"beerman-grill":29,"morricone":13,"beerman":17},
  "mihailovskaya": {"beerman-river":10,"beerman-roof":10},
  "birch-grove": {"testu-mesto":17},
  "gastro-court": {"taqueria-del-centro":28,"krysha-bar":25,"baranjar":25,"beerman-grill":29,"morricone":25,"testu-mesto":22},
  "pardon": {"kardamon":8,"friends-bar":5,"puppenhaus":8,"sibir-sibir":21,"taqueria-del-centro":14,"krysha-bar":28,"kuragadivan-aura":26,"the-bull-aura":26,"skuratov-lenina":24,"baranjar":13,"morricone":13,"beerman":13},
  "jean": {"kardamon":8,"friends-bar":16,"puppenhaus":11,"sibir-sibir":9,"taqueria-del-centro":2,"krysha-bar":24,"kuragadivan-aura":27,"the-bull-aura":27,"skuratov-lenina":11,"baranjar":5,"beerman-grill":20,"morricone":5,"beerman":18},
  "rooks": {"kardamon":11,"friends-bar":3,"puppenhaus":7,"sibir-sibir":24,"taqueria-del-centro":17,"krysha-bar":25,"kuragadivan-aura":22,"the-bull-aura":22,"skuratov-lenina":27,"baranjar":15,"morricone":14,"beerman":9},
  "bar-ist": {"kardamon":18,"friends-bar":25,"puppenhaus":20,"sibir-sibir":12,"taqueria-del-centro":11,"krysha-bar":27,"skuratov-lenina":15,"baranjar":11,"beerman-grill":16,"morricone":12,"beerman":27},
  "beerman": {"kardamon":15,"friends-bar":10,"puppenhaus":10,"sibir-sibir":26,"taqueria-del-centro":19,"krysha-bar":16,"kuragadivan-aura":15,"the-bull-aura":15,"baranjar":16,"morricone":16,"beerman":1},
  "druzhba": {"friends-bar":20,"puppenhaus":24,"beerman-river":23,"beerman-roof":23,"beerman":29},
  "kommunalka": {"friends-bar":34,"puppenhaus":40,"beerman-river":25,"beerman-roof":25,"beerman":38},
  "kondratyuk": {"kardamon":14,"friends-bar":19,"puppenhaus":15,"sibir-sibir":17,"taqueria-del-centro":9,"krysha-bar":22,"kuragadivan-aura":27,"the-bull-aura":27,"skuratov-lenina":20,"baranjar":6,"beerman-grill":21,"morricone":6,"beerman":21},
  "gmsib": {"krysha-bar":32,"kuragadivan-aura":36,"the-bull-aura":36,"beerman":27},
  "friends-above": {"kardamon":10,"friends-bar":1,"puppenhaus":6,"sibir-sibir":24,"taqueria-del-centro":16,"krysha-bar":25,"kuragadivan-aura":23,"the-bull-aura":23,"skuratov-lenina":26,"baranjar":14,"morricone":14,"beerman":10},
  "dom-kultury-bar": {"kardamon":11,"friends-bar":3,"puppenhaus":7,"sibir-sibir":25,"taqueria-del-centro":17,"krysha-bar":25,"kuragadivan-aura":22,"the-bull-aura":22,"skuratov-lenina":27,"baranjar":15,"morricone":15,"beerman":9},
  "harats-sovetskaya": {"kardamon":9,"friends-bar":15,"puppenhaus":11,"sibir-sibir":13,"taqueria-del-centro":5,"krysha-bar":19,"kuragadivan-aura":24,"the-bull-aura":24,"skuratov-lenina":15,"baranjar":1,"beerman-grill":20,"morricone":2,"beerman":17},
  "spot-akadem": {"teahupoo-coffee":1,"sparks-home":3},
  "hleb-nino": {"teahupoo-coffee":12,"sparks-home":11},
  "skuratov-morskoy": {"teahupoo-coffee":11,"sparks-home":11},
  "akademia-tereshkovoy": {"teahupoo-coffee":20,"sparks-home":18},
  "city-happiness": {"sibir-sibir":20,"skuratov-lenina":21,"beerman-grill":11},
  "pervomaysky": {"kardamon":7,"friends-bar":10,"puppenhaus":5,"sibir-sibir":15,"taqueria-del-centro":8,"krysha-bar":20,"kuragadivan-aura":20,"the-bull-aura":20,"skuratov-lenina":18,"baranjar":5,"beerman-grill":25,"morricone":5,"beerman":11},
  "mahogany-circus": {"sibir-sibir":25,"taqueria-del-centro":23,"skuratov-lenina":27,"baranjar":21,"beerman-grill":17,"morricone":21},
  "lokomotiv-arena": {"krysha-bar":19,"kuragadivan-aura":24,"the-bull-aura":24,"testu-mesto":30,"beerman":29},
  "dom-rm": {"testu-mesto":18},
  "fasol-club": {"skuratov-geodezicheskaya":17,"yohoho-studencheskaya":17,"druzya-studencheskaya":14},
  "club-otdykh": {"krysha-bar":28,"baranjar":30,"morricone":30,"testu-mesto":17},
  "art-liga-hall": {"kardamon":25,"puppenhaus":27,"sibir-sibir":13,"taqueria-del-centro":18,"skuratov-lenina":14,"baranjar":18,"beerman-grill":3,"morricone":19},
  "red-mill": {"beerman-grill":32},
  "sibiro-nsmsh": {"kardamon":20,"friends-bar":28,"puppenhaus":23,"sibir-sibir":6,"taqueria-del-centro":13,"skuratov-lenina":7,"baranjar":14,"beerman-grill":14,"morricone":15,"beerman":29},
  "transfiguration-organ": {"kardamon":15,"friends-bar":14,"puppenhaus":11,"sibir-sibir":26,"taqueria-del-centro":18,"krysha-bar":16,"kuragadivan-aura":15,"the-bull-aura":15,"skuratov-lenina":28,"baranjar":16,"morricone":16,"beerman":9},
  "dk-october": {"kardamon":12,"friends-bar":21,"puppenhaus":15,"sibir-sibir":5,"taqueria-del-centro":6,"skuratov-lenina":8,"baranjar":9,"beerman-grill":19,"morricone":9,"beerman":23},
  "metro-52.295": {"testu-mesto":29},
  "metro-52.296": {"puppenhaus":26,"sibir-sibir":26,"taqueria-del-centro":23,"krysha-bar":28,"skuratov-lenina":29,"baranjar":20,"beerman-grill":24,"morricone":21,"testu-mesto":26},
  "metro-52.297": {"kardamon":12,"friends-bar":12,"puppenhaus":8,"sibir-sibir":18,"taqueria-del-centro":9,"krysha-bar":16,"kuragadivan-aura":20,"the-bull-aura":20,"skuratov-lenina":20,"baranjar":7,"beerman-grill":24,"morricone":6,"beerman":13},
  "metro-52.298": {"friends-bar":19,"puppenhaus":22,"krysha-bar":26,"kuragadivan-aura":29,"the-bull-aura":29,"beerman":17},
  "metro-52.299": {"beerman-river":13,"beerman-roof":13},
  "metro-52.300": {"skuratov-geodezicheskaya":6,"yohoho-studencheskaya":6,"druzya-studencheskaya":3},
  "metro-52.967": {"skuratov-geodezicheskaya":23,"yohoho-studencheskaya":24,"druzya-studencheskaya":22,"beerman-river":43,"beerman-roof":43},
  "metro-52.301": {"skuratov-geodezicheskaya":18,"yohoho-studencheskaya":18,"druzya-studencheskaya":17},
  "metro-53.302": {"kardamon":27,"sibir-sibir":13,"taqueria-del-centro":20,"skuratov-lenina":13,"baranjar":21,"beerman-grill":4,"morricone":22},
  "metro-53.303": {"sibir-sibir":29,"taqueria-del-centro":26,"baranjar":23,"beerman-grill":25,"morricone":23,"testu-mesto":22},
  "metro-53.304": {"krysha-bar":27,"testu-mesto":9},
  "metro-53.305": {"testu-mesto":18},
  "akadem-ilicha": {"teahupoo-coffee":1,"sparks-home":3}
};

// The weekday digits start with Sunday. Closing times at or before opening are on the next day.
const afterHours = {
  kardamon: ["https://www.kardamon.ru/", ["0123456", "10:00", "23:00"]],
  morricone: ["https://morricone.pizza/about/", ["0123456", "10:00", "00:00"]],
  baranjar: ["https://baranjar.ru/about/", ["0123456", "12:00", "00:00"]],
  "sibir-sibir": ["https://denisivanov.com/restaurants/", ["01234", "11:00", "00:00"], ["56", "11:00", "02:00"]],
  beerman: ["https://denisivanov.com/restaurants/", ["01234", "08:00", "00:00"], ["56", "08:00", "02:30"]],
  "beerman-grill": ["https://denisivanov.com/restaurants/", ["0123456", "00:00", "00:00"]],
  "beerman-river": ["https://denisivanov.com/restaurants/", ["01234", "09:00", "00:00"], ["56", "09:00", "02:30"]],
  "beerman-roof": ["https://denisivanov.com/restaurants/", ["01234", "12:00", "00:00"], ["56", "12:00", "02:30"]],
  puppenhaus: ["https://tomesto.ru/novosibirsk/places/puppen-haus", ["0123456", "12:00", "00:00"]],
  "krysha-bar": ["https://krysha.bar/nsk", ["01234", "18:00", "03:00"], ["56", "18:00", "06:00"]],
  "kuragadivan-aura": ["https://kuragadivan.ru/about/", ["0123456", "10:00", "22:00"]],
  "the-bull-aura": ["https://nvsk-voen.thebull.ru/", ["0123456", "10:00", "22:00"]],
  "testu-mesto": ["https://www.menunsk.ru/places/about/testu-mesto-italyanskaya-trattoriya.html", ["0123456", "08:00", "23:00"]],
  "skuratov-geodezicheskaya": ["https://skuratovcoffee.ru/nsk", ["0123456", "06:55", "23:05"]],
  "skuratov-lenina": ["https://skuratovcoffee.ru/nsk", ["0123456", "06:55", "23:05"]],
  "yohoho-studencheskaya": ["https://yohbar.ru/hello", ["01234", "16:00", "00:00"], ["5", "16:00", "02:00"], ["6", "14:00", "02:00"]],
  "druzya-studencheskaya": ["https://vk.com/bardruzya54", ["01234", "16:00", "03:00"], ["56", "16:00", "05:00"]],
  "friends-bar": ["https://friendsorchestra.ru/friendsbar", ["1234", "17:00", "01:00"], ["5", "17:00", "02:00"], ["6", "12:00", "02:00"], ["0", "12:00", "01:00"]],
  "taqueria-del-centro": ["https://friendsorchestra.ru/taqueria_del_centro", ["01234", "12:00", "00:00"], ["56", "12:00", "02:00"]],
  "sparks-home": ["https://friendsorchestra.ru/sparks_home_kitchen", ["0123456", "12:00", "00:00"]],
  "teahupoo-coffee": ["https://friendsorchestra.ru/teahupoo_coffee", ["12345", "08:00", "22:00"], ["06", "09:00", "22:00"]]
};

const afterClock = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Novosibirsk", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

function afterEventCategory(item) {
  return isTheatreEvent(item) || item.category === "sports";
}

function afterEventOrigin(item) {
  const normalize = (value) => String(value || "").toLowerCase().replaceAll("ё", "е")
    .replace(/^(?:ул\.?|улица)\s+/, "").replace(/[^\p{L}\p{N}\/]+/gu, "");
  const address = normalize(item.address);
  const name = normalize(item.venue);
  const theatre = theatrePlace(item.venue, item.theatreId);
  const sportsVenue = item.sourceId === "volley-loko" ? "lokomotiv-arena" : null;
  return CITY_VENUES.find((place) => place.coords && normalize(place.address) === address) ||
    (theatre?.coords ? theatre : CITY_VENUES.find((place) =>
      place.coords && (place.id === sportsVenue || normalize(place.title) === name)));
}

function afterEventTime(item, start = item.start) {
  if (!Number.isFinite(start?.getTime())) return null;
  const end = item.end?.getTime();
  if (end > start.getTime() && end - start.getTime() <= 6 * 3_600_000) {
    return { time: item.end, estimated: false };
  }
  const duration = item.sport === "hockey" || /хоккей|сибирь.арена/i.test([item.venue, item.description].join(" ")) ? 150 : 120;
  return { time: new Date(start.getTime() + duration * 60_000), estimated: true };
}

function afterPlaceClosing(schedule, arrival, leave) {
  if (schedule.some(([days, from, until]) => days.length === 7 && from === until)) return "";
  const civil = new Date(arrival + planNskOffsetMs);
  const midnight = Date.UTC(civil.getUTCFullYear(), civil.getUTCMonth(), civil.getUTCDate()) - planNskOffsetMs;
  const minutes = (clock) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3, 5));
  for (const shift of [-1, 0]) {
    const weekday = (civil.getUTCDay() + shift + 7) % 7;
    for (const [days, from, until] of schedule) {
      if (!days.includes(String(weekday))) continue;
      const open = midnight + shift * planDayMs + minutes(from) * 60_000;
      const close = midnight + shift * planDayMs + minutes(until) * 60_000 + (until <= from ? planDayMs : 0);
      if (open <= arrival && close >= leave) return from === until ? "" : afterClock.format(close);
    }
  }
  return null;
}

function afterEventOptions(origin, food, departure, { family = false, limit = 3 } = {}) {
  if (!origin || !Number.isFinite(departure?.getTime())) return [];
  const [lat, lng] = origin.coords;
  const distanceTo = ([north, east]) =>
    Math.round(111_195 * Math.hypot(north - lat, (east - lng) * Math.cos(lat * Math.PI / 180)));
  return food.flatMap((place) => {
    const hours = afterHours[place.id];
    if (!hours || !place.coords || (family && place.category === "bars")) return [];
    if (origin.id === "sibir-arena" && place.coords[1] > 82.918) return [];
    const distance = distanceTo(place.coords);
    if (distance > 1_650) return [];
    const walkingMinutes = walkingRoutes[origin.id]?.[place.id];
    if (walkingMinutes > 35) return [];
    const walkingAllowance = walkingMinutes ?? Math.max(5, Math.ceil(distance / 55));
    const arrival = departure.getTime() + walkingAllowance * 60_000;
    const close = afterPlaceClosing(hours.slice(1), arrival, arrival + 30 * 60_000);
    return close === null ? [] : [{ place, distance, walkingMinutes, close, hoursSource: hours[0] }];
  }).sort((a, b) => afterWalkingOrder(a) - afterWalkingOrder(b)).slice(0, limit);
}

function afterWalkingLink(origin, destination) {
  return "https://2gis.ru/novosibirsk/routeSearch/rsType/pedestrian/from/" +
    [...origin.coords].reverse().join(",") + "/to/" + [...destination.coords].reverse().join(",");
}

function afterWalkingOrder({ walkingMinutes, distance }) {
  return walkingMinutes ?? distance / 55;
}

function afterWalkingLabel({ walkingMinutes, distance }) {
  if (Number.isFinite(walkingMinutes)) return "≈ " + walkingMinutes + " мин пешком";
  const length = distance < 1_000 ? Math.max(10, Math.round(distance / 10) * 10) + " м" :
    (distance / 1_000).toLocaleString("ru-RU", { maximumFractionDigits: 1 }) + " км";
  return length + " по прямой";
}

function afterRouteAttribution() {
  const note = document.createElement("small");
  note.className = "route-attribution";
  for (const [label, href] of [
    ["© OpenStreetMap", "https://www.openstreetmap.org/copyright"],
    ["Уточнить карту", "https://www.openstreetmap.org/fixthemap"]
  ]) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    note.append(link);
  }
  return note;
}

const planDayMs = 86_400_000;
const planNskOffsetMs = 7 * 3_600_000;
const planDateLabel = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Novosibirsk", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function planDateKey(date) {
  return new Date(date.getTime() + planNskOffsetMs).toISOString().slice(0, 10);
}

function planBounds(day, now) {
  const civil = new Date(now.getTime() + planNskOffsetMs);
  const start = Date.parse(civil.toISOString().slice(0, 10) + "T00:00:00+07:00");
  if (/^\d{4}-\d{2}-\d{2}$/.test(day)) {
    const exact = Date.parse(day + "T00:00:00+07:00");
    return [Math.max(exact, now.getTime()), exact + planDayMs];
  }
  if (day === "tomorrow") return [start + planDayMs, start + 2 * planDayMs];
  if (day !== "weekend") return [now.getTime(), start + planDayMs];
  const weekday = civil.getUTCDay();
  if (weekday === 0) return [now.getTime(), start + planDayMs];
  const saturday = start + (6 - weekday) * planDayMs;
  return [Math.max(now.getTime(), saturday), saturday + 2 * planDayMs];
}

function matchingPlanEvents(events, day, kind, now, preferred) {
  const [from, until] = planBounds(day, now);
  return events.flatMap((event) => {
    if (event.availability === "sold_out") return [];
    if (kind === "family" && event.category !== "family") return [];
    const eligible = (date) => date.getTime() >= from && date.getTime() < until &&
      (kind !== "evening" || new Date(date.getTime() + planNskOffsetMs).getUTCHours() >= 17);
    const exact = preferred && event.starts.find((date) =>
      date >= now && "event:" + event.id + ":" + date.getTime() === preferred
    );
    const time = exact || event.starts.find(eligible);
    if (!time) return [];
    return [{ key: "event:" + event.id + ":" + time.getTime(), event, time }];
  }).sort((first, second) => first.time - second.time);
}

function eventFood(event, food, kind) {
  const name = event.venue || "";
  const nearby = /Красный факел/i.test(name) ? ["sibir-sibir"]
    : /НОВАТ/i.test(name) ? ["friends-bar"]
    : /Дом джаза/i.test(name) ? ["taqueria-del-centro"]
    : /ЦК19|StandUp Room|музыкальный театр/i.test(name) ? ["kardamon"]
    : [];
  return food.find((place) => nearby.includes(place.id) && (kind !== "family" || place.category !== "bars"));
}

function planOptions(data, day, kind, now, preferred, afterChoice) {
  if (kind === "rest" || kind === "food") {
    const options = kind === "rest" ? data.wellness || [] : (data.restaurants || data.food).filter((item) => item.category === "dining" && !["Кафе", "Котокафе"].includes(item.venueType));
    return options.map((place) => ({
      key: kind + ":" + place.id,
      stops: [{ label: kind === "rest" ? "Спа и отдых" : "Столик в городе", place, official: "Сайт места ↗" }]
    }));
  }
  if (kind === "walk") {
    return data.walks.map((walk) => {
      const coffee = walk.foodIds.flatMap((id) => data.food.find((place) => place.id === id) || []).at(0);
      const stops = [];
      if (coffee) stops.push({ label: "Начать с кофе", place: coffee, official: "Сайт места ↗" });
      stops.push({ label: "Прогулка", place: walk, official: "О месте ↗" });
      return { key: "walk:" + walk.id, stops };
    });
  }
  return matchingPlanEvents(data.events, day, kind, now, preferred).map(({key, event, time}) => {
    const stops = [{label: planDateLabel.format(time), place: event, official: "Афиша организатора ↗", eventTime: time}];
    const choice = afterChoice?.key === key ? afterChoice : null;
    if (!afterEventCategory(event) && !choice) {
      const place = eventFood(event, data.food, kind);
      if (place) stops.push({ label: "Ещё по пути", place, official: "Сайт места ↗" });
      return { key, stops };
    }
    const origin = afterEventOrigin(event);
    const { time: end } = afterEventTime(event, time);
    const departure = new Date(end.getTime() + (choice?.delay ?? 0) * 60_000);
    const options = afterEventOptions(origin, data.food, departure, { family: kind === "family", limit: Infinity });
    const selected = options.find(({ place }) => place.id === choice?.placeId) || options[0];
    if (selected) {
      stops.push({ label: "После события", place: selected.place, walking: selected, directions: afterWalkingLink(origin, selected.place) });
    }
    return { key, stops, afterPlace: selected?.place.id, afterDelay: choice?.delay ?? 0, afterOptions: options };
  });
}

function installPlanner(getData, showDetails) {
  const day = document.getElementById("plan-day");
  const kind = document.getElementById("plan-kind");
  const dayControl = document.querySelector(".plan-day-control");
  const dayGroup = document.querySelector(".plan-days");
  const dayButtons = [...dayGroup.querySelectorAll("[data-plan-day]")];
  function updateDayButtons() {
    dayGroup.hidden = false;
    dayControl.hidden = dayButtons.some((button) => button.dataset.planDay === day.value);
    for (const button of dayButtons) button.setAttribute("aria-pressed", String(button.dataset.planDay === day.value));
  }
  const output = document.getElementById("plan-result");
  const next = document.getElementById("plan-next");
  const share = document.getElementById("plan-share");
  const status = document.getElementById("plan-status");
  const copyBox = document.getElementById("plan-copy");
  const copyField = document.getElementById("plan-copy-text");
  const link = new URL(window.location.href);
  const date = link.searchParams.get("planDay");
  const style = link.searchParams.get("planKind");
  const requested = link.searchParams.get("pick");
  const afterPlace = link.searchParams.get("afterPlace");
  const afterDelay = Number(link.searchParams.get("afterDelay"));
  let afterChoice = afterPlace ? { key: requested, placeId: afterPlace, delay: [0, 30, 60, 90].includes(afterDelay) ? afterDelay : 0 } : null;
  if (["today", "tomorrow", "weekend"].includes(date)) day.value = date;
  else if (/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
    const dayStart = new Date(date + "T00:00:00+07:00");
    if (Number.isFinite(dayStart.getTime()) && planDateKey(dayStart) === date) {
      const label = new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Novosibirsk", day: "numeric", month: "long" });
      day.add(new Option(label.format(dayStart), date, false, true));
    }
  }
  else if (link.searchParams.get("day") === "tomorrow") day.value = "tomorrow";
  if (["all", "evening", "family", "walk", "food", "rest"].includes(style)) kind.value = style;
  let preferred = requested?.length <= 200 ? requested : null;
  let selectedKey = preferred;
  let selectedPlan = null;

  function node(tag, name, text) {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (text) element.textContent = text;
    return element;
  }

  function external(label, href, style = "listing-link") {
    const element = node("a", style, label);
    element.href = href;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    return element;
  }

  function stop(item) {
    const card = node("article", "plan-stop");
    const { place } = item;
    const photo = venuePhoto(place, "plan-photo", { decorative: true });
    if (photo) card.append(photo);
    card.append(node("span", "plan-step", item.label), node("h3", "", place.title));
    const details = [place.venue && place.venue !== place.title ? place.venue : "", place.address].filter(Boolean);
    if (details.length) card.append(node("p", "listing-meta", details.join(" · ")));
    if (place.description) card.append(node("p", "listing-description", place.description));
    if (place.scheduleLabel) card.append(node("p", "listing-schedule", place.scheduleLabel));
    const actions = node("div", "listing-actions");
    if (place.link && showDetails) {
      const detail = node("a", "listing-link listing-detail-link", "Открыть карточку");
      detail.href = listingDetailUrl(place.id);
      detail.addEventListener("click", (event) => {
        if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showDetails(place, detail);
      });
      actions.append(detail);
    } else {
      actions.append(external(item.official, place.link || place.url));
    }
    const map = cityMapLink(place);
    if (item.directions) {
      const { close } = item.walking;
      const check = place.guestCheck ?? place.averageCheck;
      const notes = [afterWalkingLabel(item.walking), close ? "до " + close : "круглосуточно"];
      if (Number.isFinite(check)) notes.push("чек ≈ " + eveningMoney(check));
      card.append(node("p", "evening-distance", notes.join(" · ")));
      const route = external("Пешком в 2ГИС", item.directions, "listing-link map-link");
      route.addEventListener("click", () => eveningMetric("route"));
      actions.append(route);
      if (selectedPlan.afterOptions.length > 1) {
        const swap = node("button", "listing-link plan-swap", "Другое место после");
        swap.type = "button";
        swap.addEventListener("click", changeAfterPlace);
        actions.append(swap);
      }
    } else if (map) actions.append(external("На карте", map, "listing-link map-link"));
    card.append(actions);
    if (Number.isFinite(item.walking?.walkingMinutes)) card.append(afterRouteAttribution());
    return card;
  }

  function clearShare() {
    status.textContent = "";
    copyBox.hidden = true;
    copyField.value = "";
  }

  function renderPlanner() {
    updateDayButtons();
    const data = getData();
    const options = planOptions(data, day.value, kind.value, new Date(), preferred, afterChoice);
    const original = options.find((item) => item.key === selectedKey);
    selectedPlan = original ?? options[0] ?? null;
    if (original || !preferred || data.loaded) selectedKey = selectedPlan?.key ?? null;
    if (preferred && data.loaded && preferred !== selectedPlan?.key) {
      status.textContent = "Исходный вариант сейчас недоступен. Можно выбрать новый.";
      preferred = null;
    }
    if (selectedPlan) {
      output.replaceChildren(...selectedPlan.stops.map(stop));
    } else {
      const message = data.loaded ? "Подходящих событий пока нет. Попробуй другой день или выбери прогулку." : "Загружаем расписание.";
      const notice = node("div", "plan-notice", message);
      if (data.loaded) {
        const all = node("a", "listing-link", "Открыть всю афишу");
        all.href = "#afisha";
        const paragraph = node("p");
        paragraph.append(all);
        notice.append(paragraph);
      }
      output.replaceChildren(notice);
    }
    next.disabled = options.length < 2;
    share.disabled = !selectedPlan;
  }

  function changeAfterPlace() {
    const { key, afterPlace, afterDelay, afterOptions } = selectedPlan;
    const index = afterOptions.findIndex(({ place }) => place.id === afterPlace);
    const { place } = afterOptions[(index + 1) % afterOptions.length];
    afterChoice = { key, placeId: place.id, delay: afterDelay };
    clearShare();
    renderPlanner();
    output.querySelector(".plan-swap")?.focus({ preventScroll: true });
    status.textContent = "После события · " + place.title;
  }

  function changed() {
    preferred = null;
    selectedKey = null;
    afterChoice = null;
    clearShare();
    renderPlanner();
  }
  day.addEventListener("change", changed);
  for (const button of dayButtons) button.addEventListener("click", () => {
    if (day.value === button.dataset.planDay) return;
    day.value = button.dataset.planDay;
    changed();
  });
  kind.addEventListener("change", changed);
  next.addEventListener("click", () => {
    const options = planOptions(getData(), day.value, kind.value, new Date(), preferred, afterChoice);
    if (options.length < 2) return;
    const at = options.findIndex((item) => item.key === selectedPlan?.key);
    selectedKey = options[(at + 1) % options.length].key;
    preferred = null;
    clearShare();
    renderPlanner();
  });

  share.addEventListener("click", async () => {
    if (!selectedPlan) return;
    clearShare();
    const url = new URL(publicAppOrigin());
    url.searchParams.set("planDay", day.value);
    url.searchParams.set("planKind", kind.value);
    url.searchParams.set("pick", selectedPlan.key);
    if (selectedPlan.afterPlace) {
      url.searchParams.set("afterPlace", selectedPlan.afterPlace);
      url.searchParams.set("afterDelay", String(selectedPlan.afterDelay));
      eveningMetric("share");
    }
    url.hash = "plan";
    const text = "План в Новосибирске\n" + selectedPlan.stops.map((item) =>
      [item.label + " — " + item.place.title, item.place.address].filter(Boolean).join(", ")
    ).join("\n");
    try {
      const telegram = window.Telegram?.WebApp;
      if (telegram?.initData && telegram.openTelegramLink) {
        telegram.openTelegramLink(telegramShareUrl(url.href, text));
        return;
      }
      if (navigator.share) {
        await navigator.share({title: "Место на сегодня", text, url: url.href});
        return;
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
    const ready = text + "\n" + url.href;
    try {
      await navigator.clipboard.writeText(ready);
      status.textContent = "План и ссылка скопированы.";
    } catch {
      copyField.value = ready;
      copyBox.hidden = false;
      copyField.focus();
      copyField.select();
      status.textContent = "Скопируй текст плана.";
    }
  });

  return renderPlanner;
}

const eveningId = /^[a-z0-9%_-]{1,200}$/i;
const eveningUuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const eveningPriceFormat = new Intl.NumberFormat("ru-RU");
const eveningMoney = (value) => eveningPriceFormat.format(value) + " ₽";
const eveningDayLabel = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Novosibirsk", weekday: "long", day: "numeric", month: "long"
});

function eveningPair(event, start, origin, departure, recommendation) {
  const { place, distance, walkingMinutes, close } = recommendation;
  const ticket = Number.isFinite(event.price) && event.price >= 0 ? event.price : null;
  const check = place.guestCheck ?? place.averageCheck ?? null;
  return {
    key: [event.id, start.getTime(), place.id].join(":"),
    eventId: event.id, occurrence: eveningOccurrence(event, origin.id),
    title: event.title, venueId: origin.id, venue: origin.title, address: event.address || origin.address,
    category: event.category, starts: start.getTime(), departure: departure.time.getTime(),
    estimatedEnd: departure.estimated, ticket, priceLabel: event.priceLabel || null,
    eventUrl: event.bookingUrl || event.link || event.url,
    placeId: place.id, place: place.title, placeAddress: place.address,
    distance, walkingMinutes, close, check, route: afterWalkingLink(origin, place)
  };
}

function eveningOccurrence(event, venueId) {
  const title = event.title.toLowerCase().replaceAll("ё", "е")
    .replace(/^(?:балет|опера|мюзикл|спектакль|оперетта)\s+[«"]/i, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
  return venueId + ":" + title;
}

function eveningSlot(pair) {
  return pair.eventId + ":" + pair.starts;
}

function eveningCandidates(events, food, filters, now = new Date()) {
  const { date, time, region, budget, foodKind } = filters;
  const places = foodKind ? food.filter((place) => matchesFoodCategory(place, foodKind)) : food;
  const earliest = Math.max(now.getTime(), Date.parse(date + "T" + (time === "all" ? "00:00" : time) + ":00+07:00"));
  const cutoff = Date.parse(date + "T00:00:00+07:00") + planDayMs;
  const options = events.flatMap((event) => {
    if (event.availability === "sold_out" || /отмен[её]н|перенес[её]н/i.test(event.title)) return [];
    const origin = afterEventOrigin(event);
    if (!origin || (region && cityRegion(origin) !== region)) return [];
    const start = event.starts.find((candidate) => +candidate >= earliest && +candidate < cutoff);
    if (!start) return [];
    const departure = afterEventTime(event, start);
    return afterEventOptions(origin, places, departure.time, { limit: Infinity })
      .filter(({ place }) => !region || cityRegion(place) === region)
      .map((option) => eveningPair(event, start, origin, departure, option));
  });
  const known = (pair) => pair.ticket !== null && pair.check !== null;
  const cost = (pair) => (pair.ticket ?? 0) + (pair.check ?? 0);
  options.sort((a, b) => Number(known(b)) - Number(known(a)) || a.starts - b.starts || afterWalkingOrder(a) - afterWalkingOrder(b));
  function group(items) {
    const groups = new Map();
    for (const pair of items) {
      const slot = eveningSlot(pair);
      if (!groups.has(slot)) groups.set(slot, []);
      const venues = groups.get(slot);
      if (!venues.some((option) => option.placeId === pair.placeId)) venues.push(pair);
    }
    return [...groups.values()].slice(0, 3);
  }
  return {
    matches: group(budget ? options.filter((pair) => known(pair) && cost(pair) <= budget) : options),
    alternatives: budget ? group(options.filter((pair) => !known(pair) && cost(pair) <= budget)) : []
  };
}

function eveningSuggestions(events, food, filters, now = new Date()) {
  const suggestions = [];
  function add(next, kind) {
    const pair = eveningCandidates(events, food, next, now).matches[0]?.[0];
    if (!pair) return false;
    suggestions.push({ filters: next, pair, kind });
    return true;
  }
  if (filters.time !== "all" && filters.time !== "00:00") add({ ...filters, time: "all" }, "time");
  if (filters.region) {
    for (const region of Object.keys(cityRegions)) {
      if (region !== filters.region && add({ ...filters, region }, "region")) break;
    }
  }
  if (suggestions.length < 2) {
    for (let offset = 1; offset <= 6; offset++) {
      const date = planDateKey(new Date(now.getTime() + offset * planDayMs));
      if (date > filters.date && add({ ...filters, date }, "day")) break;
    }
  }
  return suggestions;
}

function matchesEveningOffer(offer, pair, now) {
  return Boolean(offer && offer.placeId === pair?.placeId && offer.start <= now && now < offer.end &&
    Number.isSafeInteger(pair.departure) && pair.departure >= offer.start && pair.departure < offer.end &&
    (!offer.venueIds?.length || offer.venueIds.includes(pair.venueId)));
}

function eveningPairUrl(pair, origin) {
  const url = new URL(origin);
  url.searchParams.set("planDay", planDateKey(new Date(pair.starts)));
  url.searchParams.set("planKind", "all");
  url.searchParams.set("pick", "event:" + pair.eventId + ":" + pair.starts);
  url.searchParams.set("afterPlace", pair.placeId);
  url.hash = "plan";
  return url.href;
}

const eveningPollPath = /^\/v\/([a-f0-9-]{36})$/;
const eveningPollInvitation = "Куда идём? Выбери план на вечер.";

function eveningPollUrl(id, origin) {
  const url = new URL(origin);
  url.searchParams.set("eveningPoll", id);
  url.hash = "evening";
  return url.href;
}

function telegramShareUrl(url, text = "") {
  const link = "https://t.me/share/url?url=" + encodeURIComponent(url);
  return text ? link + "&text=" + encodeURIComponent(text) : link;
}

function createTimePicker() {
  const dialog = document.createElement("dialog");
  dialog.className = "time-picker";
  dialog.setAttribute("aria-labelledby", "time-picker-title");
  dialog.innerHTML = `
    <header class="time-picker-header">
      <h2 id="time-picker-title"></h2>
      <button type="button" class="time-picker-close" aria-label="Закрыть выбор времени">✕</button>
    </header>
    <div class="time-picker-wheels"></div>
    <footer class="time-picker-actions">
      <button type="button" class="button neutral time-picker-all" aria-pressed="false">Весь день</button>
      <button type="button" class="button primary time-picker-done">Готово</button>
    </footer>
  `;
  document.body.append(dialog);
  const title = dialog.querySelector("h2");
  const wheels = dialog.querySelector(".time-picker-wheels");
  const allDay = dialog.querySelector(".time-picker-all");
  const done = dialog.querySelector(".time-picker-done");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let editing;
  let restoreSwipes = false;

  function roller(name, key, values, start, onChange) {
    const column = document.createElement("div");
    const label = document.createElement("span");
    label.className = "time-wheel-label";
    label.textContent = name;
    const frame = document.createElement("div");
    frame.className = "time-wheel-frame";
    const track = document.createElement("div");
    track.className = "time-wheel";
    track.setAttribute("role", "listbox");
    track.setAttribute("aria-label", name);
    track.tabIndex = 0;
    const options = values.map(({ label: text }, index) => {
      const option = document.createElement("div");
      option.id = "time-wheel-" + key + "-" + index;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      option.textContent = text;
      option.addEventListener("click", () => move(index));
      return option;
    });
    track.append(...options);
    frame.append(track);
    column.append(label, frame);
    wheels.append(column);
    let active = -1;
    let drag;
    let target = null;
    const rowHeight = () => options[0].getBoundingClientRect().height;

    function select(index, notify) {
      if (active >= 0) options[active].setAttribute("aria-selected", "false");
      active = index;
      options[index].setAttribute("aria-selected", "true");
      track.setAttribute("aria-activedescendant", options[index].id);
      if (notify) onChange(values[index].value);
    }

    function nearest() {
      return Math.max(0, Math.min(options.length - 1, Math.round(track.scrollTop / rowHeight())));
    }

    function move(index, notify = true) {
      index = Math.max(0, Math.min(options.length - 1, index));
      target = index;
      select(index, notify);
      track.scrollTo({ top: index * rowHeight(), behavior: notify && !reducedMotion.matches ? "smooth" : "auto" });
    }

    track.addEventListener("scroll", () => {
      if (!track.clientHeight || drag) return;
      const index = nearest();
      if (target !== null) {
        if (index === target) target = null;
        return;
      }
      if (index !== active) select(index, true);
    }, { passive: true });
    for (const event of ["pointerdown", "wheel"]) {
      track.addEventListener(event, () => { target = null; }, { passive: true });
    }
    track.addEventListener("keydown", (event) => {
      const keys = { ArrowUp: active - 1, ArrowDown: active + 1, PageUp: active - 5, PageDown: active + 5, Home: 0, End: options.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      move(keys[event.key]);
    });
    track.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { id: event.pointerId, y: event.clientY, top: track.scrollTop, option: options.indexOf(event.target), moved: false };
      track.setPointerCapture(event.pointerId);
    });
    track.addEventListener("pointermove", (event) => {
      if (event.pointerId !== drag?.id) return;
      const offset = drag.y - event.clientY;
      if (Math.abs(offset) > 4) {
        drag.moved = true;
        track.classList.add("time-wheel-dragging");
      }
      if (drag.moved) track.scrollTop = drag.top + offset;
    });
    function finishDrag(event) {
      if (event.pointerId !== drag?.id) return;
      const index = !drag.moved && drag.option >= 0 ? drag.option : nearest();
      drag = null;
      track.classList.remove("time-wheel-dragging");
      move(index);
    }
    track.addEventListener("pointerup", finishDrag);
    track.addEventListener("lostpointercapture", finishDrag);
    return { track, position: () => move(Math.max(0, values.findIndex(({ value }) => value === start)), false) };
  }

  function open(select, trigger, label, clock) {
    if (dialog.open) return;
    title.textContent = label;
    wheels.replaceChildren();
    const options = [...select.options].map((option) => ({ value: option.value, label: option.text }));
    let chosen = select.value;
    const wholeDay = options.find((option) => option.value === "all");
    allDay.hidden = !clock || !wholeDay;
    const setChoice = (value) => {
      chosen = value;
      allDay.setAttribute("aria-pressed", String(value === wholeDay?.value));
    };
    setChoice(chosen);
    let rollers;
    if (clock) {
      const times = options.filter((option) => option !== wholeDay);
      let [hour, minute] = (chosen === wholeDay?.value ? "17:00" : chosen).split(":");
      const parts = (index) => [...new Set(times.map(({ value }) => value.split(":")[index]))]
        .map((value) => ({ value, label: value }));
      rollers = [
        roller("Часы", "hour", parts(0), hour, (value) => { hour = value; setChoice(hour + ":" + minute); }),
        roller("Минуты", "minute", parts(1), minute, (value) => { minute = value; setChoice(hour + ":" + minute); })
      ];
    } else {
      rollers = [roller("Время", "departure", options, chosen, setChoice)];
    }
    editing = { select, trigger, value: () => chosen, chooseAll: () => setChoice(wholeDay.value) };
    dialog.showModal();
    const telegram = window.Telegram?.WebApp;
    restoreSwipes = Boolean(telegram?.initData && telegram.isVerticalSwipesEnabled);
    if (restoreSwipes) telegram.disableVerticalSwipes?.();
    for (const wheel of rollers) wheel.position();
    rollers[0].track.focus({ preventScroll: true });
  }

  allDay.addEventListener("click", () => editing.chooseAll());
  done.addEventListener("click", () => {
    const { select, value } = editing;
    if (select.value !== value()) {
      select.value = value();
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    dialog.close();
  });
  dialog.querySelector(".time-picker-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, top, right, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (restoreSwipes) window.Telegram?.WebApp?.enableVerticalSwipes?.();
    restoreSwipes = false;
    editing?.trigger.focus({ preventScroll: true });
    editing = null;
  });
  return open;
}

let openTimePicker;

function enhanceTimeSelect(select, label, { clock = false } = {}) {
  const trigger = document.createElement("button");
  trigger.className = "time-picker-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "dialog");
  function update() {
    const text = select.selectedOptions[0]?.text || "";
    trigger.textContent = text;
    trigger.setAttribute("aria-label", label + ", " + text);
  }
  select.addEventListener("change", update);
  trigger.addEventListener("click", () => {
    openTimePicker ??= createTimePicker();
    openTimePicker(select, trigger, label, clock);
  });
  update();
  select.hidden = true;
  select.after(trigger);
}

const choiceFields = new WeakMap();
let choicePicker;

function createChoicePicker() {
  const dialog = document.createElement("dialog");
  dialog.className = "time-picker choice-picker";
  dialog.setAttribute("aria-labelledby", "choice-picker-title");
  dialog.innerHTML = `
    <header class="time-picker-header">
      <h2 id="choice-picker-title"></h2>
      <button type="button" class="time-picker-close" aria-label="Закрыть выбор">✕</button>
    </header>
    <div class="choice-options" role="group" aria-labelledby="choice-picker-title"></div>`;
  document.body.append(dialog);

  const title = dialog.querySelector("h2");
  const list = dialog.querySelector(".choice-options");
  let opener;
  const telegram = window.Telegram?.WebApp;
  let restoreSwipes = false;
  dialog.querySelector(".time-picker-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (restoreSwipes) telegram.enableVerticalSwipes?.();
    restoreSwipes = false;
    opener?.focus({ preventScroll: true });
    opener = null;
  });

  list.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const buttons = [...list.querySelectorAll("button:not(:disabled)")];
    const current = buttons.indexOf(document.activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 :
      Math.max(0, Math.min(buttons.length - 1, current + step));
    event.preventDefault();
    buttons[next]?.focus();
  });

  return (select, trigger, label) => {
    opener = trigger;
    title.textContent = label;
    list.replaceChildren(...Array.from(select.options, (option) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "choice-option";
      row.textContent = option.label;
      row.disabled = option.disabled || (option.parentElement.tagName === "OPTGROUP" && option.parentElement.disabled);
      row.setAttribute("aria-pressed", String(option.selected));
      row.addEventListener("click", () => {
        dialog.close();
        if (select.selectedIndex === option.index) return;
        select.selectedIndex = option.index;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
      return row;
    }));
    dialog.showModal();
    restoreSwipes = Boolean(telegram?.initData && telegram.isVerticalSwipesEnabled);
    if (restoreSwipes) telegram.disableVerticalSwipes?.();
    const active = list.querySelector('[aria-pressed="true"]:not(:disabled)');
    active?.focus({ preventScroll: true });
    list.scrollTop = active ? active.offsetTop - (list.clientHeight - active.offsetHeight) / 2 : 0;
  };
}

function enhanceChoiceSelect(select, label = select.getAttribute("aria-label") ||
    Array.from(select.labels[0]?.childNodes || []).filter((node) => !node.contains(select)).map((node) => node.textContent).join(" ").trim()) {
  if (select.hidden || select.multiple || !label) return;
  const trigger = document.createElement("button");
  const value = document.createElement("span");
  trigger.className = "choice-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.append(value);
  function refresh() {
    value.textContent = select.selectedOptions[0]?.label || "Выбрать";
    trigger.setAttribute("aria-label", label + ", " + value.textContent);
    trigger.disabled = select.disabled || !select.length;
  }
  choiceFields.set(select, refresh);
  select.addEventListener("change", refresh);
  select.form?.addEventListener("reset", () => queueMicrotask(refresh));
  new MutationObserver(refresh).observe(select, { childList: true, subtree: true, characterData: true, attributes: true });
  trigger.addEventListener("click", () => {
    choicePicker ??= createChoicePicker();
    choicePicker(select, trigger, label);
  });
  select.hidden = true;
  select.after(trigger);
  refresh();
}

function refreshChoiceSelect(select) {
  choiceFields.get(select)?.();
}

function eveningBrowserId() {
  try {
    const stored = localStorage.getItem("mesto:evening:voter");
    if (eveningUuid.test(stored || "")) return stored;
    const voter = crypto.randomUUID();
    localStorage.setItem("mesto:evening:voter", voter);
    return voter;
  } catch {
    return crypto.randomUUID();
  }
}

const eveningVoter = eveningBrowserId();

function eveningMetric(action, details) {
  const headers = { "content-type": "application/json", "x-mesto-voter": eveningVoter };
  if (window.Telegram?.WebApp?.initData) headers.authorization = "tma " + window.Telegram.WebApp.initData;
  fetchAppApi("/api/evening/metrics", {
    method: "POST", headers, body: JSON.stringify({ action, ...details }), keepalive: true
  }).catch(() => {});
}

function installEvening(getData, refreshSchedule) {
  const section = document.getElementById("evening");
  const header = section.querySelector(".evening-header");
  const title = document.getElementById("evening-title");
  const form = document.getElementById("evening-form");
  const content = document.getElementById("evening-content");
  const status = document.getElementById("evening-status");
  const date = document.getElementById("evening-date");
  const time = document.getElementById("evening-time");
  const region = document.getElementById("evening-region");
  const budget = document.getElementById("evening-budget");
  const foodKind = document.getElementById("evening-food-kind");
  const presets = [...form.querySelectorAll("[data-evening-preset]")];
  const regionLabels = { ...cityRegions, right: "Правый берег", academy: "Академгородок" };
  const params = new URLSearchParams(location.search);
  const app = window.Telegram?.WebApp;
  const votesLabel = new Intl.PluralRules("ru-RU");
  const shortDate = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Novosibirsk", day: "numeric", month: "short"
  });
  const weekdayDate = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Novosibirsk", weekday: "short", day: "numeric", month: "short"
  });
  const safeStorage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* Keep current session. */ } }
  };
  let room = eveningPollPath.exec(location.pathname)?.[1] ?? params.get("eveningPoll");
  let owner = room ? safeStorage.get("mesto:evening:owner:" + room) : null;
  let pollBusy = false;
  let pollState = null;
  let pollTimer;
  let offer;
  let claim;
  let filters;
  let selection = new Set();
  const selectedPlaces = new Map();
  let showAlternatives = false;
  let shown = [];
  let currentSignature;
  let seenResults = false;
  let createBusy = false;
  let createRequest;

  function node(tag, name, text) {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (text) element.textContent = text;
    return element;
  }

  function button(label, style, onClick) {
    const element = node("button", style, label);
    element.type = "button";
    element.addEventListener("click", onClick);
    return element;
  }

  function anchor(label, href, style = "listing-link", external = false) {
    const element = node("a", style, label);
    element.href = href;
    if (external) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    return element;
  }

  async function api(path, body, extraHeaders) {
    const headers = { "x-mesto-voter": eveningVoter, ...extraHeaders };
    if (app?.initData) headers.authorization = "tma " + app.initData;
    if (body !== undefined) headers["content-type"] = "application/json";
    const response = await fetchAppApi("/api/evening/" + path, {
      method: body === undefined ? "GET" : "POST", headers,
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }

  function share(label, url, text, style = "listing-link") {
    const href = telegramShareUrl(url, text);
    const shareLink = anchor(label, href, style, true);
    shareLink.addEventListener("click", (event) => {
      eveningMetric("share");
      if (app?.initData && app.openTelegramLink && !event.ctrlKey && !event.metaKey) {
        try {
          app.openTelegramLink(href);
          event.preventDefault();
        } catch {
          // The link can also open in the browser.
        }
      }
    });
    return shareLink;
  }

  function offerBlock(pairRef) {
    const block = node("div", "evening-offer");
    const message = node("p", "evening-offer-status");
    message.setAttribute("role", "status");
    function showCode() {
      message.textContent = claim.redeemed ? "Код уже использован." : "Покажи в заведении код " + claim.code;
      claimButton.hidden = true;
    }
    const claimButton = button("Получить код", "listing-link", async () => {
      claimButton.disabled = true;
      try {
        claim = await api("claim", pairRef);
        showCode();
      } catch {
        message.textContent = "Не удалось получить код. Попробуй ещё раз.";
      } finally {
        claimButton.disabled = false;
      }
    });
    block.append(node("strong", "", "Предложение заведения"), node("p", "", offer.benefit), claimButton, message);
    if (claim) showCode();
    return block;
  }

  function card(pair, { compare = false, sharePlan = false, highlight = false, venues = [] } = {}) {
    const article = node("article", "evening-card");
    if (highlight) article.classList.add("evening-winner");
    const started = pair.starts <= getData().now.getTime();
    const stamp = afterClock.format(pair.starts) + " · " + eveningDayLabel.format(pair.starts);
    const first = node("div", "evening-stop");
    first.append(node("p", "evening-stamp", stamp), node("h3", "", pair.title), node("p", "evening-meta", pair.venue + " · " + pair.address));
    const second = node("div", "evening-stop");
    second.append(node("p", "evening-stamp", "После " + (pair.estimatedEnd ? "≈ " : "") + afterClock.format(pair.departure)),
      node("strong", "evening-place", pair.place), node("p", "evening-meta", pair.placeAddress + " · " + (pair.close ? "до " + pair.close : "круглосуточно")));
    const price = node("div", "evening-price");
    const check = pair.check === null ? "чек уточняется" : "чек ≈ " + eveningMoney(pair.check);
    const ticket = pair.priceLabel || (pair.ticket === null ? "цена билета у площадки" : pair.ticket === 0 ? "билет бесплатно" : "билет " + eveningMoney(pair.ticket));
    if (pair.ticket !== null && pair.check !== null) {
      price.append(node("strong", "", (/^от\s/i.test(pair.priceLabel || "") ? "Ориентир от " : "Около ") + eveningMoney(pair.ticket + pair.check)));
    }
    price.append(node("p", "evening-meta", ticket + " · " + check));
    const actions = node("div", "evening-actions");
    const route = anchor("Пешком в 2ГИС", pair.route, "listing-link detail-primary", true);
    const promotion = matchesEveningOffer(offer, pair, Date.now());
    const pairRef = { placeId: pair.placeId, venueId: pair.venueId, departure: pair.departure };
    route.addEventListener("click", () => eveningMetric("route", promotion ? pairRef : undefined));
    actions.append(route, anchor("У организатора", pair.eventUrl, "listing-link", true));
    if (!started && sharePlan) {
      const href = eveningPairUrl(pair, publicAppOrigin());
      actions.append(anchor("Открыть план", href), share("Поделиться", eveningPairUrl(pair, publicAppOrigin()), pair.title + " → " + pair.place));
      if (venues.length > 1) {
        const swap = button("Другое место после", "listing-link evening-swap", () => changePlace(pair, venues));
        swap.dataset.slot = eveningSlot(pair);
        actions.append(swap);
      }
    }
    second.append(node("p", "evening-distance", afterWalkingLabel(pair)));
    article.append(first, second, price, actions);
    if (promotion) article.append(offerBlock(pairRef));
    if (!started && compare) {
      const label = node("label", "evening-choice");
      const input = node("input");
      input.type = "checkbox";
      input.checked = selection.has(pair.key);
      input.value = pair.key;
      input.setAttribute("aria-label", "Выбрать для голосования «" + pair.title + "»");
      input.addEventListener("change", () => {
        if (input.checked) selection.add(pair.key);
        else selection.delete(pair.key);
        createRequest = null;
        content.querySelector("#evening-create-status").textContent = "";
        refreshChoices();
      });
      label.append(input, node("span", "", "Для голосования"));
      article.append(label);
    }
    return article;
  }

  function changePlace(pair, venues) {
    if (createBusy) return;
    const slot = eveningSlot(pair);
    const index = venues.findIndex((venue) => venue.placeId === pair.placeId);
    const next = venues[(index + 1) % venues.length];
    selectedPlaces.set(slot, next.placeId);
    if (selection.delete(pair.key)) selection.add(next.key);
    createRequest = null;
    renderSearch();
    content.querySelector('[data-slot="' + CSS.escape(slot) + '"]')?.focus({ preventScroll: true });
    status.textContent = "После события · " + next.place;
  }

  function refreshChoices() {
    for (const swap of content.querySelectorAll(".evening-swap")) swap.disabled = createBusy;
    const buttons = [...content.querySelectorAll(".evening-choice input")];
    for (const input of buttons) input.disabled = createBusy || (selection.size >= 2 && !input.checked);
    const compare = content.querySelector("#evening-compare");
    if (!compare) return;
    compare.disabled = createBusy || selection.size !== 2 || !getData().canVote;
    compare.textContent = createBusy ? "Создаём голосование…" : "Сравнить с друзьями";
    content.querySelector("#evening-selection-count").textContent = "Для голосования выбрано " + selection.size + " из 2 планов.";
  }

  async function createPoll() {
    if (createBusy || selection.size !== 2 || !getData().canVote) return;
    const refs = shown.filter((pair) => selection.has(pair.key))
      .map(({ eventId, occurrence, placeId, starts }) => ({ eventId, occurrence, placeId, starts }));
    if (refs.length !== 2) return;
    createRequest ??= { id: crypto.randomUUID(), owner: crypto.randomUUID() };
    const draft = createRequest;
    const message = content.querySelector("#evening-create-status");
    createBusy = true;
    let recover = false;
    refreshChoices();
    message.textContent = "";
    try {
      const { poll } = await api("polls", { action: "create", id: draft.id, refs }, { "x-mesto-poll-owner": draft.owner });
      room = poll.id;
      owner = draft.owner;
      safeStorage.set("mesto:evening:owner:" + room, owner);
      history.replaceState(history.state, "", eveningPollUrl(room, new URL("./", location.href)));
      openPollPage();
      renderPoll(poll);
      content.querySelector("#evening-copy-link")?.focus({ preventScroll: true });
    } catch (error) {
      recover = ["plans_changed", "plans_started"].includes(error.message);
      message.textContent = recover ? "Обновляем доступные планы…" :
        "Не удалось создать голосование. Попробуй ещё раз через несколько секунд.";
      if (recover) await refreshSchedule(true);
    } finally {
      createBusy = false;
      if (recover) {
        selection.clear();
        createRequest = null;
        currentSignature = null;
        renderSearch();
        const updatedStatus = content.querySelector("#evening-create-status");
        if (updatedStatus && getData().canVote) updatedStatus.textContent = "Подборка обновилась. Отметь два плана.";
      }
      refreshChoices();
    }
  }

  function readFilters() {
    return { date: date.value, time: time.value, region: region.value, budget: Number(budget.value), foodKind: foodKind.value };
  }

  function updateDays(now = getData().now) {
    const today = planDateKey(now);
    const oldToday = date.options[0]?.value;
    if (oldToday === today) return;
    const previous = date.value;
    const preset = presets.find((item) => item.getAttribute("aria-pressed") === "true")?.dataset.eveningPreset;
    const dayNames = ["Сегодня", "Завтра"];
    const options = Array.from({ length: 7 }, (_, offset) => {
      const day = new Date(now.getTime() + offset * planDayMs);
      const label = offset < dayNames.length ? dayNames[offset] + ", " + shortDate.format(day) : weekdayDate.format(day);
      return new Option(label, planDateKey(day));
    });
    date.replaceChildren(...options);
    if (preset === "tomorrow") date.value = options[1].value;
    else if (!preset && previous !== oldToday && options.some((option) => option.value === previous)) date.value = previous;
    if (filters) filters.date = date.value;
    refreshChoiceSelect(date);
  }

  function markPreset(active) {
    for (const preset of presets) preset.setAttribute("aria-pressed", String(preset.dataset.eveningPreset === active));
  }

  function applyFilters(values = readFilters(), preset) {
    if (createBusy) return;
    date.value = values.date;
    time.value = values.time;
    region.value = values.region;
    budget.value = String(values.budget);
    foodKind.value = values.foodKind;
    time.dispatchEvent(new Event("change"));
    for (const select of [date, region, budget, foodKind]) refreshChoiceSelect(select);
    markPreset(preset);
    filters = readFilters();
    showAlternatives = false;
    selection.clear();
    selectedPlaces.clear();
    createRequest = null;
    currentSignature = null;
    seenResults = false;
    renderSearch();
  }

  function renderSearch() {
    if (createBusy) return;
    const data = getData();
    const { now, canVote } = data;
    updateDays(now);
    if (!data.loaded) {
      status.textContent = "Загружаем афишу…";
      return;
    }
    const { matches, alternatives } = eveningCandidates(data.events, data.food, filters, now);
    const knownSlots = new Set(matches.map(([pair]) => eveningSlot(pair)));
    const chosen = alternatives.filter(([pair]) => !knownSlots.has(eveningSlot(pair)));
    const canShow = chosen.length > 0 && matches.length < 3;
    const groups = matches.concat(showAlternatives ? chosen.slice(0, 3 - matches.length) : []);
    const candidates = groups.map((venues) =>
      venues.find((pair) => pair.placeId === selectedPlaces.get(eveningSlot(pair))) || venues[0]);
    const suggestions = candidates.length ? [] : eveningSuggestions(data.events, data.food, filters, now);
    const signature = JSON.stringify([candidates, groups, canShow, showAlternatives, offer, suggestions, canVote]);
    if (signature === currentSignature) return;
    currentSignature = signature;
    shown = candidates;
    selection = new Set([...selection].filter((key) => shown.some((pair) => pair.key === key)));
    const isToday = filters.date === planDateKey(now);
    status.textContent = !canVote ? "Голосование временно недоступно. Можно открыть и отправить отдельный план." :
      shown.length >= 2 ? "" : canShow ? "По этому бюджету пока нет вариантов с известной ценой обоих пунктов." :
        isToday ? "На сегодня осталось меньше двух планов для голосования." :
          shown.length ? "Для голосования нужны два плана." : "По этим фильтрам готовых планов пока нет.";
    if (shown.length && !seenResults) {
      seenResults = true;
      eveningMetric("results");
    }
    const grid = node("div", "evening-grid");
    for (const [index, pair] of shown.entries()) {
      grid.append(card(pair, { compare: canVote && shown.length >= 2, sharePlan: true, venues: groups[index] }));
    }
    content.replaceChildren(grid);
    if (shown.some((pair) => Number.isFinite(pair.walkingMinutes))) content.append(afterRouteAttribution());
    if (suggestions.length) {
      const nearby = node("div", "evening-suggestions");
      nearby.append(node("p", "evening-meta", "Попробуй готовый вариант"));
      for (const suggestion of suggestions) {
        const { pair, kind } = suggestion;
        const clock = afterClock.format(pair.starts);
        const label = kind === "region" ? regionLabels[suggestion.filters.region] + " · " + clock :
          kind === "day" ? weekdayDate.format(pair.starts) + " · " + clock : "Пораньше · " + clock;
        const action = button("", "evening-suggestion", () => {
          applyFilters(suggestion.filters);
          form.querySelector('button[type="submit"]').focus({ preventScroll: true });
        });
        action.append(node("strong", "", label), node("span", "", pair.title));
        nearby.append(action);
      }
      content.append(nearby);
    }
    if (canShow && !showAlternatives) {
      content.append(button("Показать планы с неполной ценой", "button neutral", () => {
        showAlternatives = true;
        renderSearch();
      }));
    }
    if (!canVote) {
      const retry = button("Обновить расписание", "button neutral", async () => {
        retry.disabled = true;
        await refreshSchedule(true);
        retry.disabled = false;
      });
      content.append(retry);
    } else if (shown.length < 2 && isToday) {
      content.append(button("Показать планы на завтра", "button neutral", () => {
        applyFilters({ ...filters, date: date.options[1].value, time: "all" }, "tomorrow");
        form.querySelector('button[type="submit"]').focus({ preventScroll: true });
      }));
    } else if (shown.length >= 2) {
      const controls = node("div", "evening-compare");
      const progress = node("p", "evening-meta");
      progress.id = "evening-selection-count";
      progress.setAttribute("role", "status");
      const compare = button("Сравнить с друзьями", "button primary", createPoll);
      compare.id = "evening-compare";
      const message = node("p", "evening-create-status evening-meta");
      message.id = "evening-create-status";
      message.setAttribute("role", "status");
      compare.setAttribute("aria-describedby", progress.id + " " + message.id);
      controls.append(progress, compare, message);
      content.append(controls);
    }
    refreshChoices();
  }

  function pollUrl() {
    return eveningPollUrl(room, publicAppOrigin());
  }

  function sharePoll(label, text, style) {
    const canShareMessage = !staticEventFeed() && app?.initData && app.isVersionAtLeast?.("8.0") && typeof app.shareMessage === "function";
    if (!canShareMessage) return share(label, pollUrl(), text, style);
    const id = room;
    const fallback = telegramShareUrl(pollUrl(), text);
    const action = button(label, style || "listing-link", async () => {
      action.disabled = true;
      eveningMetric("share");
      try {
        const { messageId } = await api("share-poll", { id });
        app.shareMessage(messageId, () => { action.disabled = false; });
      } catch {
        action.disabled = false;
        try {
          app.openTelegramLink(fallback);
        } catch {
          location.assign(fallback);
        }
      }
    });
    return action;
  }

  function openPollPage() {
    form.hidden = true;
    title.textContent = "Куда идём?";
    requestAnimationFrame(() => section.scrollIntoView({ block: "start" }));
    header.querySelector("p").textContent = "Выберите один из двух планов на вечер.";
    clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (!document.hidden && !pollState?.closed) refreshPoll();
    }, 12000);
  }

  function pollLinkPanel(poll) {
    const panel = node("div", "evening-poll-share");
    const field = node("input");
    field.type = "url";
    field.readOnly = true;
    field.value = pollUrl();
    const label = node("label", "", "Ссылка на голосование");
    label.append(field);
    const copied = node("p", "evening-meta");
    copied.setAttribute("role", "status");
    const copy = button("Скопировать ссылку", "button primary", async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        copied.textContent = "Ссылка скопирована.";
      } catch {
        field.focus({ preventScroll: true });
        field.select();
        copied.textContent = "Скопируй выделенную ссылку.";
      }
    });
    copy.id = "evening-copy-link";
    const actions = node("div", "evening-compare");
    actions.append(copy, sharePoll("Поделиться в Telegram", poll.winner === null ? eveningPollInvitation : "Наш план на вечер.", "button neutral"));
    panel.append(label, actions, copied);
    return panel;
  }

  function renderPoll(poll) {
    const last = JSON.stringify(pollState);
    const sharePanel = pollState?.winner === poll.winner && content.querySelector(".evening-poll-share") || pollLinkPanel(poll);
    pollState = poll;
    status.textContent = poll.closed ? poll.winner === null ? "Голосование завершилось с равным счётом." : "План выбран." :
      "Голосование до " + planDateLabel.format(poll.expires);
    if (JSON.stringify(poll) === last) return;
    if (poll.closed) clearInterval(pollTimer);
    const grid = node("div", "evening-grid");
    for (const [index, pair] of poll.choices.entries()) {
      const winner = poll.winner === index;
      const panel = card(pair, { highlight: winner });
      const voting = node("div", "evening-vote");
      const count = poll.votes[index];
      const votesWord = { one: "голос", few: "голоса", many: "голосов" };
      voting.append(node("strong", "evening-stamp", (winner ? "Выбранный план · " : "") + count + " " + votesWord[votesLabel.select(count)]));
      if (!poll.closed) {
        const selected = poll.ownVote === index;
        const vote = button(selected ? "Твой голос" : "Голосовать", "listing-link detail-primary", () => refreshPoll("vote", index));
        vote.setAttribute("aria-pressed", String(selected));
        voting.append(vote);
      }
      if (poll.owner && poll.winner === null) {
        voting.append(button("Утвердить план", "listing-link", () => refreshPoll("finish", index)));
      }
      if (winner) {
        if (pair.starts > getData().now.getTime()) voting.append(anchor("Открыть план", eveningPairUrl(pair, publicAppOrigin())));
        voting.append(sharePoll("Отправить выбранный план", "Наш план на вечер."));
      }
      panel.append(voting);
      grid.append(panel);
    }
    content.replaceChildren(sharePanel, grid,
      anchor("Собрать другой вечер", new URL("#evening", publicAppOrigin()).href, "button neutral"));
    if (poll.choices.some((pair) => Number.isFinite(pair.walkingMinutes))) content.append(afterRouteAttribution());
  }

  async function refreshPoll(action, choice) {
    if (pollBusy) return;
    pollBusy = true;
    try {
      const headers = owner ? { "x-mesto-poll-owner": owner } : {};
      const data = action ? await api("polls", { action, choice, id: room }, headers) :
        await api("polls?id=" + encodeURIComponent(room), undefined, headers);
      renderPoll(data.poll);
    } catch (error) {
      if (error.message === "poll_not_found") clearInterval(pollTimer);
      status.textContent = error.message === "poll_not_found" ? "Голосование по этой ссылке не найдено." :
        error.message === "poll_closed" ? "Голосование уже завершилось. Обнови страницу для результата." : "Голосование временно недоступно.";
    } finally {
      pollBusy = false;
    }
  }

  function openStaffPage(stats) {
    form.hidden = true;
    title.textContent = stats ? "Статистика вечеров" : "Проверка кода";
    header.querySelector("p").textContent = stats ? "Сводка по Новосибирску за семь календарных дней." : "Введи одноразовый код гостя.";
    const staff = node("form", "evening-staff");
    const keyLabel = node("label", "", stats ? "Ключ редакции" : "Ключ заведения");
    const key = node("input");
    key.type = "password";
    key.required = true;
    key.autocomplete = "off";
    keyLabel.append(key);
    const code = node("input");
    const confirmButton = node("button", "button primary", stats ? "Открыть сводку" : "Погасить код");
    confirmButton.type = "submit";
    staff.append(keyLabel);
    if (!stats) {
      const label = node("label", "", "Код гостя");
      code.required = true;
      code.maxLength = 8;
      code.pattern = "[A-Fa-f0-9]{8}";
      label.append(code);
      staff.append(label);
    }
    const report = node("div", "evening-report");
    staff.append(confirmButton);
    staff.addEventListener("submit", async (event) => {
      event.preventDefault();
      confirmButton.disabled = true;
      report.replaceChildren();
      status.textContent = "";
      try {
        if (stats) {
          const { totals, visitors, promotion } = await api("stats", undefined, { "x-mesto-profile-secret": key.value });
          const metrics = [["Подборки с результатами", totals.results], ["Открытия маршрута", totals.route],
            ["Открыли маршрут хотя бы раз", visitors.route], ["Открытия отправки в Telegram", totals.share],
            ["Открыли отправку хотя бы раз", visitors.share], ["Созданные голосования", totals.poll_created]];
          if (promotion) {
            metrics.push(
              ["Открытия маршрута по предложению", promotion.routes],
              ["Открыли маршрут по предложению хотя бы раз", promotion.routeVisitors],
              ["Полученные коды", promotion.issued],
              ["Погашенные коды", promotion.redeemed]
            );
          }
          report.replaceChildren(...metrics.map(([label, total]) => {
            const row = node("p", "evening-report-row");
            row.append(node("span", "", label), node("strong", "", String(total || 0)));
            return row;
          }));
        } else {
          await api("redeem", { code: code.value }, { "x-mesto-partner-key": key.value });
          status.textContent = "Код погашен.";
          code.value = "";
        }
      } catch (error) {
        status.textContent = error.message === "unauthorized" ? "Проверь ключ доступа." :
          error.message === "offer_inactive" ? "Предложение сейчас не действует." :
          error.message === "code_unavailable" ? "Код не найден или уже погашен." : "Не удалось выполнить запрос.";
      } finally {
        confirmButton.disabled = false;
      }
    });
    content.replaceChildren(staff, report);
  }

  if (params.get("eveningStats") === "1" || params.get("redeem") === "1") {
    openStaffPage(params.get("eveningStats") === "1");
    return () => {};
  }

  if (room && eveningUuid.test(room)) {
    openPollPage();
    status.textContent = "Открываем голосование…";
    refreshPoll();
  } else {
    room = null;
    for (const [id, label] of Object.entries(regionLabels)) region.add(new Option(label, id));
    const daytime = document.getElementById("evening-day-times");
    const night = document.getElementById("evening-night-times");
    if (daytime && night) {
      for (let minutes = 0; minutes < 24 * 60; minutes += 30) {
        const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
        const value = hour + (minutes % 60 === 0 ? ":00" : ":30");
        (minutes < 17 * 60 ? daytime : night).append(new Option(value, value));
      }
    }
    time.value = "17:00";
    if (daytime && night) enhanceTimeSelect(time, "События с", { clock: true });
    updateDays();
    filters = readFilters();
    for (const preset of presets) preset.addEventListener("click", () => {
      const { now } = getData();
      updateDays(now);
      const mode = preset.dataset.eveningPreset;
      const [hour, minute] = afterClock.format(now).split(":");
      const cutoff = hour + (Number(minute) < 30 ? ":00" : ":30");
      applyFilters({
        ...readFilters(),
        date: date.options[mode === "tomorrow" ? 1 : 0].value,
        time: mode === "now" ? cutoff : mode === "tonight" ? "17:00" : "all"
      }, mode);
    });
    form.addEventListener("change", () => markPreset());
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      updateDays();
      applyFilters();
    });
  }
  api("offer").then((data) => {
    if (!data.offer) return;
    offer = data.offer;
    if (room && pollState) {
      const poll = pollState;
      pollState = null;
      renderPoll(poll);
    } else if (!room && !section.hidden) {
      renderSearch();
    }
  }).catch(() => {});
  return () => { if (!room) renderSearch(); };
}

// Metro names and coordinates from api.hh.ru/metro/4 and the official metro scheme.
const nearbyPoints = [
  {"id":"metro-52.294","title":"Заельцовская","coords":[55.059291,82.912569],"type":"metro"},
  {"id":"metro-52.295","title":"Гагаринская","coords":[55.051071,82.91477],"type":"metro"},
  {"id":"metro-52.296","title":"Красный проспект","coords":[55.040998,82.917447],"type":"metro"},
  {"id":"metro-52.297","title":"Площадь Ленина","coords":[55.029941,82.92069],"type":"metro"},
  {"id":"metro-52.298","title":"Октябрьская","coords":[55.018789,82.939007],"type":"metro"},
  {"id":"metro-52.299","title":"Речной вокзал","coords":[55.008738,82.93827],"type":"metro"},
  {"id":"metro-52.300","title":"Студенческая","coords":[54.989089,82.906631],"type":"metro"},
  {"id":"metro-52.967","title":"Спортивная","coords":[54.996944,82.920556],"type":"metro"},
  {"id":"metro-52.301","title":"Площадь Маркса","coords":[54.982931,82.89313],"type":"metro"},
  {"id":"metro-53.302","title":"Площадь Гарина-Михайловского","coords":[55.035947,82.897783],"type":"metro"},
  {"id":"metro-53.303","title":"Сибирская","coords":[55.042163,82.919172],"type":"metro"},
  {"id":"metro-53.304","title":"Маршала Покрышкина","coords":[55.043634,82.935566],"type":"metro"},
  {"id":"metro-53.305","title":"Берёзовая роща","coords":[55.043242,82.952913],"type":"metro"},
  {"id":"metro-53.306","title":"Золотая Нива","coords":[55.037928,82.976044],"type":"metro"},
  {"id":"novat","title":"НОВАТ","coords":[55.030411,82.924882],"type":"landmark"},
  {"id":"globus","title":"Глобус","coords":[55.025189,82.928343],"type":"landmark"},
  {"id":"red-torch","title":"Красный факел","coords":[55.028253,82.908352],"type":"landmark"},
  {"id":"central-park","title":"Центральный парк","coords":[55.03417,82.923865],"type":"landmark"},
  {"id":"sibir-arena","title":"Сибирь-Арена","coords":[54.994274,82.923201],"type":"landmark"},
  {"id":"lokomotiv-arena","title":"Локомотив-Арена","coords":[55.035716,82.946157],"type":"landmark"},
  {"id":"akadem-ilicha","title":"Академгородок · Ильича","coords":[54.840903,83.09266],"type":"landmark"}
];

function nearbyOptions(point, food, now = new Date(), maxMinutes = 15) {
  const routes = walkingRoutes[point?.id] || {};
  const time = now.getTime();
  return food.flatMap((place) => {
    const schedule = afterHours[place.id];
    const walkingMinutes = routes[place.id];
    if (!schedule || !Number.isFinite(walkingMinutes) || walkingMinutes > maxMinutes) return [];
    const leave = time + (walkingMinutes + 15) * 60_000;
    const close = afterPlaceClosing(schedule.slice(1), time, leave);
    return close === null ? [] : [{ place, walkingMinutes, close, hoursSource: schedule[0] }];
  }).sort((a, b) => a.walkingMinutes - b.walkingMinutes || a.place.title.localeCompare(b.place.title, "ru")).slice(0, 3);
}

function installNearby(getFood, showDetails) {
  const section = document.getElementById("nearby");
  const select = document.getElementById("nearby-point");
  const mapButton = document.getElementById("nearby-toggle-map");
  const canvas = document.getElementById("nearby-map");
  const status = document.getElementById("nearby-status");
  const results = document.getElementById("nearby-results");
  const wider = document.getElementById("nearby-wider");
  const credit = document.getElementById("nearby-credit");
  let maxMinutes = 15;
  let signature;
  let map;
  const markers = new Map();

  function node(tag, name, text) {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (text) element.textContent = text;
    return element;
  }

  function external(label, href, style) {
    const link = node("a", style, label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  for (const point of nearbyPoints) {
    select.add(new Option((point.type === "metro" ? "Метро · " : "") + point.title, point.id));
  }
  credit.append(afterRouteAttribution());

  function render() {
    const point = nearbyPoints.find(({ id }) => id === select.value);
    const food = getFood();
    const now = new Date();
    const venues = nearbyOptions(point, food, now, maxMinutes);
    const canWiden = point && maxMinutes === 15 && venues.length < 3 && nearbyOptions(point, food, now, 30).length > venues.length;
    const key = JSON.stringify([point?.id, maxMinutes, venues, canWiden]);
    if (key === signature) return;
    signature = key;
    wider.hidden = !canWiden;
    credit.hidden = venues.length === 0;
    const pointLabel = point?.type === "metro" ? "Метро «" + point.title + "»" : point?.title;
    status.textContent = !point ? "" : venues.length ? pointLabel + " · до " + maxMinutes + " минут пешком." :
      "В пределах " + maxMinutes + " минут пешком пока нет открытых мест с проверенными часами.";
    results.replaceChildren(...venues.map(({ place, walkingMinutes, close, hoursSource }) => {
      const card = node("article", "nearby-card");
      const title = node("h3", "");
      title.append(cardDetailLink(place, showDetails, place.title, "nearby-place-link"));
      const details = [place.venueType || cityKinds[place.category], place.address].filter(Boolean);
      const check = place.guestCheck ?? place.averageCheck;
      details.push(Number.isFinite(check) ? "чек ≈ " + eveningMoney(check) : "чек уточняется");
      const info = node("div", "nearby-info");
      info.append(node("strong", "", afterWalkingLabel({ walkingMinutes })),
        external(close ? "По графику до " + close : "Круглосуточно", hoursSource, "after-event-hours"));
      const route = external("Пешком в 2ГИС", afterWalkingLink(point, place), "listing-link detail-primary");
      route.addEventListener("click", () => eveningMetric("route"));
      card.append(title, node("p", "evening-meta", details.join(" · ")), info, route);
      return card;
    }));
    for (const [id, marker] of markers) marker.getElement()?.classList.toggle("nearby-pin-selected", id === point?.id);
  }

  function changed() {
    maxMinutes = 15;
    render();
  }

  select.addEventListener("change", changed);
  wider.addEventListener("click", () => {
    maxMinutes = 30;
    render();
    status.focus({ preventScroll: true });
  });
  mapButton.hidden = !window.L;
  mapButton.addEventListener("click", () => {
    const open = canvas.hidden;
    canvas.hidden = !open;
    mapButton.setAttribute("aria-expanded", String(open));
    mapButton.textContent = open ? "Скрыть карту" : "Выбрать на карте";
    if (!open) return;
    if (!map) {
      map = L.map(canvas, { scrollWheelZoom: false, minZoom: 9, maxZoom: 18 }).setView([55.022, 82.93], 12);
      map.attributionControl.setPrefix(false);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
      }).addTo(map);
      for (const point of nearbyPoints) {
        const label = (point.type === "metro" ? "Метро · " : "") + point.title;
        const icon = L.divIcon({ className: "nearby-map-pin", html: point.type === "metro" ? "М" : "•",
          iconSize: [27, 27], iconAnchor: [13, 13] });
        const marker = L.marker(point.coords, { icon, title: label, alt: label }).addTo(map);
        marker.getElement()?.classList.toggle("nearby-pin-selected", point.id === select.value);
        marker.on("click", () => {
          select.value = point.id;
          refreshChoiceSelect(select);
          changed();
          status.scrollIntoView({ block: "nearest" });
        });
        markers.set(point.id, marker);
      }
    }
    map.invalidateSize();
    const point = nearbyPoints.find(({ id }) => id === select.value);
    if (point) map.setView(point.coords, 15);
  });

  setInterval(() => { if (!document.hidden && select.value) render(); }, 60_000);
  section.addEventListener("focusin", () => { if (select.value) render(); });
  return render;
}

function listingDetailUrl(id) {
  const url = new URL(window.location.href);
  url.searchParams.set("place", id);
  return url.href;
}

function installDetails(getItems, getFood) {
  const dialog = document.getElementById("listing-details");
  const content = document.getElementById("detail-content");
  const close = document.getElementById("detail-close");
  const signInData = window.Telegram?.WebApp?.initData;
  const bot = "https://t.me/estonasegodnya_nsk_bot";
  const priceFormat = new Intl.NumberFormat("ru-RU");
  const dateFormat = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Novosibirsk", day: "numeric", month: "long", year: "numeric"
  });
  let activeId = null;
  let openedFrom = null;
  let openedUrl = null;

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function link(text, href, className = "listing-link", external = true) {
    const element = node("a", className, text);
    element.href = href;
    if (external) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    return element;
  }

  const photoViewer = document.getElementById("photo-viewer");
  const photoTrack = document.getElementById("photo-track");
  const photoDots = document.getElementById("photo-dots");
  const photoTitle = document.getElementById("photo-title");
  const photoCount = document.getElementById("photo-count");
  const photoClose = document.getElementById("photo-close");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let photoIndex = -1;
  let photoTrigger;
  let photoDrag;
  let restoreTelegramSwipes = false;

  function updatePhotoIndex(index) {
    if (photoIndex === index) return;
    photoIndex = index;
    const total = photoTrack.childElementCount;
    photoCount.textContent = "Фото " + (index + 1) + " из " + total;
    for (const [position, slide] of [...photoTrack.children].entries()) {
      slide.setAttribute("aria-hidden", String(position !== index));
      photoDots.children[position].setAttribute("aria-current", String(position === index));
    }
  }

  function showPhoto(index, animate = true) {
    const next = Math.max(0, Math.min(photoTrack.childElementCount - 1, index));
    const left = next * photoTrack.clientWidth;
    const smooth = animate && !motion.matches && Math.abs(left - photoTrack.scrollLeft) > 1;
    photoTrack.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
    if (!smooth) updatePhotoIndex(next);
  }

  photoClose.addEventListener("click", () => photoViewer.close());
  photoTrack.addEventListener("scroll", () => {
    if (!photoTrack.clientWidth || photoDrag) return;
    const index = Math.round(photoTrack.scrollLeft / photoTrack.clientWidth);
    updatePhotoIndex(Math.max(0, Math.min(photoTrack.childElementCount - 1, index)));
  }, { passive: true });

  photoTrack.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || photoTrack.childElementCount < 2) return;
    photoDrag = { pointer: event.pointerId, x: event.clientX, left: photoTrack.scrollLeft, index: photoIndex };
    photoTrack.classList.add("photo-dragging");
    photoTrack.setPointerCapture(event.pointerId);
  });
  photoTrack.addEventListener("pointermove", (event) => {
    if (event.pointerId === photoDrag?.pointer) photoTrack.scrollLeft = photoDrag.left + photoDrag.x - event.clientX;
  });
  function finishPhotoDrag(event) {
    if (event.pointerId !== photoDrag?.pointer) return;
    const delta = event.clientX - photoDrag.x;
    const advance = event.type === "pointerup" && Math.abs(delta) > 40 ? Math.sign(-delta) : 0;
    const index = photoDrag.index + advance;
    photoDrag = null;
    photoTrack.classList.remove("photo-dragging");
    showPhoto(index);
  }
  photoTrack.addEventListener("pointerup", finishPhotoDrag);
  photoTrack.addEventListener("pointercancel", finishPhotoDrag);
  photoTrack.addEventListener("lostpointercapture", finishPhotoDrag);

  photoViewer.addEventListener("keydown", (event) => {
    const directions = { ArrowRight: photoIndex + 1, ArrowLeft: photoIndex - 1, Home: 0, End: photoTrack.childElementCount - 1 };
    if (!Object.hasOwn(directions, event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    showPhoto(directions[event.key]);
  });
  photoViewer.addEventListener("close", () => {
    if (restoreTelegramSwipes) window.Telegram?.WebApp?.enableVerticalSwipes?.();
    restoreTelegramSwipes = false;
    photoDrag = null;
    photoTrack.classList.remove("photo-dragging");
    photoTrack.replaceChildren();
    photoDots.replaceChildren();
    photoIndex = -1;
    photoTrigger?.focus({ preventScroll: true });
  });

  function openPhotos(title, photos, start, trigger) {
    photoTitle.textContent = title;
    photoTrigger = trigger;
    photoCount.hidden = photoDots.hidden = photos.length < 2;
    for (const [index, photo] of photos.entries()) {
      const frame = node("div", "photo-slide");
      const picture = node("img");
      picture.src = photo.url;
      picture.alt = photo.alt;
      picture.decoding = "async";
      picture.draggable = false;
      const unavailable = node("p", "photo-unavailable", "Фото не загрузилось");
      unavailable.hidden = true;
      picture.addEventListener("error", () => {
        picture.remove();
        unavailable.hidden = false;
      }, { once: true });
      frame.append(picture, unavailable);
      photoTrack.append(frame);
      const dot = node("button", "photo-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", "Перейти к фото " + (index + 1));
      dot.addEventListener("click", () => showPhoto(index));
      photoDots.append(dot);
    }
    photoViewer.showModal();
    const app = window.Telegram?.WebApp;
    restoreTelegramSwipes = Boolean(app?.initData && app.isVerticalSwipesEnabled);
    if (restoreTelegramSwipes) app.disableVerticalSwipes?.();
    showPhoto(start, false);
  }

  function photos(item) {
    if (!item.photos?.length) return null;
    const grid = node("div", "detail-photos");
    const available = [...item.photos];
    for (const [index, photo] of item.photos.entries()) {
      const button = node("button", "detail-photo-button");
      button.type = "button";
      button.setAttribute("aria-label", "Увеличить фото " + (index + 1));
      const picture = node("img");
      picture.src = photo.url;
      picture.alt = photo.alt;
      picture.decoding = "async";
      picture.addEventListener("error", () => {
        button.remove();
        const removed = available.indexOf(photo);
        if (removed >= 0) available.splice(removed, 1);
        if (!grid.children.length) grid.remove();
      }, { once: true });
      button.addEventListener("click", () => openPhotos(item.title, available, available.indexOf(photo), button));
      button.append(picture);
      grid.append(button);
    }
    return grid;
  }

  async function loadReviews(endpoint, list, guestPrice) {
    try {
      const response = await fetchAppApi(endpoint, { headers: { accept: "application/json" } });
      if (!response.ok) throw new Error("Reviews unavailable");
      const { reviews, check } = await response.json();
      if (guestPrice && check) {
        guestPrice.textContent = "По чекам гостей ≈ " + priceFormat.format(check.average) + " ₽ на человека · " + check.count + " оценок";
        guestPrice.hidden = false;
      }
      if (!reviews.length) {
        list.replaceChildren(node("p", "detail-muted", "Отзывов пока нет. Можно оставить первый."));
        return;
      }
      list.replaceChildren(...reviews.map((review) => {
        const article = node("article", "detail-review");
        const value = node("strong", "", "★ " + review.rating + " из 5");
        const date = node("span", "detail-muted", dateFormat.format(review.submittedAt));
        article.append(value, date, node("p", "", review.comment));
        return article;
      }));
    } catch {
      list.replaceChildren(node("p", "detail-muted", "Не удалось загрузить отзывы."));
    }
  }

  function reviewForm(item, endpoint, list, guestPrice) {
    const form = node("form", "review-form");
    const ratingLabel = node("label", "", "Оценка");
    const rating = node("select");
    rating.required = true;
    for (const value of [5, 4, 3, 2, 1]) {
      const option = node("option", "", String(value) + " из 5");
      option.value = String(value);
      rating.append(option);
    }
    ratingLabel.append(rating);
    const commentLabel = node("label", "", "Отзыв");
    const comment = node("textarea");
    comment.required = true;
    comment.minLength = 5;
    comment.maxLength = 700;
    comment.rows = 3;
    comment.placeholder = "Что понравилось? Что стоит знать перед визитом?";
    commentLabel.append(comment);
    const checkLabel = node("label", "", "Чек на человека, ₽ · необязательно");
    const check = node("input");
    check.type = "number";
    check.inputMode = "numeric";
    check.min = "100";
    check.max = "100000";
    check.placeholder = "Сколько вышло на одного";
    checkLabel.append(check);
    const submit = node("button", "listing-link detail-primary", "Отправить отзыв");
    submit.type = "submit";
    const status = node("p", "detail-muted");
    status.setAttribute("role", "status");
    form.append(ratingLabel, commentLabel);
    enhanceChoiceSelect(rating, "Оценка");
    if (guestPrice) form.append(checkLabel, node("p", "detail-muted", "Сумма попадёт в общий средний чек после модерации."));
    form.append(
      node("p", "detail-muted", "Оценка и текст появятся после проверки, без имени из Telegram. Для каждой карточки можно оставить один отзыв, повторная отправка его обновит."),
      submit, status);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submit.disabled = true;
      status.textContent = "Отправляем отзыв…";
      try {
        const response = await fetchAppApi("/api/reviews", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: "tma " + signInData },
          body: JSON.stringify({ place: item.id, rating: Number(rating.value), comment: comment.value, checkPerPerson: check.value ? Number(check.value) : null })
        });
        if (response.status === 202) {
          form.reset();
          status.textContent = "Отзыв отправлен на проверку.";
          loadReviews(endpoint, list, guestPrice);
        } else if (response.status === 401) {
          status.textContent = "Откройте карточку заново из бота, чтобы подтвердить вход.";
        } else if (response.status === 429) {
          status.textContent = "Отзыв уже недавно отправлялся. Попробуйте позже.";
        } else if (response.status === 400) {
          status.textContent = "Добавьте от 5 до 700 символов.";
        } else {
          status.textContent = "Не удалось отправить отзыв. Попробуйте ещё раз.";
        }
      } catch {
        status.textContent = "Не удалось отправить отзыв. Проверьте соединение.";
      } finally {
        submit.disabled = false;
      }
    });
    return form;
  }

  function reviewSection(item) {
    const section = node("section", "detail-section");
    const endpoint = "/api/reviews?place=" + encodeURIComponent(item.id);
    const list = node("div", "detail-reviews");
    list.append(node("p", "detail-muted", "Загружаем отзывы…"));
    const food = ["bars", "dining", "coffee"].includes(item.category);
    const guestPrice = food ? node("p", "listing-price") : null;
    section.append(node("h3", "", "Отзывы"));
    if (guestPrice) { guestPrice.hidden = true; section.append(guestPrice); }
    section.append(list);
    if (signInData) {
      section.append(reviewForm(item, endpoint, list, guestPrice));
    } else {
      const starts = /^[a-z0-9-]{1,54}$/.test(item.id) ? "?start=place_" + item.id : "";
      section.append(link("Оставить отзыв через Telegram", bot + starts));
    }
    loadReviews(endpoint, list, guestPrice);
    return section;
  }

  function planLink(item, afterPlace, delay = 0) {
    const now = new Date();
    const start = item.start > now ? item.start : afterPlace ? null : item.starts?.find((date) => date > now);
    if (!start || item.availability === "sold_out") return null;
    const plan = new URL(window.location.href);
    plan.searchParams.delete("place");
    plan.searchParams.set("planDay", planDateKey(start));
    plan.searchParams.set("planKind", "all");
    plan.searchParams.set("pick", "event:" + item.id + ":" + start.getTime());
    if (afterPlace) {
      plan.searchParams.set("afterPlace", afterPlace.id);
      plan.searchParams.set("afterDelay", String(delay));
    } else {
      plan.searchParams.delete("afterPlace");
      plan.searchParams.delete("afterDelay");
    }
    plan.hash = "plan";
    const anchor = link(afterPlace ? "В план" : "Собрать план с событием", plan.href, "listing-link detail-primary", false);
    if (afterPlace) anchor.setAttribute("aria-label", "Добавить в план «" + afterPlace.title + "»");
    anchor.addEventListener("click", () => { openedUrl = null; });
    return anchor;
  }

  function afterSection(item) {
    if (!afterEventCategory(item)) return null;
    const origin = afterEventOrigin(item);
    const end = afterEventTime(item);
    if (!origin || !end) return null;
    const section = node("section", "after-event");
    const heading = node("h3", "", isTheatreEvent(item) ? "Куда после спектакля?" : "Куда после события?");
    if (item.sport || /матч|футзал|хоккей|волейбол|баскетбол/i.test(item.description || "")) {
      heading.textContent = "Куда после матча?";
    }
    heading.id = "after-event-title";
    section.setAttribute("aria-labelledby", heading.id);
    const start = node("label", "after-event-time", "Выйти с площадки");
    const select = node("select");
    for (const delay of [0, 30, 60, 90]) {
      const time = new Date(end.time.getTime() + delay * 60_000);
      const label = afterClock.format(time) + (delay === 0 && end.estimated ? " · ориентир" : "");
      select.add(new Option(label, String(delay)));
    }
    start.append(select);
    enhanceTimeSelect(select, "Выйти с площадки");
    const list = node("div", "after-event-list");
    const status = node("p", "detail-muted");
    status.setAttribute("role", "status");
    section.append(heading, start, list, status);
    function render() {
      const delay = Number(select.value);
      const time = new Date(end.time.getTime() + delay * 60_000);
      const results = afterEventOptions(origin, getFood(), time);
      status.textContent = results.length ? "" : "Пока нет заведений рядом, которые по графику успеют принять гостей. Попробуй другое время выхода.";
      list.replaceChildren(...results.map(({ place, distance, walkingMinutes, close, hoursSource }) => {
        const row = node("article", "after-event-place");
        const title = cardDetailLink(place, show, place.title, "after-event-name");
        const meta = [place.venueType || cityKinds[place.category], place.id === "krysha-bar" ? "21+" : "", place.address].filter(Boolean);
        const info = node("div", "after-event-info");
        info.append(node("span", "", afterWalkingLabel({ walkingMinutes, distance })), link(close ? "По графику до " + close : "Круглосуточно", hoursSource, "after-event-hours"));
        if (place.averageCheck) info.append(node("span", "", place.checkLabel || "≈ " + priceFormat.format(place.averageCheck) + " ₽"));
        const route = link("Пешком в 2ГИС", afterWalkingLink(origin, place));
        route.setAttribute("aria-label", "Пешком в 2ГИС до «" + place.title + "»");
        const actions = node("div", "after-event-actions");
        actions.append(route);
        const plan = planLink(item, place, delay);
        if (plan) actions.append(plan);
        row.append(title, node("p", "detail-muted", meta.join(" · ")), info, actions);
        return row;
      }));
      if (results.some(({ walkingMinutes }) => Number.isFinite(walkingMinutes))) status.append(afterRouteAttribution());
    }
    select.addEventListener("change", render);
    render();
    return section;
  }

  function show(item, origin) {
    if (activeId === item.id && dialog.open) return;
    const existing = new URL(window.location.href);
    if (!dialog.open) {
      openedFrom = origin;
      openedUrl = existing.searchParams.get("place") === item.id ? null : existing;
    }
    if (existing.searchParams.get("place") !== item.id) history.replaceState(history.state, "", listingDetailUrl(item.id));
    activeId = item.id;
    const title = node("h2", "detail-title", item.title);
    title.id = "detail-title";
    const locality = venueLocality(item);
    const status = rinkAvailability(item);
    const venue = [item.start ? planDateLabel.format(item.start) : "", item.venue !== item.title ? item.venue : "", locality === "nsk" ? "" : cityLocalities[locality], item.address, status ? "" : item.scheduleLabel].filter(Boolean);
    const children = [title];
    if (venue.length) children.push(node("p", "detail-muted", venue.join(" · ")));
    if (item.closureSource) {
      children.push(node("p", "detail-muted", "Заведение закрылось."), link("Источник", item.closureSource, "detail-credit"));
      content.replaceChildren(...children);
      dialog.scrollTop = 0;
      if (!dialog.open) dialog.showModal();
      close.focus();
      return;
    }
    const cuisines = venueCuisineLabels(item);
    const barFormats = venueBarLabels(item);
    const services = venueFoodServiceLabels(item);
    if (cuisines.length) children.push(node("p", "food-profiles", "Кухня · " + cuisines.join(", ")));
    if (barFormats.length) children.push(node("p", "food-profiles", "Формат бара · " + barFormats.join(", ")));
    if (services.length) children.push(node("p", "food-profiles", services.join(" · ")));
    const photoGrid = photos(item);
    if (photoGrid) children.push(photoGrid);
    if (item.photoSource) {
      const credit = node("p", "detail-muted");
      credit.append(link(item.photoCredit || "Источник фото", item.photoSource, "detail-credit"));
      if (item.photoLicense) credit.append(document.createTextNode(" · "), link("Лицензия", item.photoLicense, "detail-credit"));
      children.push(credit);
    }
    if (item.description) children.push(node("p", "detail-description", item.description));
    if (status) {
      children.push(node("p", "rink-status", rinkStatusLabels[status.state]));
      if (status.note) children.push(node("p", "detail-muted", status.note));
      if (status.checkedOn) children.push(node("p", "detail-muted", "Проверено " + dateFormat.format(new Date(status.checkedOn + "T12:00:00+07:00"))));
      if (status.source) children.push(link("Источник статуса", status.source, "detail-credit"));
    }
    if (item.tags?.length) {
      const tags = item.tags.map((tag) => cityTags[tag]).filter(Boolean);
      if (tags.length) children.push(node("p", "listing-genres", tags.join(" · ")));
    }
    if (item.averageCheck) {
      const price = node("p", "detail-price");
      price.append(node("strong", "", "Средний чек " + (item.checkLabel || "≈ " + priceFormat.format(item.averageCheck) + " ₽")));
      if (item.checkNote) price.append(node("span", "detail-muted", item.checkNote));
      if (item.checkSource) price.append(link(item.checkCredit || "По данным Restoclub", item.checkSource, "detail-credit"));
      children.push(price);
    } else if (item.priceLabel || Number.isFinite(item.price)) {
      const text = item.priceLabel || (item.price === 0 ? "Бесплатно" : priceFormat.format(item.price) + " ₽");
      const price = node("p", "detail-price");
      price.append(node("strong", "", text));
      if (item.priceSource) price.append(link("Источник цены", item.priceSource, "detail-credit"));
      children.push(price);
    } else if (item.priceNote) children.push(node("p", "detail-muted", item.priceNote));
    const actions = node("div", "detail-actions");
    if (item.category === "theatre") {
      const schedule = new URL(publicAppOrigin());
      schedule.search = new URLSearchParams({ day: "week", category: "stage", theatre: item.id });
      schedule.hash = "afisha";
      actions.append(link("Спектакли на неделю", schedule.href, "listing-link", false));
    }
    const plan = planLink(item);
    if (plan) actions.append(plan);
    if (item.availability === "sold_out") children.push(node("p", "detail-muted", "По афише билеты проданы."));
    if (item.bookingUrl && item.availability !== "sold_out") actions.append(link("Билеты", item.bookingUrl));
    const map = cityMapLink(item);
    if (item.link !== item.bookingUrl && item.link !== map) actions.append(link(item.cinemaSourceLabel ??
      (item.starts ? "Страница события" : item.onlineOrder ? "Заказать" : item.directoryOnly ? "Справка о месте" : "Сайт места"), item.link));
    if (item.relatedFoodSearch) {
      const food = new URL(publicAppOrigin());
      food.searchParams.set("q", item.relatedFoodSearch);
      food.hash = "food";
      actions.append(link("Где поесть рядом", food.href, "listing-link", false));
    }
    if (map) actions.append(link("Открыть в 2ГИС", map), link("Яндекс Карты", cityMapLink(item, "yandex")));
    if (item.galleryUrl) actions.append(link(item.galleryLabel || "Больше фотографий", item.galleryUrl));
    children.push(actions);
    const after = afterSection(item);
    if (after) children.push(after);
    children.push(reviewSection(item));
    content.replaceChildren(...children);
    dialog.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    close.focus();
  }

  function openRequested() {
    if (dialog.open) return;
    const id = new URL(window.location.href).searchParams.get("place");
    if (!id) return;
    const item = getItems().find((entry) => entry.id === id);
    if (item) show(item);
  }

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (openedUrl) history.replaceState(history.state, "", openedUrl);
    else {
      const url = new URL(window.location.href);
      url.searchParams.delete("place");
      history.replaceState(history.state, "", url);
    }
    activeId = null;
    if (openedFrom?.isConnected) openedFrom.focus();
    openedFrom = null;
    openedUrl = null;
  });

  return { show, openRequested };
}

function publicAppOrigin() {
  if (staticEventFeed()) return new URL("./", document.baseURI).href;
  return document.querySelector('meta[name="public-app-url"]')?.content || location.origin;
}

function staticEventFeed() {
  return document.querySelector('meta[name="static-event-feed"]')?.content;
}

function fetchAppApi(path, options) {
  const apiOrigin = document.querySelector('meta[name="app-api-origin"]')?.content;
  if (!apiOrigin) return fetch(path, options);
  return fetch(new URL(path, apiOrigin), {
    ...options,
    signal: options?.signal ?? AbortSignal.timeout?.(6000),
  });
}

(() => {
  "use strict";

  const cityZone = "Asia/Novosibirsk";
  const get = (id) => document.getElementById(id);
  const listingGrid = get("listing-grid");
  const placeGrid = get("place-grid");
  const rangeButtons = [...get("view-controls").querySelectorAll("[data-range]")];
  const categoryButtons = [...get("category-controls").querySelectorAll("[data-category]")];
  const search = get("search");
  const savedToggle = get("saved-toggle");
  const foodGrid = get("food-grid");
  const foodSearch = get("food-search");
  const foodButtons = [...get("food-controls").querySelectorAll("[data-food]")];
  const foodLocality = get("food-locality");
  const foodCuisine = get("food-cuisine");
  const foodBarFormat = get("food-bar-format");
  const foodFormat = get("food-format");
  const foodService = get("food-service");
  const foodProfiles = [foodCuisine, foodFormat, foodService, foodBarFormat];
  const wellnessButtons = [...get("wellness-controls").querySelectorAll("[data-wellness]")];
  const foodReset = get("food-reset");
  const foodOpenMap = get("food-open-map");
  const categories = {
    stage: "Спектакль",
    concerts: "Концерт",
    sports: "Спорт",
    standup: "Стендап",
    musical: "Музыкальный театр",
    exhibitions: "Выставка",
    workshops: "Мастер-класс",
    family: "Для семьи",
    other: "Досуг",
    coffee: "Кофейня",
    dining: "Кафе и рестораны",
    wellness: "Спа и термы",
    bars: "Бар",
  };
  const rangeLabels = {today: "Сегодня", tomorrow: "Завтра", week: "Ближайшие 7 дней"};
  const dayParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: cityZone, year: "numeric", month: "2-digit", day: "2-digit",
  });
  const longDay = new Intl.DateTimeFormat("ru-RU", {
    timeZone: cityZone, weekday: "long", day: "numeric", month: "long",
  });
  const shortDay = new Intl.DateTimeFormat("ru-RU", {
    timeZone: cityZone, day: "numeric", month: "short",
  });
  const clock = new Intl.DateTimeFormat("ru-RU", {
    timeZone: cityZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  const checkedTime = new Intl.DateTimeFormat("ru-RU", {
    timeZone: cityZone, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });
  const rubles = new Intl.NumberFormat("ru-RU");
  const plural = new Intl.PluralRules("ru-RU");
  const dayMs = 86_400_000;
  const storageKey = "mesto-nsk:saved:v1";
  let saved = new Set();

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(stored)) saved = new Set(stored.filter((id) => typeof id === "string"));
  } catch {
    // The current session still supports bookmarks when storage is unavailable.
  }

  function dayKey(date) {
    const parts = Object.fromEntries(dayParts.formatToParts(date).map(({type, value}) => [type, value]));
    return parts.year + "-" + parts.month + "-" + parts.day;
  }

  function localDate(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) value += "T00:00:00+07:00";
    else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value)) value += "+07:00";
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) ? parsed : null;
  }

  function anchorFor(item) {
    try {
      const url = new URL(item.url);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function readEvents(list) {
    return mergeConcerts(list).map((item) => {
      const extra = Array.isArray(item.additionalStarts) ? item.additionalStarts : [];
      const starts = [item.startsAt, ...extra].map(localDate).filter(Boolean).sort((a, b) => a - b);
      return {...item, starts, start: starts[0], end: localDate(item.endAt), link: anchorFor(item)};
    })
    .filter((item) => item.start && item.link);
  }

  const curated = readEvents([...EVENTS, ...CONCERT_EDITORIAL]);
  let events = curated;
  const places = (typeof PLACES !== "undefined" && Array.isArray(PLACES) ? PLACES : [])
    .map((item) => ({...item, expires: localDate(item.endsOn), link: anchorFor(item)}))
    .filter((item) => item.link);
  function cityEntry(item) {
    return photographedVenue({ ...item, ...CITY_MAP_METADATA[item.id], link: anchorFor(item) });
  }
  const venueCatalog = [...FOOD, ...VENUE_ADDITIONS, ...CITY_VENUES, ...REGIONAL_RINKS, ...BERDSK_ISKITIM_VENUES, ...REGIONAL_VENUES, ...DIRECTORY_VENUES]
    .map(cityEntry).filter((item) => item.link);
  const mapItems = venueCatalog.filter((item) => !item.closureSource);
  const cityItems = mapItems.filter((item) => venueLocality(item) === "nsk");
  const featuredIds = ["gorynich", "syrovarnya", "baranjar", "puppenhaus", "sibir-sibir", "kardamon", "taqueria-del-centro", "beerman-roof", "sparks-home"];
  const food = cityItems.filter((item) => foodCategories.includes(item.category));
  const featured = featuredIds.map((id) => food.find((item) => item.id === id)).filter(Boolean);
  const restaurants = [...featured, ...food.filter((item) => !featuredIds.includes(item.id) &&
    !["canteen", "shawarma", "snackBar", "foodCourt"].includes(venueFoodFormat(item)) &&
    (!item.foodServices || venueMatchesFoodService(item, "dineIn")))];
  const diningDirectory = [...featured, ...mapItems.filter((item) => isFoodVenue(item) && !featuredIds.includes(item.id))];
  for (const [id, label] of Object.entries(cityLocalities)) {
    if (diningDirectory.some((item) => venueInLocality(item, id))) foodLocality.add(new Option(label, id));
  }
  const wellness = cityItems.filter((item) => item.category === "wellness");
  const familyLeisureIds = ["zoo", "mahogany-circus", "aquaworld", "planetarium"];
  const familyLeisure = familyLeisureIds.map((id) => cityItems.find((item) => item.id === id)).filter(Boolean);
  let wellnessKind = "";
  const theatreControls = get("theatre-controls");
  const theatreSelect = get("theatre-venue");
  const theatreOptions = cityItems.filter((item) => item.category === "theatre")
    .sort((a, b) => a.title.localeCompare(b.title, "ru"));
  for (const item of theatreOptions) theatreSelect.add(new Option(item.title, item.id));
  const concertControls = get("concert-controls");
  const genreSelect = get("concert-genre");
  const concertPrice = get("concert-price");
  const concertLocal = get("concert-local");
  const queryParams = new URL(window.location.href).searchParams;
  const requestedFoodCity = queryParams.get("city");
  foodLocality.value = requestedFoodCity === "all" ? "" :
    Array.from(foodLocality.options).some((option) => option.value === requestedFoodCity) ? requestedFoodCity : "nsk";
  for (const [value, label] of Object.entries(CONCERT_GENRES)) genreSelect.add(new Option(label, value));
  const screens = [...document.querySelectorAll("main > section[data-screen]")];
  const screenIds = new Set(screens.map(({ id }) => id));
  const scheduleScreens = new Set(["afisha", "evening", "plan"]);
  let activeScreen;

  function routeScreen() {
    const url = new URL(location.href);
    const params = url.searchParams;
    if (eveningPollPath.test(url.pathname) || params.has("eveningPoll") || params.has("eveningStats") || params.has("redeem")) return "evening";
    const anchor = url.hash.slice(1);
    if (screenIds.has(anchor)) return anchor;
    if (params.has("planDay")) return "plan";
    if (params.has("places") || params.has("placesSaved") || params.has("city")) return "map";
    if (["day", "category", "saved"].some((key) => params.has(key)) || anchor === "places") return "afisha";
    return "home";
  }

  function showScreen() {
    activeScreen = routeScreen();
    for (const screen of screens) screen.hidden = screen.id !== activeScreen;
    get("app-back").hidden = activeScreen === "home";
  }

  showScreen();
  const appMenu = get("app-menu");
  const menuHome = new URL(staticEventFeed() ? "./" : "/", document.baseURI);
  const menuDestinations = [...(appMenu?.querySelectorAll("nav a[href]") || [])].flatMap((link) => {
    const url = new URL(link.href);
    if (url.origin !== menuHome.origin || url.pathname !== menuHome.pathname) return [];
    return [{ link, destination: url.search + url.hash }];
  });
  const openMenu = () => {
    if (!appMenu || appMenu.open) return;
    const screen = "#" + activeScreen;
    let destination = screen;
    if (activeScreen === "afisha") {
      if (state.savedOnly) destination = "?saved=1#afisha";
      else if (state.category !== "all") destination = "?day=week&category=" + state.category + "#afisha";
    }
    if (activeScreen === "map") {
      destination = new URLSearchParams(location.search).get("places") === "winter"
        ? "?places=winter&city=all#map"
        : "?city=all#map";
    }
    const current = menuDestinations.find((item) => item.destination === destination) ||
      menuDestinations.find((item) => item.destination === screen);
    for (const item of menuDestinations) {
      const { link } = item;
      if (item === current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    appMenu.showModal();
  };
  get("menu-open")?.addEventListener("click", openMenu);
  get("home-menu-open")?.addEventListener("click", openMenu);
  get("menu-close")?.addEventListener("click", () => appMenu?.close());
  appMenu?.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) {
      appMenu.close();
      if (activeScreen === "afisha" && link.href === location.href && !link.hasAttribute("aria-current") &&
          !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        location.reload();
      }
    } else if (event.target === appMenu) {
      const bounds = appMenu.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) appMenu.close();
    }
  });
  appMenu?.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const item = event.target.closest("nav a, nav button");
    if (!item) return;
    const bounds = item.getBoundingClientRect();
    item.style.setProperty("--glow-x", (event.clientX - bounds.left) + "px");
    item.style.setProperty("--glow-y", (event.clientY - bounds.top) + "px");
  });
  const requestedCategory = queryParams.get("category");
  const requestedGenre = queryParams.get("genre");
  if (Object.hasOwn(CONCERT_GENRES, requestedGenre)) genreSelect.value = requestedGenre;
  if (["free", "1000", "2000"].includes(queryParams.get("ticket"))) concertPrice.value = queryParams.get("ticket");
  concertLocal.checked = queryParams.get("local") === "1";
  const askedTheatre = queryParams.get("theatre");
  if (theatreOptions.some(({ id }) => id === askedTheatre)) theatreSelect.value = askedTheatre;
  const askedRange = queryParams.get("day");
  const requestedFoodKind = queryParams.get("food");
  const requestedFoodSearch = location.hash === "#food" ? (queryParams.get("q") || "").trim() : "";
  foodSearch.value = requestedFoodSearch;
  const state = {
    range: Object.hasOwn(rangeLabels, askedRange) ? askedRange : "today",
    category: Object.hasOwn(categories, requestedCategory) ? requestedCategory : "all", search: "", savedOnly: queryParams.get("saved") === "1",
    foodCategory: foodButtons.some((button) => button.dataset.food === requestedFoodKind) ? requestedFoodKind : "all", foodSearch: requestedFoodSearch,
  };
  let scheduleKey = "";
  let feedLoading = false;
  let lastRequested = 0;
  let scheduleLoaded = false;
  let eveningSchedule;
  let eveningScheduleRequest;
  let eveningScheduleAttempt = -Infinity;
  let eveningScheduleFailed = false;
  let foodLimit = 12;
  let foodFilterScope;

  const listingDetails = installDetails(() => [...venueCatalog, ...places, ...events, ...curated], () => food);
  const renderEvening = installEvening(() => ({
    events: eveningSchedule?.events ?? events,
    food,
    loaded: Boolean(eveningSchedule) || (eveningScheduleFailed && scheduleLoaded),
    canVote: Boolean(eveningSchedule) && !eveningScheduleFailed,
    now: new Date(eveningSchedule ? eveningSchedule.now + performance.now() - eveningSchedule.receivedAt : Date.now()),
  }), refreshEveningSchedule);
  const renderNearby = installNearby(() => food, listingDetails.show);
  const renderPlan = installPlanner(() => ({ events, food, restaurants, wellness, walks: WALKS, loaded: scheduleLoaded }), listingDetails.show);
  const renderCity = installCityMap(() => ({ items: mapItems, saved }), listingDetails.show, (id) => { toggleBookmark(id); render(); });

  function strip(value) {
    return String(value || "").toLocaleLowerCase("ru-RU").replace(/ё/g, "е");
  }

  function idFor(item, place) {
    return (place ? "place:" : "event:") + String(item.id);
  }

  function isMultiDay(item) {
    return item.end && dayKey(item.start) !== dayKey(item.end);
  }

  function scheduled(now) {
    const midnight = Date.parse(dayKey(now) + "T00:00:00+07:00");
    return events.flatMap((item) => {
      if (isMultiDay(item) && item.end > midnight) return [item];
      const next = item.starts.find((date) => date >= midnight);
      return next ? [{...item, start: next}] : [];
    }).sort((a, b) => a.start - b.start);
  }

  function inRange(item, range, today) {
    const start = Date.parse(today + "T00:00:00Z");
    const from = range === "tomorrow" ? start + dayMs : start;
    const through = from + (range === "week" ? 6 * dayMs : 0);
    const eventDay = Date.parse(dayKey(item.start) + "T00:00:00Z");
    const lastDay = isMultiDay(item) ? Date.parse(dayKey(item.end) + "T00:00:00Z") : eventDay;
    return eventDay <= through && lastDay >= from;
  }

  function matches(item, place = false) {
    if (state.savedOnly && !saved.has(idFor(item, place))) return false;
    if (state.category === "stage" ? !isTheatreEvent(item) : state.category !== "all" && state.category !== item.category) return false;
    if (["stage", "musical"].includes(state.category) && theatreSelect.value &&
      theatrePlace(item.venue, item.theatreId)?.id !== theatreSelect.value) return false;
    if (!place && state.category === "concerts") {
      if (genreSelect.value && !concertGenres(item).includes(genreSelect.value)) return false;
      if (concertLocal.checked && !item.localArtist) return false;
      const price = concertPrice.value;
      if (price && (!Number.isFinite(item.price) || item.price > (price === "free" ? 0 : Number(price)))) return false;
    }
    if (!state.search) return true;
    const searchable = strip([item.title, item.venue, item.address, item.description, categories[item.category]].join(" "));
    return strip(state.search).split(/\s+/).every((word) => searchable.includes(word));
  }

  function create(name, className, text) {
    const node = document.createElement(name);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function matchesFoodKind(item) {
    return venueInLocality(item, foodLocality.value) && matchesFoodCategory(item, state.foodCategory);
  }

  function matchesFood(item) {
    if (!matchesFoodKind(item)) return false;
    if (foodCuisine?.value && !venueMatchesCuisine(item, foodCuisine.value)) return false;
    if (foodBarFormat?.value && !venueMatchesBarFormat(item, foodBarFormat.value)) return false;
    if (foodFormat.value && !venueMatchesFoodFormat(item, foodFormat.value)) return false;
    if (foodService.value && !venueMatchesFoodService(item, foodService.value)) return false;
    const text = strip([item.title, item.address, item.description, item.venueType, categories[item.category], cityLocalities[venueLocality(item)],
      ...venueFoodSearchLabels(item), ...(item.tags || []).map((tag) => cityTags[tag])].join(" "));
    return strip(state.foodSearch).split(/\s+/).every((word) => text.includes(word));
  }

  function updateFoodFilters() {
    const scope = foodLocality.value + ":" + state.foodCategory;
    if (foodFilterScope === scope) return;
    const first = foodFilterScope === undefined;
    foodFilterScope = scope;
    const items = diningDirectory.filter(matchesFoodKind);
    setVenueProfileOptions(foodCuisine, items, FOOD_CUISINES, venueMatchesCuisine, "Любая кухня", first ? queryParams.get("cuisine") : foodCuisine.value);
    setVenueProfileOptions(foodBarFormat, items, BAR_FORMATS, venueMatchesBarFormat, "Любой формат", first ? queryParams.get("barFormat") : foodBarFormat.value);
    setVenueProfileOptions(foodFormat, items, FOOD_FORMATS, venueMatchesFoodFormat, "Любой формат", first ? queryParams.get("format") : foodFormat.value);
    setVenueProfileOptions(foodService, items, FOOD_SERVICES, venueMatchesFoodService, "Любой способ", first ? queryParams.get("service") : foodService.value);
  }

  function hostFor(link) {
    return new URL(link).hostname.replace(/^www\./, "");
  }

  function identity(item) {
    const url = new URL(item.link);
    const slug = url.pathname.replace(/\/+$/, "");
    return hostFor(item.link) + slug + " " + dayKey(item.start);
  }

  function normalizedTitle(item) {
    return hostFor(item.link) + " " + dayKey(item.start) + " " + strip(item.title).replace(/[^\p{L}\p{N}]+/gu, "");
  }

  function mergeSchedule(items, sources) {
    const editorialConcerts = curated.filter((item) => item.category === "concerts");
    const preferredIds = new Map(editorialConcerts.map((item) => [
      concertOccurrenceKey(item),
      item.id
    ]));
    const live = readEvents(mergeConcerts([...items, ...editorialConcerts]).map((item) => {
      if (item.category !== "concerts") return item;
      const key = concertOccurrenceKey(item);
      return preferredIds.has(key) ? { ...item, id: preferredIds.get(key) } : item;
    }));
    const cached = new Set(sources.filter((source) => source.ok || source.cached || source.stale).map((source) => {
      const link = anchorFor(source);
      return link ? hostFor(link) : "";
    }));
    const curatedByUrl = new Map(curated.map((item) => [identity(item), item]));
    const liveIds = new Set(live.map((item) => item.id));
    const curatedByTitle = new Map(curated.map((item) => [normalizedTitle(item), item]));
    return mergeTheatreEvents([
      ...curated.filter((item) => item.category !== "concerts" && !liveIds.has(item.id) && !cached.has(hostFor(item.link))),
      ...live.map((item) => {
        const original = curatedByUrl.get(identity(item)) || curatedByTitle.get(normalizedTitle(item));
        return original ? {...item, id: original.id, description: original.description || item.description} : item;
      })
    ]);
  }

  function priceText(item) {
    if (item.priceLabel) return item.priceLabel;
    if (!Number.isFinite(item.price)) return "";
    return item.price === 0 ? "Бесплатно" : rubles.format(item.price) + " ₽";
  }

  const savedSync = installSavedSync(() => saved, (items) => { saved = items; storeBookmarks(); render(); });

  function toggleBookmark(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    storeBookmarks();
    savedSync.change(id, saved.has(id));
  }

  function storeBookmarks() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      // Bookmarks still work for the current page.
    }
  }

  function card(item, now, place = false) {
    const node = create("article", "listing-card");
    node.dataset.category = categories[item.category] ? item.category : "other";
    const timing = create("div", "listing-time");
    if (place) {
      timing.append(create("strong", "", "Площадка"));
    } else if (isMultiDay(item)) {
      timing.append(create("strong", "", "До " + shortDay.format(item.end)));
      if (item.start > now) timing.append(create("span", "", "С " + shortDay.format(item.start)));
    } else {
      timing.append(create("strong", "", clock.format(item.start)));
      timing.append(create("span", "", shortDay.format(item.start)));
    }
    const content = create("div", "listing-content");
    content.append(create("span", "listing-category", categories[item.category] || "Досуг"));
    content.append(create("h3", "", item.title));
    if (item.category === "concerts") {
      const genres = concertGenres(item).map((genre) => CONCERT_GENRES[genre]).filter(Boolean);
      if (item.localArtist) genres.push("Местные артисты");
      if (genres.length) content.append(create("p", "listing-genres", genres.join(" · ")));
    }
    const details = [item.venue !== item.title ? item.venue : "", item.address].filter(Boolean);
    if (details.length) content.append(create("p", "listing-meta", details.join(" · ")));
    if (item.description) content.append(create("p", "listing-description", item.description));
    if (place && item.scheduleLabel) content.append(create("p", "listing-schedule", item.scheduleLabel));
    if (!place && !isMultiDay(item) && item.start < now) content.append(create("p", "listing-schedule", "Время начала прошло"));
    const price = priceText(item);
    if (price) content.append(create("p", "listing-price", price));
    if (item.availability === "sold_out" && !/билеты.*продан|билетов нет/i.test(item.description || "")) {
      content.append(create("p", "listing-availability", "По афише билеты проданы"));
    }
    const poster = !place && venuePhoto(item, "listing-poster", { decorative: true });
    if (poster) {
      const frame = create("div", "listing-poster-frame venue-card-media");
      frame.append(poster);
      node.append(frame);
    }
    node.append(timing, content, listingActions(item, place));
    return node;
  }

  function listingActions(item, place, foodCard = false) {
    const actions = create("div", "listing-actions");
    const isOrder = foodCard && item.onlineOrder;
    const sourceLabel = foodCard ? (isOrder ? "Заказать ↗" : item.directoryOnly ? "Карточка в 2ГИС ↗" : "Сайт места ↗") :
      item.category === "concerts" ? "Афиша ↗" : "У организатора";
    const official = create("a", "listing-link", sourceLabel);
    official.href = item.link;
    official.target = "_blank";
    official.rel = "noopener noreferrer";
    official.setAttribute("aria-label", (isOrder ? "Заказать в «" : foodCard ? "Открыть сайт «" : "Открыть источник «") + item.title + "»");
    const bookmark = create("button", "bookmark-button");
    bookmark.type = "button";
    const id = idFor(item, place);
    function setBookmarkState() {
      const on = saved.has(id);
      bookmark.setAttribute("aria-pressed", String(on));
      bookmark.setAttribute("aria-label", (on ? "Убрать из сохранённых «" : "Сохранить «") + item.title + "»");
      bookmark.title = on ? "Убрать из сохранённых" : "Сохранить";
      bookmark.textContent = on ? "★" : "☆";
    }
    setBookmarkState();
    bookmark.addEventListener("click", () => {
      toggleBookmark(id);
      if (state.savedOnly) {
        render();
        savedToggle.focus();
      } else {
        setBookmarkState();
        renderCity();
      }
    });
    const detail = cardDetailLink(item, listingDetails.show, "Подробнее", "listing-link listing-detail-link");
    actions.append(detail, official);
    const map = cityMapLink(item);
    if (map && map !== item.link) {
      const directions = create("a", "listing-link map-link", "На карте");
      directions.href = map;
      directions.target = "_blank";
      directions.rel = "noopener noreferrer";
      directions.setAttribute("aria-label", "Открыть в 2ГИС «" + (item.venue || item.title) + "»");
      actions.append(directions);
    }
    actions.append(bookmark);
    return actions;
  }

  function foodCard(item, index = 0) {
    const node = create("article", "food-card");
    node.dataset.category = item.category;
    const cover = venuePhoto(item, "venue-card-photo", { decorative: true, eager: index < 2 && item.category !== "wellness" });
    if (cover) {
      const frame = create("div", "venue-card-media");
      frame.append(cover);
      node.append(frame);
    }
    const body = create("div", "food-card-body");
    body.append(create("span", "food-kind", item.venueType || categories[item.category] || cityKinds[item.category]), create("h3", "", item.title));
    const specialties = [...new Set([...venueCuisineLabels(item).map((label) => label + " кухня"), ...venueBarLabels(item)])]
      .filter((label) => label !== item.venueType);
    if (specialties.length) body.append(create("p", "food-profiles", specialties.join(" · ")));
    const services = venueFoodServiceLabels(item);
    if (services.length) body.append(create("p", "food-profiles", services.join(" · ")));
    const locality = venueLocality(item);
    const address = locality === "nsk" ? item.address : cityLocalities[locality] + " · " + item.address;
    body.append(create("p", "listing-meta", address), create("p", "listing-description", item.description));
    if (item.scheduleLabel) body.append(create("p", "listing-schedule", item.scheduleLabel));
    if (item.guestCheck || item.averageCheck) body.append(create("p", "listing-price", (item.guestCheck ? "По чекам гостей ≈ " : "Средний чек ≈ ") + rubles.format(item.guestCheck || item.averageCheck) + " ₽"));
    else if (item.priceLabel) body.append(create("p", "listing-price", item.priceLabel));
    body.append(listingActions(item, true, true));
    node.append(body);
    return node;
  }

  function renderFood() {
    updateFoodFilters();
    for (const button of foodButtons) {
      button.setAttribute("aria-pressed", String(state.foodCategory === button.dataset.food));
    }
    const visible = diningDirectory.filter(matchesFood);
    foodGrid.replaceChildren(...visible.slice(0, foodLimit).map(foodCard));
    get("food-empty").hidden = Boolean(visible.length);
    get("food-count").textContent = visible.length ? "Показано " + Math.min(visible.length, foodLimit) + " из " + visible.length : "";
    get("food-more").hidden = visible.length <= foodLimit;
    if (activeScreen === "food") {
      const filters = { city: foodLocality.value || "all", cuisine: foodCuisine.value, barFormat: foodBarFormat.value,
        format: foodFormat.value, service: foodService.value, q: state.foodSearch };
      const url = new URL(location.href);
      for (const [key, value] of Object.entries({ ...filters, food: state.foodCategory === "all" ? "" : state.foodCategory })) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (url.href !== location.href) history.replaceState(history.state, "", url);
      const map = new URL(publicAppOrigin());
      map.hash = "map";
      map.searchParams.set("view", "map");
      map.searchParams.set("places", state.foodCategory === "all" ? "food" : state.foodCategory);
      for (const [key, value] of Object.entries(filters)) if (value) map.searchParams.set(key, value);
      foodOpenMap.href = map.href;
      foodOpenMap.hidden = !visible.length;
    }
    if (foodReset) {
      foodReset.hidden = foodLocality.value === "nsk" && !state.foodSearch && state.foodCategory === "all" && foodProfiles.every((control) => !control.value);
    }
  }

  function renderWellness() {
    for (const button of wellnessButtons) button.setAttribute("aria-pressed", String(wellnessKind === button.dataset.wellness));
    const visible = wellnessKind === "family" ? familyLeisure : wellness.filter((item) => !wellnessKind || item.tags?.includes(wellnessKind));
    get("wellness-grid").replaceChildren(...visible.map(foodCard));
  }

  function scheduleSignature(now, list = scheduled(now)) {
    return dayKey(now) + "|" + list.map((item) => item.id + "=" + item.start.getTime() + (item.start < now ? "!" : "")).join("|");
  }

  function showFeed(sources, updatedAt) {
    const details = get("feed-sources");
    const nodes = [];
    const byLabel = new Map();
    for (const source of sources) {
      const earlier = byLabel.get(source.label);
      if (!earlier || (!earlier.ok && source.ok)) byLabel.set(source.label, source);
    }
    for (const source of byLabel.values()) {
      const url = anchorFor(source);
      if (!url) continue;
      const link = create("a", "", source.label);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const row = create("li");
      const info = source.ok ? " · расписание получено" : (source.cached || source.stale) ? " · сохранённая версия" : " · сейчас недоступно";
      row.append(link, document.createTextNode(info));
      nodes.push(row);
    }
    details.replaceChildren(...nodes);
    const date = updatedAt && new Date(updatedAt);
    const current = date && Number.isFinite(date.getTime());
    const fresh = sources.some((source) => source.ok);
    get("feed-label").textContent = current
      ? (fresh ? "Афиши обновлены " : "Сохранённая афиша за ") + checkedTime.format(date)
      : "Источники временно недоступны";
  }

  async function readSchedule(response) {
    if (!response.ok) throw new Error("Schedule unavailable");
    const data = await response.json();
    if (!Array.isArray(data.events) || !Array.isArray(data.sources)) throw new Error("Invalid schedule");
    return data;
  }

  function refreshEveningSchedule(force = false) {
    if (eveningScheduleRequest) return eveningScheduleRequest;
    if (!force && performance.now() - eveningScheduleAttempt < 120_000) return;
    eveningScheduleAttempt = performance.now();
    eveningScheduleRequest = (async () => {
      try {
        const response = await fetchAppApi("/api/events", { headers: { accept: "application/json" }, cache: "no-store" });
        const receivedAt = performance.now();
        const data = await readSchedule(response);
        if (!Number.isSafeInteger(data.serverNow)) throw new Error("Schedule time unavailable");
        eveningSchedule = { events: mergeSchedule(data.events, data.sources), now: data.serverNow, receivedAt };
        eveningScheduleFailed = false;
      } catch {
        eveningScheduleFailed = true;
        await refreshSchedule();
      } finally {
        eveningScheduleRequest = null;
        if (activeScreen === "evening") renderEvening();
      }
    })();
    return eveningScheduleRequest;
  }

  async function refreshSchedule() {
    if (feedLoading || Date.now() - lastRequested < 120_000) return;
    feedLoading = true;
    lastRequested = Date.now();
    try {
      const snapshot = staticEventFeed();
      const options = {headers: {accept: "application/json"}};
      const response = snapshot ? await fetch(snapshot, options) : await fetchAppApi("/api/events", options);
      const data = await readSchedule(response);
      events = mergeSchedule(data.events, data.sources);
      showFeed(data.sources, data.updatedAt);
    } catch {
      const label = get("feed-label");
      if (label.textContent === "Проверяем афиши") label.textContent = "Источники временно недоступны";
    } finally {
      scheduleLoaded = true;
      feedLoading = false;
      render();
      listingDetails.openRequested();
    }
  }

  function emptyMessage(remaining) {
    if (state.savedOnly) return ["Здесь будут сохранённые события", "Отметьте звёздочкой событие или площадку, чтобы вернуться к ним позже."];
    if (!scheduleLoaded) return ["Проверяем афишу", "События появятся после загрузки расписания."];
    if (state.search || state.category !== "all") return ["По этим фильтрам ничего нет", "Попробуйте другое слово или выберите все категории."];
    if (remaining) return ["На эту дату пока нет событий", "Посмотрите другую дату или проверьте расписание площадок ниже."];
    return ["Новых событий в подборке пока нет", "Перейдите на сайт площадки и посмотрите актуальное расписание."];
  }

  function renderAfisha(now, remaining) {
    const today = dayKey(now);
    const visible = remaining.flatMap((item) => {
      if (!matches(item)) return [];
      if (state.savedOnly || inRange(item, state.range, today)) return [item];
      const time = item.starts.find((start) => start >= now && inRange({ ...item, start }, state.range, today));
      return time ? [{ ...item, start: time }] : [];
    }).sort((a, b) => a.start - b.start);
    const visiblePlaces = places.filter((item) => (!item.expires || dayKey(item.expires) >= today) && matches(item, true));
    for (const button of rangeButtons) {
      button.setAttribute("aria-pressed", String(!state.savedOnly && state.range === button.dataset.range));
    }
    for (const button of categoryButtons) {
      button.setAttribute("aria-pressed", String(state.category === button.dataset.category));
    }
    savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
    theatreControls.hidden = !["stage", "musical"].includes(state.category);
    concertControls.hidden = state.category !== "concerts";
    const selectedCategory = categoryButtons.find((button) => button.dataset.category === state.category);
    const categoryLabel = selectedCategory?.textContent;
    const tracks = get("category-controls");
    if (selectedCategory && (selectedCategory.offsetLeft < tracks.scrollLeft ||
        selectedCategory.offsetLeft + selectedCategory.offsetWidth > tracks.scrollLeft + tracks.clientWidth)) {
      tracks.scrollLeft = selectedCategory.offsetLeft - 8;
    }
    get("afisha-title").textContent = state.savedOnly ? "Сохранённое" :
      state.category === "all" ? "Афиша" : state.category === "stage" ? "Театры" : categoryLabel || "Афиша";
    get("saved-places-link").hidden = !state.savedOnly;
    listingGrid.replaceChildren(...visible.map((item) => card(item, now)));
    placeGrid.replaceChildren(...visiblePlaces.map((item) => card(item, now, true)));
    listingGrid.hidden = !visible.length;
    placeGrid.hidden = !visiblePlaces.length;
    get("places").hidden = !visiblePlaces.length;
    const count = visible.length;
    const word = {one: "событие", few: "события", many: "событий", other: "события"}[plural.select(count)];
    get("results-meta").textContent = (state.savedOnly ? "Сохранённые" : rangeLabels[state.range]) + " · " + count + " " + word;
    const empty = get("empty");
    empty.hidden = Boolean(count || visiblePlaces.length);
    if (!count) {
      const [title, description] = emptyMessage(remaining.length);
      get("empty-title").textContent = title;
      get("empty-text").textContent = description;
    }
  }

  function render() {
    const now = new Date();
    const remaining = scheduled(now);
    scheduleKey = scheduleSignature(now, remaining);
    if (activeScreen === "home") get("today-label").textContent = " · " + longDay.format(now);
    if (activeScreen === "afisha") renderAfisha(now, remaining);
    if (activeScreen === "food") renderFood();
    if (activeScreen === "wellness") renderWellness();
    if (activeScreen === "map") renderCity();
    if (activeScreen === "plan") renderPlan();
    if (activeScreen === "evening") renderEvening();
    if (activeScreen === "nearby") renderNearby();
  }

  function loadScreen() {
    if (activeScreen === "evening") {
      refreshEveningSchedule();
      return;
    }
    if (scheduleScreens.has(activeScreen) || new URLSearchParams(location.search).has("place")) refreshSchedule();
  }

  window.addEventListener("hashchange", () => {
    const previous = activeScreen;
    showScreen();
    render();
    loadScreen();
    if (previous !== activeScreen) {
      if (location.hash === "#places" && !get("places").hidden) get("places").scrollIntoView();
      else window.scrollTo(0, 0);
      const heading = get(activeScreen).querySelector("h1, h2");
      if (heading) {
        heading.classList.add("route-heading");
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  });

  rangeButtons.forEach((button) => button.addEventListener("click", () => {
    state.range = button.dataset.range;
    state.savedOnly = false;
    render();
  }));
  categoryButtons.forEach((button) => button.addEventListener("click", () => {
    state.category = button.dataset.category;
    if (state.category === "sports" && state.range === "today") state.range = "week";
    state.savedOnly = false;
    render();
  }));
  for (const control of [genreSelect, concertPrice, concertLocal, theatreSelect]) {
    control.addEventListener("change", render);
  }
  get("share-concerts").addEventListener("click", async () => {
    const url = new URL(publicAppOrigin());
    url.searchParams.set("day", state.range);
    url.searchParams.set("category", "concerts");
    if (genreSelect.value) url.searchParams.set("genre", genreSelect.value);
    if (concertPrice.value) url.searchParams.set("ticket", concertPrice.value);
    if (concertLocal.checked) url.searchParams.set("local", "1");
    url.hash = "afisha";
    const status = get("concert-share-status");
    try {
      const telegram = window.Telegram?.WebApp;
      if (telegram?.initData && telegram.openTelegramLink) {
        telegram.openTelegramLink(telegramShareUrl(url.href, "Концерты в Новосибирске"));
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: "Концерты в Новосибирске", url: url.href });
        return;
      }
      await navigator.clipboard.writeText(url.href);
      status.textContent = "Ссылка скопирована.";
    } catch (error) {
      if (error?.name !== "AbortError") status.textContent = url.href;
    }
  });
  search.addEventListener("input", () => {
    state.search = search.value.trim();
    render();
  });
  foodButtons.forEach((button) => button.addEventListener("click", () => {
    state.foodCategory = button.dataset.food;
    foodLimit = 12;
    renderFood();
  }));
  foodSearch.addEventListener("input", () => {
    state.foodSearch = foodSearch.value.trim();
    foodLimit = 12;
    renderFood();
  });
  for (const control of [foodLocality, ...foodProfiles]) control.addEventListener("change", () => {
    foodLimit = 12;
    renderFood();
  });
  foodReset?.addEventListener("click", () => {
    state.foodCategory = "all";
    state.foodSearch = "";
    foodLocality.value = "nsk";
    foodSearch.value = "";
    for (const control of foodProfiles) control.value = "";
    foodLimit = 12;
    renderFood();
    refreshChoiceSelect(foodLocality);
    for (const control of foodProfiles) refreshChoiceSelect(control);
    foodSearch.focus({ preventScroll: true });
  });
  for (const button of wellnessButtons) button.addEventListener("click", () => {
    wellnessKind = button.dataset.wellness;
    renderWellness();
  });
  get("food-more").addEventListener("click", () => {
    const next = foodLimit;
    foodLimit += 12;
    renderFood();
    foodGrid.children[next]?.querySelector("a")?.focus({ preventScroll: true });
  });
  savedToggle.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    state.category = "all";
    state.search = "";
    state.foodCategory = "all";
    state.foodSearch = "";
    foodLocality.value = "nsk";
    refreshChoiceSelect(foodLocality);
    search.value = "";
    foodSearch.value = "";
    for (const control of foodProfiles) {
      control.value = "";
      refreshChoiceSelect(control);
    }
    render();
  });
  get("clear-filters")?.addEventListener("click", () => {
    state.category = "all";
    state.range = "week";
    state.savedOnly = false;
    state.search = "";
    search.value = "";
    render();
  });

  const miniApp = window.Telegram?.WebApp;
  if (miniApp?.initData) {
    try {
      miniApp.ready();
      miniApp.expand();
    } catch {
      // Browser mode uses the same buttons and links.
    }
  }

  function wireTelegramLink(anchor, url) {
    if (!anchor) return;
    anchor.href = url;
    anchor.hidden = false;
    if (miniApp?.initData && miniApp.openTelegramLink) {
      anchor.addEventListener("click", (event) => {
        try {
          miniApp.openTelegramLink(url);
          event.preventDefault();
        } catch {
          // Leave the ordinary anchor as a fallback.
        }
      });
    }
  }

  async function readStatus() {
    try {
      const response = await fetchAppApi("/api/status", {headers: {accept: "application/json"}});
      if (!response.ok) return;
      const status = await response.json();
      if (!status.telegramEnabled || typeof status.botUsername !== "string") return;
      const username = status.botUsername.replace(/^@/, "");
      if (!/^[a-z][a-z0-9_]{4,31}$/i.test(username)) return;
      const bot = "https://t.me/" + username;
      wireTelegramLink(get("telegram-link"), bot);
      if (typeof status.publicEditor === "string" && /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(status.publicEditor)) {
        wireTelegramLink(get("editor-contact"), "https://t.me/" + status.publicEditor);
      }
      if (!status.venueInboxEnabled) return;
      wireTelegramLink(get("partner-cta"), bot + "?start=venue");
      wireTelegramLink(get("promo-cta"), bot + "?start=promo");
      const loadPartner = get("load-partner");
      if (loadPartner?.tagName === "A") wireTelegramLink(loadPartner, bot + "?start=venue");
      const message = get("telegram-status");
      if (message) message.textContent = "Заявку можно отправить в Telegram.";
    } catch {
      // Live listing links remain available when the bot is not connected.
    }
  }

  get("share-app")?.addEventListener("click", async () => {
    appMenu?.close();
    const shared = new URL(publicAppOrigin()).href;
    const status = get("app-status");
    if (navigator.share) {
      try {
        await navigator.share({title: "Место на сегодня", text: "Куда сходить в Новосибирске", url: shared});
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shared);
      if (status) status.textContent = "Ссылка скопирована.";
    } catch {
      if (status) {
        status.replaceChildren(create("span", "", "Скопируйте ссылку "), create("span", "", shared));
      }
    }
  });

  setInterval(() => {
    if (!document.hidden && scheduleSignature(new Date()) !== scheduleKey) render();
    else if (!document.hidden && activeScreen === "evening") renderEvening();
  }, 60_000);
  setInterval(() => {
    if (!document.hidden) loadScreen();
  }, 10 * 60_000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    if (scheduleSignature(new Date()) !== scheduleKey) render();
    loadScreen();
  });

  async function loadGuestChecks() {
    try {
      const response = await fetchAppApi("/api/place-checks");
      if (!response.ok) return;
      const { checks } = await response.json();
      const byPlace = new Map(checks.map(({place, average, count}) => [place, {average, count}]));
      for (const item of mapItems) {
        const check = byPlace.get(item.id);
        if (check) Object.assign(item, { guestCheck: check.average, guestCheckCount: check.count });
      }
      render();
    } catch {
      // Published price estimates stay available when guest data cannot be loaded.
    }
  }

  updateFoodFilters();
  for (const select of document.querySelectorAll("select")) enhanceChoiceSelect(select);
  render();
  savedSync.start();
  loadGuestChecks();
  listingDetails.openRequested();
  loadScreen();
  readStatus();
})();
