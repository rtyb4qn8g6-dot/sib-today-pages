(() => {
  const home = new URL(document.querySelector(".brand").href);
  const marker = "mestoNavigation";
  const storageKey = "mesto:navigation";
  const maxEdge = 30;
  const interactive = "input, textarea, select, [contenteditable], .city-map-canvas, .detail-photos";
  let memory;
  let tracked;
  let gesture;
  let navigating = false;

  function readNavigation() {
    try {
      return JSON.parse(sessionStorage.getItem(storageKey)) || memory;
    } catch {
      return memory;
    }
  }

  function storeNavigation(record) {
    memory = record;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(record));
    } catch {
      // Same-document swipes still work when session storage is disabled.
    }
  }

  function syncNavigation() {
    navigating = false;
    const record = readNavigation();
    const current = history.state?.[marker];
    if (current) {
      tracked = current;
      if (record?.id !== current.id) storeNavigation({ ...current, end: current.index });
      return;
    }
    const pending = record?.pending;
    const followsLink = pending?.href === location.href && Date.now() - pending.at < 10_000;
    tracked = followsLink
      ? { id: record.id, index: pending.index }
      : { id: crypto.randomUUID(), index: 0 };
    history.replaceState({ ...history.state, [marker]: tracked }, "");
    storeNavigation({ ...tracked, end: tracked.index });
  }

  window.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
        event.altKey || event.shiftKey || link.target && link.target !== "_self" || link.hasAttribute("download")) return;
    const destination = new URL(link.href);
    if (destination.origin !== home.origin || destination.pathname !== home.pathname || destination.href === location.href) return;
    const record = readNavigation();
    storeNavigation({
      ...tracked, end: record?.id === tracked.id ? record.end : tracked.index,
      pending: { href: destination.href, index: tracked.index + 1, at: Date.now() },
    });
  });
  window.addEventListener("popstate", syncNavigation);
  window.addEventListener("hashchange", syncNavigation);
  window.addEventListener("pageshow", syncNavigation);
  syncNavigation();

  function go(direction) {
    if (navigating) return;
    const record = readNavigation();
    const canGo = direction < 0 ? tracked.index > 0 : record?.id === tracked.id && tracked.index < record.end;
    if (canGo) {
      navigating = true;
      history.go(direction);
      setTimeout(() => { navigating = false; }, 700);
    } else if (direction < 0 && location.href !== home.href) {
      location.replace(home.href);
    }
  }

  function contextAt(target, x) {
    if (target.closest?.(interactive) || document.querySelector("dialog[open]:not(#listing-details)")) return null;
    const detail = document.getElementById("listing-details");
    if (detail?.open) return detail.contains(target) ? { detail } : null;
    if (x <= maxEdge) return { direction: -1 };
    if (window.innerWidth - x <= maxEdge) return { direction: 1 };
    return null;
  }

  function touchStart(event) {
    gesture = null;
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    const context = contextAt(event.target, touch.clientX);
    if (!context) return;
    gesture = { ...context, id: touch.identifier, x: touch.clientX, y: touch.clientY };
  }

  function travel(event) {
    if (!gesture) return null;
    const touch = Array.from(event.changedTouches).find(({ identifier }) => identifier === gesture.id);
    return touch && { x: touch.clientX - gesture.x, y: Math.abs(touch.clientY - gesture.y) };
  }

  function touchMove(event) {
    const delta = travel(event);
    if (!gesture || !delta) return;
    const horizontal = Math.abs(delta.x);
    if (event.touches.length !== 1 || (delta.y > 16 && delta.y > horizontal) ||
        (gesture.direction && horizontal > 18 && Math.sign(delta.x) === gesture.direction)) {
      gesture = null;
    } else if (horizontal > 16 && horizontal > delta.y * 1.4 && event.cancelable) {
      event.preventDefault();
    }
  }

  function touchEnd(event) {
    const delta = travel(event);
    const swipe = gesture;
    gesture = null;
    if (!delta || Math.abs(delta.x) < 68 || Math.abs(delta.x) < delta.y * 1.6) return;
    if (swipe.detail) {
      if (!swipe.detail.open || document.querySelector("dialog[open]:not(#listing-details)")) return;
      swipe.detail.close();
    } else {
      if (Math.sign(delta.x) === swipe.direction || document.querySelector("dialog[open]")) return;
      go(swipe.direction);
    }
    if (event.cancelable) event.preventDefault();
  }

  if (matchMedia("(any-pointer: coarse)").matches) document.documentElement.style.overscrollBehaviorX = "none";
  document.addEventListener("touchstart", touchStart, { passive: true });
  document.addEventListener("touchmove", touchMove, { passive: false });
  document.addEventListener("touchend", touchEnd, { passive: false });
  document.addEventListener("touchcancel", () => { gesture = null; });
})();

const EVENTS = [
  {"id":"editor-ice-nutcracker-dec27","title":"Щелкунчик и Мышиный король","venue":"Сибирь-Арена","address":"Немировича-Данченко, 160","category":"family","startsAt":"2026-12-27T15:00:00+07:00","additionalStarts":["2026-12-27T19:00:00+07:00","2026-12-28T15:00:00+07:00","2026-12-28T19:00:00+07:00"],"price":1800,"priceLabel":"1 800–4 500 ₽ по городской афише","description":"Ледовая сказка Ильи Авербуха по Гофману. Билеты и наличие мест проверяйте для выбранного сеанса.","url":"https://welcome-novosibirsk.ru/events/ledovaya_skazka_ili_averbukha_shchelkunchik_i_myshinyy_korol/"},
  {"id":"editor-museum-mirrors-2627","title":"Обычные вещи. Зеркало","venue":"Новосибирский краеведческий музей","address":"Красный проспект, 23","category":"exhibitions","startsAt":"2026-12-26","endAt":"2027-02-28T23:59:59+07:00","price":500,"priceLabel":"500 ₽; школьники, студенты и пенсионеры — 400 ₽","description":"Бронзовые зеркала древней Сибири, китайские и японские изделия, зеркала из домов новониколаевских мещан. Праздничный график уточняйте у музея.","url":"https://welcome-novosibirsk.ru/events/vystavka_obychnye_veshchi_zerkalo/"},
  {"id":"editor-city-new-year-night-2027","title":"Новогодняя ночь","venue":"Театральный сквер","category":"family","startsAt":"2026-12-31T22:00:00+07:00","endAt":"2027-01-01T02:00:00+07:00","overnightSession":true,"description":"Городская праздничная программа у главной ёлки. Начало 31 декабря в 22:00, окончание 1 января в 02:00. Условия входа в городской публикации не указаны.","url":"https://novo-sibirsk.ru/dep/culture/news/482521/"},
  {"id":"editor-progress-christmas-jan6","title":"Рождественская история","venue":"ДК «Прогресс»","address":"Красный проспект, 167","category":"concerts","startsAt":"2027-01-06T17:00:00+07:00","price":0,"description":"Хор, солисты и ансамбль «Киннор» чередуют музыкальные номера с рождественским рассказом. Вход свободный, билеты не нужны. 6+.","url":"https://www.welcome-novosibirsk.ru/events/kontsert_rozhdestvenskaya_istoriya/"},
  {"id":"editor-new-year-post-2026","title":"Новогодняя почта","venue":"Музей связи и техники","address":"Советская, 33","category":"exhibitions","startsAt":"2026-12-09","endAt":"2027-02-21T23:59:59+07:00","price":300,"priceLabel":"300 ₽; школьники, студенты и пенсионеры — 200 ₽","description":"120 праздничных открыток, ёлочные игрушки и детские новогодние костюмы. График посещения смотрите на странице выставки.","url":"https://www.welcome-novosibirsk.ru/events/vystavka_novogodnyaya_pochta/"},
  {"id":"editor-novonikolaevsk-christmas-2026","title":"Рождество в Ново-Николаевске","venue":"Музей на Набережной","address":"Обская, 4","category":"exhibitions","startsAt":"2026-11-28","endAt":"2027-01-31T23:59:59+07:00","url":"https://welcome-novosibirsk.ru/events/vystavka_rozhdestvo_v_novo_nikolaevske/","description":"Как горожане сто лет назад украшали ёлку, накрывали стол и выбирали наряды. Запись на экскурсию и часы работы уточняйте у музея."},
  {"id":"editor-detvora-gr-2026","title":"Детвора со двора. Художники о детях","venue":"Мастерская Татьяны Гребенкиной","address":"Октябрьская, 81","category":"exhibitions","startsAt":"2026-10-27","endAt":"2026-12-27T20:00:00+07:00","url":"https://welcome-novosibirsk.ru/events/vystavka_detvora_so_dvora_khudozhniki_o_detyakh/","description":"Более 40 работ о детстве. По городской афише мастерская работает с 11:00 до 20:00, кроме понедельника."},
  {"id":"editor-doll-miniatures-winter","title":"Новогодние миниатюры","venue":"Арт-галерея «Кукольная коллекция»","address":"Дуси Ковальчук, 250","category":"exhibitions","startsAt":"2026-11-10","endAt":"2027-02-28T23:59:59+07:00","url":"https://welcome-novosibirsk.ru/events/vystavka_novogodnie_miniatyury/","description":"Миниатюрные дома, булочная и зимний дворик Галины Хрисановой-Политанской. Цену и часы посещения уточняйте у галереи."},
  {"id":"editor-ck19-mandrich-dec26","title":"Разговоры запросто. Владимир Мандриченко","venue":"Центр культуры ЦК19","address":"Свердлова, 13","category":"exhibitions","startsAt":"2026-12-10","url":"https://kulturansk.ru/events/vystavki/vystavka-razgovory-zaprosto-vladimir-mandrichenko/","description":"Графика и живопись Владимира Мандриченко. Проверьте часы и билеты у площадки.","endAt":"2027-01-10T23:59:59+07:00"},
  {"id":"editor-myanmar-winter-2627","title":"Тёплое сердце Мьянмы","venue":"Центр «Диалог Сибирь»","address":"Шевченко, 28/1","category":"exhibitions","startsAt":"2026-11-27","url":"https://welcome-novosibirsk.ru/events/fotovystavka_teploe_serdtse_myanmy/","description":"Фотографии о Мьянме и городе-побратиме Мандалае. Вход свободный, воскресенье — выходной. Уточните праздничный график.","endAt":"2027-01-31T23:59:59+07:00","price":0},
  {"id":"editor-terminal-dec20","title":"Терминальский экспресс","venue":"Открытое пространство «Терминал»","address":"Ереванская, 10","category":"family","startsAt":"2026-12-20T15:00:00+07:00","url":"https://www.welcome-novosibirsk.ru/events/festival_puteshestviy_terminalskiy_ekspress/","description":"Новогодняя игра со станциями, заданиями и мастерской сувениров. Участие бесплатное, нужна регистрация по ссылке.","price":0},
  {"id":"editor-elka-n-dec27","title":"Ёлка в городе Н","venue":"Пешая экскурсия с Галиной Жерибиловой","address":"Место встречи уточняйте при записи","category":"excursions","startsAt":"2026-12-27T11:00:00+07:00","url":"https://www.welcome-novosibirsk.ru/excursions/ekskursiya-yelka-v-gorode-n/","description":"Два часа об истории новогодних традиций Новосибирска. Группа от пяти человек, нужна запись.","additionalStarts":["2026-12-30T17:00:00+07:00"],"price":400,"priceLabel":"400 ₽; дети — 200 ₽"},
  {"id":"editor-parks-crafts-dec26","title":"Творчество в парках","venue":"Четыре городских парка","address":"Адрес и время зависят от занятия","category":"workshops","startsAt":"2026-12-03","url":"https://www.welcome-novosibirsk.ru/events/besplatnye_master_klassy_tvorchestvo_v_parkakh/","description":"Серия бесплатных мастер-классов. Это общие даты программы, конкретное занятие выбирайте в расписании по ссылке.","endAt":"2026-12-29T23:59:59+07:00","price":0},
  {
    "id": "editor-ck19-belyaev-dec26",
    "title": "Новые рисунки. Александр Беляев",
    "venue": "Центр культуры ЦК19",
    "address": "Свердлова, 13",
    "category": "exhibitions",
    "startsAt": "2026-11-27",
    "endAt": "2026-12-25T23:59:59+07:00",
    "description": "Графика и эскизы Александра Беляева. Часы работы и условия посещения уточняйте у ЦК19.",
    "url": "https://kulturansk.ru/events/vystavki/vystavka-novye-risunki-aleksandr-belyaev/"
  },
  {
    "id": "editor-money-museum-winter",
    "title": "Время денег",
    "venue": "Музей на Набережной",
    "address": "Обская, 4",
    "category": "exhibitions",
    "startsAt": "2026-06-06",
    "endAt": "2027-01-31T23:59:59+07:00",
    "description": "Банкноты, монеты и старинные сейфы. Воскресенье и понедельник — выходные; посещение по билету в музей.",
    "url": "https://www.welcome-novosibirsk.ru/events/vystavka_vremya_deneg/"
  },
  {
    "id": "editor-gold-patterns-dec19",
    "title": "Золотые узоры Нового года",
    "venue": "Библиотека им. А. В. Луначарского",
    "address": "Жуковского, 106а",
    "category": "workshops",
    "startsAt": "2026-12-19T13:00:00+07:00",
    "description": "Арт-мастерская по мотивам хохломской росписи. Стоимость и доступность уточняйте у билетного оператора.",
    "url": "https://nsk.kassir.ru/obrazovanie/zolotyie-uzoryi-novogo-goda-art-masterskaya"
  },
  {
    "id": "editor-kolyvan-dec19",
    "title": "Колывань купеческая",
    "venue": "Выезд с площади Ленина",
    "address": "Красный проспект, 25",
    "category": "excursions",
    "startsAt": "2026-12-19T10:00:00+07:00",
    "description": "Выездная экскурсия «Гид Сибирь» в Колывань, с возвращением в Новосибирск. Наличие мест уточняйте у организатора.",
    "url": "https://welcome-novosibirsk.ru/excursions/kolyvan-kupecheskaya/"
  },
  {
    "id": "editor-bugakov-tree-dec24",
    "title": "Открытие ёлки в Бугаков-парке",
    "venue": "Бугаков-парк",
    "address": "Ипподромская, 12к1",
    "category": "family",
    "price": 0,
    "startsAt": "2026-12-24T16:00:00+07:00",
    "description": "Семейная программа под открытым небом до 18:00. Вход свободный.",
    "url": "https://welcome-novosibirsk.ru/events/otkrytie_yelki_v_bugakov_parke/"
  },
  {
    id: "plant-nsk-mini-florarium-dec26",
    title: "Мини-флорариум",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-13T12:00:00+07:00",
    price: 1500,
    description: "Соберите композицию с живым растением в небольшой стеклянной бутылочке.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "plant-nsk-conifer-glass-dec26",
    title: "Хвойная композиция в стакане",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-13T14:00:00+07:00",
    additionalStarts: ["2026-12-20T17:00:00+07:00", "2026-12-25T18:30:00+07:00", "2026-12-26T12:00:00+07:00"],
    price: 1900,
    description: "Соберите небольшую новогоднюю композицию из хвои.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "plant-nsk-kids-glass-dec26",
    title: "Новогодняя композиция для детей",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-19T12:00:00+07:00",
    additionalStarts: ["2026-12-23T18:30:00+07:00", "2026-12-26T14:00:00+07:00", "2026-12-30T12:00:00+07:00"],
    price: 1500,
    description: "Детский мастер-класс по сборке праздничной композиции в стакане.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "plant-nsk-table-candles-dec26",
    title: "Настольная композиция со свечами",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-19T14:00:00+07:00",
    additionalStarts: ["2026-12-30T18:00:00+07:00"],
    price: 3900,
    description: "Сделайте праздничную композицию для стола со свечами.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "plant-nsk-fir-wreath-dec26",
    title: "Еловый венок",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-20T18:30:00+07:00",
    price: 5000,
    description: "Соберите новогодний венок из еловых веток.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "plant-nsk-table-tree-dec26",
    title: "Настольная ёлка",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-27T12:00:00+07:00",
    price: 5000,
    description: "Создайте компактную новогоднюю ёлку для стола.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "plant-nsk-bulb-arrangement-dec26",
    title: "Композиция с хвоей и луковичными",
    venue: "PLANT.NSK",
    address: "ул. Советская, 8",
    category: "workshops",
    startsAt: "2026-12-27T18:00:00+07:00",
    price: 5000,
    description: "Соберите зимнюю композицию из хвойных веток и луковичных растений.",
    url: "https://plantsnsk.ru/masterklass"
  },
  {
    id: "ngonb-birch-painting-dec26",
    title: "Берестяные сказки: роспись на спиле",
    venue: "Новосибирская областная научная библиотека",
    address: "ул. Советская, 6, каб. 324",
    category: "workshops",
    startsAt: "2026-12-13T14:00:00+07:00",
    additionalStarts: ["2026-12-17T14:00:00+07:00"],
    price: 500,
    description: "Роспись деревянного спила по мотивам любимых книг. 12+.",
    url: "https://nsk.kassir.ru/obrazovanie/berestyanyie-skazki-rospis-na-spile-master-klass",
    priceLabel: "От 500 ₽"
  },
  {
    id: "nghm-vrubel-collage-dec26",
    title: "Врубель. Жемчужина",
    venue: "Новосибирский государственный художественный музей",
    address: "Красный проспект, 5",
    category: "workshops",
    startsAt: "2026-12-13T12:00:00+07:00",
    price: 2800,
    description: "Занятие изостудии «Палитры» по коллажу и графике.",
    url: "https://nsartmuseum.ru/events/events/detail/vrubel-zhemchuzhina-kollazh-grafika.2/",
    priceLabel: "2 800 ₽ · льготный 2 500 ₽"
  },
  {
    id: "nghm-utrillo-oil-dec26",
    title: "Утрилло. Монмартр",
    venue: "Новосибирский государственный художественный музей",
    address: "Красный проспект, 5",
    category: "workshops",
    startsAt: "2026-12-19T12:00:00+07:00",
    additionalStarts: ["2026-12-20T12:00:00+07:00"],
    price: 2800,
    description: "Напишите городской пейзаж маслом. В стоимость входят материалы.",
    url: "https://nsartmuseum.ru/art-studio-adults",
    priceLabel: "2 800 ₽ · льготный 2 500 ₽"
  },
  {
    id: "nghm-prusov-ornament-dec26",
    title: "Роспись ёлочного шара акрилом",
    venue: "Новосибирский государственный художественный музей",
    address: "Красный проспект, 5",
    category: "workshops",
    startsAt: "2026-12-26T12:00:00+07:00",
    additionalStarts: ["2026-12-27T12:00:00+07:00"],
    description: "Занятие изостудии «Палитры» по росписи новогоднего шара.",
    url: "https://nsartmuseum.ru/art-studio-adults"
  },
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
  turkish: "Турецкая", french: "Французская", ukrainian: "Украинская", hawaiian: "Гавайская", greek: "Греческая",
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
  pizzeria: "Пиццерии", canteen: "Столовые и самообслуживание", shawarma: "Шаурма и донер",
  coffee: "Кофейни",
  snackBar: "Быстрое питание", foodCourt: "Фуд-корты и фуд-холлы",
  cafe: "Кафе", restaurant: "Рестораны", bakery: "Пекарни", burger: "Бургерные", sushi: "Суши и роллы",
};
const FOOD_SERVICES = { dineIn: "Поесть на месте", takeaway: "Самовывоз", delivery: "Доставка" };

function venueFoodFormat(item) {
  if (item.foodFormat) return item.foodFormat;
  if (item.category === "coffee") return "coffee";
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
  const actual = venueFoodFormat(item);
  return actual === format || (format === "snackBar" && ["shawarma", "burger"].includes(actual));
}

function venueEveningOffer(item) {
  if (item.osmFood || venueFoodFormat(item) !== "canteen") return null;
  switch (item.title) {
    case "Солнечный день":
      return {
        label: "Счастливый час · уточнить в филиале",
        description: "Сеть сообщала о скидке 50% на блюда своего приготовления в последний час работы. Например, при закрытии в 22:00 это 21:00–22:00. Актуальность скидки, время и условия карты уточняйте в конкретной столовой.",
        source: "https://ngs.ru/text/food/2022/06/29/71444768/",
        sourceLabel: "Объявление сети от 29 июня 2022",
      };
    case "Вилка Ложка":
      return {
        label: "Счастливый час · скидка 30%",
        description: "Для участников программы лояльности. Покажите карту до оплаты. Время акции и её наличие уточняйте в выбранном кафе.",
        source: "https://vilka-lozhka.ru/faq/",
        sourceLabel: "Условия сети",
      };
    default:
      return null;
  }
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
    averageCheck: 350,
    checkSource: "https://www.restoclub.ru/nsk/place/skuratov-coffee-22",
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
    scheduleLabel: "Ежедневно 12:00–22:00",
    description: "Уличный каток в центре города. Со своими коньками вход бесплатный. Работает прокат.",
    url: "https://parkigoroda-nsk.ru/winter2026-2027/centralniy#katok",
  },
  {
    id: "winter-narymsky",
    title: "Каток в Нарымском сквере",
    category: "winter",
    venueType: "Открытый каток",
    address: "Советская, 93, к. 2 · Нарымский сквер",
    coords: [55.0439, 82.9098],
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "Ежедневно 12:00–21:00",
    description: "Сезонный каток рядом с цирком на месте теннисного корта. Работает прокат.",
    url: "https://novosib-sport.ru/index.php?menu=18669",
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
    scheduleLabel: "Ежедневно 10:00–19:00",
    description: "Открытый каток в Советском районе. Работает прокат коньков. Режим зависит от погоды.",
    url: "https://parkigoroda-nsk.ru/winter2026-2027/obskoe",
  },
  {
    id: "winter-pervomayskiy",
    title: "Каток в Первомайском парке",
    category: "winter",
    venueType: "Открытый каток",
    address: "Маяковского, 5А",
    tags: ["outdoor-ice", "outdoors"],
    description: "Сезонная площадка возле аттракциона «Автодром». Для катания понадобятся свои коньки.",
    url: "https://t.me/gorodskieparki/9838",
  },
  {
    id: "winter-arena-park",
    title: "Каток в парке «Арена»",
    category: "winter",
    venueType: "Открытый каток",
    address: "Немировича-Данченко, 162Б",
    region: "left",
    tags: ["outdoor-ice", "outdoors"],
    description: "Ледовая дорожка под открытым небом вокруг новогодней ёлки с панорамой города. Работает прокат.",
    url: "https://parkigoroda-nsk.ru/winter2026-2027/arena#katok",
  },
  {
    id: "winter-birch-grove",
    title: "Каток в Берёзовой роще",
    category: "winter",
    venueType: "Открытый каток",
    address: "Планетная, 53",
    tags: ["outdoor-ice", "outdoors"],
    description: "Сезонная площадка в городском парке. Есть прокат коньков, рядом лыжная трасса и горки.",
    url: "https://parkigoroda-nsk.ru/winter2026-2027/berezovay#katok",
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
    scheduleLabel: "Ежедневно 12:00–21:00",
    url: "https://novosib-sport.ru/index.php?menu=18678",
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
    description: "Ледовая дорожка длиной 600 м на нижнем променаде, рядом с метро «Речной вокзал». Есть тёплый пункт проката.",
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
    description: "Ищи каток «ЛёдФеста» у парковки Больших Терм. Рядом тёплая раздевалка и прокат коньков. Перед поездкой сверь график фестиваля.",
    tags: ["outdoor-ice", "outdoors"],
    scheduleLabel: "С 19 декабря · 12:00–20:00",
    url: "https://hvoya-park.ru/zimniy-festival",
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
    state: "open", checkedOn: "2026-12-19", source: "https://parkigoroda-nsk.ru/winter2026-2027/centralniy#katok",
    note: "Сезон открыт 7 декабря. Ежедневно 12:00–22:00, прокат до 21:00. Вход со своими коньками бесплатный, прокат для взрослых 163 ₽/ч."
  },
  "winter-narymsky": {
    state: "open", checkedOn: "2026-12-18", source: "https://novosib-sport.ru/index.php?menu=18669",
    note: "Открыт 10 декабря. Ежедневно 12:00–21:00, работает прокат."
  },
  "winter-zatulinsky": {
    state: "open", checkedOn: "2026-12-05", source: "https://t.me/gorodskieparki/9788",
    note: "По анонсу Дирекции городских парков, сезон стартует 5 декабря. Текущие часы катания уточняй у парка."
  },
  "winter-ob-sea": {
    state: "open", checkedOn: "2026-12-18", source: "https://parkigoroda-nsk.ru/winter2026-2027/obskoe",
    note: "Дирекция парков публикует режим 10:00–19:00 ежедневно. При −25 °C каток закрыт. Вход со своими коньками 150 ₽ за день."
  },
  "winter-pervomayskiy": {
    state: "unconfirmed", checkedOn: "2026-12-19", source: "https://t.me/gorodskieparki/9838",
    note: "Открытие было назначено на 18 декабря в 17:00. Объявленный режим — 11:00–22:00 ежедневно. Нужны свои коньки. Перед визитом уточни работу льда у парка."
  },
  "winter-arena-park": {
    state: "open", checkedOn: "2026-12-19", source: "https://parkigoroda-nsk.ru/winter2026-2027/arena#katok",
    note: "Дирекция парков объявила об открытии 14 декабря. Актуальные часы, условия катания и проката — на странице парка."
  },
  "winter-birch-grove": {
    state: "open", checkedOn: "2026-12-18", source: "https://max.ru/nsk_adm/AaJZe2cbdIw",
    note: "Мэрия сообщила 9 декабря, что ледовая площадка и прокат работают. График и тарифы публикует Дирекция городских парков."
  },
  "winter-chkalovets": {
    state: "open", checkedOn: "2026-12-18", source: "https://novosib-sport.ru/index.php?menu=18678",
    note: "Открыт 11 декабря. Ежедневно 12:00–21:00, работает прокат."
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
    state: "open", checkedOn: "2026-12-19", source: "https://katok54.ru/",
    note: "Каток длиной 600 м работает с декабря. Пн–пт 11:00–22:00, сб–вс 10:00–22:00. Со своими коньками 200 ₽ за день, прокат — взрослые 380 ₽/ч, дети 280 ₽/ч."
  },
  "winter-berdsk-ice-palace": { state: "sessions", checkedOn: "2026-12-05", source: "https://berdsk.ledokat.ru/" },
  "winter-berdsk-hvoya": {
    state: "open", checkedOn: "2026-12-19", source: "https://hvoya-park.ru/zimniy-festival",
    note: "С 19 декабря каток работает с 12:00 до 20:00. Со своими коньками вход бесплатный. До 19 декабря включительно прокат бесплатный, с 20 декабря — 200 ₽ за пару в час. 21 декабря аттракционы переезжают на «Берег», каток остаётся у терм."
  },
  "winter-koltsovo-ice": {
    state: "sessions", checkedOn: "2026-12-05", source: "https://t.me/s/lskkolcovo",
    note: "Перед поездкой проверь объявление о массовом катании. Возможность проката уточняй у комплекса."
  },
  "winter-koltsovo-park-ice": {
    state: "unconfirmed", checkedOn: "2026-12-18", source: "https://parkkolcovo.ru/news/data-otkryitiya-zimnego-sezona/",
    note: "Парк анонсировал начало проката коньков на 12 декабря. Готовность льда и график катания уточняй перед поездкой."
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
    state: "open", checkedOn: "2026-12-18", source: "https://katok.spartak-nsk.ru/",
    note: "Каток принимает посетителей. Пн — выходной, вт–чт 16:00–21:00, пт 16:00–22:00, сб 11:00–22:00, вс 11:00–21:00. Выдача коньков заканчивается за час до закрытия."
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
    averageCheck: 600,
    checkSource: "https://www.restoclub.ru/nsk/place/skuratov-coffee-24",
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
    averageCheck: 1000,
    checkSource: "https://www.restoclub.ru/nsk/place/testu-mesto",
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

const FOOD_EXPANSION_LOCALITIES = {
  "verkh-tula": "Верх-Тула", linevo: "Линёво", talmenka: "Тальменка",
};

const FOOD_EXPANSION_VENUES = [
  {
    id: "nsk-vah-kakoe-pesto", title: "Вах, какое песто!", category: "dining", venueType: "Ресторан",
    address: "Ядринцевская, 14", coords: [55.032706, 82.920899], cuisines: ["georgian", "italian"],
    foodServices: ["dineIn", "delivery"], tags: ["grill"],
    url: "https://vahpesto.ru/", aliases: ["Мишико", "Mishiko"],
    description: "Грузинская и итальянская кухня в одном меню. Готовят хинкали, блюда на гриле и пасту с песто из кинзы и грецких орехов.",
  },
  {
    id: "nsk-petra-rooftop", title: "Petra Rooftop", category: "dining", venueType: "Панорамный ресторан", foodFormat: "restaurant",
    address: "Спартака, 5/1, 6 этаж", coords: [55.019254, 82.918428], aliases: ["Петра Руфтоп", "Петра Руф"], cuisines: ["european", "signature"], barFormats: ["cocktail"],
    foodServices: ["dineIn"], tags: ["views"], url: "https://biscuit-house.ru/petrarooftop",
    galleryUrl: "https://t.me/petrarooftop", galleryLabel: "Фото и новости в Telegram",
    averageCheck: 2500, checkSource: "https://www.restoclub.ru/nsk/place/petra-rooftop",
    description: "Ресторан на шестом этаже с панорамой центра, европейским меню и коктейльной картой.",
  },
  {
    id: "nsk-poke-top-gorkogo", title: "Poke Top", category: "dining", venueType: "Гастробар", foodFormat: "restaurant",
    address: "Максима Горького, 81", aliases: ["Поке Топ"], coords: [55.027993, 82.92713], cuisines: ["panasian", "japanese", "vietnamese", "thai"],
    barFormats: ["gastro", "cocktail"], foodServices: ["dineIn"],
    url: "https://poketoprest.ru/", averageCheck: 1800, checkSource: "https://poketoprest.ru/", checkCredit: "По данным ресторана",
    description: "Поке, роллы и азиатские супы в историческом деревянном доме на Горького. У бара есть коктейльная карта.",
  },
  ...[
    ["marksa", "проспект Карла Маркса, 29"],
    ["vokzalnaya", "Вокзальная магистраль, 4А"],
    ["krasny-28", "Красный проспект, 28"],
    ["guryevskaya", "Гурьевская, 55"],
    ["krasny-188", "Красный проспект, 188"],
    ["krasny-31", "Красный проспект, 31"],
    ["krasny-77", "Красный проспект, 77Б, корп. 2"],
    ["krasny-96", "Красный проспект, 96"],
    ["zyryanovskaya", "Зыряновская, 32/1"],
    ["koshurnikova", "Кошурникова, 7/2"],
  ].map(([slug, address]) => ({
    id: "nsk-bezumno-" + slug, title: "Безумно. Крутая шаурма", category: "dining", venueType: "Шаурмичная",
    foodFormat: "shawarma", address, foodServices: ["takeaway", "delivery"],
    url: "https://t.me/bezumnonsk", description: "Шаурма и закуски. Меню и список филиалов публикует сеть.",
  })),
  ...[
    ["nsk", "bogatkova", "Бориса Богаткова, 182"],
    ["nsk", "titova", "Титова, 242"],
    ["nsk", "zarichnaya", "Заречная, 17"],
    ["nsk", "magistralnaya", "Магистральная, 12, Пашино"],
    ["academy", "bulvar-molodezhi", "бульвар Молодёжи, 15"],
    ["berdsk", "krasnaya-sibir", "Красная Сибирь, 123"],
    ["berdsk", "lenina", "Ленина, 56"],
    ["iskitim", "yubileynaya", "Юбилейная, 10"],
    ["ob", "lomonosova", "Ломоносова, 42"],
    ["ob", "oktyabrskaya", "Октябрьская, 2/4"],
    ["krasnoobsk", "246", "Краснообск, 246"],
    ["koltsovo", "17", "Кольцово, 17"],
    ["kolyvan", "moskovskaya", "Московская, 37В"],
    ["verkh-tula", "sovetskaya", "Советская, 1А, корп. 1"],
    ["linevo", "kommunisticheskiy", "Коммунистический проспект, 1"],
    ["talmenka", "kirova", "Кирова, 96А"],
  ].map(([locality, slug, address]) => ({
    id: "sushi-vostok-" + locality.toLowerCase() + "-" + slug,
    title: "Суши Восток", category: "dining", venueType: "Суши и роллы", foodFormat: "sushi",
    cuisines: ["japanese"], foodServices: ["delivery"], locality, address,
    url: "https://m.sushivostok.com/contacts/", onlineOrder: true,
    description: "Филиал сети доставки роллов. Зону доставки и условия получения заказа можно уточнить по адресу филиала.",
  })),
];

const EXTRA_FOOD_CHAINS = [
  {
    key: "skuratov", title: "Skuratov Coffee", category: "coffee", venueType: "Кофейня",
    url: "https://skuratovcoffee.ru/nsk", description: "Кофейня с зерном собственной обжарки, фильтр-кофе и сезонными напитками.",
    branches: [
      ["mega", "Ватутина, 107, ТЦ «Мега»"],
      ["krasny-159", "Красный проспект, 159", [55.060172, 82.911578]],
      ["moskovskaya", "Московская, 77"],
      ["kommunisticheskaya", "Коммунистическая, 40"],
      ["krasny-220", "Красный проспект, 220"],
    ],
  },
  {
    key: "akademiya-kofe", title: "Академия Кофе", category: "coffee", venueType: "Кофейня",
    url: "https://deliverynsk.akademiacoffee.com/information/delivery-and-payment",
    description: "Кофе, сезонные напитки и блюда к завтраку. Сеть принимает заказы на самовывоз.", foodServices: ["takeaway"],
    branches: [
      ["marksa", "проспект Карла Маркса, 47", [54.990542, 82.908194]],
      ["vokzalnaya", "Вокзальная магистраль, 16"],
      ["morskoy", "Морской проспект, 2", null, "academy"],
      ["dusi", "Дуси Ковальчук, 179/2", [55.060331, 82.913499]],
      ["ippodromskaya", "Ипподромская, 8", [55.01948, 82.931973]],
      ["gogolya", "Гоголя, 33/1", [55.04399, 82.935379]],
      ["bolshevistskaya", "Большевистская, 108"],
      ["zheleznodorozhnaya", "Железнодорожная, 18", [55.046712, 82.906777]],
    ],
  },
  {
    key: "chashka-kofe", title: "Чашка кофе", category: "coffee", venueType: "Кофейня-ресторан",
    url: "https://chashkacoffee.ru/", description: "Кофейня с завтраками, десертами и полноценным меню горячих блюд.",
    foodServices: ["dineIn"],
    branches: [
      ["morskoy", "Морской проспект, 54", [54.835233, 83.097333], "academy"],
      ["apartville", "Кошурникова, 22/5"],
      ["zoo", "Жуковского, 100/5", [55.057497, 82.887936]],
      ["arena", "Немировича-Данченко, 162Б", [54.995642, 82.927644]],
      ["aura", "Военная, 5, ТРЦ «Аура»"],
      ["galereya", "Гоголя, 13, ТРЦ «Галерея»"],
      ["krasny", "Красный проспект, 22", [55.023437, 82.922764]],
      ["lenina", "Ленина, 12/2", [55.029618, 82.913092]],
    ],
  },
  {
    key: "green-house", title: "Green House", category: "coffee", venueType: "Кофейня",
    url: "https://grnhs.ru/coffee-shops", description: "Кофейня сети Green House с эспрессо и сезонными напитками.",
    branches: [
      ["krasny-17", "Красный проспект, 17", [55.026266, 82.920999]],
      ["sibir-mall", "Фрунзе, 238, ТРЦ «Сибирский Молл»"],
      ["sovetskaya", "Советская, 54"],
      ["infinity", "Красный проспект, 325"],
    ],
  },
  {
    key: "hochu-puri", title: "Хочу Пури", category: "dining", venueType: "Ресторан", cuisines: ["georgian"],
    url: "https://hochupuri.com/contacts.html", description: "Грузинский ресторан с выпечкой, хинкали и блюдами на огне.",
    branches: [["aura", "Военная, 5, 4 этаж"]],
  },
  {
    key: "perchini", title: "Перчини", category: "dining", venueType: "Ресторан", cuisines: ["italian"],
    description: "Итальянские блюда, паста и пицца. Меню и бронь доступны на сайте сети.",
    url: "https://www.perchini.ru/trts-royyal-park/",
    branches: [["royal-park", "Красный проспект, 101"], ["edem", "Кутателадзе, 4/4", null, "academy", "https://perchini.ru/?menu=main&rest=7"]],
  },
  {
    key: "sunny-new", title: "Солнечный день", category: "dining", venueType: "Столовая", foodFormat: "canteen",
    url: "https://xn--80aaahie3bcsbhg5aip8e4g.xn--p1ai/", cuisines: ["russian", "home"], foodServices: ["dineIn"],
    description: "Кафе самообслуживания с домашними завтраками, супами, гарнирами и горячими блюдами.",
    branches: [
      ["galereya", "Гоголя, 13, 4 этаж", null, null, "https://galereya-novosibirsk.ru/catalog/solnechnyy-den/"],
      ["holodilnaya", "Холодильная, 31", [55.052356, 82.882078]],
      ["krasny-66", "Красный проспект, 66", [55.040773, 82.918022]],
      ["kontinent", "Троллейная, 130А", [54.966335, 82.853052]],
      ["koptuga", "проспект Академика Коптюга, 4", [54.84617, 83.103663], "academy"],
    ],
  },
];

FOOD_EXPANSION_VENUES.push(
  ...EXTRA_FOOD_CHAINS.flatMap(({key, branches, ...profile}) => branches.map(([name, address, coords, locality, source]) => ({
    ...profile, id: key + "-" + name, address, coords, locality, url: source || profile.url,
  }))),
  ...[
    ["surf-sovetskaya", "Surf Coffee", "Советская, 12", "https://www.surfcoffee.ru/nsk", [55.025958, 82.917857]],
    ["travelers-krasny-65", "Traveler’s Coffee", "Красный проспект, 65", "https://travelers-coffee.com/russian_cities/novosibirsk", [55.043036, 82.916522]],
    ["travelers-remix", "Traveler’s Coffee", "Мусы Джалиля, 14", "https://travelers-coffee.com/russian_cities/novosibirsk", null, "academy"],
  ].map(([id, title, address, url, coords, locality]) => ({ id, title, address, url, coords, locality, category: "coffee", venueType: "Кофейня" })),
  ...[
    ["sem-ugov", "На семи югах", "Гоголя, 13, ТРЦ «Галерея»", "https://na7ugah.rest/", ["georgian", "mediterranean", "turkish", "greek", "italian"]],
    ["hamovniki-aura", "Хамовники", "Военная, 5, ТРЦ «Аура»", "https://barhamovniki.ru/about/contacts/", ["european"]],
    ["marco-polo-akadem", "Marco Polo", "Академгородок, Ильича, 10", "https://dnkfood.ru/rest3", []],
    ["schaste-tutto", "Счастье Тутто", "Вокзальная магистраль, 16", "https://www.restoclub.ru/nsk/place/schaste-tutto", ["italian"]],
    ["mama-margarita-kontinent", "Мама Маргарита", "Троллейная, 130А", "https://www.mamamargarita.ru/", ["italian"]],
    ["mama-doma-uritskogo", "Мама Дома", "Урицкого, 6", "https://foodfestival.ru/restaurant/mama-doma/", ["siberian"]],
    ["midiynoe-krasny", "Мидийное место", "Красный проспект, 47", "https://midiynoe-mesto.ru/", []],
    ["midiynoe-marksa", "Мидийное место", "площадь Карла Маркса, 2", "https://midiynoe-mesto.ru/", []],
    ["tomyum-aura", "TomYumBar", "Военная, 5, ТРЦ «Аура»", "https://tomyumbar.ru/", ["panasian"]],
  ].map(([id, title, address, url, cuisines]) => ({ id, title, address, url, cuisines, category: "dining", venueType: "Ресторан", foodServices: ["dineIn"] })),
  {
    id: "trapeza-koroleva", title: "Трапеза", address: "Королёва, 40, корп. 128",
    url: "https://orgzz.ru/novosibirsk/co/trapeza/1761277", directoryOnly: true,
    category: "dining", venueType: "Кафе самообслуживания", foodFormat: "canteen",
    description: "Кафе самообслуживания на первом этаже. Режим работы уточняйте по карточке.",
  },
);

const OSM_FOOD_DATA = {"attribution":"© OpenStreetMap contributors","copyright":"https://www.openstreetmap.org/copyright","license":"https://opendatacommons.org/licenses/odbl/1-0/","source":"https://download.openstreetmap.fr/extracts/russia/siberian_federal_district/","snapshot":"2026-12-11T00:13:51Z","localities":{"barabinsk":"Барабинск","berdsk":"Бердск","bolotnoye":"Болотное","chany":"Чаны","cherepanovo":"Черепаново","chistoozyornoye":"Чистоозёрное","gorny":"Горный","iskitim":"Искитим","kamenushka":"Каменушка","karasuk":"Карасук","kochenevo":"Коченёво","koltsovo":"Кольцово","kolyvan":"Колывань","krasnoobsk":"Краснообск","krasnozerskoye":"Краснозёрское","kuibyshev":"Куйбышев","kupino":"Купино","maslyanino":"Маслянино","nsk":"Новосибирск","ob":"Обь","ordynskoye":"Ордынское","osm-place-1054438959":"Зональный","osm-place-1070687903":"Кирза","osm-place-1095809426":"Труновское","osm-place-1114307046":"Октябрьское","osm-place-1123520658":"3293 км","osm-place-1123520661":"Кордон","osm-place-1123644057":"Рогалёво","osm-place-1123644065":"Филиппово","osm-place-1123694956":"Южный","osm-place-1123694957":"Пригородный","osm-place-13105700821":"Елфимово","osm-place-280352878":"Кочки","linevo":"Линёво","osm-place-281433268":"Каргат","osm-place-281433500":"Чулым","osm-place-282927019":"Масляха","osm-place-284157569":"Скала","osm-place-289464809":"Криводановка","osm-place-290215681":"Здвинск","osm-place-3018154959":"Тарышта","osm-place-310421062":"Красный Яр","osm-place-310421073":"Верх-Ирмень","osm-place-310421119":"Ярково","osm-place-313668799":"Веселовское","osm-place-313668846":"Лотошное","osm-place-325566712":"Новый Шарап","osm-place-332066989":"Сокур","osm-place-378946471":"Ковалево","osm-place-378946518":"Белехта","osm-place-378946524":"Кошкуль","osm-place-378946533":"Устьянцево","osm-place-378946543":"Новогутово","osm-place-384745123":"Петровский","osm-place-384745144":"Майское","osm-place-430034271":"Журавлёво","osm-place-472661744":"Прокудское","osm-place-517898588":"Владимировское","osm-place-5915361733":"Старый Искитим","osm-place-608085078":"Садовый","osm-place-610468592":"Озёрный","osm-place-627575059":"Верх-Коён","osm-place-662356600":"Лебедевский","osm-place-663979358":"Довольное","osm-place-667953317":"Мошково","osm-place-677283717":"Мочище","osm-place-6906201902":"Северотатарское","osm-place-691178974":"Элитный","osm-place-691178979":"Раздольное","osm-place-691178983":"Октябрьский","osm-place-720423420":"Каинская Заимка","osm-place-747870437":"Зимовье","osm-place-747999169":"Мамоново","osm-place-748002678":"Пайвино","osm-place-748035413":"Безменово","osm-place-748035449":"Лушниково","osm-place-748072694":"Койниха","osm-place-748845608":"Абрашино","osm-place-748857811":"Тула","osm-place-748931629":"Степной","osm-place-751147345":"Лебедёвка","osm-place-751170223":"Чернореченский","osm-place-763222704":"Красный Яр","osm-place-817068887":"Калиновский","osm-place-824053642":"Ояш","osm-place-877596210":"Вороново","osm-place-877596254":"Бурлиха","osm-place-890014199":"Киевка","osm-place-890014807":"Егоровка","osm-place-890083736":"Кандаурово","osm-place-890133231":"Катково","osm-place-890133514":"Севастьяновка","osm-place-895932109":"Иткуль","osm-place-895932314":"Большеникольское","osm-place-895932694":"Михайловский","osm-place-911959278":"Северное","osm-place-945917343":"Плотниково","osm-place-945973764":"Сушиха","osm-place-945973774":"Вагайцево","osm-place-959195005":"Павлово","tatarsk":"Татарск","toguchin":"Тогучин"},"venues":[{"id":"osm-node-7500894785","title":"Doner House","locality":"barabinsk","kind":"fast_food","coords":[55.351008,78.351394]},{"id":"osm-node-13327895635","title":"Друзья","locality":"barabinsk","kind":"cafe","coords":[55.35012,78.35105],"address":"улица Луначарского, 151"},{"id":"osm-node-4461757989","title":"Жемчужина","locality":"barabinsk","kind":"cafe","coords":[55.348331,78.356299],"address":"улица Комарова, 16"},{"id":"osm-node-11984933769","title":"Кофетерий","locality":"barabinsk","kind":"fast_food","coords":[55.357417,78.349226],"address":"Водопроводный переулок, 2А"},{"id":"osm-way-189226945","title":"Люсия","locality":"barabinsk","kind":"cafe","coords":[55.354373,78.367168],"address":"улица Карла Маркса, 4/1"},{"id":"osm-node-3765266143","title":"Clever Irish Pub","locality":"berdsk","kind":"pub","coords":[54.763476,83.095592],"address":"улица Ленина, 29","cuisine":"international"},{"id":"osm-node-14243898708","title":"Coffee Cat","locality":"berdsk","kind":"cafe","coords":[54.764863,83.080262],"address":"улица Ленина, 6/1","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-4983033186","title":"Coffee Room","locality":"berdsk","kind":"cafe","coords":[54.765695,83.086395],"address":"улица Ленина, 12/1","cuisine":"coffee"},{"id":"osm-node-11420308858","title":"Live Pub 112","locality":"berdsk","kind":"pub","coords":[54.756313,83.116445],"address":"улица Ленина, 112"},{"id":"osm-node-13120580935","title":"OverDrive Taproom&Shop","locality":"berdsk","kind":"bar","coords":[54.747462,83.060037],"address":"улица Красная Сибирь, 115"},{"id":"osm-node-10964768808","title":"Академия Кофе","locality":"berdsk","kind":"cafe","coords":[54.758781,83.107952],"address":"улица Ленина, 90 корпус 1"},{"id":"osm-node-9938645014","title":"Академия Кофе","locality":"berdsk","kind":"fast_food","coords":[54.758536,83.109303],"address":"улица Ленина, 90","cuisine":"coffee_shop"},{"id":"osm-way-168948991","title":"Акваленд","locality":"berdsk","kind":"restaurant","coords":[54.785006,83.078161],"address":"2-я Лесная улица, 5/2 к1"},{"id":"osm-way-226825741","title":"Алина","locality":"berdsk","kind":"restaurant","coords":[54.766323,83.08655],"address":"улица Ленина, 13А","cuisine":"kebab"},{"id":"osm-node-895292811","title":"Аригато суши","locality":"berdsk","kind":"fast_food","coords":[54.771862,83.078792],"address":"улица Попова, 9А","cuisine":"sushi"},{"id":"osm-node-895259000","title":"Вилка-ложка","locality":"berdsk","kind":"cafe","coords":[54.763501,83.095913],"address":"улица Ленина, 29"},{"id":"osm-node-4436161847","title":"Вкусно — и точка","locality":"berdsk","kind":"fast_food","coords":[54.763639,83.110523],"cuisine":"burger","takeaway":"yes"},{"id":"osm-node-4905972760","title":"Вкусно — и точка","locality":"berdsk","kind":"fast_food","coords":[54.763825,83.110169],"cuisine":"burger","takeaway":"yes"},{"id":"osm-node-942632429","title":"Восточная кухня","locality":"berdsk","kind":"cafe","coords":[54.769356,83.102801],"address":"Вокзальная улица, 2/4"},{"id":"osm-node-10976285851","title":"Времена года","locality":"berdsk","kind":"restaurant","coords":[54.72106,83.025264],"address":"улица Зеленая Роща, 10/1"},{"id":"osm-node-942632434","title":"Горячие беляши","locality":"berdsk","kind":"fast_food","coords":[54.759262,83.117637],"cuisine":"regional"},{"id":"osm-node-12361279225","title":"Додо Пицца","locality":"berdsk","kind":"fast_food","coords":[54.758829,83.108826],"address":"улица Ленина, 90","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-way-316329798","title":"Дядя Дёнер","locality":"berdsk","kind":"fast_food","coords":[54.74701,83.047362]},{"id":"osm-node-11873795109","title":"Инь-Янь","locality":"berdsk","kind":"fast_food","coords":[54.770324,83.098032],"address":"Северный микрорайон, 11","cuisine":"sushi"},{"id":"osm-node-11978525370","title":"Лисья нора","locality":"berdsk","kind":"restaurant","coords":[54.727102,83.034161],"address":"Зеленая Роща, 15, корпус 9"},{"id":"osm-node-10886222854","title":"Мята","locality":"berdsk","kind":"cafe","coords":[54.758247,83.09778],"address":"улица Островского, 61"},{"id":"osm-node-1147576168","title":"Наш дворик","locality":"berdsk","kind":"bar","coords":[54.762785,83.090463]},{"id":"osm-node-1132163444","title":"Охотник","locality":"berdsk","kind":"pub","coords":[54.757085,83.103591],"address":"улица Островского, 69/1"},{"id":"osm-node-894162050","title":"Пивная лагуна","locality":"berdsk","kind":"pub","coords":[54.757565,83.110716],"address":"улица Ленина, 96"},{"id":"osm-node-894162401","title":"Пивной двор","locality":"berdsk","kind":"pub","coords":[54.759515,83.106137],"address":"улица Ленина, 56"},{"id":"osm-node-894174601","title":"Пивной ларёк","locality":"berdsk","kind":"pub","coords":[54.750379,83.117104]},{"id":"osm-node-1137062869","title":"Пивной магазин","locality":"berdsk","kind":"pub","coords":[54.749304,83.111802],"address":"улица Маяковского, 195"},{"id":"osm-node-1137062845","title":"Пионер","locality":"berdsk","kind":"cafe","coords":[54.757022,83.116396],"address":"улица Ленина, 89/8"},{"id":"osm-node-1137062851","title":"ПроКофий","locality":"berdsk","kind":"cafe","coords":[54.757035,83.116514],"address":"улица Ленина, 89/8"},{"id":"osm-node-8847691217","title":"Сандор","locality":"berdsk","kind":"restaurant","coords":[54.771816,83.078694],"address":"улица Попова, 9А"},{"id":"osm-node-942632426","title":"Свежий хлеб","locality":"berdsk","kind":"bakery","coords":[54.756219,83.11678]},{"id":"osm-node-1650164351","title":"Сладкая Дюжина","locality":"berdsk","kind":"bakery","coords":[54.76225,83.099438],"address":"улица Ленина, 33"},{"id":"osm-node-1141712378","title":"Смайл сити","locality":"berdsk","kind":"cafe","coords":[54.758706,83.108465],"address":"улица Ленина, 90"},{"id":"osm-way-181734299","title":"Столовая","locality":"berdsk","kind":"cafe","coords":[54.725723,83.028422],"address":"улица Зелёная Роща, 11/8"},{"id":"osm-node-11414511452","title":"Суши маке","locality":"berdsk","kind":"fast_food","coords":[54.751073,83.062552],"address":"улица Красная Сибирь, 120А","cuisine":"sushi"},{"id":"osm-node-1137062798","title":"Тартуга","locality":"berdsk","kind":"cafe","coords":[54.760306,83.107974],"address":"улица Максима Горького, 4"},{"id":"osm-node-11101285605","title":"Хочу Хинкал","locality":"berdsk","kind":"fast_food","coords":[54.763494,83.095753],"address":"улица Ленина, 29"},{"id":"osm-node-4308336966","title":"Хуторок","locality":"berdsk","kind":"cafe","coords":[54.750035,83.14591],"address":"Барнаульская улица, 19"},{"id":"osm-way-185934980","title":"Автотурист","locality":"bolotnoye","kind":"cafe","coords":[55.646087,84.361031],"address":"Новосибирское шоссе, 3"},{"id":"osm-way-390803732","title":"в гостях у Сони","locality":"bolotnoye","kind":"cafe","coords":[55.671138,84.395151]},{"id":"osm-node-5071281411","title":"Газпромнефть","locality":"bolotnoye","kind":"fast_food","coords":[55.646188,84.357471],"address":"Новосибирское шоссе, 6","takeaway":"yes"},{"id":"osm-node-9315350422","title":"Двойной эспрессо","locality":"bolotnoye","kind":"cafe","coords":[55.646885,84.359033],"address":"Новосибирское шоссе, 7","takeaway":"yes"},{"id":"osm-way-185955116","title":"Жемчужина","locality":"bolotnoye","kind":"cafe","coords":[55.671152,84.394812],"address":"Московская улица, 9А"},{"id":"osm-node-9315350421","title":"Модное место","locality":"bolotnoye","kind":"fast_food","coords":[55.646846,84.359253],"address":"Новосибирское шоссе, 7"},{"id":"osm-way-702972105","title":"На ПИРСЕ","locality":"bolotnoye","kind":"cafe","coords":[55.679163,84.380918]},{"id":"osm-way-188859925","title":"НЯМ НЯМ","locality":"bolotnoye","kind":"cafe","coords":[55.668099,84.391167],"address":"улица Забобонова, 22"},{"id":"osm-way-252847065","title":"полянка","locality":"bolotnoye","kind":"cafe","coords":[55.66846,84.393041],"address":"улица 50 лет Октября, 2Б"},{"id":"osm-way-188859833","title":"Привал","locality":"bolotnoye","kind":"cafe","coords":[55.667445,84.390938],"address":"улица Забобонова, 25А"},{"id":"osm-node-1470921745","title":"Кафе Родные просторы","locality":"chany","kind":"restaurant","coords":[55.306134,76.757673],"address":"улица Победы, 32А"},{"id":"osm-node-1470921744","title":"Кафе Уют","locality":"chany","kind":"cafe","coords":[55.307233,76.753945],"address":"Советская улица, 169"},{"id":"osm-node-1470921748","title":"Ресторан Рассвет","locality":"chany","kind":"restaurant","coords":[55.306586,76.754492]},{"id":"osm-node-1230223416","title":"Железнодорожная столовая","locality":"cherepanovo","kind":"restaurant","coords":[54.232056,83.375696]},{"id":"osm-node-1236266084","title":"Золотой лев","locality":"cherepanovo","kind":"restaurant","coords":[54.219011,83.372827]},{"id":"osm-way-94415314","title":"Столовая","locality":"chistoozyornoye","kind":"restaurant","coords":[54.709049,76.577963],"address":"улица Покрышкина, 2"},{"id":"osm-node-2251318137","title":"Эврика","locality":"gorny","kind":"cafe","coords":[55.118895,83.878389]},{"id":"osm-node-10886222811","title":"Natsumi","locality":"iskitim","kind":"fast_food","coords":[54.612381,83.281764],"cuisine":"sushi"},{"id":"osm-node-12092852273","title":"SP-шаурма","locality":"iskitim","kind":"fast_food","coords":[54.611716,83.288101],"address":"Южный микрорайон, 40А"},{"id":"osm-way-573395386","title":"Sunrise","locality":"iskitim","kind":"fast_food","coords":[54.632606,83.303416],"address":"Юбилейная улица, 4"},{"id":"osm-node-12092879956","title":"Ванилька","locality":"iskitim","kind":"bakery","coords":[54.620033,83.29995],"address":"Литейная улица, 1А"},{"id":"osm-node-7238514885","title":"Вкусное","locality":"iskitim","kind":"cafe","coords":[54.616632,83.273177]},{"id":"osm-node-12092968321","title":"Гриль №1","locality":"iskitim","kind":"fast_food","coords":[54.639698,83.309297],"address":"Советская улица, 220"},{"id":"osm-node-11747632912","title":"Роллы.ру","locality":"iskitim","kind":"fast_food","coords":[54.612131,83.289558],"address":"Юбилейный проспект, 2","cuisine":"sushi"},{"id":"osm-node-12092961552","title":"Ростик'с","locality":"iskitim","kind":"fast_food","coords":[54.642858,83.30291],"address":"Комсомольская улица, 19"},{"id":"osm-way-168197813","title":"Семейное","locality":"iskitim","kind":"cafe","coords":[54.63208,83.306263],"address":"улица Лермонтова, 50"},{"id":"osm-node-11414511445","title":"Суши маке","locality":"iskitim","kind":"fast_food","coords":[54.633626,83.30548],"address":"улица Пушкина, 81А","cuisine":"sushi"},{"id":"osm-node-12092940820","title":"Хуторок","locality":"iskitim","kind":"cafe","coords":[54.633327,83.304608],"address":"Индустриальный микрорайон, 52Б"},{"id":"osm-way-98300346","title":"Зимушка","locality":"kamenushka","kind":"cafe","coords":[54.848101,83.2334]},{"id":"osm-node-6556884485","title":"Азалия","locality":"karasuk","kind":"cafe","coords":[53.730606,78.033903],"address":"улица Ленина, 18"},{"id":"osm-way-88896420","title":"Волчье логово","locality":"karasuk","kind":"restaurant","coords":[53.729047,78.059477],"address":"улица Кутузова, 44А"},{"id":"osm-node-4376911591","title":"Гюмри","locality":"karasuk","kind":"cafe","coords":[53.732394,78.0421],"address":"улица Пархоменко, 5А"},{"id":"osm-node-1587101448","title":"Кафетерий","locality":"karasuk","kind":"cafe","coords":[53.738861,78.028496],"address":"улица Ленина, 149"},{"id":"osm-way-101178778","title":"Кооператор","locality":"karasuk","kind":"cafe","coords":[53.737973,78.030775],"address":"улица Ленина, 118А"},{"id":"osm-way-135769974","title":"Ладушки","locality":"karasuk","kind":"cafe","coords":[53.728598,78.056725],"address":"улица Кутузова, 42В"},{"id":"osm-way-135877007","title":"Лас-Вегас","locality":"karasuk","kind":"pub","coords":[53.72934,78.034903]},{"id":"osm-way-89698978","title":"Сибирячка","locality":"karasuk","kind":"cafe","coords":[53.735816,78.038992],"address":"улица Пархоменко, 19"},{"id":"osm-node-4907099923","title":"Теремок","locality":"karasuk","kind":"cafe","coords":[53.738132,78.038272],"address":"улица Щорса, 15А"},{"id":"osm-node-472661725","title":"24","locality":"kochenevo","kind":"cafe","coords":[55.039332,82.240408]},{"id":"osm-node-472661724","title":"Дальнобойщик","locality":"kochenevo","kind":"cafe","coords":[55.042075,82.235935]},{"id":"osm-node-10918284513","title":"Cupcake stories","locality":"koltsovo","kind":"cafe","coords":[54.940909,83.203478],"address":"Преображенская улица, 2"},{"id":"osm-node-6729645675","title":"Kuzina","locality":"koltsovo","kind":"cafe","coords":[54.939659,83.189659],"address":"Никольский проспект, 1","cuisine":"cake"},{"id":"osm-node-10270710674","title":"Prime time","locality":"koltsovo","kind":"cafe","coords":[54.939596,83.189498],"address":"Никольский проспект, 1","cuisine":"coffee_shop"},{"id":"osm-node-5010984811","title":"PRO-TESTO, крафтовая пельменная","locality":"koltsovo","kind":"cafe","coords":[54.936334,83.190113],"address":"Вознесенская улица, 3"},{"id":"osm-node-10918276993","title":"Sayori","locality":"koltsovo","kind":"fast_food","coords":[54.941395,83.202283],"address":"Никольский проспект, 14"},{"id":"osm-node-13760240301","title":"Spoot & Choo's","locality":"koltsovo","kind":"fast_food","coords":[54.941737,83.192405],"address":"проспект Академика Сандахчиева, 5","cuisine":"american;burger"},{"id":"osm-node-12045237355","title":"Yellow truck express","locality":"koltsovo","kind":"fast_food","coords":[54.939897,83.18967],"address":"проспект Академика Сандахчиева, 9"},{"id":"osm-node-9632491007","title":"Вилби","locality":"koltsovo","kind":"fast_food","coords":[54.937796,83.192059],"address":"Никольский проспект, 8","cuisine":"burger;pizza;sandwich","delivery":"yes"},{"id":"osm-node-9784545725","title":"Восток-суши","locality":"koltsovo","kind":"cafe","coords":[54.94243,83.183805],"address":"Кольцово, 17","cuisine":"sushi"},{"id":"osm-node-4965069891","title":"Дядя Дёнер","locality":"koltsovo","kind":"fast_food","coords":[54.941868,83.191563]},{"id":"osm-node-10904866456","title":"Имбирь","locality":"koltsovo","kind":"fast_food","coords":[54.937851,83.190277],"address":"Никольский проспект, 6","cuisine":"sushi"},{"id":"osm-node-10904866455","title":"Кольцовские бургеры","locality":"koltsovo","kind":"cafe","coords":[54.937872,83.190233],"address":"Никольский проспект, 6"},{"id":"osm-node-4965069896","title":"Паб Пап","locality":"koltsovo","kind":"cafe","coords":[54.935954,83.188542],"address":"Технопарковая улица, 1","cuisine":"burger;fish_and_chips;grill;hotdog;steak_house"},{"id":"osm-node-10976285872","title":"Пицца за 7 минут","locality":"koltsovo","kind":"fast_food","coords":[54.939971,83.189571],"address":"проспект Академика Сандахчиева, 9","cuisine":"pizza"},{"id":"osm-node-10270710669","title":"Суши маке","locality":"koltsovo","kind":"fast_food","coords":[54.939881,83.189755],"address":"проспект Академика Сандахчиева, 9","cuisine":"sushi"},{"id":"osm-way-442930014","title":"У Тимура","locality":"koltsovo","kind":"cafe","coords":[54.943453,83.19593],"address":"проспект Академика Сандахчиева, 14"},{"id":"osm-node-4419277332","title":"Хлеб из тандыра","locality":"koltsovo","kind":"bakery","coords":[54.937781,83.190234],"address":"Никольский проспект, 6"},{"id":"osm-way-887535834","title":"#Refeed","locality":"kolyvan","kind":"cafe","coords":[55.305863,82.736167],"address":"Советская улица, 58/1","cuisine":"pizza"},{"id":"osm-way-431761747","title":"березка","locality":"kolyvan","kind":"cafe","coords":[55.304833,82.74756],"address":"Советская улица, 30"},{"id":"osm-node-8251953884","title":"березка малый зал","locality":"kolyvan","kind":"cafe","coords":[55.304856,82.74763]},{"id":"osm-way-886828703","title":"Дядя денер","locality":"kolyvan","kind":"fast_food","coords":[55.305253,82.73636]},{"id":"osm-way-165707593","title":"Кулинария","locality":"kolyvan","kind":"cafe","coords":[55.307103,82.744334],"address":"Московская улица, 42"},{"id":"osm-node-8246340032","title":"Трактир на Ленина","locality":"kolyvan","kind":"cafe","coords":[55.306506,82.743244],"address":"Московская улица, 41"},{"id":"osm-node-8255115967","title":"Транзит","locality":"kolyvan","kind":"cafe","coords":[55.312704,82.729048],"address":"Шоссейная улица, 6/1"},{"id":"osm-node-11155923788","title":"Dens pizza","locality":"krasnoobsk","kind":"fast_food","coords":[54.918552,82.983191],"address":"Краснообск, 244/3"},{"id":"osm-node-11747632906","title":"Fila","locality":"krasnoobsk","kind":"fast_food","coords":[54.918541,82.983368],"address":"Краснообск, 244/3","cuisine":"sushi"},{"id":"osm-node-6812216755","title":"Kuzina","locality":"krasnoobsk","kind":"cafe","coords":[54.918937,82.983262]},{"id":"osm-node-11747632830","title":"Sushi&Rolls","locality":"krasnoobsk","kind":"fast_food","coords":[54.918914,82.983046],"cuisine":"sushi"},{"id":"osm-node-11834282054","title":"Treddy","locality":"krasnoobsk","kind":"cafe","coords":[54.918529,82.983276],"address":"Краснообск, 244/3"},{"id":"osm-node-11834302313","title":"Суши Восток","locality":"krasnoobsk","kind":"restaurant","coords":[54.92015,82.981949],"address":"2-й микрорайон, 246","cuisine":"sushi"},{"id":"osm-node-11505515188","title":"Суши маке","locality":"krasnoobsk","kind":"fast_food","coords":[54.923948,82.979929],"address":"Западная улица, 200","cuisine":"sushi"},{"id":"osm-node-14221239001","title":"Токита","locality":"krasnoobsk","kind":"fast_food","coords":[54.918966,82.973067],"address":"3-й микрорайон, 8","cuisine":"american;italian;pizza;sushi"},{"id":"osm-node-2941438892","title":"Автомобилист","locality":"krasnozerskoye","kind":"cafe","coords":[53.984887,79.245061],"address":"улица Панарина, 25"},{"id":"osm-node-1733759793","title":"Астория","locality":"krasnozerskoye","kind":"cafe","coords":[53.977799,79.242555],"address":"улица Ленина, 20","takeaway":"yes","delivery":"yes"},{"id":"osm-node-7944651430","title":"Банзай","locality":"krasnozerskoye","kind":"fast_food","coords":[53.985793,79.238213],"address":"Первомайская улица, 69/7"},{"id":"osm-way-1093302181","title":"Бургер Удар","locality":"krasnozerskoye","kind":"fast_food","coords":[53.983893,79.240964],"address":"Октябрьская улица, 7И","cuisine":"burger;kebab;ice_cream"},{"id":"osm-way-544895821","title":"Вкусняшка","locality":"krasnozerskoye","kind":"fast_food","coords":[53.984501,79.244513],"cuisine":"american"},{"id":"osm-way-851564329","title":"Карина","locality":"krasnozerskoye","kind":"cafe","coords":[53.985784,79.258905],"address":"улица Ленина, 107Г"},{"id":"osm-way-184764013","title":"Кулинария","locality":"krasnozerskoye","kind":"bakery","coords":[53.977819,79.242929],"address":"Октябрьская улица, 37"},{"id":"osm-node-8071656788","title":"Минутка","locality":"krasnozerskoye","kind":"cafe","coords":[53.984437,79.244982],"address":"улица Панарина, 25Б/1"},{"id":"osm-way-146852115","title":"Оазис","locality":"krasnozerskoye","kind":"cafe","coords":[53.985716,79.25876],"address":"улица Ленина, 107А"},{"id":"osm-node-3718725411","title":"Пиццерия \"Колизей-сити\"","locality":"krasnozerskoye","kind":"restaurant","coords":[53.976318,79.238222],"address":"Советская улица, 1"},{"id":"osm-way-161401144","title":"Родничок","locality":"krasnozerskoye","kind":"cafe","coords":[53.975999,79.240292]},{"id":"osm-way-242968773","title":"Сибирь","locality":"krasnozerskoye","kind":"cafe","coords":[53.986488,79.219424],"address":"Совхозная улица, 4"},{"id":"osm-way-242051473","title":"Чайхана Ворух","locality":"krasnozerskoye","kind":"bakery","coords":[53.977342,79.242419],"address":"Октябрьская улица, 58В"},{"id":"osm-way-338119382","title":"Quattro","locality":"kuibyshev","kind":"restaurant","coords":[55.446755,78.321033],"address":"улица Закраевского, 105","cuisine":"pizza"},{"id":"osm-node-11164389205","title":"Додо Пицца","locality":"kuibyshev","kind":"fast_food","coords":[55.445998,78.314323],"address":"11 квартал, 12А","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-way-287882433","title":"Пекарня","locality":"kuibyshev","kind":"bakery","coords":[55.447325,78.282184]},{"id":"osm-way-287891137","title":"Пекарня","locality":"kuibyshev","kind":"bakery","coords":[55.445093,78.283345]},{"id":"osm-node-2884709172","title":"Пельменная","locality":"kuibyshev","kind":"cafe","coords":[55.450237,78.38652],"cuisine":"regional"},{"id":"osm-node-4461711389","title":"Рандеву","locality":"kuibyshev","kind":"cafe","coords":[55.447607,78.306366],"address":"улица Краскома, 8/1"},{"id":"osm-node-4459100890","title":"Смак","locality":"kuibyshev","kind":"cafe","coords":[55.444974,78.320975],"address":"Партизанская улица, 15"},{"id":"osm-way-98456220","title":"Столовая ФКП \"Анозит\"","locality":"kuibyshev","kind":"restaurant","coords":[55.450239,78.386562],"cuisine":"regional"},{"id":"osm-way-245502387","title":"Кафе \"Терем\"","locality":"kupino","kind":"cafe","coords":[54.355623,77.292599],"address":"Солнечная улица, 1"},{"id":"osm-node-6575861374","title":"Кафе Гости","locality":"kupino","kind":"cafe","coords":[54.369289,77.318701]},{"id":"osm-node-6866174585","title":"Смак","locality":"kupino","kind":"cafe","coords":[54.384776,77.315404]},{"id":"osm-node-3653211587","title":"Изжога","locality":"maslyanino","kind":"cafe","coords":[54.336528,84.220583]},{"id":"osm-node-3652414721","title":"Кафе Вкусняшка","locality":"maslyanino","kind":"cafe","coords":[54.327599,84.221889],"address":"Озёрная улица, 142Е"},{"id":"osm-node-3652405789","title":"Кафе Путешествие","locality":"maslyanino","kind":"cafe","coords":[54.327292,84.223802]},{"id":"osm-node-3659677639","title":"Провинция","locality":"maslyanino","kind":"restaurant","coords":[54.345346,84.224509],"address":"Мостовая улица, 2"},{"id":"osm-node-3653594982","title":"Столовая","locality":"maslyanino","kind":"cafe","coords":[54.345422,84.224499],"address":"Мостовая улица, 2"},{"id":"osm-way-360721179","title":"Хот-Дог","locality":"maslyanino","kind":"bakery","coords":[54.346378,84.216045]},{"id":"osm-node-3652809800","title":"Чебуреки","locality":"maslyanino","kind":"bakery","coords":[54.346664,84.215621]},{"id":"osm-node-6442055223","title":"113","locality":"nsk","kind":"bar","coords":[55.034317,82.916588],"address":"улица Романова, 28"},{"id":"osm-node-6602017296","title":"24 градуса","locality":"nsk","kind":"bar","coords":[55.03808,82.933106],"address":"улица Фрунзе, 49/3"},{"id":"osm-node-6555332425","title":"2R","locality":"nsk","kind":"bar","coords":[55.013058,82.953767],"address":"улица Кирова, 113 к1"},{"id":"osm-node-10839291757","title":"33 пингвина","locality":"nsk","kind":"cafe","coords":[55.036654,82.925383]},{"id":"osm-node-11155945220","title":"33 пирога","locality":"nsk","kind":"fast_food","coords":[55.048725,82.970075],"address":"улица Королёва, 14/1"},{"id":"osm-node-678584644","title":"5 элементов","locality":"nsk","kind":"restaurant","coords":[55.043698,82.939008],"address":"улица Гоголя, 42"},{"id":"osm-node-9966338374","title":"888pizza","locality":"nsk","kind":"cafe","coords":[55.044176,82.904746],"address":"Нарымская улица, 25","cuisine":"pizza","delivery":"yes"},{"id":"osm-node-13918913701","title":"Apizza?,","locality":"nsk","kind":"cafe","coords":[55.020046,83.020119],"address":"Улица Татьяны Снежиной, 42"},{"id":"osm-node-6497075881","title":"Ararat","locality":"nsk","kind":"fast_food","coords":[55.000357,83.010313],"address":"Выборная улица, 87/ к14","cuisine":"kebab","delivery":"yes"},{"id":"osm-node-10304792510","title":"Arka Loft cafe","locality":"nsk","kind":"cafe","coords":[54.990095,82.916684],"address":"​Немировича-Данченко, 146/2","cuisine":"italian;russian;pizza;pasta"},{"id":"osm-node-9757108650","title":"Art coffee","locality":"nsk","kind":"cafe","coords":[54.853505,83.03979],"address":"2-я Миргородская улица, 7","cuisine":"coffee_shop"},{"id":"osm-node-11222267990","title":"Aziatish","locality":"nsk","kind":"restaurant","coords":[55.029323,82.905209],"address":"улица Ленина, 21","cuisine":"asian"},{"id":"osm-node-6449661622","title":"Baker Street","locality":"nsk","kind":"bakery","coords":[55.045627,82.911736],"address":"Советская улица, 95"},{"id":"osm-node-10066670973","title":"Barbara Bus","locality":"nsk","kind":"pub","coords":[55.022899,82.9229],"address":"Красный проспект, 22"},{"id":"osm-node-6570570930","title":"Barbara Ждёт","locality":"nsk","kind":"pub","coords":[54.98214,82.897708],"address":"площадь Карла Маркса, 1/1"},{"id":"osm-node-11747632869","title":"BarBQ","locality":"nsk","kind":"fast_food","coords":[55.035315,82.919558],"address":"Красный проспект, 50"},{"id":"osm-node-4237169106","title":"Barbq","locality":"nsk","kind":"fast_food","coords":[55.03347,82.928174],"address":"Каменская улица, 44","cuisine":"barbecue"},{"id":"osm-node-4962958340","title":"Barcelona","locality":"nsk","kind":"restaurant","coords":[54.937265,83.10657],"address":"улица Одоевского, 1/8","cuisine":"pizza"},{"id":"osm-node-10861924993","title":"BBQ","locality":"nsk","kind":"fast_food","coords":[55.061086,82.915966],"address":"улица Дуси Ковальчук, 179/2 к1"},{"id":"osm-node-1779733663","title":"Beer Mag","locality":"nsk","kind":"bar","coords":[55.031487,82.914457],"address":"Вокзальная магистраль, 16"},{"id":"osm-node-6514608875","title":"Beer Mood","locality":"nsk","kind":"pub","coords":[55.061459,82.904179]},{"id":"osm-node-4526296586","title":"Beer NSK","locality":"nsk","kind":"pub","coords":[55.057446,82.919417],"address":"Кавалерийская улица, 9"},{"id":"osm-node-6452389298","title":"Beer Team","locality":"nsk","kind":"pub","coords":[55.110192,82.928326],"address":"улица Мясниковой, 30"},{"id":"osm-node-6636543529","title":"BeerLoga","locality":"nsk","kind":"pub","coords":[55.04594,82.92063]},{"id":"osm-node-4117962592","title":"Beerman & Grill","locality":"nsk","kind":"restaurant","coords":[55.035313,82.900621],"address":"Вокзальная магистраль, 1","cuisine":"steak_house"},{"id":"osm-node-12071262433","title":"Beerman & Пицца","locality":"nsk","kind":"restaurant","coords":[54.980374,82.897497],"address":"площадь Карла Маркса, 7"},{"id":"osm-node-12395413535","title":"Beerman на Речке","locality":"nsk","kind":"restaurant","coords":[55.00274,82.942116],"address":"улица Добролюбова, 2А"},{"id":"osm-node-620781970","title":"Beerлога","locality":"nsk","kind":"pub","coords":[54.989506,82.900312],"address":"улица Блюхера, 32"},{"id":"osm-node-12638706599","title":"BellaMia","locality":"nsk","kind":"fast_food","coords":[55.032762,82.90847],"address":"Вокзальная магистраль, 10/1","cuisine":"pizza"},{"id":"osm-node-10012750447","title":"Belyash","locality":"nsk","kind":"fast_food","coords":[54.989156,83.039342],"address":"Пролетарская улица, 271В/1, пом. 001А","cuisine":"pizza;беляши;кофе_с_собой;shawarma;восточная_кухня;пирожки;самса"},{"id":"osm-node-9882773394","title":"Belyash","locality":"nsk","kind":"cafe","coords":[55.056446,82.930424],"address":"улица Кропоткина, 263/1"},{"id":"osm-way-91374639","title":"Berman & Пельмени","locality":"nsk","kind":"restaurant","coords":[55.026209,82.928067],"address":"Каменская улица, 7"},{"id":"osm-node-9972508617","title":"Berry","locality":"nsk","kind":"bakery","coords":[54.990698,82.915616],"address":"улица Немировича-Данченко, 146/3"},{"id":"osm-node-9757108651","title":"Berry brewery","locality":"nsk","kind":"biergarten","coords":[54.853541,83.039894],"address":"2-я Миргородская улица, 7"},{"id":"osm-node-10970576461","title":"Big Doner","locality":"nsk","kind":"fast_food","coords":[55.061932,82.911261]},{"id":"osm-node-11142738473","title":"Bigsby","locality":"nsk","kind":"bar","coords":[54.840841,83.092732],"address":"улица Ильича, 10"},{"id":"osm-node-12001186756","title":"Biscuit House","locality":"nsk","kind":"cafe","coords":[54.839091,83.096071],"address":"улица Ильича, 6","cuisine":"coffee_shop;pastry"},{"id":"osm-node-9771095551","title":"Bistro by gusi","locality":"nsk","kind":"cafe","coords":[54.852437,83.101834],"address":"проспект Академика Лаврентьева, 4"},{"id":"osm-node-6571828207","title":"Blackwood","locality":"nsk","kind":"cafe","coords":[55.049215,82.914584]},{"id":"osm-node-6570570919","title":"Blackwood coffee roastery","locality":"nsk","kind":"cafe","coords":[54.982033,82.897961],"address":"площадь Карла Маркса, 1/1"},{"id":"osm-node-11237687495","title":"Blaze","locality":"nsk","kind":"cafe","coords":[55.023765,82.921765],"address":"Красный проспект, 13","cuisine":"coffee_shop"},{"id":"osm-node-12045260581","title":"Brooklyn","locality":"nsk","kind":"fast_food","coords":[55.053246,82.913757],"address":"Красный проспект, 85А"},{"id":"osm-node-12045260582","title":"Brooklyn","locality":"nsk","kind":"fast_food","coords":[55.10455,82.955357],"address":"улица Кочубея, 4/1"},{"id":"osm-node-6778869885","title":"Brook’s бургеры","locality":"nsk","kind":"cafe","coords":[55.032931,82.922929],"address":"Ядринцевская улица, 16А"},{"id":"osm-node-11332750849","title":"Burger Records","locality":"nsk","kind":"fast_food","coords":[55.023991,82.923665],"address":"Коммунистическая улица, 45"},{"id":"osm-node-4329104059","title":"Capital of Siberia","locality":"nsk","kind":"cafe","coords":[54.992115,82.972254],"address":"Большевистская улица, 108"},{"id":"osm-node-6453999085","title":"Cappuccini","locality":"nsk","kind":"cafe","coords":[55.023025,82.917868]},{"id":"osm-node-11155945282","title":"Capsula","locality":"nsk","kind":"restaurant","coords":[55.031438,82.923228],"address":"улица Орджоникидзе, 31"},{"id":"osm-node-6636543530","title":"Cernovar","locality":"nsk","kind":"pub","coords":[55.046088,82.920608]},{"id":"osm-node-6491485451","title":"Cerveza","locality":"nsk","kind":"pub","coords":[55.003104,83.019164]},{"id":"osm-way-1133061222","title":"Cheat meal","locality":"nsk","kind":"fast_food","coords":[55.003996,82.940016]},{"id":"osm-node-7414566500","title":"Chef Lunch","locality":"nsk","kind":"fast_food","coords":[54.991262,82.911064],"address":"проспект Карла Маркса, 28/1","delivery":"yes"},{"id":"osm-node-7414566505","title":"Chef Lunch","locality":"nsk","kind":"restaurant","coords":[54.990136,82.969413],"address":"улица Владимира Заровного, 26/3","delivery":"yes"},{"id":"osm-node-7832425133","title":"ChefLunch","locality":"nsk","kind":"fast_food","coords":[55.058853,82.936344],"address":"улица Кропоткина, 273","delivery":"yes"},{"id":"osm-node-10585687205","title":"CHICCO","locality":"nsk","kind":"fast_food","coords":[55.026361,82.920979],"address":"Красный проспект, 17","cuisine":"korean"},{"id":"osm-node-7260142286","title":"Chingu","locality":"nsk","kind":"cafe","coords":[55.0559,82.911523],"address":"Красный проспект, 101","cuisine":"korean"},{"id":"osm-node-6763551085","title":"Chingu&Yoossi","locality":"nsk","kind":"cafe","coords":[55.033714,82.904436],"address":"Вокзальная магистраль, 6А","delivery":"yes"},{"id":"osm-node-3822448265","title":"Cinnabon","locality":"nsk","kind":"cafe","coords":[55.043569,82.923035],"address":"улица Гоголя, 13","cuisine":"cake","takeaway":"yes"},{"id":"osm-node-7832285764","title":"Cinnabon","locality":"nsk","kind":"cafe","coords":[54.964633,82.936553],"address":"улица Ватутина, 107","cuisine":"cake","takeaway":"yes"},{"id":"osm-node-7832285769","title":"Cinnabon","locality":"nsk","kind":"cafe","coords":[55.039145,82.961245],"address":"улица Фрунзе, 238","cuisine":"cake","takeaway":"yes"},{"id":"osm-node-7832298085","title":"Cinnabon","locality":"nsk","kind":"cafe","coords":[55.056074,82.912244],"address":"Красный проспект, 101"},{"id":"osm-node-7832298093","title":"Cinnabon","locality":"nsk","kind":"cafe","coords":[55.028811,82.936639],"address":"Военная улица, 5"},{"id":"osm-node-1752283463","title":"Clever Irish Pub","locality":"nsk","kind":"pub","coords":[54.835313,83.097651],"address":"Морской проспект, 54"},{"id":"osm-node-6474541792","title":"Co.Mein","locality":"nsk","kind":"bar","coords":[54.842646,83.094864],"address":"улица Ильича, 21"},{"id":"osm-node-1779786124","title":"cofee tree","locality":"nsk","kind":"cafe","coords":[55.031676,82.916435],"address":"Советская улица, 20"},{"id":"osm-node-10188028715","title":"Coffee bar","locality":"nsk","kind":"cafe","coords":[55.057597,82.913496],"address":"Красный проспект, 184"},{"id":"osm-node-5418421490","title":"Coffee Collective","locality":"nsk","kind":"cafe","coords":[55.042736,82.916612],"address":"Красный проспект, 65"},{"id":"osm-node-6676207799","title":"Coffee Like","locality":"nsk","kind":"fast_food","coords":[55.03597,82.896121],"address":"улица Дмитрия Шамшурина, 43"},{"id":"osm-node-6812226952","title":"Coffee Like","locality":"nsk","kind":"cafe","coords":[54.989218,82.904742],"address":"проспект Карла Маркса, 37/2","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-7208560966","title":"Coffee Like","locality":"nsk","kind":"cafe","coords":[55.043724,82.931533],"address":"улица Гоголя, 25"},{"id":"osm-node-9919194494","title":"Coffee Like","locality":"nsk","kind":"fast_food","coords":[54.987775,82.91304],"address":"улица Немировича-Данченко, 165","cuisine":"coffee_shop"},{"id":"osm-node-9919194495","title":"Coffee Like","locality":"nsk","kind":"cafe","coords":[55.01961,82.923801],"address":"Красный проспект, 14","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-9919194496","title":"Coffee Like","locality":"nsk","kind":"cafe","coords":[55.010589,82.958143],"address":"улица Никитина, 20","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-9919194497","title":"Coffee Like","locality":"nsk","kind":"fast_food","coords":[55.025292,82.953568],"address":"улица Лескова, 25","cuisine":"coffee_shop"},{"id":"osm-node-9919194498","title":"Coffee Like","locality":"nsk","kind":"fast_food","coords":[55.018403,82.943717],"address":"Московская улица, 97","cuisine":"coffee_shop"},{"id":"osm-node-9736301760","title":"Coffee trend","locality":"nsk","kind":"cafe","coords":[54.867422,83.100253],"address":"Вяземская улица, 3","cuisine":"coffee_shop"},{"id":"osm-node-3285517731","title":"Cook & Quiche","locality":"nsk","kind":"bar","coords":[54.868606,83.091577],"address":"улица Иванова, 29"},{"id":"osm-node-12638706594","title":"Craft sushi","locality":"nsk","kind":"fast_food","coords":[54.993059,82.897803],"address":"Горский микрорайон, 61","cuisine":"sushi"},{"id":"osm-node-8154394695","title":"Crosby","locality":"nsk","kind":"cafe","coords":[55.029523,82.916831],"address":"улица Ленина, 3"},{"id":"osm-node-11958255458","title":"Cuc","locality":"nsk","kind":"fast_food","coords":[55.010019,82.939342],"address":"Зыряновская улица, 32","cuisine":"vietnamese"},{"id":"osm-node-9707011776","title":"Dallas","locality":"nsk","kind":"fast_food","coords":[55.054725,82.901952],"address":"улица Дуси Ковальчук, 248","cuisine":"barbecue"},{"id":"osm-node-9387208058","title":"Den's pizza","locality":"nsk","kind":"fast_food","coords":[54.839205,83.106482],"address":"Морской проспект, 22","cuisine":"pizza"},{"id":"osm-node-4328503991","title":"Dionis","locality":"nsk","kind":"cafe","coords":[55.028959,82.96575],"address":"улица Бориса Богаткова, 163А к2"},{"id":"osm-node-1779648733","title":"DJ-бар","locality":"nsk","kind":"bar","coords":[55.029064,82.912483],"address":"улица Ленина, 11"},{"id":"osm-node-6854508613","title":"Don Pizza","locality":"nsk","kind":"fast_food","coords":[55.061693,82.928879],"address":"Танковая улица, 11/1"},{"id":"osm-node-6171473828","title":"DoubleDog","locality":"nsk","kind":"fast_food","coords":[54.863106,83.089465],"address":"улица Мусы Джалиля, 11","cuisine":"burger"},{"id":"osm-node-1347493566","title":"DoubleDog BrewPub","locality":"nsk","kind":"cafe","coords":[54.86322,83.089051],"address":"улица Мусы Джалиля, 11"},{"id":"osm-node-6570570931","title":"Drovamuka","locality":"nsk","kind":"fast_food","coords":[54.982167,82.897573],"address":"площадь Карла Маркса, 1/1","cuisine":"pizza"},{"id":"osm-node-6497074373","title":"Dubai","locality":"nsk","kind":"bar","coords":[55.000577,83.01115],"address":"Выборная улица, 87/3"},{"id":"osm-node-6448177085","title":"Dudnik","locality":"nsk","kind":"cafe","coords":[55.110202,82.940802],"takeaway":"yes"},{"id":"osm-node-6491488905","title":"Dudnik","locality":"nsk","kind":"cafe","coords":[55.003001,83.022311],"address":"Выборная улица, 144"},{"id":"osm-node-10768492316","title":"Fasty Tasty","locality":"nsk","kind":"fast_food","coords":[54.838922,83.105616],"address":"Морской проспект, 26","cuisine":"kebab"},{"id":"osm-node-11142747415","title":"Food Master","locality":"nsk","kind":"fast_food","coords":[54.839062,83.088146],"cuisine":"kebab"},{"id":"osm-node-641112821","title":"Forshtadt Brewery","locality":"nsk","kind":"biergarten","coords":[54.839886,83.111645],"address":"улица Терешковой, 34А"},{"id":"osm-node-11572329626","title":"Frank by Баста","locality":"nsk","kind":"cafe","coords":[55.030102,82.916683],"address":"Советская улица, 18"},{"id":"osm-node-9763247411","title":"Fri Bar","locality":"nsk","kind":"bar","coords":[54.869664,83.078703],"address":"Разъездная улица, 16"},{"id":"osm-node-11594073688","title":"Friends","locality":"nsk","kind":"bar","coords":[55.02301,82.922871],"address":"Красный проспект, 22"},{"id":"osm-node-11594073691","title":"Friends Above","locality":"nsk","kind":"bar","coords":[55.023291,82.922798],"address":"Красный проспект, 22"},{"id":"osm-node-11482397092","title":"Fudzi","locality":"nsk","kind":"fast_food","coords":[55.00248,83.017529],"address":"Выборная улица, 115/2"},{"id":"osm-node-12638712407","title":"Full","locality":"nsk","kind":"cafe","coords":[55.023088,82.919416],"address":"Коммунистическая улица, 34"},{"id":"osm-node-10976284894","title":"Garden room","locality":"nsk","kind":"cafe","coords":[54.838743,83.105287],"address":"Морской проспект, 26"},{"id":"osm-node-10976226092","title":"Gg","locality":"nsk","kind":"bar","coords":[55.026242,82.920728],"address":"Красный проспект, 17"},{"id":"osm-node-4149697990","title":"Golden Rose","locality":"nsk","kind":"restaurant","coords":[55.023626,82.960434],"address":"улица Бориса Богаткова, 138"},{"id":"osm-node-13120547720","title":"Golden Thompson","locality":"nsk","kind":"bar","coords":[55.041398,82.929311],"address":"улица Крылова, 31"},{"id":"osm-node-11690087833","title":"Good food","locality":"nsk","kind":"fast_food","coords":[54.839615,83.087923],"address":"Жемчужная улица, 34к2","cuisine":"kebab"},{"id":"osm-node-4526261492","title":"Grill","locality":"nsk","kind":"fast_food","coords":[55.032176,82.919473],"address":"Красный проспект, 31","cuisine":"kebab"},{"id":"osm-node-6449661606","title":"Grill","locality":"nsk","kind":"fast_food","coords":[55.044565,82.909241],"cuisine":"sandwich"},{"id":"osm-node-9936452335","title":"Grill","locality":"nsk","kind":"fast_food","coords":[55.057919,82.91248]},{"id":"osm-way-695915376","title":"Grill","locality":"nsk","kind":"fast_food","coords":[55.045525,82.998339],"address":"улица Бориса Богаткова, 268А"},{"id":"osm-way-702034729","title":"Grill","locality":"nsk","kind":"fast_food","coords":[55.04965,82.92808]},{"id":"osm-node-13107118419","title":"Grill mix","locality":"nsk","kind":"fast_food","coords":[55.052101,82.896216],"address":"Нарымская, 28 к1","takeaway":"yes"},{"id":"osm-node-3668013474","title":"Gusi в Академе","locality":"nsk","kind":"restaurant","coords":[54.857847,83.112497],"address":"улица Николаева, 12/2"},{"id":"osm-node-6570570929","title":"Gusi в Городе","locality":"nsk","kind":"restaurant","coords":[54.982011,82.897449],"address":"площадь Карла Маркса, 1/1"},{"id":"osm-node-14349593027","title":"Gusi на Красном","locality":"nsk","kind":"restaurant","coords":[55.040093,82.918259],"address":"Красный проспект, 64"},{"id":"osm-node-11747632791","title":"Gussi Coffee","locality":"nsk","kind":"cafe","coords":[54.991831,82.914269],"address":"улица Немировича-Данченко, 158","cuisine":"coffee_shop"},{"id":"osm-node-9969560805","title":"Habibi food","locality":"nsk","kind":"fast_food","coords":[55.059921,82.914505],"address":"Красный проспект, 188"},{"id":"osm-way-846458986","title":"HABIBI FOOD","locality":"nsk","kind":"fast_food","coords":[54.988599,83.046864],"address":"улица Ключ-Камышенское Плато, 14 к4"},{"id":"osm-node-11594073692","title":"Hammersmith&bros","locality":"nsk","kind":"pub","coords":[55.034185,82.918885],"address":"Красный проспект, 37"},{"id":"osm-node-11747632838","title":"Hanami","locality":"nsk","kind":"fast_food","coords":[55.007271,82.959062],"address":"улица 3 Интернационала, 157","cuisine":"pizza"},{"id":"osm-node-1779770445","title":"HARAT'S PUB","locality":"nsk","kind":"bar","coords":[55.03044,82.916567],"address":"Советская улица, 18"},{"id":"osm-node-11873795198","title":"Harat`s pub","locality":"nsk","kind":"pub","coords":[55.030248,82.916629],"address":"Советская улица, 18"},{"id":"osm-node-9810432563","title":"Hartman","locality":"nsk","kind":"pub","coords":[55.031785,82.926787]},{"id":"osm-node-670707767","title":"IFMIEO","locality":"nsk","kind":"cafe","coords":[55.000135,83.017641],"address":"Вилюйская улица, 28"},{"id":"osm-node-5643722662","title":"IL Патио","locality":"nsk","kind":"restaurant","coords":[55.028855,82.936097],"address":"Военная улица, 5","cuisine":"italian"},{"id":"osm-node-5643722663","title":"IL Патио","locality":"nsk","kind":"restaurant","coords":[55.038616,82.961272],"address":"улица Фрунзе, 238","cuisine":"italian"},{"id":"osm-node-5643722689","title":"IL Патио","locality":"nsk","kind":"restaurant","coords":[54.963921,82.935743],"address":"улица Ватутина, 107","cuisine":"italian"},{"id":"osm-node-1295744551","title":"Jam's Pub","locality":"nsk","kind":"pub","coords":[55.033009,82.924264],"address":"Ядринцевская улица, 18"},{"id":"osm-node-6474541791","title":"Jaws Spot","locality":"nsk","kind":"bar","coords":[55.026925,82.91923]},{"id":"osm-node-4303165392","title":"Jezva","locality":"nsk","kind":"cafe","coords":[54.83943,83.088005],"address":"Жемчужная улица, 32А"},{"id":"osm-way-367328194","title":"Jolly way","locality":"nsk","kind":"fast_food","coords":[54.993194,82.975087],"address":"Большевистская улица, 54А","cuisine":"pizza"},{"id":"osm-node-5374992021","title":"Jungle chef","locality":"nsk","kind":"fast_food","coords":[55.053728,82.914656]},{"id":"osm-node-9549837204","title":"Kannam Chicken","locality":"nsk","kind":"fast_food","coords":[55.025079,82.95521],"cuisine":"chicken"},{"id":"osm-node-9897128843","title":"Kebab hub","locality":"nsk","kind":"fast_food","coords":[55.059671,82.910636]},{"id":"osm-node-11005413891","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.058805,82.938576],"address":"Ипподромская улица, 46","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-11121083005","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.981469,82.897137],"address":"площадь Карла Маркса, 1","cuisine":"american;chicken"},{"id":"osm-node-1356954175","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.035143,82.901604],"address":"Вокзальная магистраль, 1","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-1759528316","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.060491,82.914102],"address":"улица Дуси Ковальчук, 179/4","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-1762010747","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.031289,82.919681],"address":"Красный проспект, 29","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-4109618989","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.989523,82.907681],"address":"проспект Карла Маркса, 24","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-4111432305","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.964326,82.935813],"address":"улица Ватутина, 107","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-4111482996","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.980598,82.897889],"address":"площадь Карла Маркса, 7","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-4238778300","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.983617,82.893172],"address":"площадь Карла Маркса, 2","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-5685285204","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.983624,82.893158],"address":"площадь Карла Маркса, 2","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-6147321026","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.034622,82.902865],"cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-6483314881","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.939609,82.896549],"address":"улица Сибиряков-Гвардейцев, 62","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-6575900426","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.043118,82.924352],"address":"улица Гоголя, 15","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-7260151586","title":"KFC","locality":"nsk","kind":"cafe","coords":[55.055887,82.911711],"address":"Красный проспект, 101","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-9028530549","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.007026,82.938012],"address":"Большевистская улица, 45/1","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-9042485032","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.0442,82.953633],"address":"проспект Дзержинского, 2/2","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-9193273201","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.000085,83.011982],"address":"Выборная улица, 122/3","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-9401721468","title":"KFC","locality":"nsk","kind":"fast_food","coords":[54.945911,82.963806],"cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-9724157086","title":"KFC","locality":"nsk","kind":"fast_food","coords":[55.029739,83.018605],"address":"улица Высоцкого, 45/1","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-11101269829","title":"KFC Авто","locality":"nsk","kind":"fast_food","coords":[54.815184,83.090273],"address":"Бердское шоссе, 550"},{"id":"osm-node-9193273202","title":"KFC Авто","locality":"nsk","kind":"fast_food","coords":[55.000055,83.011977],"address":"Выборная улица, 122/3"},{"id":"osm-node-2588989358","title":"Killfish","locality":"nsk","kind":"bar","coords":[55.031843,82.919409],"address":"Красный проспект, 29/1"},{"id":"osm-way-692102270","title":"Kotleta","locality":"nsk","kind":"cafe","coords":[55.042259,82.910887],"address":"улица Челюскинцев, 23"},{"id":"osm-node-1726190582","title":"Kruger Haus","locality":"nsk","kind":"bar","coords":[55.068581,82.93933],"address":"улица Богдана Хмельницкого, 11"},{"id":"osm-node-9605806849","title":"Krüger Haus","locality":"nsk","kind":"biergarten","coords":[54.863361,83.109243],"address":"улица Демакова, 20"},{"id":"osm-node-14105948797","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.037655,82.934446],"address":"улица Фрунзе, 88","cuisine":"pastry","takeaway":"yes"},{"id":"osm-node-1489529728","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.863463,83.102463],"address":"улица Демакова, 8"},{"id":"osm-node-3118314699","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.836083,83.099419],"address":"Морской проспект, 44","cuisine":"cake"},{"id":"osm-node-3575333705","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.030968,82.915858],"address":"Советская улица, 37","cuisine":"cake"},{"id":"osm-node-5962465651","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.044533,82.94102],"address":"улица Гоголя, 49","cuisine":"cake"},{"id":"osm-node-6729645659","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.978373,82.895531],"address":"улица Сибиряков-Гвардейцев, 24","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-6729645661","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.052397,82.894064],"cuisine":"cake"},{"id":"osm-node-6729645662","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.935798,82.909758],"address":"улица Громова, 13","cuisine":"cake"},{"id":"osm-node-6729645663","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.012032,82.959794],"address":"улица Никитина, 62 к1","cuisine":"cake"},{"id":"osm-node-6729645664","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.983918,82.889393],"address":"улица Блюхера, 7","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-6729645665","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.056926,82.976578],"address":"проспект Дзержинского, 61","cuisine":"cake"},{"id":"osm-node-6729645666","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.04418,82.906283],"address":"улица 1905 года, 69","cuisine":"cake"},{"id":"osm-node-6729645667","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.993055,82.895897],"address":"Горский микрорайон, 43","cuisine":"cake"},{"id":"osm-node-6729645669","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.983029,82.872145],"address":"улица Станиславского, 15","cuisine":"cake"},{"id":"osm-node-6729645670","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.034526,82.900254],"address":"Вокзальная магистраль, 2","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-6729645674","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.964608,82.851358],"address":"Троллейная улица, 130","cuisine":"cake"},{"id":"osm-node-6729645676","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.984171,82.891733],"address":"площадь Карла Маркса, 3","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-6729645677","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.988908,82.806865],"address":"улица Забалуева, 78","cuisine":"cake"},{"id":"osm-node-6729645680","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.058678,82.913575],"address":"Красный проспект, 186","cuisine":"cake"},{"id":"osm-node-6729645682","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.036956,82.976328],"address":"улица Бориса Богаткова, 221","cuisine":"cake","takeaway":"yes"},{"id":"osm-node-6729654786","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.963979,82.935314],"address":"улица Ватутина, 107"},{"id":"osm-node-6729654787","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.981372,82.872405],"address":"улица Станиславского, 17","cuisine":"cake"},{"id":"osm-node-6729654788","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.849385,83.04163],"address":"Русская улица, 1","cuisine":"cake"},{"id":"osm-node-6729654789","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.941337,82.887468],"address":"улица Петухова, 14","cuisine":"cake"},{"id":"osm-node-6729654790","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.111119,82.937596],"address":"улица Тюленина, 24","cuisine":"cake"},{"id":"osm-node-6729654791","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.080529,82.965732],"address":"Учительская улица, 33","cuisine":"cake"},{"id":"osm-node-6812216756","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.026592,82.920744],"address":"Красный проспект, 17"},{"id":"osm-node-6812216757","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.019346,83.019864],"address":"улица Татьяны Снежиной, 40"},{"id":"osm-node-6812216758","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.001999,83.018576],"address":"Выборная улица, 140"},{"id":"osm-node-7447930996","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.989707,82.976173],"cuisine":"cake"},{"id":"osm-node-9810445706","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.033344,82.927956],"address":"Каменская улица, 44","cuisine":"pastry","takeaway":"yes"},{"id":"osm-node-9908963709","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[55.059436,82.91411],"address":"Красный проспект, 188"},{"id":"osm-way-1577636688","title":"Kuzina","locality":"nsk","kind":"cafe","coords":[54.923194,83.075694],"address":"Старое шоссе, 65/1а","cuisine":"pastry","takeaway":"yes"},{"id":"osm-node-4239744697","title":"La Trenta","locality":"nsk","kind":"cafe","coords":[55.029011,82.91309],"address":"улица Ленина, 9","cuisine":"italian_pizza"},{"id":"osm-node-10802078442","title":"Las Almas","locality":"nsk","kind":"bar","coords":[55.032381,82.927651],"address":"Каменская улица, 23"},{"id":"osm-node-9813684254","title":"Lory Story","locality":"nsk","kind":"cafe","coords":[54.840488,83.109403],"address":"Морской проспект, 6"},{"id":"osm-node-12032037969","title":"Lux шаурма","locality":"nsk","kind":"fast_food","coords":[55.071185,82.969452],"address":"улица Авиастроителей, 5 к1","cuisine":"coffee_shop;diner;grill;oriental"},{"id":"osm-node-9905768817","title":"Mad chiken","locality":"nsk","kind":"fast_food","coords":[55.041162,82.907855],"address":"Нарымская улица, 17/2","cuisine":"chicken"},{"id":"osm-node-6457254057","title":"Magica","locality":"nsk","kind":"cafe","coords":[55.04648,82.912244],"cuisine":"pizza"},{"id":"osm-node-10310506675","title":"Mama margarita","locality":"nsk","kind":"fast_food","coords":[55.040947,82.917956],"address":"Красный проспект, 66","cuisine":"pizza"},{"id":"osm-node-9073145317","title":"Mama Margarita","locality":"nsk","kind":"fast_food","coords":[55.048658,82.913091],"address":"улица Писарева, 1","cuisine":"pizza"},{"id":"osm-node-11958269343","title":"Mania bakery","locality":"nsk","kind":"cafe","coords":[55.014848,82.936956],"address":"улица Декабристов, 41"},{"id":"osm-node-11141508835","title":"Marco Polo","locality":"nsk","kind":"restaurant","coords":[54.841075,83.092895],"address":"улица Ильича, 10","cuisine":"italian"},{"id":"osm-node-9699723566","title":"Marfa","locality":"nsk","kind":"restaurant","coords":[54.859901,83.08527],"address":"проспект Строителей, 19"},{"id":"osm-node-11482411264","title":"Meat Boy Burger","locality":"nsk","kind":"fast_food","coords":[55.041656,82.925124],"address":"улица Мичурина, 12"},{"id":"osm-node-10976285809","title":"Meaty","locality":"nsk","kind":"bar","coords":[55.030556,82.932331],"address":"улица Семьи Шамшиных, 17А"},{"id":"osm-way-104099514","title":"MGrill","locality":"nsk","kind":"fast_food","coords":[54.996069,82.833514]},{"id":"osm-way-377817469","title":"Mgrill","locality":"nsk","kind":"fast_food","coords":[55.072951,82.945248]},{"id":"osm-node-6339138985","title":"Moi Manti","locality":"nsk","kind":"restaurant","coords":[55.02409,82.923653],"address":"Коммунистическая улица, 45"},{"id":"osm-node-6703513585","title":"Mon Cher","locality":"nsk","kind":"fast_food","coords":[55.038481,82.926037],"address":"Каменская улица, 45"},{"id":"osm-node-6784500686","title":"Morricone","locality":"nsk","kind":"restaurant","coords":[55.029934,82.916935],"address":"улица Ленина, 6","cuisine":"italian;pasta;pizza"},{"id":"osm-node-4501130972","title":"Mr. Cup","locality":"nsk","kind":"cafe","coords":[54.839447,83.095717]},{"id":"osm-node-8682353218","title":"MrGrill","locality":"nsk","kind":"fast_food","coords":[55.001908,83.018185],"cuisine":"shawarma"},{"id":"osm-node-11873795156","title":"Murasaki","locality":"nsk","kind":"fast_food","coords":[54.94224,82.966363],"address":"улица Александра Чистякова, 12"},{"id":"osm-node-3084053755","title":"Namaskar-нихао","locality":"nsk","kind":"restaurant","coords":[55.063062,82.920776],"address":"улица Дуси Ковальчук, 185"},{"id":"osm-node-8930368817","title":"Nemo","locality":"nsk","kind":"cafe","coords":[55.030385,82.916606],"address":"Советская улица, 18","cuisine":"asian"},{"id":"osm-node-4111497491","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[54.964136,82.935456],"address":"улица Ватутина, 107","cuisine":"pizza","takeaway":"yes"},{"id":"osm-node-4237540693","title":"New York Pizza","locality":"nsk","kind":"restaurant","coords":[54.986269,82.809839],"address":"улица Забалуева, 49/1"},{"id":"osm-node-6966429167","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[55.070231,82.943956],"address":"улица Богдана Хмельницкого, 20"},{"id":"osm-node-6966429169","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[55.043341,82.921802],"address":"улица Гоголя, 13"},{"id":"osm-node-6966429171","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[55.055946,82.91229],"address":"Красный проспект, 101"},{"id":"osm-node-6966429172","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[55.104311,82.960692],"address":"улица Курчатова, 1"},{"id":"osm-node-6966429173","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[55.038667,82.960193],"address":"улица Фрунзе, 238"},{"id":"osm-node-6966429174","title":"New York Pizza","locality":"nsk","kind":"fast_food","coords":[54.860181,83.105344],"address":"улица Кутателадзе, 4/4"},{"id":"osm-node-9671544567","title":"No Spicy","locality":"nsk","kind":"fast_food","coords":[55.03063,82.917233],"cuisine":"asian"},{"id":"osm-node-11594073687","title":"Nobody knows I suppose","locality":"nsk","kind":"bar","coords":[55.022656,82.922927],"address":"Красный проспект, 22"},{"id":"osm-node-13120562467","title":"Nordruna","locality":"nsk","kind":"bar","coords":[55.029868,82.912954],"address":"улица Ленина, 12"},{"id":"osm-node-10886222866","title":"Now cafe","locality":"nsk","kind":"cafe","coords":[55.025205,82.915042],"address":"улица Чаплыгина, 28","cuisine":"coffee_shop"},{"id":"osm-node-12298932617","title":"One Price Coffee","locality":"nsk","kind":"fast_food","coords":[55.034549,82.89957],"address":"Вокзальная магистраль, 2","cuisine":"coffee_shop"},{"id":"osm-node-12541078944","title":"One Price Coffee","locality":"nsk","kind":"fast_food","coords":[55.044014,82.935739],"address":"улица Гоголя, 33/1","cuisine":"coffee_shop"},{"id":"osm-node-12541078946","title":"One Price Coffee","locality":"nsk","kind":"fast_food","coords":[54.982337,82.891326],"address":"улица Покрышкина, 6","cuisine":"coffee_shop"},{"id":"osm-node-5198571628","title":"Pallet","locality":"nsk","kind":"bar","coords":[54.870338,83.08771],"address":"улица Гнесиных, 10/1"},{"id":"osm-node-6466823671","title":"Pan Moróz","locality":"nsk","kind":"pub","coords":[55.054579,82.925986]},{"id":"osm-way-1132698452","title":"Peaberry coffee","locality":"nsk","kind":"cafe","coords":[55.008471,82.931652],"address":"улица Добролюбова, 2Бк22","cuisine":"coffee_shop"},{"id":"osm-node-3852992088","title":"People's","locality":"nsk","kind":"bar","coords":[55.060437,82.914078],"address":"улица Дуси Ковальчук, 179/4"},{"id":"osm-node-517351585","title":"People's","locality":"nsk","kind":"bar","coords":[54.982534,82.892219],"address":"площадь Карла Маркса, 5"},{"id":"osm-node-671899313","title":"People's","locality":"nsk","kind":"bar","coords":[55.03157,82.914077],"address":"Вокзальная магистраль, 16"},{"id":"osm-node-9990107573","title":"Phó","locality":"nsk","kind":"fast_food","coords":[55.035302,82.927443],"address":"Каменская улица, 54","cuisine":"vietnamese"},{"id":"osm-node-12032016469","title":"Pinta","locality":"nsk","kind":"pub","coords":[55.07145,82.969538],"address":"улица Авиастроителей, 5"},{"id":"osm-way-185750178","title":"Pinta","locality":"nsk","kind":"pub","coords":[55.040947,83.003897],"address":"улица Толбухина, 19 к1"},{"id":"osm-node-4982517621","title":"Pitchii","locality":"nsk","kind":"cafe","coords":[55.029227,82.913636],"address":"улица Ленина, 9","cuisine":"coffee_shop"},{"id":"osm-node-6489943901","title":"Pivnushka","locality":"nsk","kind":"pub","coords":[54.936271,82.912151]},{"id":"osm-node-10976284897","title":"Pizza rosso","locality":"nsk","kind":"fast_food","coords":[54.955066,82.961395],"address":"Чемская улица, 34"},{"id":"osm-node-10976226084","title":"Play","locality":"nsk","kind":"bar","coords":[55.033636,82.919912],"address":"Красный проспект, 46"},{"id":"osm-node-6558180193","title":"PLOV","locality":"nsk","kind":"cafe","coords":[55.013276,82.953126],"address":"улица Кирова, 113Б"},{"id":"osm-node-12045260572","title":"Plush Coffee","locality":"nsk","kind":"cafe","coords":[55.03846,82.973514],"address":"улица Бориса Богаткова, 217/2"},{"id":"osm-node-12453118001","title":"Point Burger’s","locality":"nsk","kind":"fast_food","coords":[55.170311,82.971267],"address":"Магистральная улица, 47"},{"id":"osm-node-8752556747","title":"Poke Top","locality":"nsk","kind":"cafe","coords":[55.027993,82.92713],"address":"улица Максима Горького, 81"},{"id":"osm-node-3798442376","title":"Primetime","locality":"nsk","kind":"cafe","coords":[55.060769,82.914683],"address":"улица Дуси Ковальчук, 179/5","cuisine":"coffee_shop"},{"id":"osm-node-9796137468","title":"Primetime","locality":"nsk","kind":"cafe","coords":[55.056108,82.927031],"address":"улица Кропоткина, 203"},{"id":"osm-node-11237828140","title":"pro.Жарье","locality":"nsk","kind":"fast_food","coords":[55.019926,82.920776],"cuisine":"kebab;coffee_shop"},{"id":"osm-node-1779628088","title":"Pub-501","locality":"nsk","kind":"pub","coords":[55.029277,82.910226],"address":"улица Ленина, 20"},{"id":"osm-node-4252340289","title":"Puppen Haus","locality":"nsk","kind":"restaurant","coords":[55.026087,82.920516],"address":"улица Чаплыгина, 65/1"},{"id":"osm-way-243033514","title":"Queen Cake","locality":"nsk","kind":"cafe","coords":[55.055795,82.888562]},{"id":"osm-node-4252306597","title":"RaGu","locality":"nsk","kind":"cafe","coords":[55.026143,82.920799],"address":"Красный проспект, 17/1"},{"id":"osm-node-10098224301","title":"Red rabbit","locality":"nsk","kind":"fast_food","coords":[54.840419,83.093599],"address":"улица Ильича, 8","cuisine":"pizza"},{"id":"osm-node-737743989","title":"Respublica","locality":"nsk","kind":"pub","coords":[55.036651,82.917221],"address":"улица Фрунзе, 5"},{"id":"osm-node-12638706561","title":"Rolls Mix","locality":"nsk","kind":"fast_food","coords":[55.009937,82.939565],"address":"Зыряновская улица, 32","cuisine":"sushi"},{"id":"osm-node-4464845030","title":"ROMANOV","locality":"nsk","kind":"restaurant","coords":[54.869234,83.10509],"address":"улица Арбузова, 6/2"},{"id":"osm-node-4500553089","title":"Rooks","locality":"nsk","kind":"bar","coords":[55.024074,82.923538],"address":"Коммунистическая улица, 45"},{"id":"osm-node-11332750866","title":"Rosso","locality":"nsk","kind":"fast_food","coords":[55.106401,82.961717],"address":"улица Курчатова, 3/4","cuisine":"pizza"},{"id":"osm-node-10284839859","title":"Rostic's","locality":"nsk","kind":"fast_food","coords":[54.99152,82.97927],"cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-13998262412","title":"Rostic's","locality":"nsk","kind":"fast_food","coords":[55.02709,82.938493],"cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-5764157108","title":"Rostic's","locality":"nsk","kind":"fast_food","coords":[54.847277,83.063653],"address":"Бердское шоссе, 277","cuisine":"chicken","takeaway":"yes"},{"id":"osm-way-1366797283","title":"Rostic's","locality":"nsk","kind":"fast_food","coords":[54.964709,82.852973],"address":"Троллейная улица, 130Б","cuisine":"chicken","takeaway":"yes"},{"id":"osm-way-124205835","title":"Rostic`s","locality":"nsk","kind":"fast_food","coords":[55.041399,82.912706],"address":"улица Челюскинцев, 52","cuisine":"chicken","takeaway":"yes"},{"id":"osm-node-13312890536","title":"RS","locality":"nsk","kind":"cafe","coords":[55.048216,82.927035],"address":"улица Семьи Шамшиных, 93"},{"id":"osm-node-3157974539","title":"Ruby Aperitifs and Wines","locality":"nsk","kind":"bar","coords":[55.029205,82.913195],"address":"улица Ленина, 9"},{"id":"osm-node-11332753085","title":"Sabai","locality":"nsk","kind":"restaurant","coords":[55.026315,82.908634],"address":"улица Щетинкина, 18"},{"id":"osm-node-11482411258","title":"Sakishi-rolls","locality":"nsk","kind":"fast_food","coords":[55.037298,82.929917],"address":"улица Фрунзе, 20"},{"id":"osm-node-9821714941","title":"Samarkand","locality":"nsk","kind":"cafe","coords":[55.048493,82.91121]},{"id":"osm-node-9973597717","title":"Samon","locality":"nsk","kind":"fast_food","coords":[54.991443,82.914419],"address":"улица Немировича-Данченко, 156","cuisine":"japanese"},{"id":"osm-node-9987759628","title":"Santa coffee","locality":"nsk","kind":"cafe","coords":[55.066791,82.911358],"address":"Красный проспект, 218/2"},{"id":"osm-way-28653974","title":"Sasha","locality":"nsk","kind":"cafe","coords":[55.025451,82.926714],"address":"Каменская улица, 1А","cuisine":"coffee_shop"},{"id":"osm-node-9177828894","title":"Savash-Bar","locality":"nsk","kind":"fast_food","coords":[55.041496,82.925176],"address":"улица Мичурина, 12","cuisine":"asian"},{"id":"osm-node-10976284836","title":"Sayori","locality":"nsk","kind":"fast_food","coords":[55.019061,82.95017],"address":"улица Восход, 46","cuisine":"sushi"},{"id":"osm-node-9159217217","title":"Schulz немецкий бар","locality":"nsk","kind":"bar","coords":[54.985372,82.893183],"address":"улица Ватутина, 21"},{"id":"osm-node-6512528996","title":"Serpantin","locality":"nsk","kind":"cafe","coords":[55.019993,82.970656]},{"id":"osm-way-537956115","title":"Shalet","locality":"nsk","kind":"restaurant","coords":[55.051505,82.837835],"address":"Парковая улица, 88/2"},{"id":"osm-node-958198758","title":"Shef&Pivovar","locality":"nsk","kind":"pub","coords":[55.029695,82.912984],"address":"улица Ленина, 12"},{"id":"osm-node-9972480417","title":"Sherwood&Coffee","locality":"nsk","kind":"cafe","coords":[54.990997,82.914465],"address":"улица Немировича-Данченко, 150","cuisine":"coffee_shop;donut"},{"id":"osm-node-10976284900","title":"Shisha","locality":"nsk","kind":"restaurant","coords":[55.025129,82.922297],"address":"Красный проспект, 28"},{"id":"osm-node-6442055266","title":"Siberian Story","locality":"nsk","kind":"cafe","coords":[55.036309,82.918011]},{"id":"osm-node-9901378272","title":"Single origin","locality":"nsk","kind":"cafe","coords":[55.043937,82.906544],"address":"улица 1905 года, 69","cuisine":"coffee_shop"},{"id":"osm-node-5777559234","title":"Skopin","locality":"nsk","kind":"restaurant","coords":[55.017463,82.926909],"address":"Колыванская улица, 8"},{"id":"osm-node-10252853331","title":"Skuratov","locality":"nsk","kind":"cafe","coords":[55.060172,82.911578],"address":"Красный проспект, 159","cuisine":"coffee_shop"},{"id":"osm-node-12001186755","title":"Skuratov Coffee","locality":"nsk","kind":"cafe","coords":[54.8351,83.097127],"address":"Морской проспект, 54","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-7528213872","title":"Sloyka","locality":"nsk","kind":"cafe","coords":[54.868665,83.091741],"address":"улица Иванова, 29","cuisine":"coffee_shop"},{"id":"osm-node-4396073039","title":"Sparks","locality":"nsk","kind":"bar","coords":[54.840898,83.093137],"address":"улица Ильича, 10"},{"id":"osm-node-12216017828","title":"Spaten","locality":"nsk","kind":"bar","coords":[55.043376,82.921865],"address":"улица Гоголя, 13"},{"id":"osm-node-5407240272","title":"Spot & Choo's Burgers","locality":"nsk","kind":"fast_food","coords":[54.840875,83.092697],"address":"улица Ильича, 10","cuisine":"burger"},{"id":"osm-node-1296316102","title":"Story","locality":"nsk","kind":"restaurant","coords":[55.035097,82.922494]},{"id":"osm-node-11505576352","title":"Surf Coffee","locality":"nsk","kind":"cafe","coords":[55.025958,82.917857],"address":"Советская улица, 12","cuisine":"coffee_shop"},{"id":"osm-node-6499106825","title":"Sushi day's","locality":"nsk","kind":"fast_food","coords":[55.043054,82.956224],"address":"улица Кошурникова, 7/2","cuisine":"sushi","takeaway":"yes","delivery":"yes"},{"id":"osm-node-11921075793","title":"Sweet Wine","locality":"nsk","kind":"cafe","coords":[55.010677,82.931169],"address":"Большевистская улица, 35"},{"id":"osm-node-11594073689","title":"Taqueria Del Centro","locality":"nsk","kind":"cafe","coords":[55.029215,82.913526],"address":"улица Ленина, 9"},{"id":"osm-node-5741778079","title":"Teahupoo Coffee","locality":"nsk","kind":"cafe","coords":[54.840903,83.09266],"address":"улица Ильича, 10","cuisine":"coffee_shop"},{"id":"osm-node-11594073690","title":"The Chops","locality":"nsk","kind":"cafe","coords":[55.027057,82.913035],"address":"улица Урицкого, 17"},{"id":"osm-node-10831770316","title":"Tomu Sushi","locality":"nsk","kind":"cafe","coords":[54.99622,82.90998],"address":"Стартовая улица, 3"},{"id":"osm-node-6627000624","title":"TomYumBar","locality":"nsk","kind":"fast_food","coords":[55.035414,82.919629],"address":"Красный проспект, 50"},{"id":"osm-node-6171484691","title":"Totti Caffe","locality":"nsk","kind":"cafe","coords":[54.860251,83.109153],"address":"Инженерная улица, 5/1"},{"id":"osm-node-1495144377","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[55.026266,82.920999],"address":"Красный проспект, 17","cuisine":"coffee_shop"},{"id":"osm-node-1495145854","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[55.028889,82.936379],"address":"Военная улица, 5","cuisine":"coffee_shop"},{"id":"osm-node-1511391284","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[54.990084,82.907432],"address":"проспект Карла Маркса, 43","cuisine":"coffee_shop"},{"id":"osm-node-1511391819","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[54.964505,82.936202],"address":"улица Ватутина, 107","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-1684347996","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[54.980444,82.897619],"address":"площадь Карла Маркса, 7","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-1684352464","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[54.995449,82.86816],"address":"площадь Труда, 1","cuisine":"coffee_shop"},{"id":"osm-node-1684511349","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[55.104525,82.960746],"address":"улица Курчатова, 1","cuisine":"coffee_shop"},{"id":"osm-node-5418421488","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[55.043036,82.916522],"address":"Красный проспект, 65","cuisine":"ice_cream"},{"id":"osm-node-663972034","title":"Traveler's Coffee","locality":"nsk","kind":"cafe","coords":[55.014643,82.926073],"address":"Красный проспект, 2/1","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-5357200922","title":"Traveler’s Coffee","locality":"nsk","kind":"cafe","coords":[55.044002,82.92215],"address":"улица Гоголя, 13"},{"id":"osm-node-5357209921","title":"Traveler’s Coffee","locality":"nsk","kind":"cafe","coords":[55.055781,82.912426],"address":"Красный проспект, 101","cuisine":"coffee_shop"},{"id":"osm-node-11459538576","title":"Treddy","locality":"nsk","kind":"cafe","coords":[54.942097,82.886004],"address":"улица Петухова, 12В","cuisine":"coffee_shop"},{"id":"osm-node-12638712405","title":"Treddy","locality":"nsk","kind":"cafe","coords":[55.042171,82.92415],"address":"улица Мичурина, 12","cuisine":"coffee_shop"},{"id":"osm-node-5418421484","title":"Trend Bar","locality":"nsk","kind":"bar","coords":[55.044135,82.916231]},{"id":"osm-node-11873736565","title":"Utopian Coffee","locality":"nsk","kind":"cafe","coords":[55.031072,82.919129],"address":"Красный проспект, 29","cuisine":"coffee_shop"},{"id":"osm-node-7044286361","title":"Veggy","locality":"nsk","kind":"cafe","coords":[55.031391,82.912551],"address":"Вокзальная магистраль, 14"},{"id":"osm-node-7079861388","title":"Veggy","locality":"nsk","kind":"cafe","coords":[55.031391,82.912551],"address":"Вокзальная магистраль, 14"},{"id":"osm-node-7241586885","title":"Veggy","locality":"nsk","kind":"cafe","coords":[55.031676,82.912548],"address":"улица Урицкого, 36"},{"id":"osm-node-1779648730","title":"Veranda Дениса Иванова","locality":"nsk","kind":"restaurant","coords":[55.029071,82.912279],"address":"улица Ленина, 11"},{"id":"osm-node-13516250592","title":"Vilis, суши-бар","locality":"nsk","kind":"fast_food","coords":[54.992648,82.967501],"address":"Большевистская улица, 96","cuisine":"pizza;chinese;japanese;sushi;asian;ramen;udon"},{"id":"osm-node-11007217734","title":"Vita Juice","locality":"nsk","kind":"fast_food","coords":[54.964792,82.936928],"address":"улица Ватутина, 107","cuisine":"juice"},{"id":"osm-node-11007217735","title":"Vita Juice","locality":"nsk","kind":"fast_food","coords":[55.02814,82.936834],"address":"Военная улица, 5","cuisine":"juice"},{"id":"osm-node-12141933883","title":"VseSvoi","locality":"nsk","kind":"bar","coords":[54.998106,82.909355],"address":"Стартовая улица, 1"},{"id":"osm-node-10886209440","title":"Vлаvаше","locality":"nsk","kind":"fast_food","coords":[54.838782,83.105549],"address":"Морской проспект, 26"},{"id":"osm-node-11121086606","title":"Vлаvаше","locality":"nsk","kind":"fast_food","coords":[54.992166,82.912029],"address":"проспект Карла Маркса, 30"},{"id":"osm-node-11155945249","title":"Vлаvаше","locality":"nsk","kind":"fast_food","coords":[55.029626,82.917785],"address":"улица Ленина, 3"},{"id":"osm-node-4197730061","title":"Wasteland","locality":"nsk","kind":"cafe","coords":[55.053486,82.906886]},{"id":"osm-node-1779770441","title":"Webstream","locality":"nsk","kind":"restaurant","coords":[55.029143,82.915589],"address":"Советская улица, 33"},{"id":"osm-node-2214248804","title":"Western","locality":"nsk","kind":"cafe","coords":[55.09592,82.962776],"address":"улица Объединения, 80"},{"id":"osm-node-9887080489","title":"White coffee","locality":"nsk","kind":"cafe","coords":[54.854789,83.049375],"address":"Балтийская улица, 25","cuisine":"coffee_shop"},{"id":"osm-node-6609350886","title":"white swift","locality":"nsk","kind":"cafe","coords":[54.84051,83.110926],"address":"Морской проспект, 3","cuisine":"coffee_shop"},{"id":"osm-node-5207851191","title":"Woksy","locality":"nsk","kind":"cafe","coords":[55.000187,82.95684],"address":"Большевистская улица, 131 к7"},{"id":"osm-node-9256620317","title":"YOFI","locality":"nsk","kind":"cafe","coords":[55.022908,82.923098],"address":"Красный проспект, 22"},{"id":"osm-node-10886222837","title":"Yumigo","locality":"nsk","kind":"fast_food","coords":[54.983038,82.886599],"address":"улица Титова, 2","cuisine":"sushi"},{"id":"osm-node-10886222838","title":"Yumigo","locality":"nsk","kind":"fast_food","coords":[55.042601,82.933596],"address":"улица Крылова, 45к1","cuisine":"sushi"},{"id":"osm-node-10886222839","title":"Yumigo","locality":"nsk","kind":"fast_food","coords":[55.098099,82.965279],"cuisine":"sushi"},{"id":"osm-node-6601930984","title":"Zakher","locality":"nsk","kind":"cafe","coords":[55.057924,82.909419],"address":"улица Дуси Ковальчук, 260"},{"id":"osm-node-10886209436","title":"Zevs","locality":"nsk","kind":"cafe","coords":[55.057185,82.910771],"address":"улица Дуси Ковальчук, 260/2"},{"id":"osm-node-2214248805","title":"Абдул Бокий","locality":"nsk","kind":"cafe","coords":[55.083018,82.966722],"address":"улица Новая Заря, 37"},{"id":"osm-node-9192038059","title":"Абрикоска, детское кафе","locality":"nsk","kind":"cafe","coords":[54.93829,82.898834],"address":"улица Зорге, 1А","cuisine":"ice_cream;pizza;coffee_shop;international"},{"id":"osm-node-9852089827","title":"Австрийская пивоварня","locality":"nsk","kind":"pub","coords":[55.063843,82.924511]},{"id":"osm-node-11133546902","title":"Аджикинежаль","locality":"nsk","kind":"restaurant","coords":[55.059825,82.909954]},{"id":"osm-node-6570570932","title":"Аджикинежаль","locality":"nsk","kind":"restaurant","coords":[54.982111,82.89762],"address":"площадь Карла Маркса, 1/1"},{"id":"osm-node-7002303018","title":"Аджикинежаль","locality":"nsk","kind":"restaurant","coords":[55.034322,82.918849],"address":"Красный проспект, 37"},{"id":"osm-node-7002303019","title":"Аджикинежаль","locality":"nsk","kind":"restaurant","coords":[54.96378,82.935057],"address":"улица Ватутина, 107"},{"id":"osm-node-8860329415","title":"Аджикинежаль","locality":"nsk","kind":"restaurant","coords":[54.839303,83.095591],"address":"улица Ильича, 6"},{"id":"osm-node-11237687497","title":"Айва","locality":"nsk","kind":"cafe","coords":[55.023624,82.9213],"cuisine":"asian;regional"},{"id":"osm-node-3575333701","title":"Академия вкуса","locality":"nsk","kind":"cafe","coords":[55.031348,82.922654],"address":"улица Орджоникидзе, 27"},{"id":"osm-node-14232737606","title":"Академия Кофе","locality":"nsk","kind":"cafe","coords":[55.046712,82.906777],"address":"Железнодорожная улица, 18","cuisine":"coffee_shop"},{"id":"osm-node-3575333703","title":"Академия кофе","locality":"nsk","kind":"fast_food","coords":[55.02962,82.91766],"address":"улица Ленина, 3","cuisine":"cake;coffee_shop;donut;ice_cream;tea"},{"id":"osm-node-5378238420","title":"Академия кофе","locality":"nsk","kind":"fast_food","coords":[54.841054,83.110666],"address":"улица Терешковой, 30"},{"id":"osm-node-6769097078","title":"Академия кофе","locality":"nsk","kind":"fast_food","coords":[55.060331,82.913499],"address":"улица Дуси Ковальчук, 179/2","cuisine":"coffee;coffee_shop"},{"id":"osm-node-6769097079","title":"Академия кофе","locality":"nsk","kind":"fast_food","coords":[55.031366,82.915025],"address":"Советская улица, 37"},{"id":"osm-node-6769097082","title":"Академия кофе","locality":"nsk","kind":"fast_food","coords":[54.990542,82.908194],"address":"проспект Карла Маркса, 47"},{"id":"osm-node-6769097083","title":"Академия кофе","locality":"nsk","kind":"fast_food","coords":[55.01948,82.931973],"address":"Ипподромская улица, 8"},{"id":"osm-node-9936292098","title":"Академия Кофе","locality":"nsk","kind":"fast_food","coords":[55.04399,82.935379],"address":"улица Гоголя, 33/1","cuisine":"coffee_shop"},{"id":"osm-way-50050240","title":"Актру огненная пища","locality":"nsk","kind":"cafe","coords":[54.859612,83.101488],"address":"улица Кутателадзе, 7/2","cuisine":"pizza;italian"},{"id":"osm-node-1762010708","title":"Аладдин","locality":"nsk","kind":"restaurant","coords":[55.034396,82.917453],"address":"улица Романова, 28"},{"id":"osm-node-4328504690","title":"Алазанская долина","locality":"nsk","kind":"cafe","coords":[55.028813,82.965663],"address":"улица Бориса Богаткова, 163А к1"},{"id":"osm-node-11853327069","title":"Алкополис 24 & Мачете","locality":"nsk","kind":"bar","coords":[55.013656,82.952363],"address":"Гурьевская улица, 64 к1","cuisine":"chicken;friture;local"},{"id":"osm-node-11853328969","title":"Алкополис 24 & Мачете","locality":"nsk","kind":"bar","coords":[54.986719,82.852269],"address":"улица Пархоменко, 15","cuisine":"chicken;friture;local"},{"id":"osm-node-9652792333","title":"Алтан","locality":"nsk","kind":"cafe","coords":[55.034454,82.911512],"address":"проспект Димитрова, 7"},{"id":"osm-node-5843119623","title":"Амбар","locality":"nsk","kind":"restaurant","coords":[55.032293,82.903233],"address":"улица Ленина, 48"},{"id":"osm-way-138545380","title":"Амир","locality":"nsk","kind":"restaurant","coords":[55.010001,82.960975],"address":"улица Кирова, 177"},{"id":"osm-node-1759762779","title":"Анаит","locality":"nsk","kind":"restaurant","coords":[54.861205,83.091069],"address":"улица Мусы Джалиля, 14","cuisine":"armenian"},{"id":"osm-node-671899314","title":"Ангар","locality":"nsk","kind":"bar","coords":[55.031411,82.914894],"address":"Советская улица, 37"},{"id":"osm-node-1556687509","title":"Андижан","locality":"nsk","kind":"cafe","coords":[54.988324,83.046252],"address":"улица Ключ-Камышенское Плато, 14"},{"id":"osm-node-9652792334","title":"Анна Павлова","locality":"nsk","kind":"cafe","coords":[55.034489,82.91155],"address":"проспект Димитрова, 7","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-915972211","title":"Арабика","locality":"nsk","kind":"cafe","coords":[55.062813,82.936876],"address":"Ипподромская улица, 56"},{"id":"osm-node-6491046218","title":"Арабская шаурма","locality":"nsk","kind":"fast_food","coords":[55.002858,83.021866]},{"id":"osm-way-1253893027","title":"Арбуz","locality":"nsk","kind":"cafe","coords":[55.0421,82.910545]},{"id":"osm-node-9882773388","title":"Аригато","locality":"nsk","kind":"fast_food","coords":[55.05655,82.930926],"cuisine":"sushi"},{"id":"osm-node-2478909185","title":"Арт Жарден","locality":"nsk","kind":"cafe","coords":[55.04521,82.947126],"address":"улица Селезнёва, 46"},{"id":"osm-node-639169023","title":"Арт П.А.Б","locality":"nsk","kind":"bar","coords":[54.841744,83.103451],"address":"улица Терешковой, 12А"},{"id":"osm-node-1347055837","title":"Ассоль","locality":"nsk","kind":"cafe","coords":[55.038153,82.900389],"address":"улица Челюскинцев, 9"},{"id":"osm-node-690406290","title":"Ассоль","locality":"nsk","kind":"cafe","coords":[55.032434,82.906901],"address":"Комсомольский проспект, 24"},{"id":"osm-way-97234110","title":"Атаман","locality":"nsk","kind":"cafe","coords":[54.940638,82.928486]},{"id":"osm-node-1891065909","title":"Бакинский двор","locality":"nsk","kind":"restaurant","coords":[54.992087,82.856369],"cuisine":"azerbaijani"},{"id":"osm-node-10755437605","title":"Баклажани","locality":"nsk","kind":"restaurant","coords":[55.042918,82.922241],"address":"улица Гоголя, 13","cuisine":"georgian"},{"id":"osm-node-6634805433","title":"Баклажанов","locality":"nsk","kind":"cafe","coords":[55.041049,82.930146],"address":"улица Крылова, 36"},{"id":"osm-node-6122761040","title":"Банкетный зал \"Локоболе\"","locality":"nsk","kind":"restaurant","coords":[55.016405,82.921267],"address":"Фабричная улица, 4","cuisine":"regional;european","takeaway":"yes","delivery":"yes"},{"id":"osm-node-2048015830","title":"Бар Duck","locality":"nsk","kind":"bar","coords":[55.002745,83.0216],"address":"Выборная улица, 142/5"},{"id":"osm-node-11132423018","title":"Бар Здоровых Привычек","locality":"nsk","kind":"fast_food","coords":[54.996153,82.925918]},{"id":"osm-node-1779699250","title":"БарINternational","locality":"nsk","kind":"restaurant","coords":[55.029719,82.915102],"address":"Советская улица, 35"},{"id":"osm-node-5291160321","title":"Барак","locality":"nsk","kind":"restaurant","coords":[54.981739,82.880092],"address":"улица Серафимовича, 4","cuisine":"fish;pasta;russian;grill;savory_pancakes;chicken;seafood;coffee_shop;friture"},{"id":"osm-node-2249189108","title":"Баранжар","locality":"nsk","kind":"restaurant","coords":[55.03005,82.916707],"address":"Советская улица, 18","cuisine":"kebab"},{"id":"osm-node-9926360011","title":"Барбарис","locality":"nsk","kind":"cafe","coords":[55.023192,82.926054],"address":"Серебренниковская улица, 23"},{"id":"osm-node-7606328987","title":"Барок гриль-бар","locality":"nsk","kind":"bar","coords":[55.050092,82.889948],"address":"улица Дуси Ковальчук, 18 к1"},{"id":"osm-node-5678816582","title":"Барракуда","locality":"nsk","kind":"restaurant","coords":[55.083107,82.967465],"address":"улица Богдана Хмельницкого, 65/1"},{"id":"osm-node-1760659415","title":"Батерфляй","locality":"nsk","kind":"cafe","coords":[55.03665,82.918054],"address":"Красный проспект, 49"},{"id":"osm-node-9049785417","title":"Батоно Хинкали","locality":"nsk","kind":"restaurant","coords":[55.041519,82.93008],"address":"улица Семьи Шамшиных, 64","cuisine":"georgian"},{"id":"osm-way-53098201","title":"Батуми","locality":"nsk","kind":"restaurant","coords":[55.07586,82.906702],"address":"Мочищенское шоссе, 19","cuisine":"regional"},{"id":"osm-node-702440672","title":"Баязет","locality":"nsk","kind":"bar","coords":[54.989374,82.914321],"address":"улица Немировича-Данченко, 146"},{"id":"osm-node-617827953","title":"Беладжо","locality":"nsk","kind":"restaurant","coords":[54.98855,82.897178],"address":"улица Блюхера, 47"},{"id":"osm-node-1383087005","title":"Белок","locality":"nsk","kind":"fast_food","coords":[55.037836,82.913673]},{"id":"osm-node-1033400293","title":"Беляши","locality":"nsk","kind":"fast_food","coords":[54.964506,82.90397]},{"id":"osm-node-866379199","title":"Беляши","locality":"nsk","kind":"fast_food","coords":[55.034293,82.911295],"address":"проспект Димитрова, 7","cuisine":"regional"},{"id":"osm-way-748680817","title":"Беляши","locality":"nsk","kind":"fast_food","coords":[55.024705,82.814]},{"id":"osm-node-7265905385","title":"Беляшная. Гриль. Закусочная.","locality":"nsk","kind":"fast_food","coords":[55.029627,82.803087]},{"id":"osm-node-13108220690","title":"БеляшЪ","locality":"nsk","kind":"fast_food","coords":[55.052596,82.894673],"address":"Дуси Ковальчук, 75а к1"},{"id":"osm-way-975585076","title":"Берёзка","locality":"nsk","kind":"cafe","coords":[55.056438,82.879295],"address":"улица Тимирязева, 71/5 к2"},{"id":"osm-node-318186992","title":"Библиотека","locality":"nsk","kind":"cafe","coords":[55.031964,82.916183],"address":"Советская улица, 20"},{"id":"osm-node-517351986","title":"БирМаг","locality":"nsk","kind":"pub","coords":[54.982461,82.892047]},{"id":"osm-way-169118360","title":"Бистро Жако","locality":"nsk","kind":"fast_food","coords":[55.056886,82.888458]},{"id":"osm-node-4599364390","title":"Бифи Мясной Бар","locality":"nsk","kind":"bar","coords":[55.03664,82.917063],"address":"улица Фрунзе, 5","cuisine":"american;barbecue;burger;chicken;coffee_shop;fish_and_chips;friture;grill;steak_house"},{"id":"osm-node-6460975470","title":"БК","locality":"nsk","kind":"cafe","coords":[55.059084,82.914143],"address":"Красный проспект, 186/1"},{"id":"osm-node-575631102","title":"Блинок","locality":"nsk","kind":"fast_food","coords":[55.029656,82.917994],"address":"улица Ленина, 3","cuisine":"regional"},{"id":"osm-node-10839319926","title":"Блины","locality":"nsk","kind":"fast_food","coords":[55.035635,82.925358]},{"id":"osm-node-10861924994","title":"Блины","locality":"nsk","kind":"fast_food","coords":[55.061043,82.915853],"address":"улица Дуси Ковальчук, 179/2 к1"},{"id":"osm-way-698315823","title":"Блины","locality":"nsk","kind":"fast_food","coords":[55.016975,82.944548]},{"id":"osm-way-169118357","title":"Блины, пицца","locality":"nsk","kind":"fast_food","coords":[55.056454,82.888552]},{"id":"osm-node-8983679251","title":"Блэк Мангал","locality":"nsk","kind":"fast_food","coords":[55.041351,82.925218],"address":"улица Мичурина, 12"},{"id":"osm-node-4512565689","title":"Бодрый день","locality":"nsk","kind":"cafe","coords":[55.040199,82.908648],"address":"улица Челюскинцев, 44/1","cuisine":"sandwich;regional;breakfast;ice_cream;crepe;tea;cake;coffee_shop;pasta;pancake;donut"},{"id":"osm-node-9741092075","title":"Бодрый день","locality":"nsk","kind":"cafe","coords":[54.97674,83.024473],"address":"Большевистская улица, 290","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-7902269213","title":"Большая ложка","locality":"nsk","kind":"bakery","coords":[54.984919,83.038783],"address":"улица Ключ-Камышенское Плато, 6/1"},{"id":"osm-way-90217403","title":"Бор","locality":"nsk","kind":"cafe","coords":[54.983863,83.045303],"address":"улица Ключ-Камышенское Плато, 10/1 к1"},{"id":"osm-node-1762010719","title":"Бочка","locality":"nsk","kind":"pub","coords":[55.034346,82.917563]},{"id":"osm-node-7281743985","title":"Брат Джан","locality":"nsk","kind":"fast_food","coords":[55.041597,82.925145],"address":"улица Мичурина, 12","cuisine":"asian"},{"id":"osm-node-13120600387","title":"Бродячая Собака","locality":"nsk","kind":"bar","coords":[55.02996,82.928921],"address":"Каменская улица, 32"},{"id":"osm-way-494786616","title":"Бузная","locality":"nsk","kind":"cafe","coords":[54.896324,83.104618],"address":"улица Зелёная Горка, 1/1а","cuisine":"oriental"},{"id":"osm-node-9972392741","title":"БулкиПечь&Переплёт","locality":"nsk","kind":"cafe","coords":[55.032979,82.919218],"address":"Красный проспект, 33","cuisine":"coffee_shop"},{"id":"osm-node-1691662019","title":"булочная","locality":"nsk","kind":"bakery","coords":[54.964816,83.061045],"address":"улица Аксёнова, 25"},{"id":"osm-node-6938838885","title":"Бульон","locality":"nsk","kind":"fast_food","coords":[55.038178,82.93436],"address":"улица Фрунзе, 49/3","cuisine":"russian"},{"id":"osm-node-13638822836","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.059039,82.914352],"address":"Красный проспект, 186/1","cuisine":"burger"},{"id":"osm-node-4512536890","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.026195,82.920973],"address":"Красный проспект, 17/1","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-4557832496","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.982365,82.890972],"address":"улица Покрышкина, 6","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-5151924564","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.028757,82.937178],"address":"Военная улица, 5","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-5151924609","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.966463,82.852966],"address":"Троллейная улица, 130А","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-5151924616","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.03897,82.960728],"address":"улица Фрунзе, 238","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-5151926934","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.964409,82.935961],"address":"улица Ватутина, 107","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-5151926969","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.043071,82.922624],"address":"улица Гоголя, 13","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-5151927016","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.055966,82.911899],"address":"Красный проспект, 101","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-7505868616","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.860058,83.104485],"address":"улица Кутателадзе, 4/4","cuisine":"burger"},{"id":"osm-node-7505868629","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.980606,82.897124],"address":"площадь Карла Маркса, 7","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-7710154737","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[55.036292,82.900144],"address":"улица Ленина, 84","cuisine":"burger","takeaway":"yes"},{"id":"osm-way-205519637","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.988389,82.906481],"address":"Геодезическая улица, 13А","cuisine":"burger","takeaway":"yes"},{"id":"osm-way-52462758","title":"Бургер Кинг","locality":"nsk","kind":"fast_food","coords":[54.997831,82.964084],"address":"Большевистская улица, 137","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-4359910096","title":"Бурлинка","locality":"nsk","kind":"cafe","coords":[54.86409,83.106913],"address":"улица Демакова, 11","cuisine":"barbecue"},{"id":"osm-node-6457255735","title":"Бурлинка","locality":"nsk","kind":"cafe","coords":[55.045634,82.900796],"cuisine":"grill"},{"id":"osm-node-10775127144","title":"Бурятская кухня","locality":"nsk","kind":"cafe","coords":[55.050965,82.929158],"address":"улица Николая Островского, 49","cuisine":"asian"},{"id":"osm-node-4500552589","title":"Буфет №1","locality":"nsk","kind":"bar","coords":[55.029781,82.915759],"address":"улица Ленина, 6","cuisine":"russian"},{"id":"osm-way-395083122","title":"Вершина","locality":"nsk","kind":"cafe","coords":[54.983681,83.045835],"address":"улица Ключ-Камышенское Плато, 10/1 к4"},{"id":"osm-node-6673049934","title":"Веста","locality":"nsk","kind":"cafe","coords":[55.052479,82.909701],"address":"улица Кропоткина, 96/1"},{"id":"osm-node-1001177955","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.05914,82.910687]},{"id":"osm-node-10125514252","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[54.982147,82.891191],"address":"улица Покрышкина, 6"},{"id":"osm-node-10125514253","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.012616,82.952287],"address":"улица Кирова, 108"},{"id":"osm-node-10125514254","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.041174,82.9219],"address":"улица Мичурина, 10/1"},{"id":"osm-node-12638676180","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.03679,82.896993],"address":"улица Челюскинцев, 3"},{"id":"osm-node-12638676184","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.038555,82.975874],"address":"улица Кошурникова, 39/1"},{"id":"osm-node-12638676187","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.057624,82.977677]},{"id":"osm-node-2115887591","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[54.98158,82.872418],"address":"улица Станиславского, 17"},{"id":"osm-node-3575333709","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.029415,82.918703],"address":"улица Ленина, 1","cuisine":"local;regional;russian"},{"id":"osm-node-3835675460","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.066349,82.934301],"address":"улица Богдана Хмельницкого, 1"},{"id":"osm-node-4135406127","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[54.982504,82.898477],"address":"улица Ватутина, 31"},{"id":"osm-node-4145846489","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[54.988605,82.904724],"address":"проспект Карла Маркса, 37"},{"id":"osm-node-5183084349","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.06037,82.915783],"address":"улица Дуси Ковальчук, 266"},{"id":"osm-node-567123669","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[54.838767,83.095944],"address":"улица Ильича, 6"},{"id":"osm-node-6035902824","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.034078,82.901893],"address":"Вокзальная магистраль, 4А"},{"id":"osm-way-52138039","title":"Вилка-ложка","locality":"nsk","kind":"cafe","coords":[55.007878,82.9361],"address":"Большевистская улица, 12","cuisine":"russian"},{"id":"osm-node-11001281088","title":"Вкус востока","locality":"nsk","kind":"fast_food","coords":[54.852764,83.045939],"address":"улица Белоусова, 7","cuisine":"regional"},{"id":"osm-way-561679330","title":"Вкус востока","locality":"nsk","kind":"cafe","coords":[55.037621,82.922967],"cuisine":"regional;asian"},{"id":"osm-way-702356094","title":"Вкус Востока","locality":"nsk","kind":"fast_food","coords":[55.044482,82.94065]},{"id":"osm-node-3178727823","title":"Вкусно — и точка","locality":"nsk","kind":"fast_food","coords":[55.008462,82.936799],"address":"Большевистская улица, 43/1","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-4488476995","title":"Вкусно — и точка","locality":"nsk","kind":"fast_food","coords":[55.050546,82.915432],"address":"Красный проспект, 88","cuisine":"burger"},{"id":"osm-node-9967488956","title":"Вкусно — и точка","locality":"nsk","kind":"fast_food","coords":[54.983347,82.890102],"address":"площадь Карла Маркса, 3","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-9981135614","title":"Вкусно — и точка","locality":"nsk","kind":"fast_food","coords":[54.983305,82.890043],"address":"площадь Карла Маркса, 3","cuisine":"burger","takeaway":"yes"},{"id":"osm-way-867153979","title":"Вкусно — и точка","locality":"nsk","kind":"fast_food","coords":[55.043298,82.950673],"address":"улица Кошурникова, 8А","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-14340339101","title":"Вкусный том-ям","locality":"nsk","kind":"cafe","coords":[55.030903,82.904097],"address":"улица Ленина, 25"},{"id":"osm-node-14093644094","title":"Волковская Пивоварня","locality":"nsk","kind":"restaurant","coords":[54.979951,82.897124],"address":"площадь Карла Маркса, 7","takeaway":"yes","delivery":"yes"},{"id":"osm-node-9757108661","title":"Восток суши","locality":"nsk","kind":"fast_food","coords":[54.869018,83.085779],"address":"Российская улица, 21","cuisine":"sushi","takeaway":"yes"},{"id":"osm-node-2386700491","title":"Восточная кухня","locality":"nsk","kind":"restaurant","coords":[54.862404,83.112554],"address":"улица Демакова, 23/5","cuisine":"asian"},{"id":"osm-node-9696950092","title":"Восточная кухня","locality":"nsk","kind":"cafe","coords":[54.961744,82.936429],"address":"улица Мира, 61А к1","cuisine":"kebab"},{"id":"osm-node-6642570356","title":"Восточный вкус","locality":"nsk","kind":"cafe","coords":[54.98426,82.89515]},{"id":"osm-node-6776478270","title":"Восход","locality":"nsk","kind":"bakery","coords":[54.991519,82.995418],"address":"улица Дубравы, 65"},{"id":"osm-node-9931180220","title":"Восход","locality":"nsk","kind":"bakery","coords":[55.043754,82.954695],"address":"улица Кошурникова, 3"},{"id":"osm-node-6443609520","title":"Врозлив","locality":"nsk","kind":"pub","coords":[55.043047,82.905978],"address":"Нарымская улица, 21"},{"id":"osm-node-10803945149","title":"Выпечка","locality":"nsk","kind":"bakery","coords":[55.045541,82.882284]},{"id":"osm-node-14211729129","title":"Гараж 54 шаурма","locality":"nsk","kind":"fast_food","coords":[55.061094,82.911645],"address":"Красный проспект, 161"},{"id":"osm-node-9174576588","title":"Глобус","locality":"nsk","kind":"cafe","coords":[55.045465,82.925109],"address":"улица Лермонтова, 43"},{"id":"osm-node-6641435086","title":"голодный пират","locality":"nsk","kind":"fast_food","coords":[55.015248,82.947045]},{"id":"osm-node-1778909296","title":"Городок","locality":"nsk","kind":"bar","coords":[55.159528,82.960109]},{"id":"osm-node-1829814210","title":"Городъ N","locality":"nsk","kind":"restaurant","coords":[55.038324,82.9031],"address":"улица Челюскинцев, 14/2","cuisine":"russian, jewish"},{"id":"osm-node-7778008382","title":"Горчица","locality":"nsk","kind":"fast_food","coords":[55.031766,82.926562]},{"id":"osm-node-8370705992","title":"Горчица","locality":"nsk","kind":"cafe","coords":[54.988615,82.898739]},{"id":"osm-node-8370705993","title":"Горчица","locality":"nsk","kind":"fast_food","coords":[55.031375,82.91512],"address":"Советская улица, 37"},{"id":"osm-way-1578129074","title":"Горячие беляши","locality":"nsk","kind":"fast_food","coords":[54.924515,83.075187],"cuisine":"regional"},{"id":"osm-node-8950714417","title":"Горячие беляшики","locality":"nsk","kind":"fast_food","coords":[54.974451,83.068492]},{"id":"osm-way-241267451","title":"Горячие Беляшики","locality":"nsk","kind":"fast_food","coords":[54.966405,83.111632],"address":"Первомайская улица, 100 к3"},{"id":"osm-way-864536106","title":"Горячие беляшики","locality":"nsk","kind":"fast_food","coords":[54.939793,83.072955],"address":"Старое шоссе, 3/1"},{"id":"osm-node-11136629191","title":"Горячий хлеб","locality":"nsk","kind":"bakery","coords":[54.936109,82.88632],"address":"улица Виктора Уса, 15/2"},{"id":"osm-node-11097395005","title":"Горячий цех","locality":"nsk","kind":"restaurant","coords":[55.029913,82.917108],"address":"улица Ленина, 6"},{"id":"osm-node-1770369934","title":"Гости","locality":"nsk","kind":"cafe","coords":[55.046783,82.886581],"address":"Ельцовская улица, 8"},{"id":"osm-node-3025076347","title":"Граф","locality":"nsk","kind":"restaurant","coords":[55.056923,82.937183]},{"id":"osm-node-10284350056","title":"Гриль #1","locality":"nsk","kind":"cafe","coords":[54.83966,83.094708],"address":"улица Ильича, 6"},{"id":"osm-node-14338069003","title":"Гриль хаус","locality":"nsk","kind":"cafe","coords":[55.013907,82.951959],"address":"Гурьевская улица, 53"},{"id":"osm-node-6854507420","title":"Гриль №1","locality":"nsk","kind":"fast_food","coords":[55.063969,82.934834],"address":"Танковая улица, 45"},{"id":"osm-node-9702355026","title":"Гриль №1","locality":"nsk","kind":"cafe","coords":[55.034227,82.901514],"address":"Вокзальная магистраль, 4Б","delivery":"yes"},{"id":"osm-node-11482411233","title":"Грильков","locality":"nsk","kind":"fast_food","coords":[55.112203,82.938157],"address":"улица Тюленина, 19"},{"id":"osm-node-10976286342","title":"Грильница","locality":"nsk","kind":"fast_food","coords":[54.979359,82.804288],"address":"улица Титова, 246/2"},{"id":"osm-node-11391645669","title":"Грильница","locality":"nsk","kind":"fast_food","coords":[54.991767,82.913089],"address":"проспект Карла Маркса, 30"},{"id":"osm-node-14160085097","title":"Грильница","locality":"nsk","kind":"fast_food","coords":[55.066502,82.929728],"cuisine":"grill"},{"id":"osm-node-670456384","title":"Грильница","locality":"nsk","kind":"cafe","coords":[55.06031,82.913714],"cuisine":"pizza"},{"id":"osm-node-690657566","title":"Гудман","locality":"nsk","kind":"restaurant","coords":[55.021769,82.917942],"address":"Советская улица, 5","cuisine":"american;burger;steak_house"},{"id":"osm-node-9049760517","title":"Гурмания","locality":"nsk","kind":"cafe","coords":[55.045486,82.925581],"address":"улица Некрасова, 42"},{"id":"osm-node-1163357711","title":"Да тан ши дя","locality":"nsk","kind":"restaurant","coords":[54.863093,83.089491],"address":"улица Мусы Джалиля, 11","cuisine":"chinese"},{"id":"osm-node-4962956932","title":"Давайсуши","locality":"nsk","kind":"food_court","coords":[54.93683,83.106499],"address":"улица Одоевского, 1/8"},{"id":"osm-node-12114036346","title":"Дайкон","locality":"nsk","kind":"fast_food","coords":[55.025334,82.813052],"address":"Большая улица, 594","cuisine":"japanese;pizza"},{"id":"osm-node-9721984724","title":"Два ковбоя","locality":"nsk","kind":"restaurant","coords":[55.075705,82.953212],"address":"улица Богдана Хмельницкого, 39","cuisine":"pizza"},{"id":"osm-node-957899466","title":"Два товарища","locality":"nsk","kind":"pub","coords":[55.039448,82.902425],"address":"Красноярская улица, 34"},{"id":"osm-node-9782070175","title":"Дело в хлебе","locality":"nsk","kind":"bakery","coords":[54.864032,83.107119],"address":"улица Демакова, 11"},{"id":"osm-node-9905768827","title":"Дело в хлебе","locality":"nsk","kind":"bakery","coords":[55.041739,82.907003],"address":"Нарымская улица, 19"},{"id":"osm-node-4142755136","title":"Дельфин","locality":"nsk","kind":"cafe","coords":[55.022852,82.896816]},{"id":"osm-node-1296316652","title":"джем","locality":"nsk","kind":"cafe","coords":[55.033631,82.921097],"address":"Потанинская улица, 12"},{"id":"osm-node-6558180200","title":"Диана","locality":"nsk","kind":"cafe","coords":[55.013512,82.952693],"address":"Гурьевская улица, 64 к1","cuisine":"uyghur"},{"id":"osm-node-14120215041","title":"Добрая кухня","locality":"nsk","kind":"fast_food","coords":[55.049804,82.92718]},{"id":"osm-node-11066713375","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.042967,82.956677],"address":"улица Кошурникова, 7/2","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361199762","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.018283,82.939716],"address":"улица Кирова, 46/1","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361207426","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.097414,82.964794],"address":"улица Объединения, 27","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361256648","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.066455,82.934573],"address":"улица Богдана Хмельницкого, 1","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361256649","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.038986,82.97471],"address":"улица Кошурникова, 33","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361260667","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[54.982558,82.898101],"address":"улица Ватутина, 31","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361261879","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.043942,82.935087],"address":"улица Гоголя, 33/1","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361263866","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.026248,82.920991],"address":"Красный проспект, 17","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361273789","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[54.990145,82.903272],"address":"Геодезическая улица, 4/1","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361279224","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[54.838804,83.105634],"address":"Морской проспект, 26","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361280687","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[54.937063,83.100154],"address":"улица Одоевского, 1/12","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361287021","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[54.937793,82.908705],"address":"улица Громова, 8/1","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-12361291447","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[54.989178,82.84388],"address":"Новосибирская улица, 19А","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-9028530558","title":"Додо Пицца","locality":"nsk","kind":"fast_food","coords":[55.003005,83.022174],"address":"Выборная улица, 144","cuisine":"pizza","takeaway":"yes"},{"id":"osm-node-1770370036","title":"Долина","locality":"nsk","kind":"cafe","coords":[55.04847,82.883929]},{"id":"osm-node-11482397106","title":"Дом Rm","locality":"nsk","kind":"bar","coords":[55.048729,82.922914],"address":"Каменская улица, 55"},{"id":"osm-node-4506229252","title":"Дом Актёра","locality":"nsk","kind":"restaurant","coords":[55.027744,82.924825],"address":"Серебренниковская улица, 35"},{"id":"osm-node-6474541494","title":"Дом Культуры","locality":"nsk","kind":"cafe","coords":[55.02412,82.923645],"address":"Коммунистическая улица, 45"},{"id":"osm-node-9819214792","title":"Домашние беляши","locality":"nsk","kind":"fast_food","coords":[55.05855,82.912176],"cuisine":"burger"},{"id":"osm-node-11958269301","title":"Домашние беляшики","locality":"nsk","kind":"fast_food","coords":[55.067114,82.96448],"address":"Трикотажная улица, 49 к3"},{"id":"osm-node-9916481882","title":"Домашние беляшики","locality":"nsk","kind":"fast_food","coords":[55.050102,82.927102]},{"id":"osm-node-9047204717","title":"Домашние кулинары","locality":"nsk","kind":"bakery","coords":[55.000084,83.012063],"address":"Выборная улица, 122/3"},{"id":"osm-node-3712667373","title":"Домашний очаг","locality":"nsk","kind":"cafe","coords":[54.993587,82.973768]},{"id":"osm-node-10886209449","title":"Дон Самурай","locality":"nsk","kind":"fast_food","coords":[55.112059,82.956262],"address":"улица Земнухова, 15","cuisine":"pizza;sushi"},{"id":"osm-node-1754878973","title":"Донер","locality":"nsk","kind":"fast_food","coords":[55.065939,82.928654]},{"id":"osm-node-6508653123","title":"Донер","locality":"nsk","kind":"fast_food","coords":[55.06544,82.902391],"cuisine":"burger"},{"id":"osm-node-9938653818","title":"Донер","locality":"nsk","kind":"fast_food","coords":[55.062093,82.892963]},{"id":"osm-node-6449661605","title":"Доступная кофейня","locality":"nsk","kind":"cafe","coords":[55.044555,82.909211]},{"id":"osm-node-1869499935","title":"Дрова","locality":"nsk","kind":"cafe","coords":[55.0396,82.917142],"address":"Красный проспект, 57","cuisine":"burger"},{"id":"osm-node-3575333704","title":"Дудник","locality":"nsk","kind":"cafe","coords":[55.031104,82.915833],"address":"Советская улица, 37"},{"id":"osm-node-3861629717","title":"Дудник","locality":"nsk","kind":"cafe","coords":[55.05859,82.913292],"address":"Красный проспект, 186"},{"id":"osm-node-4501149591","title":"Дудник","locality":"nsk","kind":"cafe","coords":[55.032493,82.909842],"address":"Вокзальная магистраль, 10/1"},{"id":"osm-node-12201021429","title":"Дымок","locality":"nsk","kind":"cafe","coords":[55.058658,82.917218]},{"id":"osm-node-4374243089","title":"Дядя Денер","locality":"nsk","kind":"fast_food","coords":[54.868065,83.092756]},{"id":"osm-node-1062467635","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[55.011174,82.939051],"cuisine":"turkish"},{"id":"osm-node-11078640630","title":"Дядя Дёнер","locality":"nsk","kind":"cafe","coords":[54.945937,82.963061],"address":"улица Александра Чистякова, 7А","cuisine":"kebab"},{"id":"osm-node-3648445520","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[55.033898,82.898624],"cuisine":"burger"},{"id":"osm-node-6483315185","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[54.941066,82.897144],"address":"улица Петухова, 16/5"},{"id":"osm-node-6484313697","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[55.001654,83.015336]},{"id":"osm-node-7612664085","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[55.05321,82.91397]},{"id":"osm-node-9708606372","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[55.048416,82.883984]},{"id":"osm-node-9887080486","title":"Дядя Дёнер","locality":"nsk","kind":"fast_food","coords":[54.855021,83.051332],"cuisine":"kebab"},{"id":"osm-node-9938653835","title":"Дёнер","locality":"nsk","kind":"fast_food","coords":[55.062279,82.892438],"cuisine":"hot_dog"},{"id":"osm-node-4303165393","title":"Евразия","locality":"nsk","kind":"cafe","coords":[54.865972,83.081851],"address":"улица Героев Труда, 16 к1","cuisine":"georgian"},{"id":"osm-node-6589575642","title":"Евразия","locality":"nsk","kind":"cafe","coords":[54.861519,83.098435],"address":"Российская, 2A"},{"id":"osm-node-6888729305","title":"Евразия","locality":"nsk","kind":"cafe","coords":[54.869082,83.092108],"address":"улица Иванова, 31Б"},{"id":"osm-node-8690394617","title":"ЕстьХинкали","locality":"nsk","kind":"cafe","coords":[55.002461,83.021243],"address":"Выборная улица, 142/5","cuisine":"georgian"},{"id":"osm-node-12071262431","title":"Жан Хуан Лу","locality":"nsk","kind":"restaurant","coords":[55.029051,82.913083],"address":"улица Ленина, 9"},{"id":"osm-node-9813684255","title":"Жар-птица. Лавка домашней еды","locality":"nsk","kind":"fast_food","coords":[54.839924,83.108155],"address":"Морской проспект, 16"},{"id":"osm-node-11132423174","title":"Желток","locality":"nsk","kind":"fast_food","coords":[54.997377,82.92721]},{"id":"osm-node-12094978594","title":"Жемчужный слон","locality":"nsk","kind":"cafe","coords":[54.84161,83.102165],"address":"улица Терешковой, 12"},{"id":"osm-node-12071262432","title":"Жерарня","locality":"nsk","kind":"restaurant","coords":[55.028995,82.912512],"address":"улица Ленина, 11"},{"id":"osm-node-1198732720","title":"Журавушка","locality":"nsk","kind":"cafe","coords":[55.064842,82.923729],"address":"улица Дуси Ковальчук, 187А"},{"id":"osm-way-124206265","title":"Закусочная","locality":"nsk","kind":"cafe","coords":[55.03773,82.912852],"address":"Сибирская улица, 58А"},{"id":"osm-node-4314405989","title":"Закусочная-рюмочная","locality":"nsk","kind":"cafe","coords":[55.036753,82.896811],"address":"улица Челюскинцев, 3"},{"id":"osm-node-6601961948","title":"Зам-зам","locality":"nsk","kind":"cafe","coords":[55.037753,82.934899]},{"id":"osm-node-1222768667","title":"Заправка","locality":"nsk","kind":"cafe","coords":[55.039093,82.907043],"address":"улица Челюскинцев, 30/2"},{"id":"osm-way-51992962","title":"Застава","locality":"nsk","kind":"cafe","coords":[55.031017,82.951137],"address":"Военного Городка территория, 770/1"},{"id":"osm-node-1829812806","title":"Зебры","locality":"nsk","kind":"restaurant","coords":[55.039166,82.903663],"address":"улица Челюскинцев, 15А","cuisine":"japanese"},{"id":"osm-node-1501183352","title":"Зелёная горка","locality":"nsk","kind":"cafe","coords":[54.894833,83.104994],"address":"улица Зелёная Горка, 1"},{"id":"osm-node-11747574637","title":"ИгрРай","locality":"nsk","kind":"cafe","coords":[55.043654,82.914087],"address":"Советская улица, 52"},{"id":"osm-node-6460805185","title":"Из другого теста","locality":"nsk","kind":"cafe","coords":[55.030069,82.916696],"address":"Советская улица, 18"},{"id":"osm-node-9169801402","title":"Имбирь","locality":"nsk","kind":"fast_food","coords":[55.060382,82.906364],"cuisine":"sushi","takeaway":"yes"},{"id":"osm-node-8752556757","title":"Император","locality":"nsk","kind":"restaurant","coords":[55.037051,82.942896],"address":"улица Романова, 99"},{"id":"osm-node-11747632840","title":"Император ролл","locality":"nsk","kind":"fast_food","coords":[54.984358,82.801729],"address":"1-й Порт-Артурский переулок, 78","cuisine":"sushi"},{"id":"osm-node-11958269361","title":"Империя Восходящего Солнца","locality":"nsk","kind":"fast_food","coords":[55.036879,82.89735],"address":"улица Челюскинцев, 3"},{"id":"osm-node-13283260456","title":"Империя Восходящего Солнца","locality":"nsk","kind":"fast_food","coords":[55.106514,82.955865],"address":"улица Кочубея, 3/1","cuisine":"sushi"},{"id":"osm-node-13283260458","title":"Империя Восходящего Солнца","locality":"nsk","kind":"fast_food","coords":[54.977651,83.076374],"address":"улица Героев Революции, 72","cuisine":"sushi"},{"id":"osm-node-3817974422","title":"Инской","locality":"nsk","kind":"bakery","coords":[55.019529,82.923727],"address":"Красный проспект, 14"},{"id":"osm-node-9764508183","title":"Инской","locality":"nsk","kind":"bakery","coords":[54.871171,83.093359],"address":"улица Иванова, 35Б"},{"id":"osm-node-3979734335","title":"Иня","locality":"nsk","kind":"restaurant","coords":[54.985,83.046953],"address":"улица Ключ-Камышенское Плато, 10/1"},{"id":"osm-way-52500175","title":"ИП Чертов А.В.","locality":"nsk","kind":"bakery","coords":[55.001178,82.985782],"address":"Сестрорецкая улица, 3 к1"},{"id":"osm-way-688563927","title":"Ирам","locality":"nsk","kind":"bakery","coords":[55.046538,82.91167]},{"id":"osm-node-13114355857","title":"Истерика бар","locality":"nsk","kind":"bar","coords":[55.034708,82.911737],"address":"проспект Димитрова, 7"},{"id":"osm-node-6442055270","title":"Йохохо","locality":"nsk","kind":"pub","coords":[55.036701,82.917382],"address":"улица Фрунзе, 5"},{"id":"osm-node-6474541497","title":"ЙоХоХо","locality":"nsk","kind":"bar","coords":[54.990479,82.902665]},{"id":"osm-way-52336194","title":"Кадриль","locality":"nsk","kind":"cafe","coords":[55.019029,82.936031],"address":"улица Кирова, 44А"},{"id":"osm-node-11747574654","title":"Как будто бы Бруклин","locality":"nsk","kind":"bar","coords":[55.023427,82.925993],"address":"Серебренниковская улица, 23"},{"id":"osm-node-5375033721","title":"Калинкино","locality":"nsk","kind":"pub","coords":[55.053533,82.913269]},{"id":"osm-node-6448174583","title":"Калинкино","locality":"nsk","kind":"pub","coords":[55.109915,82.940573]},{"id":"osm-node-11493915199","title":"Кани суши","locality":"nsk","kind":"cafe","coords":[55.046882,82.909221],"address":"улица 1905 года, 85Б"},{"id":"osm-way-54601812","title":"Капкан","locality":"nsk","kind":"bar","coords":[54.854184,83.054211],"address":"улица Вахтангова, 5Б"},{"id":"osm-node-10270702412","title":"Каприз","locality":"nsk","kind":"cafe","coords":[54.857195,82.982386],"address":"Приморская улица, 9/2"},{"id":"osm-node-750395317","title":"Каприччио","locality":"nsk","kind":"cafe","coords":[54.999218,82.95948],"address":"Большевистская улица, 131"},{"id":"osm-node-11623164953","title":"Каравай","locality":"nsk","kind":"bakery","coords":[54.936318,82.911396]},{"id":"osm-way-223894843","title":"Карасик","locality":"nsk","kind":"pub","coords":[54.848329,83.121248],"address":"Ионосферная улица, 1 к5"},{"id":"osm-node-3498356249","title":"Кардамон","locality":"nsk","kind":"cafe","coords":[55.025687,82.915565],"address":"улица Чаплыгина, 39"},{"id":"osm-node-11958269276","title":"Касуро","locality":"nsk","kind":"fast_food","coords":[55.056352,82.932588],"address":"улица Кропоткина, 126/1"},{"id":"osm-node-1762007265","title":"Кафе","locality":"nsk","kind":"restaurant","coords":[55.025981,82.91028],"address":"улица Максима Горького, 14"},{"id":"osm-way-975587094","title":"Кафе \"Качели\"","locality":"nsk","kind":"cafe","coords":[55.054435,82.879033]},{"id":"osm-way-975706628","title":"Кафе \"На мосту\"","locality":"nsk","kind":"cafe","coords":[55.055279,82.87435]},{"id":"osm-way-975585084","title":"Кафе \"У волков\"","locality":"nsk","kind":"cafe","coords":[55.055485,82.878505]},{"id":"osm-way-975587095","title":"Кафе \"У фонтана\"","locality":"nsk","kind":"cafe","coords":[55.054472,82.877017],"address":"улица Тимирязева, 71/3"},{"id":"osm-way-975587091","title":"Кафе \"Шер-Хан\"","locality":"nsk","kind":"cafe","coords":[55.054453,82.878587]},{"id":"osm-way-118939525","title":"Кафе «березка» Нугзара","locality":"nsk","kind":"cafe","coords":[55.047765,82.956092]},{"id":"osm-node-13335131480","title":"Кафе Киргизской кухни","locality":"nsk","kind":"cafe","coords":[55.042454,82.982971],"address":"Улица Бориса Богаткова, 251 А"},{"id":"osm-node-1411174410","title":"Кафе Любимое","locality":"nsk","kind":"restaurant","coords":[55.04247,82.916643],"address":"Красный проспект, 65","cuisine":"international"},{"id":"osm-node-12114036460","title":"Кафе Пекарня","locality":"nsk","kind":"bakery","coords":[55.027379,82.807502],"address":"улица Юности, 1/1"},{"id":"osm-node-9661121937","title":"Кафе №8","locality":"nsk","kind":"cafe","coords":[54.961279,82.936275],"address":"улица Мира, 71"},{"id":"osm-node-9738982626","title":"Кафе-столовая Новосибирского планетария","locality":"nsk","kind":"cafe","coords":[54.980894,83.035022],"address":"улица Ключ-Камышенское Плато, 1/1, 2 этаж","cuisine":"ice_cream;russian;coffee_shop;juice;dessert","takeaway":"yes"},{"id":"osm-node-4246140168","title":"Кафетериус","locality":"nsk","kind":"cafe","coords":[55.028861,82.93706],"address":"Военная улица, 5","cuisine":"coffee_shop"},{"id":"osm-node-11155945233","title":"Квак","locality":"nsk","kind":"bar","coords":[55.015896,82.944841],"address":"улица Восход, 13"},{"id":"osm-way-252082968","title":"Квартира 50","locality":"nsk","kind":"restaurant","coords":[55.016386,82.947755],"address":"улица Кирова, 29/1"},{"id":"osm-node-11379122901","title":"Кебаб Манту Брат","locality":"nsk","kind":"fast_food","coords":[55.060315,82.907746]},{"id":"osm-node-6462517397","title":"Кега","locality":"nsk","kind":"pub","coords":[55.097968,82.935461]},{"id":"osm-node-6449661591","title":"Кино вино и домино","locality":"nsk","kind":"restaurant","coords":[55.044129,82.907142],"address":"улица 1905 года, 69"},{"id":"osm-node-1779770448","title":"Кино-кафе","locality":"nsk","kind":"cafe","coords":[55.029181,82.915182],"address":"улица Ленина, 7"},{"id":"osm-way-1133061218","title":"Киоск фастфудной продукции","locality":"nsk","kind":"fast_food","coords":[55.00423,82.94011]},{"id":"osm-way-1133061219","title":"Киоск фастфудной продукции","locality":"nsk","kind":"fast_food","coords":[55.004199,82.940171]},{"id":"osm-node-14000522501","title":"Классный бар часо пустой","locality":"nsk","kind":"bar","coords":[55.02975,82.915476],"address":"Советская улица, 35"},{"id":"osm-node-11869694170","title":"Клевер","locality":"nsk","kind":"pub","coords":[54.9445,83.002817],"address":"Воскресная улица, 9/4"},{"id":"osm-node-12045237338","title":"Коза и Лоза","locality":"nsk","kind":"restaurant","coords":[55.026881,82.920813],"address":"Красный проспект, 17"},{"id":"osm-node-9572438566","title":"Колба","locality":"nsk","kind":"cafe","coords":[54.838526,83.096228]},{"id":"osm-node-6174896878","title":"Колосок","locality":"nsk","kind":"bakery","coords":[54.933669,82.916749],"address":"улица Зорге, 197"},{"id":"osm-node-1382006978","title":"Коляда","locality":"nsk","kind":"restaurant","coords":[55.032684,82.911729],"address":"Вокзальная магистраль, 15","cuisine":"local;russian"},{"id":"osm-node-323072014","title":"Коляда","locality":"nsk","kind":"cafe","coords":[55.05699,82.891472]},{"id":"osm-way-59531329","title":"Комильфо","locality":"nsk","kind":"restaurant","coords":[55.106583,82.973273],"address":"улица Курчатова, 15/2","delivery":"no"},{"id":"osm-way-298618394","title":"Кондитерский","locality":"nsk","kind":"bakery","coords":[55.05776,82.938341],"address":"Ипподромская улица, 44 к1"},{"id":"osm-node-4237318347","title":"Копейка","locality":"nsk","kind":"cafe","coords":[54.983331,82.890858],"address":"площадь Карла Маркса, 3"},{"id":"osm-node-8926644017","title":"Коробок","locality":"nsk","kind":"restaurant","coords":[55.025244,82.914763],"address":"улица Чаплыгина, 28"},{"id":"osm-node-11482424089","title":"Котлетошная","locality":"nsk","kind":"fast_food","coords":[55.0268,82.920846],"address":"Красный проспект, 17"},{"id":"osm-node-4982491821","title":"Котокафе Murchim","locality":"nsk","kind":"cafe","coords":[55.02395,82.923688],"address":"Коммунистическая улица, 45","cuisine":"coffee_shop"},{"id":"osm-way-1133061220","title":"Кофе","locality":"nsk","kind":"cafe","coords":[55.004169,82.940236],"cuisine":"coffee_shop"},{"id":"osm-node-12174173425","title":"Кофе брют","locality":"nsk","kind":"cafe","coords":[54.981655,82.872437],"address":"Станиславского, 17"},{"id":"osm-node-9073171317","title":"Кофе и шоколад","locality":"nsk","kind":"fast_food","coords":[55.04888,82.912171],"address":"Советская улица, 64/1","cuisine":"coffee_shop"},{"id":"osm-node-4359972608","title":"Кофе с тобой","locality":"nsk","kind":"cafe","coords":[54.868625,83.077592],"address":"Разъездная улица, 54"},{"id":"osm-node-1296316072","title":"Кофе Хаус","locality":"nsk","kind":"cafe","coords":[55.035258,82.919584],"address":"Красный проспект, 50"},{"id":"osm-node-1762010735","title":"Кофе Хаус","locality":"nsk","kind":"cafe","coords":[55.031844,82.919518],"address":"Красный проспект, 29/1"},{"id":"osm-node-517353442","title":"Кофе Хаус","locality":"nsk","kind":"cafe","coords":[54.983889,82.895824],"address":"улица Ватутина, 27"},{"id":"osm-node-1779699246","title":"Кофе-Терра","locality":"nsk","kind":"cafe","coords":[55.02975,82.915431],"address":"Советская улица, 35"},{"id":"osm-node-6784371585","title":"Кофебулка","locality":"nsk","kind":"cafe","coords":[54.989593,82.904025],"address":"Геодезическая улица, 4/1","cuisine":"cake;breakfast;coffee_shop"},{"id":"osm-node-4148227871","title":"Кофейня","locality":"nsk","kind":"cafe","coords":[54.857931,83.105762],"address":"улица Кутателадзе, 4Г"},{"id":"osm-node-644711990","title":"Кофейня","locality":"nsk","kind":"cafe","coords":[54.838171,83.097174],"address":"улица Ильича, 4","cuisine":"coffee_shop"},{"id":"osm-node-674523480","title":"Кофейня","locality":"nsk","kind":"cafe","coords":[54.860874,83.091784],"address":"улица Мусы Джалиля, 14/1","cuisine":"coffee_shop"},{"id":"osm-node-9689261795","title":"Кофейня","locality":"nsk","kind":"cafe","coords":[55.039562,82.902124],"address":"Красноярская улица, 34"},{"id":"osm-node-3813834679","title":"Кофемолка","locality":"nsk","kind":"cafe","coords":[55.082013,82.93335],"address":"Светлановская улица, 50","cuisine":"coffee_shop"},{"id":"osm-node-683408967","title":"Кофемолка","locality":"nsk","kind":"cafe","coords":[55.042338,82.916605],"address":"Красный проспект, 65А"},{"id":"osm-node-6776006788","title":"Кофий Room","locality":"nsk","kind":"cafe","coords":[55.002275,83.015907],"address":"Выборная улица, 89/8"},{"id":"osm-node-6464596190","title":"Красный факел","locality":"nsk","kind":"cafe","coords":[55.028335,82.908032],"address":"улица Ленина, 19"},{"id":"osm-node-6627000628","title":"КрепДе Кофе","locality":"nsk","kind":"cafe","coords":[55.034821,82.919835]},{"id":"osm-way-208238997","title":"Крепость","locality":"nsk","kind":"pub","coords":[55.055335,82.923],"address":"Рельсовая улица, 5/2"},{"id":"osm-node-10976284901","title":"Кружали","locality":"nsk","kind":"bar","coords":[55.03344,82.920545],"address":"Красный проспект, 46"},{"id":"osm-node-1760659499","title":"Кузина","locality":"nsk","kind":"cafe","coords":[55.036867,82.918162],"address":"Красный проспект, 49"},{"id":"osm-node-5207858204","title":"Кузина","locality":"nsk","kind":"cafe","coords":[54.988523,82.843964],"address":"Новосибирская улица, 19А"},{"id":"osm-node-1707440781","title":"Кукуруза","locality":"nsk","kind":"restaurant","coords":[54.8542,83.112381],"address":"улица Николаева, 12","cuisine":"international"},{"id":"osm-node-4368058490","title":"Кукуруза","locality":"nsk","kind":"fast_food","coords":[54.857908,83.112411],"address":"улица Николаева, 12"},{"id":"osm-node-11066713377","title":"Куликовский","locality":"nsk","kind":"cafe","coords":[55.042977,82.956576],"address":"улица Кошурникова, 7/2"},{"id":"osm-node-1145361982","title":"Кулички","locality":"nsk","kind":"cafe","coords":[54.992261,82.80774]},{"id":"osm-node-11155923744","title":"Курортники","locality":"nsk","kind":"cafe","coords":[55.029284,82.910415],"address":"улица Ленина, 20"},{"id":"osm-node-4227676590","title":"Кушай Суши и Пиццу","locality":"nsk","kind":"restaurant","coords":[54.995716,82.889729],"address":"Горская улица, 69/","cuisine":"asian;japanese;italian_pizza;chinese"},{"id":"osm-node-3285525939","title":"Кёльн","locality":"nsk","kind":"pub","coords":[54.833751,83.10326],"cuisine":"international"},{"id":"osm-node-11155923797","title":"Лаврушка","locality":"nsk","kind":"fast_food","coords":[55.031188,82.920721],"address":"Красный проспект, 38"},{"id":"osm-way-975706641","title":"Лебединое озеро","locality":"nsk","kind":"cafe","coords":[55.057455,82.885214]},{"id":"osm-way-975706644","title":"Леопард","locality":"nsk","kind":"cafe","coords":[55.054394,82.875241]},{"id":"osm-way-846458992","title":"Летняя веранда ресторана «Охота»","locality":"nsk","kind":"restaurant","coords":[54.988561,83.045653],"address":"улица Ключ-Камышенское Плато, 14 к2"},{"id":"osm-node-11569686224","title":"Лилит, пекарня","locality":"nsk","kind":"bakery","coords":[54.969894,82.843734],"address":"улица 9-й Гвардейской Дивизии, 26 к2"},{"id":"osm-node-1779755586","title":"Лодка","locality":"nsk","kind":"cafe","coords":[55.032496,82.91244],"address":"Вокзальная магистраль, 15"},{"id":"osm-node-13120614478","title":"Лофт-пространство «У Николая»","locality":"nsk","kind":"bar","coords":[55.023483,82.925982],"address":"Серебренниковская улица, 23"},{"id":"osm-node-3832777110","title":"Луиджи","locality":"nsk","kind":"cafe","coords":[55.11336,82.947152],"cuisine":"pizza"},{"id":"osm-node-11296011423","title":"Любимая пекарня","locality":"nsk","kind":"bakery","coords":[54.938769,82.885407],"address":"улица Виктора Уса, 7/1 к1"},{"id":"osm-node-1038305104","title":"Людовик","locality":"nsk","kind":"bakery","coords":[55.002729,83.021323]},{"id":"osm-node-9757108677","title":"Магазин разливных напитков","locality":"nsk","kind":"biergarten","coords":[54.869409,83.085145],"address":"Российская улица, 21"},{"id":"osm-node-14366392480","title":"Магазин разливных напитков \"Ретро\"","locality":"nsk","kind":"bar","coords":[54.92417,83.080408],"address":"Узорная улица, 7 (корпус 1)"},{"id":"osm-node-6601961947","title":"Магия Вкуса","locality":"nsk","kind":"cafe","coords":[55.038179,82.934289],"address":"улица Фрунзе, 49/3"},{"id":"osm-node-4359910402","title":"Макдоналдс","locality":"nsk","kind":"fast_food","coords":[55.028269,82.936805],"address":"Военная улица, 5","cuisine":"burger"},{"id":"osm-node-517358383","title":"Макдоналдс","locality":"nsk","kind":"fast_food","coords":[54.9642,82.935662],"address":"улица Ватутина, 107","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-11126796996","title":"Макитория, служба доставки блюд Японской кухни","locality":"nsk","kind":"restaurant","coords":[54.988352,82.887709],"address":"улица Ватутина, 11/3","cuisine":"japanese"},{"id":"osm-node-5336905521","title":"Максимилианс","locality":"nsk","kind":"restaurant","coords":[55.049133,82.882848],"address":"улица Дуси Ковальчук, 1/1","cuisine":"bavarian;german"},{"id":"osm-node-14089062401","title":"Мама Дома","locality":"nsk","kind":"cafe","coords":[55.025288,82.915565],"address":"улица Урицкого, 6"},{"id":"osm-node-9912818852","title":"Мама Дома","locality":"nsk","kind":"cafe","coords":[55.02435,82.914624],"address":"улица Урицкого, 6"},{"id":"osm-node-5768299489","title":"Мамин Сибиряк","locality":"nsk","kind":"cafe","coords":[55.023076,82.918544],"address":"Советская улица, 6"},{"id":"osm-node-9920540911","title":"Мамин хлеб","locality":"nsk","kind":"bakery","coords":[55.057027,82.918069]},{"id":"osm-node-5928191901","title":"Манторуб","locality":"nsk","kind":"fast_food","coords":[54.833532,83.103978]},{"id":"osm-node-7864590485","title":"Манты","locality":"nsk","kind":"cafe","coords":[55.02393,82.898781],"address":"Фабричная улица, 55/3"},{"id":"osm-way-238951655","title":"Манты","locality":"nsk","kind":"cafe","coords":[54.992751,82.895027],"cuisine":"international"},{"id":"osm-node-327399136","title":"Марио пицца","locality":"nsk","kind":"cafe","coords":[55.02509,82.917628],"cuisine":"pizza"},{"id":"osm-node-2605803807","title":"Марокана","locality":"nsk","kind":"restaurant","coords":[55.033047,82.926079],"address":"Ядринцевская улица, 46А"},{"id":"osm-node-4767428041","title":"Мастер-Стейк","locality":"nsk","kind":"restaurant","coords":[55.039435,82.929893],"address":"улица Державина, 36В","cuisine":"steak_house","takeaway":"yes","delivery":"yes"},{"id":"osm-node-1759533153","title":"Мастерская Джелато","locality":"nsk","kind":"cafe","coords":[55.060763,82.914198],"address":"улица Дуси Ковальчук, 179/4","cuisine":"ice_cream"},{"id":"osm-node-11826596888","title":"Маугли","locality":"nsk","kind":"cafe","coords":[55.055718,82.880443]},{"id":"osm-node-14340134301","title":"Машенькины пироги","locality":"nsk","kind":"cafe","coords":[55.011441,82.939261],"address":"Зыряновская улица, 55"},{"id":"osm-way-1133061231","title":"Маяк","locality":"nsk","kind":"cafe","coords":[55.002972,82.940487],"address":"улица Добролюбова, 2Бк2"},{"id":"osm-node-8635398042","title":"Мегре","locality":"nsk","kind":"bakery","coords":[55.030845,82.903939],"address":"улица Ленина, 25"},{"id":"osm-node-5487777823","title":"Медный великан","locality":"nsk","kind":"pub","coords":[55.064844,82.901677]},{"id":"osm-node-9632720871","title":"Медный великан","locality":"nsk","kind":"biergarten","coords":[54.86548,83.080935],"address":"улица Героев Труда, 16"},{"id":"osm-node-9757108658","title":"Медный великан","locality":"nsk","kind":"biergarten","coords":[54.85333,83.03917],"address":"2-я Миргородская улица, 5"},{"id":"osm-node-14381719101","title":"Медный таз","locality":"nsk","kind":"bar","coords":[55.040347,82.916967],"address":"Красный проспект, 59"},{"id":"osm-node-12032067869","title":"Междуреченский разлив","locality":"nsk","kind":"bar","coords":[55.071754,82.971653],"address":"улица Авиастроителей, 6"},{"id":"osm-way-52078784","title":"Мечта","locality":"nsk","kind":"cafe","coords":[55.042946,82.89463],"address":"Железнодорожная улица, 2Б"},{"id":"osm-node-12522418576","title":"Мидийное место","locality":"nsk","kind":"cafe","coords":[54.983541,82.892924],"address":"площадь Карла Маркса, 2"},{"id":"osm-node-13506263708","title":"Мидийное место","locality":"nsk","kind":"cafe","coords":[55.036128,82.917748],"address":"улица Фрунзе, 4"},{"id":"osm-node-4073249001","title":"Милан-Пицца","locality":"nsk","kind":"cafe","coords":[55.043179,82.925598],"address":"улица Гоголя, 17","cuisine":"pizza"},{"id":"osm-node-8237607370","title":"Минори","locality":"nsk","kind":"cafe","coords":[55.02487,82.811943],"address":"улица Романтиков, 2"},{"id":"osm-way-685833602","title":"Минутка","locality":"nsk","kind":"cafe","coords":[55.156259,82.960173]},{"id":"osm-node-5679734816","title":"Минутка ОШ","locality":"nsk","kind":"cafe","coords":[54.986701,82.849766],"address":"улица Пархоменко, 72/1 к1","cuisine":"shawarma;самса;shish-kebab;плов;салаты"},{"id":"osm-way-92905250","title":"Михайловская набережная","locality":"nsk","kind":"cafe","coords":[55.006013,82.937071],"address":"улица Добролюбова, 2Бк9"},{"id":"osm-node-652414081","title":"Морской волк","locality":"nsk","kind":"cafe","coords":[54.865802,83.098588],"address":"Полевая улица, 3"},{"id":"osm-way-119604740","title":"Морской утёс","locality":"nsk","kind":"cafe","coords":[54.833352,83.05276]},{"id":"osm-node-5867613985","title":"Мюнхенский дворик","locality":"nsk","kind":"pub","coords":[55.043522,82.913011],"address":"Советская улица, 52"},{"id":"osm-node-5378238419","title":"МясоRoob","locality":"nsk","kind":"fast_food","coords":[54.841116,83.110788],"address":"улица Терешковой, 30","cuisine":"burger"},{"id":"osm-node-7850034839","title":"Мясоroob","locality":"nsk","kind":"cafe","coords":[54.964737,82.936771],"address":"улица Ватутина, 107"},{"id":"osm-node-7871387547","title":"Мясоroob","locality":"nsk","kind":"cafe","coords":[55.031559,82.914183],"address":"Вокзальная магистраль, 16"},{"id":"osm-node-8841896243","title":"Мятный карась","locality":"nsk","kind":"cafe","coords":[55.034516,82.918809],"address":"Красный проспект, 37"},{"id":"osm-node-8841915864","title":"Мятный карась","locality":"nsk","kind":"cafe","coords":[54.982167,82.897486],"address":"площадь Карла Маркса, 1/1"},{"id":"osm-node-8841929738","title":"Мятный карась","locality":"nsk","kind":"cafe","coords":[54.840947,83.09278],"address":"улица Ильича, 10"},{"id":"osm-node-3907595125","title":"На Даче","locality":"nsk","kind":"restaurant","coords":[55.070538,82.812985],"address":"Дачное шоссе, 5"},{"id":"osm-node-2593005469","title":"На Островского","locality":"nsk","kind":"fast_food","coords":[55.051403,82.939213],"cuisine":"kebab"},{"id":"osm-node-6078230885","title":"На углях","locality":"nsk","kind":"restaurant","coords":[55.029489,82.916916],"address":"улица Ленина, 3"},{"id":"osm-node-1779628090","title":"Небо","locality":"nsk","kind":"restaurant","coords":[55.029575,82.908427],"address":"проспект Димитрова, 4/1"},{"id":"osm-node-1869499943","title":"Немецкий Бар","locality":"nsk","kind":"bar","coords":[55.036271,82.91763],"address":"улица Фрунзе, 4"},{"id":"osm-node-13726066918","title":"Неяэтопредложил","locality":"nsk","kind":"bar","coords":[55.023888,82.923887],"address":"Коммунистическая улица, 45"},{"id":"osm-node-1360072317","title":"Николаевская пельменная","locality":"nsk","kind":"cafe","coords":[55.024096,82.92164],"address":"Красный проспект, 13"},{"id":"osm-node-13120609057","title":"Новосибирский Дом джаза","locality":"nsk","kind":"bar","coords":[55.03156,82.914373],"address":"Вокзальная магистраль, 16"},{"id":"osm-node-663950495","title":"Нью-Йорк пицца","locality":"nsk","kind":"cafe","coords":[55.03502,83.002667]},{"id":"osm-node-4830242623","title":"ОлВик","locality":"nsk","kind":"cafe","coords":[55.060873,82.973059],"address":"Трикотажная улица, 41А"},{"id":"osm-node-329440298","title":"Оливка","locality":"nsk","kind":"cafe","coords":[55.020037,82.922584],"address":"Красный проспект, 1","cuisine":"international"},{"id":"osm-node-3813834680","title":"Оливка","locality":"nsk","kind":"cafe","coords":[55.081898,82.932136],"address":"Светлановская улица, 50","cuisine":"beef_bowl;breakfast;chicken;local;russian"},{"id":"osm-node-1222771871","title":"Олонхо","locality":"nsk","kind":"restaurant","coords":[55.004501,82.946462],"address":"Большевистская улица, 103"},{"id":"osm-node-11873795130","title":"Онигири","locality":"nsk","kind":"fast_food","coords":[54.990077,82.914253],"address":"улица Немировича-Данченко, 144Б","cuisine":"japanese"},{"id":"osm-node-7902269252","title":"Охота","locality":"nsk","kind":"restaurant","coords":[54.988296,83.045755],"address":"улица Ключ-Камышенское Плато, 14","cuisine":"european;детское_меню;бизнес-ланч;винная_карта","takeaway":"yes","delivery":"yes"},{"id":"osm-node-11873795229","title":"Панакота","locality":"nsk","kind":"cafe","coords":[54.991653,82.914366],"address":"улица Немировича-Данченко, 158"},{"id":"osm-node-5152145990","title":"Папа Джонс","locality":"nsk","kind":"cafe","coords":[54.941007,82.897157],"address":"улица Петухова, 16/5","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-9028546479","title":"Папа Джонс","locality":"nsk","kind":"fast_food","coords":[54.972327,83.079833],"address":"Первомайская улица, 47","cuisine":"pizza","takeaway":"yes"},{"id":"osm-node-9868417975","title":"Папа Джонс","locality":"nsk","kind":"cafe","coords":[55.065135,82.927724],"address":"улица Дуси Ковальчук, 396","cuisine":"pizza","delivery":"yes"},{"id":"osm-way-55956084","title":"Папа Джонс","locality":"nsk","kind":"fast_food","coords":[54.983785,82.905732],"address":"Новогодняя улица, 18А","cuisine":"pizza","takeaway":"yes","delivery":"yes"},{"id":"osm-node-3076627034","title":"Папа Карло","locality":"nsk","kind":"restaurant","coords":[55.04874,82.914537],"address":"Красный проспект, 77Б"},{"id":"osm-node-6448916903","title":"Парус","locality":"nsk","kind":"cafe","coords":[55.047738,82.914842]},{"id":"osm-node-1356954167","title":"Патио","locality":"nsk","kind":"cafe","coords":[55.035095,82.901436],"address":"Вокзальная магистраль, 1"},{"id":"osm-node-4962958337","title":"Пекарка","locality":"nsk","kind":"bakery","coords":[54.936977,83.106462],"address":"улица Одоевского, 1/8"},{"id":"osm-node-11029655786","title":"Пекарня","locality":"nsk","kind":"bakery","coords":[55.040169,82.953951]},{"id":"osm-node-3809942956","title":"Пекарня","locality":"nsk","kind":"bakery","coords":[55.109558,82.973766]},{"id":"osm-node-5679779422","title":"Пекарня","locality":"nsk","kind":"bakery","coords":[54.988607,82.843953],"address":"Новосибирская улица, 19А"},{"id":"osm-node-8251030177","title":"Пекарня","locality":"nsk","kind":"bakery","coords":[54.935203,82.918607],"address":"улица Зорге, 183 к2"},{"id":"osm-node-9550871039","title":"Пекарня","locality":"nsk","kind":"bakery","coords":[54.989102,83.039028],"address":"Пролетарская улица, 271В, пом. 9","delivery":"yes"},{"id":"osm-node-9996711717","title":"Пекарня","locality":"nsk","kind":"bakery","coords":[55.047301,82.942857],"address":"Ипподромская улица, 34/1"},{"id":"osm-node-13988094678","title":"Пекарня Schmidt","locality":"nsk","kind":"bakery","coords":[55.04272,82.919376]},{"id":"osm-way-155408525","title":"Пекарня-кафе","locality":"nsk","kind":"bakery","coords":[54.933102,82.925281]},{"id":"osm-node-11623164952","title":"Пеку-пеку","locality":"nsk","kind":"bakery","coords":[54.935791,82.909568],"address":"улица Громова, 13"},{"id":"osm-node-9897128845","title":"Пеку-пеку","locality":"nsk","kind":"bakery","coords":[55.05954,82.910649]},{"id":"osm-way-94932936","title":"Пель*мень","locality":"nsk","kind":"cafe","coords":[55.014773,82.91866]},{"id":"osm-node-4125504703","title":"Пельмениссимо","locality":"nsk","kind":"restaurant","coords":[54.835211,83.097192],"address":"Морской проспект, 54"},{"id":"osm-node-570742174","title":"Пельменная","locality":"nsk","kind":"fast_food","coords":[55.034413,82.899134],"address":"Вокзальная магистраль, 2","cuisine":"regional"},{"id":"osm-node-9176391719","title":"Пельмень-Кафе","locality":"nsk","kind":"cafe","coords":[55.045962,82.92065]},{"id":"osm-node-11747632905","title":"Пельмовар","locality":"nsk","kind":"fast_food","coords":[55.029629,82.91789],"address":"улица Ленина, 3"},{"id":"osm-way-52078583","title":"Пельмэн","locality":"nsk","kind":"fast_food","coords":[55.03772,82.899581]},{"id":"osm-node-8689297917","title":"Первая фитнес кондитерская","locality":"nsk","kind":"cafe","coords":[55.035495,82.914616],"address":"Советская улица, 65"},{"id":"osm-way-1132698444","title":"Перекати кофе","locality":"nsk","kind":"cafe","coords":[55.006547,82.935831],"address":"Обская улица, 4к1","cuisine":"coffee_shop"},{"id":"osm-node-11873668923","title":"Перчини","locality":"nsk","kind":"restaurant","coords":[55.028525,82.936947],"address":"Военная улица, 5","cuisine":"italian"},{"id":"osm-node-11873668924","title":"Перчини","locality":"nsk","kind":"restaurant","coords":[54.980351,82.897382],"address":"площадь Карла Маркса, 7","cuisine":"italian"},{"id":"osm-node-11873668925","title":"Перчини","locality":"nsk","kind":"restaurant","coords":[55.04406,82.922125],"address":"улица Гоголя, 13","cuisine":"italian"},{"id":"osm-node-11873668926","title":"Перчини","locality":"nsk","kind":"restaurant","coords":[55.055891,82.912099],"address":"Красный проспект, 101","cuisine":"italian"},{"id":"osm-node-11873668927","title":"Перчини","locality":"nsk","kind":"restaurant","coords":[54.860064,83.104204],"address":"улица Кутателадзе, 4/4","cuisine":"italian"},{"id":"osm-node-1036900006","title":"печки лавочки","locality":"nsk","kind":"restaurant","coords":[55.05544,82.974942],"address":"проспект Дзержинского, 28/1"},{"id":"osm-node-3779637000","title":"Печки-Лавочки","locality":"nsk","kind":"restaurant","coords":[55.012546,82.952954],"address":"улица Кирова, 108"},{"id":"osm-node-575631107","title":"Печки-лавочки","locality":"nsk","kind":"restaurant","coords":[55.029727,82.918675],"cuisine":"regional"},{"id":"osm-node-663310838","title":"Печки-лавочки","locality":"nsk","kind":"restaurant","coords":[55.038531,82.960512],"address":"улица Фрунзе, 238"},{"id":"osm-way-72016475","title":"Печки-лавочки","locality":"nsk","kind":"cafe","coords":[54.838617,83.096185],"address":"улица Ильича, 6"},{"id":"osm-node-9882773395","title":"Печковские пекарни","locality":"nsk","kind":"bakery","coords":[55.056503,82.930842],"address":"улица Кропоткина, 263/1"},{"id":"osm-node-9886680811","title":"Пивной дворик","locality":"nsk","kind":"pub","coords":[55.082203,82.887821]},{"id":"osm-node-9632720878","title":"Пиво да пиво","locality":"nsk","kind":"pub","coords":[54.866334,83.080993],"address":"улица Героев Труда, 18/1"},{"id":"osm-node-1280172768","title":"Пиво да рыба","locality":"nsk","kind":"pub","coords":[55.05695,82.905208]},{"id":"osm-node-4945930353","title":"Пиво пей","locality":"nsk","kind":"bar","coords":[55.019208,83.019934],"address":"улица Татьяны Снежиной, 40"},{"id":"osm-node-4405411694","title":"пивоfactory","locality":"nsk","kind":"restaurant","coords":[55.022523,82.923071],"address":"Красный проспект, 22","cuisine":"german"},{"id":"osm-node-1754878981","title":"ПивоПей","locality":"nsk","kind":"pub","coords":[55.066209,82.936273],"address":"улица Богдана Хмельницкого, 4"},{"id":"osm-node-13120653453","title":"Пилпомер","locality":"nsk","kind":"bar","coords":[55.032669,82.924143],"address":"Ядринцевская улица, 18"},{"id":"osm-node-3177233468","title":"Пирожковая","locality":"nsk","kind":"fast_food","coords":[54.97131,83.088427],"address":"Первомайская улица, 156","cuisine":"cake"},{"id":"osm-node-9661266707","title":"Пицца на Дровах, служба доставки пиццы","locality":"nsk","kind":"cafe","coords":[54.97252,82.853453],"address":"улица Александры Плотниковой, 18","cuisine":"coffee_shop"},{"id":"osm-node-4223287889","title":"Пицца Синица","locality":"nsk","kind":"cafe","coords":[54.979062,82.909205],"address":"улица Ватутина, 71","cuisine":"pizza"},{"id":"osm-node-1356954169","title":"Планета Суши","locality":"nsk","kind":"cafe","coords":[55.035121,82.901528],"address":"Вокзальная магистраль, 1","cuisine":"japanese"},{"id":"osm-node-1360114416","title":"Планета Суши","locality":"nsk","kind":"restaurant","coords":[54.983537,82.89311],"address":"площадь Карла Маркса, 2","cuisine":"sushi"},{"id":"osm-node-5643722664","title":"Планета Суши","locality":"nsk","kind":"restaurant","coords":[55.039508,82.96006],"address":"улица Фрунзе, 238","cuisine":"sushi"},{"id":"osm-node-10886209444","title":"Плов&Манты","locality":"nsk","kind":"fast_food","coords":[55.098136,82.965253]},{"id":"osm-node-11067248456","title":"ПловБери","locality":"nsk","kind":"fast_food","coords":[54.964447,82.936051],"address":"улица Ватутина, 107"},{"id":"osm-node-12032027069","title":"Плюшка","locality":"nsk","kind":"bakery","coords":[55.071206,82.969486],"address":"улица Авиастроителей, 5 к1"},{"id":"osm-node-9869669193","title":"Повар&кот","locality":"nsk","kind":"cafe","coords":[55.047511,82.938208],"address":"улица Достоевского, 58"},{"id":"osm-node-1767386727","title":"Погребок","locality":"nsk","kind":"cafe","coords":[54.852339,82.974638],"address":"Ветлужская улица, 9"},{"id":"osm-node-1770369998","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[55.045156,82.881187],"address":"Ельцовская улица, 5","cuisine":"burger"},{"id":"osm-node-2178107373","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[54.986519,82.909412]},{"id":"osm-node-429342796","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[55.024882,82.924237],"cuisine":"burger"},{"id":"osm-node-4380424302","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[55.062249,82.989185]},{"id":"osm-node-571343903","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[55.03394,82.89858],"cuisine":"burger"},{"id":"osm-node-9885324502","title":"Подорожник","locality":"nsk","kind":"cafe","coords":[55.08811,82.893514]},{"id":"osm-node-9938637007","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[55.06181,82.892768]},{"id":"osm-node-9987673758","title":"Подорожник","locality":"nsk","kind":"cafe","coords":[55.061328,82.912403]},{"id":"osm-way-382250940","title":"Подорожник","locality":"nsk","kind":"fast_food","coords":[55.096809,82.963809],"takeaway":"yes"},{"id":"osm-node-1280988940","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.010051,82.957974]},{"id":"osm-node-4312267955","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.013057,82.941349],"address":"улица Восход, 3"},{"id":"osm-node-4415912790","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.035465,82.919666],"address":"Красный проспект, 50"},{"id":"osm-node-5458080147","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.046678,82.961504],"address":"улица Красина, 62"},{"id":"osm-node-5865915745","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.000972,82.953456],"address":"Большевистская улица, 22"},{"id":"osm-node-6344027979","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.057912,82.909378],"address":"улица Дуси Ковальчук, 260"},{"id":"osm-node-6344027980","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.034626,82.911661],"address":"проспект Димитрова, 7"},{"id":"osm-node-6344034779","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.01381,82.956232],"address":"Ленинградская улица, 100"},{"id":"osm-node-6344034780","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.026459,82.920905],"address":"Красный проспект, 17"},{"id":"osm-node-6344034781","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.017719,82.918134],"address":"Фабричная улица, 8"},{"id":"osm-node-6344034782","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.02057,82.969681],"address":"улица Никитина, 99"},{"id":"osm-node-6344037651","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[55.076593,82.956317],"address":"улица Богдана Хмельницкого, 52"},{"id":"osm-node-6344038639","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[54.988077,82.913013],"address":"улица Немировича-Данченко, 165"},{"id":"osm-node-6344040578","title":"Подсолнухи","locality":"nsk","kind":"cafe","coords":[54.972451,83.082528],"address":"Первомайская улица, 168"},{"id":"osm-node-4125504704","title":"Порт-брю","locality":"nsk","kind":"cafe","coords":[54.836197,83.099671],"address":"Морской проспект, 44"},{"id":"osm-node-6502751285","title":"Портал Лаунж-Бар | Portal Lounge Bar","locality":"nsk","kind":"cafe","coords":[55.038082,82.912817],"address":"Сибирская улица, 57"},{"id":"osm-node-5854200291","title":"ПраймТайм","locality":"nsk","kind":"cafe","coords":[55.019059,82.912684],"address":"Фабричная улица, 31/3","cuisine":"coffee_shop;cake;pancake"},{"id":"osm-node-6457255192","title":"Принцесса","locality":"nsk","kind":"restaurant","coords":[55.045203,82.908891],"address":"улица 1905 года, 83/2"},{"id":"osm-way-411126271","title":"Причал-54","locality":"nsk","kind":"cafe","coords":[55.002595,82.941348],"address":"улица Добролюбова, 2А/1"},{"id":"osm-way-846458971","title":"ПРОК","locality":"nsk","kind":"bakery","coords":[54.988392,83.046799],"address":"улица Ключ-Камышенское Плато, 14 к5"},{"id":"osm-node-4587971889","title":"Пряник","locality":"nsk","kind":"bar","coords":[55.02797,82.927208],"address":"улица Максима Горького, 81","cuisine":"friture;chicken;burger;greek;grill;ice_cream;coffee_shop;international;tea"},{"id":"osm-node-4645410290","title":"Пряник караоке бар","locality":"nsk","kind":"bar","coords":[55.027977,82.927203],"address":"улица Максима Горького, 81"},{"id":"osm-node-11155923761","title":"Птичка","locality":"nsk","kind":"cafe","coords":[55.04189,82.908658],"address":"улица Челюскинцев, 21"},{"id":"osm-node-4556792593","title":"Пуэрто","locality":"nsk","kind":"cafe","coords":[55.027001,82.920688],"address":"Красный проспект, 17","cuisine":"tea;donut;coffee_shop"},{"id":"osm-node-739386938","title":"Пышечная","locality":"nsk","kind":"bakery","coords":[54.985396,82.871717],"address":"улица Станиславского, 11"},{"id":"osm-way-169118361","title":"Пышки","locality":"nsk","kind":"bakery","coords":[55.056432,82.888719]},{"id":"osm-node-1365114473","title":"Пятый Океан","locality":"nsk","kind":"restaurant","coords":[55.0508,82.967288]},{"id":"osm-way-52034852","title":"Ра","locality":"nsk","kind":"cafe","coords":[54.913131,83.074481],"address":"Старое шоссе, 133Б"},{"id":"osm-way-54151382","title":"Радуга","locality":"nsk","kind":"cafe","coords":[55.041498,83.032244]},{"id":"osm-way-96052566","title":"Разливное Пиво","locality":"nsk","kind":"bar","coords":[54.925095,83.075168],"address":"Старое шоссе, 74А"},{"id":"osm-node-5458080273","title":"Райский хотдог","locality":"nsk","kind":"fast_food","coords":[55.054117,82.970652]},{"id":"osm-way-542457556","title":"Расколбас","locality":"nsk","kind":"cafe","coords":[55.129346,82.897358],"address":"Кубовая улица, 111/1"},{"id":"osm-node-9830896417","title":"Республика","locality":"nsk","kind":"bar","coords":[55.060738,82.912955],"address":"улица Дуси Ковальчук, 179/2"},{"id":"osm-node-652423581","title":"Ресторан Дома учёных СО РАН","locality":"nsk","kind":"restaurant","coords":[54.836237,83.102651],"address":"Морской проспект, 23"},{"id":"osm-node-1296316332","title":"Римские Каникулы","locality":"nsk","kind":"restaurant","coords":[55.032754,82.920785],"address":"Ядринцевская улица, 14"},{"id":"osm-node-11873795131","title":"Ромашка","locality":"nsk","kind":"fast_food","coords":[54.973741,82.90332],"address":"улица Немировича-Данченко, 137/1"},{"id":"osm-node-1762010742","title":"Руки ВВерх! Бар","locality":"nsk","kind":"bar","coords":[55.03437,82.918788],"address":"Красный проспект, 37"},{"id":"osm-node-1754878974","title":"Русская еда","locality":"nsk","kind":"cafe","coords":[55.065484,82.935861],"address":"улица Богдана Хмельницкого, 2"},{"id":"osm-node-10931250124","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.016243,82.923535]},{"id":"osm-node-11983647261","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.024929,82.92255]},{"id":"osm-node-14085906022","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.056176,82.930838],"cuisine":"crepe"},{"id":"osm-node-14178093988","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.020559,82.927144],"cuisine":"crepe"},{"id":"osm-node-14209611829","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.066934,82.911491],"cuisine":"crepe"},{"id":"osm-node-14232749933","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.031877,82.91904],"cuisine":"crepe"},{"id":"osm-node-2290371316","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.042806,82.929164],"address":"улица Гоголя, 32/1"},{"id":"osm-node-3160044470","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.066351,82.93501]},{"id":"osm-node-3372075658","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.033703,82.927807]},{"id":"osm-node-3472874380","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[54.981153,82.897023]},{"id":"osm-node-3770575334","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.083714,82.934615],"takeaway":"only"},{"id":"osm-node-3770575335","title":"Русские блины","locality":"nsk","kind":"cafe","coords":[55.110031,82.944856]},{"id":"osm-node-4737487401","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.043965,82.941043]},{"id":"osm-node-6418721921","title":"Русские блины","locality":"nsk","kind":"cafe","coords":[55.067953,82.926797]},{"id":"osm-node-9969437474","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.041842,82.934145],"address":"улица Крылова, 55 к1","cuisine":"pancake","takeaway":"yes"},{"id":"osm-node-9987752038","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.067213,82.910833]},{"id":"osm-way-382867521","title":"Русские блины","locality":"nsk","kind":"fast_food","coords":[55.035584,82.899762],"takeaway":"yes"},{"id":"osm-way-975587092","title":"Русские Блины","locality":"nsk","kind":"fast_food","coords":[55.054453,82.878888],"address":"улица Жуковского, 100 к2"},{"id":"osm-way-975958470","title":"Русские Блины","locality":"nsk","kind":"fast_food","coords":[55.003578,82.942629],"address":"улица Добролюбова, 2А к1"},{"id":"osm-node-11482426769","title":"Ручное-мучное","locality":"nsk","kind":"bakery","coords":[55.029618,83.018609],"address":"улица Высоцкого, 45/1"},{"id":"osm-node-12278073962","title":"Рыба. Рис","locality":"nsk","kind":"fast_food","coords":[55.041874,82.925014],"address":"улица Мичурина, 12","cuisine":"sushi"},{"id":"osm-node-10011132721","title":"Рыба.Рис","locality":"nsk","kind":"fast_food","coords":[55.029537,82.919115],"address":"улица Ленина, 1"},{"id":"osm-node-582920594","title":"Рыба.Рис","locality":"nsk","kind":"fast_food","coords":[54.839857,83.09442],"address":"улица Ильича, 6","cuisine":"sushi"},{"id":"osm-node-1779786125","title":"Рэсторани","locality":"nsk","kind":"restaurant","coords":[55.031713,82.916256],"address":"Советская улица, 20"},{"id":"osm-node-5843875885","title":"Рюмки","locality":"nsk","kind":"bar","coords":[55.06331,82.936074],"address":"Народная улица, 1"},{"id":"osm-node-9868417979","title":"Рюмочная","locality":"nsk","kind":"bar","coords":[55.065285,82.928112],"address":"улица Дуси Ковальчук, 396"},{"id":"osm-node-6418275927","title":"Самарканд №1","locality":"nsk","kind":"cafe","coords":[55.064508,82.926123],"address":"улица Дуси Ковальчук, 394","takeaway":"yes"},{"id":"osm-node-9689261788","title":"Самаркандские лепёшки","locality":"nsk","kind":"bakery","coords":[55.039359,82.902143]},{"id":"osm-node-11958269332","title":"Самовар","locality":"nsk","kind":"cafe","coords":[55.032609,82.912075],"address":"Вокзальная магистраль, 13"},{"id":"osm-node-6505422266","title":"Самовар","locality":"nsk","kind":"fast_food","coords":[55.063486,82.912901],"address":"Красный проспект, 200"},{"id":"osm-node-3859785373","title":"Сарай","locality":"nsk","kind":"cafe","coords":[55.057507,82.905209],"address":"Дачная улица, 19"},{"id":"osm-node-6601762553","title":"Свит суши","locality":"nsk","kind":"fast_food","coords":[55.044341,82.939297],"address":"улица Гоголя, 43/1","cuisine":"sushi","delivery":"yes"},{"id":"osm-node-7912701812","title":"Свит Суши","locality":"nsk","kind":"fast_food","coords":[54.988948,83.039758],"address":"улица Ключ-Камышенское Плато, 9 к2","delivery":"yes"},{"id":"osm-node-11142747414","title":"Свиток","locality":"nsk","kind":"fast_food","coords":[54.839273,83.088014],"address":"Жемчужная улица, 32А","cuisine":"kebab"},{"id":"osm-node-4556792594","title":"Своя компания","locality":"nsk","kind":"restaurant","coords":[55.026997,82.920634],"address":"Красный проспект, 17"},{"id":"osm-node-6447197124","title":"Своя компания","locality":"nsk","kind":"restaurant","coords":[55.111162,82.941912],"address":"улица Тюленина, 17/1"},{"id":"osm-node-9736301743","title":"Сдобушка","locality":"nsk","kind":"bakery","coords":[54.867353,83.099091],"address":"Океанская улица, 4"},{"id":"osm-node-11696812518","title":"Сеньор Денёр","locality":"nsk","kind":"fast_food","coords":[55.043759,82.93181],"address":"улица Гоголя, 25","cuisine":"kebab","takeaway":"yes"},{"id":"osm-node-1779699254","title":"Серп и Молот","locality":"nsk","kind":"bar","coords":[55.029735,82.915282],"address":"Советская улица, 35"},{"id":"osm-node-4183130994","title":"Сибирское раздолье","locality":"nsk","kind":"cafe","coords":[54.893735,83.104329],"address":"улица Зелёная Горка, 16/1","cuisine":"regional"},{"id":"osm-node-6261965886","title":"СибирьСибирь","locality":"nsk","kind":"restaurant","coords":[55.029563,82.905026],"address":"улица Ленина, 21","cuisine":"regional;russian"},{"id":"osm-node-7536578041","title":"Скажем маркет","locality":"nsk","kind":"biergarten","coords":[54.861812,83.079736],"address":"улица Героев Труда, 11А"},{"id":"osm-node-5715710437","title":"Скворечник","locality":"nsk","kind":"restaurant","coords":[54.841857,83.10372],"address":"улица Терешковой, 12А","cuisine":"regional"},{"id":"osm-node-683408949","title":"Скоморохи","locality":"nsk","kind":"restaurant","coords":[55.042197,82.910288],"address":"улица Челюскинцев, 21"},{"id":"osm-node-9935214894","title":"Скоморохи","locality":"nsk","kind":"cafe","coords":[55.058272,82.913317],"address":"Красный проспект, 186"},{"id":"osm-node-6873210487","title":"Скуратов кофе","locality":"nsk","kind":"cafe","coords":[55.030472,82.916604],"address":"Советская улица, 18","cuisine":"coffee_shop","takeaway":"yes","delivery":"no"},{"id":"osm-node-7859059402","title":"Скуратов кофе","locality":"nsk","kind":"cafe","coords":[54.990658,82.90225],"address":"Геодезическая улица, 2/1","cuisine":"coffee_shop","takeaway":"yes","delivery":"no"},{"id":"osm-node-7859154842","title":"Скуратов кофе","locality":"nsk","kind":"cafe","coords":[54.964315,82.936224],"address":"улица Ватутина, 107","cuisine":"coffee_shop","takeaway":"yes","delivery":"no"},{"id":"osm-node-11866159763","title":"Сладкая почта","locality":"nsk","kind":"cafe","coords":[54.840431,83.10875],"address":"Морской проспект, 10","cuisine":"coffee_shop"},{"id":"osm-node-10719482606","title":"Солнечный день","locality":"nsk","kind":"cafe","coords":[55.052356,82.882078],"address":"Холодильная улица, 31"},{"id":"osm-node-11237687498","title":"Солнечный день","locality":"nsk","kind":"fast_food","coords":[55.023671,82.921728],"address":"Красный проспект, 13"},{"id":"osm-node-11389573369","title":"Солнечный день","locality":"nsk","kind":"cafe","coords":[54.84617,83.103663],"address":"проспект Академика Коптюга, 4","cuisine":"russian"},{"id":"osm-node-12185342968","title":"Солнечный день","locality":"nsk","kind":"cafe","coords":[55.036313,82.976771],"address":"улица Бориса Богаткова, 208/1","cuisine":"russian"},{"id":"osm-node-12185456657","title":"Солнечный день","locality":"nsk","kind":"fast_food","coords":[54.966335,82.853052],"address":"Троллейная улица, 130А","cuisine":"russian"},{"id":"osm-node-13730467001","title":"Солнечный день","locality":"nsk","kind":"cafe","coords":[54.992383,82.889837],"address":"улица Котовского, 1"},{"id":"osm-node-6344027977","title":"Солнечный день","locality":"nsk","kind":"fast_food","coords":[55.040773,82.918022],"address":"Красный проспект, 66","cuisine":"local"},{"id":"osm-node-6344027978","title":"Солнечный день","locality":"nsk","kind":"cafe","coords":[55.048575,82.912381],"address":"улица Писарева, 1"},{"id":"osm-node-9951923822","title":"Солнечный день","locality":"nsk","kind":"cafe","coords":[55.012954,82.941209],"address":"улица Восход, 3"},{"id":"osm-node-9099172485","title":"Соль да Перец","locality":"nsk","kind":"fast_food","coords":[55.011995,82.960496],"address":"улица Никитина, 62"},{"id":"osm-node-4244147125","title":"Соль Перец","locality":"nsk","kind":"restaurant","coords":[55.026123,82.920747],"address":"Красный проспект, 17/1","cuisine":"russian;italian"},{"id":"osm-node-11237810699","title":"Солянка","locality":"nsk","kind":"fast_food","coords":[55.021627,82.919179],"address":"Советская улица, 4А"},{"id":"osm-node-1707438188","title":"Солянка","locality":"nsk","kind":"restaurant","coords":[54.85762,83.108658],"address":"Инженерная улица, 4А","cuisine":"international"},{"id":"osm-node-652350546","title":"Солянка","locality":"nsk","kind":"cafe","coords":[54.863222,83.090888],"address":"улица Мусы Джалиля, 3/1"},{"id":"osm-node-778352620","title":"Солянка","locality":"nsk","kind":"restaurant","coords":[54.848074,83.061754],"address":"Тихая улица, 5","cuisine":"regional"},{"id":"osm-way-89573600","title":"Солёный Арбуз","locality":"nsk","kind":"bar","coords":[54.999079,83.008343],"address":"Выборная улица, 118/1"},{"id":"osm-node-327399143","title":"Старая улица","locality":"nsk","kind":"cafe","coords":[55.025065,82.917637]},{"id":"osm-node-1746760496","title":"Старый Замок","locality":"nsk","kind":"restaurant","coords":[55.057845,82.936802],"address":"улица Кропоткина, 271"},{"id":"osm-node-12001186757","title":"Стая","locality":"nsk","kind":"cafe","coords":[54.831577,83.105581],"address":"Золотодолинская улица, 33/1","cuisine":"coffee_shop"},{"id":"osm-node-1296316268","title":"Столовая","locality":"nsk","kind":"restaurant","coords":[55.036467,82.919517],"address":"улица Фрунзе, 6"},{"id":"osm-node-1626471711","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.064973,82.922161]},{"id":"osm-node-2206387522","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.075988,82.981657],"address":"улица Новая Заря, 2А"},{"id":"osm-node-2245992398","title":"столовая","locality":"nsk","kind":"fast_food","coords":[55.023855,82.901563],"address":"Фабричная улица, 55/4"},{"id":"osm-node-2386715775","title":"Столовая","locality":"nsk","kind":"restaurant","coords":[54.857969,83.105824],"address":"улица Кутателадзе, 4Г"},{"id":"osm-node-4123530203","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.016486,82.919578],"address":"Фабричная улица, 11"},{"id":"osm-node-5870269242","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.00988,82.819676],"address":"2-я Станционная улица, 21"},{"id":"osm-node-6035909000","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.036201,82.89595],"address":"улица Дмитрия Шамшурина, 43"},{"id":"osm-node-7136330873","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.008339,83.055144],"address":"Выборная улица, 201Б"},{"id":"osm-node-816436195","title":"Столовая","locality":"nsk","kind":"fast_food","coords":[55.033003,82.901151],"address":"улица Ленина, 57"},{"id":"osm-way-101921931","title":"Столовая","locality":"nsk","kind":"cafe","coords":[54.965422,83.107879]},{"id":"osm-way-51683172","title":"Столовая АСТС №6","locality":"nsk","kind":"restaurant","coords":[54.85015,83.110963],"address":"проспект Академика Лаврентьева, 11/5"},{"id":"osm-way-29157609","title":"Столовая НГАУ","locality":"nsk","kind":"cafe","coords":[55.027755,82.98248],"address":"улица Никитина, 147А"},{"id":"osm-way-80362908","title":"Столовая НГПУ","locality":"nsk","kind":"cafe","coords":[55.000493,83.019948],"address":"Вилюйская улица, 28"},{"id":"osm-node-652425439","title":"Столовая НГУ","locality":"nsk","kind":"cafe","coords":[54.846494,83.093396]},{"id":"osm-way-42243964","title":"Столовая НГУ","locality":"nsk","kind":"cafe","coords":[54.846398,83.09335],"address":"улица Пирогова, 6"},{"id":"osm-node-2214248806","title":"Столовая ННЗХК","locality":"nsk","kind":"cafe","coords":[55.105294,82.98517],"address":"улица Богдана Хмельницкого, 104"},{"id":"osm-node-1101948953","title":"Столовая Речпорта","locality":"nsk","kind":"cafe","coords":[55.014956,82.9186],"address":"Пристанский переулок, 5"},{"id":"osm-node-5710909907","title":"Столовая СКБ","locality":"nsk","kind":"fast_food","coords":[55.081737,82.963471],"address":"Учительская улица, 37"},{"id":"osm-node-9855147654","title":"Студенческая","locality":"nsk","kind":"fast_food","coords":[55.064953,82.924073],"address":"улица Дуси Ковальчук, 187А"},{"id":"osm-node-11958255462","title":"Сулугули","locality":"nsk","kind":"restaurant","coords":[55.031613,82.914087],"address":"Вокзальная магистраль, 16"},{"id":"osm-node-10861964706","title":"Суши Go","locality":"nsk","kind":"fast_food","coords":[55.059251,82.920033],"address":"Рельсовая улица, 29А"},{"id":"osm-node-9572946306","title":"Суши love","locality":"nsk","kind":"fast_food","coords":[54.989153,83.039142],"address":"Пролетарская улица, 271В, пом. 8","cuisine":"pizza;japanese;sushi","takeaway":"yes","delivery":"yes"},{"id":"osm-node-5602857961","title":"Суши Make","locality":"nsk","kind":"fast_food","coords":[55.029789,82.914808],"address":"улица Ленина, 10А","cuisine":"sushi"},{"id":"osm-node-9835233311","title":"Суши Wok","locality":"nsk","kind":"fast_food","coords":[55.062712,82.920133],"address":"улица Дуси Ковальчук, 183А","cuisine":"asian","takeaway":"yes"},{"id":"osm-node-11145957780","title":"Суши Восток","locality":"nsk","kind":"restaurant","coords":[54.937745,82.885209],"address":"улица Виктора Уса, 11к1","cuisine":"sushi","delivery":"yes"},{"id":"osm-node-6602017298","title":"Суши Дракоша","locality":"nsk","kind":"fast_food","coords":[55.038092,82.93327],"address":"улица Фрунзе, 49/3","cuisine":"sushi","takeaway":"yes","delivery":"yes"},{"id":"osm-node-10886222809","title":"Суши лабс","locality":"nsk","kind":"fast_food","coords":[55.039249,82.896196],"address":"улица Ленина, 94","cuisine":"sushi"},{"id":"osm-node-11414511423","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.964035,82.851505],"address":"Троллейная улица, 130/1","cuisine":"sushi"},{"id":"osm-node-11414511424","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.013399,82.884931],"address":"проезд Энергетиков, 29/1","cuisine":"sushi"},{"id":"osm-node-11414511425","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.860068,83.105438],"address":"улица Кутателадзе, 4/4","cuisine":"sushi"},{"id":"osm-node-11414511426","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.981917,82.874218],"address":"улица Титова, 23А","cuisine":"sushi"},{"id":"osm-node-11414511428","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.019455,83.019926],"address":"улица Татьяны Снежиной, 40","cuisine":"sushi"},{"id":"osm-node-11414511429","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.097919,82.966316],"address":"улица Столетова, 2/1","cuisine":"sushi"},{"id":"osm-node-11414511430","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.038398,82.961336],"address":"улица Фрунзе, 238","cuisine":"sushi"},{"id":"osm-node-11414511431","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.984605,82.896395],"address":"проспект Карла Маркса, 3А","cuisine":"sushi"},{"id":"osm-node-11414511432","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.109162,82.971818],"address":"Рассветная улица, 11","cuisine":"sushi"},{"id":"osm-node-11414511433","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.175918,82.961529],"address":"Новоуральская улица, 17","cuisine":"sushi"},{"id":"osm-node-11414511434","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.936549,83.099915],"address":"улица Одоевского, 1/12","cuisine":"sushi"},{"id":"osm-node-11414511435","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.938601,83.106138],"address":"улица Одоевского, 1/8А","cuisine":"sushi"},{"id":"osm-node-11414511436","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.989271,82.843882],"address":"Новосибирская улица, 19А","cuisine":"sushi"},{"id":"osm-node-11414511437","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.988561,82.809073],"address":"улица Забалуева, 49 к1","cuisine":"sushi"},{"id":"osm-node-11414511439","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.989092,82.904908],"address":"проспект Карла Маркса, 37/2","cuisine":"sushi"},{"id":"osm-node-11414511440","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.964838,82.93703],"address":"улица Ватутина, 107","cuisine":"sushi"},{"id":"osm-node-11414511441","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.128532,82.898728],"address":"Кубовая улица, 103/2","cuisine":"sushi"},{"id":"osm-node-11414511443","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.966508,82.853163],"address":"Троллейная улица, 130А","cuisine":"sushi"},{"id":"osm-node-11414511444","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.939803,82.944621],"address":"улица Петухова, 91","cuisine":"sushi"},{"id":"osm-node-11414511446","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.038789,82.978492],"address":"улица Бориса Богаткова, 239/1","cuisine":"sushi"},{"id":"osm-node-11414511447","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.983487,82.890231],"address":"площадь Карла Маркса, 3","cuisine":"sushi"},{"id":"osm-node-11414511448","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.013943,82.952783],"cuisine":"sushi"},{"id":"osm-node-11414511449","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.937969,82.908642],"address":"улица Громова, 8/1","cuisine":"sushi"},{"id":"osm-node-11414511450","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.104599,82.960591],"address":"улица Курчатова, 1","cuisine":"sushi"},{"id":"osm-node-11414511451","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.044303,82.953676],"address":"проспект Дзержинского, 2/2","cuisine":"sushi"},{"id":"osm-node-12124297865","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.055847,82.883671],"cuisine":"sushi"},{"id":"osm-node-12124297866","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.980683,82.898031],"address":"площадь Карла Маркса, 7","cuisine":"sushi"},{"id":"osm-node-12124297867","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.941917,82.953133],"address":"улица Петухова, 101/2","cuisine":"sushi"},{"id":"osm-node-6307332540","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.053456,82.914748],"address":"Красный проспект, 96","cuisine":"sushi"},{"id":"osm-node-6448175859","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.1072,82.938554],"address":"улица Гребенщикова, 2","cuisine":"sushi","delivery":"yes"},{"id":"osm-node-663950488","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.035235,83.002528],"address":"Гусинобродское шоссе, 20","cuisine":"sushi"},{"id":"osm-node-6639663687","title":"Суши Маке","locality":"nsk","kind":"fast_food","coords":[55.040194,82.908922],"address":"улица Челюскинцев, 44/1","cuisine":"sushi"},{"id":"osm-node-6859300554","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[54.869145,83.092033],"address":"улица Иванова, 31Б","cuisine":"sushi"},{"id":"osm-node-7385177089","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.04325,82.95562],"address":"улица Кошурникова, 5","cuisine":"sushi"},{"id":"osm-node-9047182616","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.000177,83.012249],"address":"Выборная улица, 122/3","cuisine":"sushi"},{"id":"osm-node-9875996505","title":"Суши маке","locality":"nsk","kind":"fast_food","coords":[55.059037,82.938436],"address":"Ипподромская улица, 46","cuisine":"sushi"},{"id":"osm-node-9871835776","title":"Суши мафия","locality":"nsk","kind":"fast_food","coords":[55.063354,82.936466],"address":"Народная улица, 1/1","cuisine":"sushi"},{"id":"osm-node-11001281085","title":"Суши Ням","locality":"nsk","kind":"fast_food","coords":[54.852899,83.045827],"address":"улица Белоусова, 7","cuisine":"sushi"},{"id":"osm-node-9887080479","title":"Суши от зверуши","locality":"nsk","kind":"restaurant","coords":[54.856516,83.05084],"address":"Балтийская улица, 35","cuisine":"sushi"},{"id":"osm-node-1759528352","title":"Суши Терра","locality":"nsk","kind":"cafe","coords":[55.060411,82.914022],"address":"улица Дуси Ковальчук, 179/4","cuisine":"sushi"},{"id":"osm-node-3575333708","title":"Суши-терра","locality":"nsk","kind":"restaurant","coords":[55.029594,82.917398],"address":"улица Ленина, 3","cuisine":"sushi"},{"id":"osm-node-6551304769","title":"Сыроварня","locality":"nsk","kind":"restaurant","coords":[55.030139,82.904878],"address":"улица Ленина, 25","cuisine":"italian"},{"id":"osm-node-11921028619","title":"Сытый не голодный","locality":"nsk","kind":"cafe","coords":[55.010699,82.931116],"address":"Большевистская улица, 35"},{"id":"osm-node-9969560803","title":"Сытый прайд","locality":"nsk","kind":"restaurant","coords":[55.060014,82.914721],"address":"Красный проспект, 188"},{"id":"osm-node-4966318370","title":"Таверна","locality":"nsk","kind":"restaurant","coords":[55.035157,82.901279],"address":"Вокзальная магистраль, 1"},{"id":"osm-node-11958269296","title":"Тает","locality":"nsk","kind":"cafe","coords":[55.03228,82.91943],"address":"Красный проспект, 31"},{"id":"osm-node-11983647258","title":"Так coffee viet nam","locality":"nsk","kind":"restaurant","coords":[55.032989,82.924402],"address":"Ядринцевская улица, 18","cuisine":"vietnamese"},{"id":"osm-node-11155945404","title":"Танчини Жар","locality":"nsk","kind":"fast_food","coords":[54.944194,82.921506]},{"id":"osm-node-7530814691","title":"Тата Томато","locality":"nsk","kind":"fast_food","coords":[54.86855,83.091405],"address":"улица Иванова, 29","cuisine":"pizza"},{"id":"osm-node-11142747417","title":"Ташкент","locality":"nsk","kind":"cafe","coords":[54.839521,83.087665],"address":"Жемчужная улица, 34к2"},{"id":"osm-node-652423578","title":"ТБК Лонж","locality":"nsk","kind":"restaurant","coords":[54.836269,83.105897],"address":"Золотодолинская улица, 11","cuisine":"international"},{"id":"osm-node-9605820270","title":"Теория кофе","locality":"nsk","kind":"cafe","coords":[54.863468,83.107583],"address":"улица Демакова, 16","cuisine":"coffee_shop"},{"id":"osm-node-9897135352","title":"Тесто-ресто","locality":"nsk","kind":"fast_food","coords":[55.06062,82.912679]},{"id":"osm-node-6595701797","title":"Тесту место","locality":"nsk","kind":"restaurant","coords":[55.046985,82.938164],"cuisine":"italian"},{"id":"osm-node-5862519386","title":"То, что можно есть","locality":"nsk","kind":"cafe","coords":[54.990437,82.903717],"address":"Геодезическая улица, 3"},{"id":"osm-node-10839291758","title":"Точка","locality":"nsk","kind":"cafe","coords":[55.036532,82.924499]},{"id":"osm-node-11132385878","title":"Точка Кофе","locality":"nsk","kind":"fast_food","coords":[54.997946,82.927278]},{"id":"osm-node-11132423090","title":"Точка Кофе","locality":"nsk","kind":"fast_food","coords":[54.998815,82.925204]},{"id":"osm-node-4111483003","title":"Точка кофе","locality":"nsk","kind":"cafe","coords":[54.988872,82.905576]},{"id":"osm-node-9857543958","title":"Точка кофе","locality":"nsk","kind":"cafe","coords":[55.043271,82.910156],"cuisine":"coffee_shop"},{"id":"osm-way-1132698440","title":"Точка кофе","locality":"nsk","kind":"cafe","coords":[55.006353,82.937905],"address":"улица Добролюбова, 2Бк18","cuisine":"coffee_shop"},{"id":"osm-way-140793914","title":"Трамплин","locality":"nsk","kind":"cafe","coords":[55.000704,83.002411],"address":"Выборная улица, 91А"},{"id":"osm-node-11873736556","title":"Трдельник","locality":"nsk","kind":"bakery","coords":[55.034054,82.902462],"address":"Вокзальная магистраль, 4А"},{"id":"osm-node-1222784495","title":"Три Богатыря","locality":"nsk","kind":"cafe","coords":[54.959985,82.920894]},{"id":"osm-way-56234911","title":"Три версты","locality":"nsk","kind":"cafe","coords":[54.995397,82.875334],"address":"Планировочная улица, 6"},{"id":"osm-node-4711870040","title":"три желания","locality":"nsk","kind":"pub","coords":[55.025211,82.911661],"address":"улица Чаплыгина, 23"},{"id":"osm-node-1779648722","title":"Три товарища","locality":"nsk","kind":"fast_food","coords":[55.030626,82.909511],"address":"проспект Димитрова, 4","cuisine":"russian"},{"id":"osm-node-9699538943","title":"Триэль","locality":"nsk","kind":"biergarten","coords":[54.863768,83.093023],"address":"бульвар Молодёжи, 38"},{"id":"osm-node-1361225979","title":"Туран","locality":"nsk","kind":"restaurant","coords":[54.994995,82.909446],"address":"Горский микрорайон, 8","cuisine":"kebab"},{"id":"osm-node-6569775094","title":"Тут вам вот","locality":"nsk","kind":"fast_food","coords":[55.050099,82.926829],"cuisine":"asian","delivery":"only"},{"id":"osm-node-6705380885","title":"У Беллуччи круче","locality":"nsk","kind":"cafe","coords":[55.029592,82.917148],"address":"улица Ленина, 3","cuisine":"italian"},{"id":"osm-node-9911295894","title":"У Беллуччи круче","locality":"nsk","kind":"cafe","coords":[55.034424,82.918832],"address":"Красный проспект, 37","cuisine":"italian"},{"id":"osm-node-9905768852","title":"У Вакулы","locality":"nsk","kind":"restaurant","coords":[55.041261,82.907927],"address":"Нарымская улица, 17/2","cuisine":"regional"},{"id":"osm-node-2518740579","title":"У Пирата","locality":"nsk","kind":"pub","coords":[55.050183,82.888409]},{"id":"osm-node-6639663702","title":"У пирата","locality":"nsk","kind":"pub","coords":[55.03943,82.910074],"address":"Нарымская улица, 11"},{"id":"osm-node-13120525387","title":"Уzдечка","locality":"nsk","kind":"bar","coords":[55.040441,82.924932],"address":"улица Крылова, 26"},{"id":"osm-node-1779699253","title":"Уголок Святого Патрика","locality":"nsk","kind":"pub","coords":[55.029759,82.915592],"address":"Советская улица, 35"},{"id":"osm-node-2206392640","title":"Узбекская кухня","locality":"nsk","kind":"restaurant","coords":[55.108168,82.98477]},{"id":"osm-way-53470697","title":"Узген","locality":"nsk","kind":"cafe","coords":[55.122794,82.924781],"address":"Лётный микрорайон, 8 к1"},{"id":"osm-node-11747632897","title":"Улицы","locality":"nsk","kind":"bar","coords":[55.029819,82.912893],"address":"улица Ленина, 12"},{"id":"osm-node-11222267989","title":"Ухо&медведь","locality":"nsk","kind":"bar","coords":[55.028988,82.916334],"address":"Советская улица, 33"},{"id":"osm-way-390210984","title":"Уют","locality":"nsk","kind":"cafe","coords":[54.972789,83.083234],"address":"Первомайская улица, 164А"},{"id":"osm-node-6631080885","title":"Фабрика","locality":"nsk","kind":"cafe","coords":[55.022877,82.921921],"address":"Красный проспект, 11"},{"id":"osm-node-5458080148","title":"Феникс","locality":"nsk","kind":"bar","coords":[55.050849,82.965262],"address":"проспект Дзержинского, 14/4"},{"id":"osm-node-6418275926","title":"Феникс","locality":"nsk","kind":"pub","coords":[55.064569,82.926283],"address":"улица Дуси Ковальчук, 394","takeaway":"yes"},{"id":"osm-node-11873795222","title":"Фикс ролл","locality":"nsk","kind":"fast_food","coords":[54.995118,82.965451],"address":"Большевистская улица, 52/1"},{"id":"osm-node-652423552","title":"Формула еды","locality":"nsk","kind":"cafe","coords":[54.836089,83.108923],"address":"Академическая улица, 5"},{"id":"osm-node-11873795200","title":"Фуд-холл 6/1","locality":"nsk","kind":"food_court","coords":[54.979981,82.895821],"address":"площадь Карла Маркса, 6/1"},{"id":"osm-node-386039614","title":"Фургон","locality":"nsk","kind":"pub","coords":[54.984677,82.894374],"address":"улица Ватутина, 23"},{"id":"osm-node-6515960186","title":"Ха-Ной","locality":"nsk","kind":"cafe","coords":[55.013212,82.953469],"address":"улица Кирова, 113А"},{"id":"osm-node-10861924992","title":"Халяль","locality":"nsk","kind":"cafe","coords":[55.061118,82.916054],"address":"улица Дуси Ковальчук, 179/2 к1"},{"id":"osm-node-10250353687","title":"Хан буз","locality":"nsk","kind":"cafe","coords":[54.851373,83.068003],"address":"Бердское шоссе, 270/2"},{"id":"osm-node-11084345805","title":"Хан Буз","locality":"nsk","kind":"restaurant","coords":[54.991452,82.908632],"address":"проспект Карла Маркса, 53А","cuisine":"noodles;oriental"},{"id":"osm-node-11486675469","title":"Хан Буз","locality":"nsk","kind":"fast_food","coords":[55.042169,82.922268],"address":"улица Мичурина, 12Б"},{"id":"osm-node-4303160299","title":"Хан Буз","locality":"nsk","kind":"cafe","coords":[54.862029,83.093373],"address":"улица Мусы Джалиля, 21"},{"id":"osm-node-4566505090","title":"Хан Буз","locality":"nsk","kind":"cafe","coords":[55.034524,82.911583],"address":"проспект Димитрова, 7","cuisine":"buryat"},{"id":"osm-node-10284350055","title":"Хан-буз","locality":"nsk","kind":"cafe","coords":[54.83948,83.094932],"address":"улица Ильича, 6","cuisine":"regional"},{"id":"osm-node-1224437465","title":"Хлеб","locality":"nsk","kind":"bakery","coords":[55.053601,82.923073]},{"id":"osm-node-639169021","title":"Хлеб и Нино","locality":"nsk","kind":"restaurant","coords":[54.841778,83.103531],"address":"улица Терешковой, 12А","cuisine":"georgian"},{"id":"osm-node-1762006786","title":"Хлебная","locality":"nsk","kind":"bakery","coords":[55.025437,82.913499],"address":"улица Чаплыгина, 33"},{"id":"osm-node-10047328051","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[54.888998,83.096809]},{"id":"osm-node-10053062673","title":"Хлебная столица","locality":"nsk","kind":"fast_food","coords":[55.045763,82.960389]},{"id":"osm-node-11152451570","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[55.060499,82.907984]},{"id":"osm-node-708514795","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[55.034495,82.892415]},{"id":"osm-node-9703715887","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[55.037564,82.911386]},{"id":"osm-node-9757108665","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[54.869812,83.081741]},{"id":"osm-node-9835579080","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[55.054875,82.921884]},{"id":"osm-node-9931166040","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[55.043709,82.954496]},{"id":"osm-node-9954343857","title":"Хлебная столица","locality":"nsk","kind":"bakery","coords":[55.05037,82.914544]},{"id":"osm-node-11133546900","title":"Хлебница","locality":"nsk","kind":"bakery","coords":[55.06009,82.910301]},{"id":"osm-node-14302653659","title":"Хлебница","locality":"nsk","kind":"bakery","coords":[54.982204,82.870491],"address":"Станиславского, 12"},{"id":"osm-node-9865254486","title":"Хлебница","locality":"nsk","kind":"bakery","coords":[55.058552,82.910967],"address":"Красный проспект, 157"},{"id":"osm-node-9873851132","title":"Хлебница","locality":"nsk","kind":"bakery","coords":[55.060799,82.911733]},{"id":"osm-node-1708240041","title":"Хлебобулочные изделия","locality":"nsk","kind":"bakery","coords":[55.029728,83.021252]},{"id":"osm-node-14269078875","title":"Хлебосол","locality":"nsk","kind":"cafe","coords":[55.049211,82.919285],"address":"улица Писарева, 53"},{"id":"osm-node-1296316679","title":"Хлопок","locality":"nsk","kind":"restaurant","coords":[55.033043,82.926148],"address":"Ядринцевская улица, 46"},{"id":"osm-node-13120609086","title":"Хмели-Сидели","locality":"nsk","kind":"bar","coords":[55.050063,82.890009],"address":"улица Дуси Ковальчук, 18 к1"},{"id":"osm-node-6491485448","title":"Хмельная бочка","locality":"nsk","kind":"pub","coords":[55.003317,83.019024]},{"id":"osm-way-52078791","title":"Хмельной Ларь","locality":"nsk","kind":"pub","coords":[55.044041,82.897156],"address":"Железнодорожная улица, 6/3"},{"id":"osm-node-3817974428","title":"Хороший год","locality":"nsk","kind":"restaurant","coords":[55.018816,82.924039],"address":"Красный проспект, 12"},{"id":"osm-node-9954343859","title":"Хот-дог мастер","locality":"nsk","kind":"fast_food","coords":[55.050296,82.914565]},{"id":"osm-node-9969437472","title":"Хот-дог Мастер","locality":"nsk","kind":"fast_food","coords":[55.041915,82.934103],"address":"улица Крылова, 55 к1","cuisine":"hot_dog","takeaway":"only"},{"id":"osm-node-663927523","title":"Хот-доги","locality":"nsk","kind":"fast_food","coords":[54.988456,82.903914],"cuisine":"burger"},{"id":"osm-node-5458080272","title":"ХотДог Мастер","locality":"nsk","kind":"fast_food","coords":[55.054243,82.972024]},{"id":"osm-node-10976284851","title":"Хюгге","locality":"nsk","kind":"bar","coords":[55.037417,82.913303],"address":"Советская улица, 75"},{"id":"osm-node-575631062","title":"Хюгге","locality":"nsk","kind":"cafe","coords":[55.024014,82.922567],"address":"Красный проспект, 24","cuisine":"cheese;coffee_shop","takeaway":"yes","delivery":"yes"},{"id":"osm-way-1547464005","title":"Хёрбс","locality":"nsk","kind":"bar","coords":[54.848618,83.120916],"address":"Ионосферная улица, 1 к. 2"},{"id":"osm-node-4171346549","title":"Царский двор","locality":"nsk","kind":"restaurant","coords":[55.044314,82.950674],"address":"улица Гоголя, 175"},{"id":"osm-node-3084052015","title":"Циндао","locality":"nsk","kind":"cafe","coords":[55.068385,82.938633],"address":"улица Богдана Хмельницкого, 11"},{"id":"osm-node-1759345168","title":"Чайный дом","locality":"nsk","kind":"bakery","coords":[55.070881,82.945456],"address":"улица Богдана Хмельницкого, 22"},{"id":"osm-node-12749585675","title":"Чайхана номер 1","locality":"nsk","kind":"cafe","coords":[54.991363,82.910847]},{"id":"osm-node-11132423175","title":"Чашка Кофе","locality":"nsk","kind":"cafe","coords":[54.995642,82.927644]},{"id":"osm-node-1763306628","title":"Чашка Кофе","locality":"nsk","kind":"cafe","coords":[55.067521,82.925335],"address":"улица Залесского, 5/1"},{"id":"osm-node-1779689920","title":"Чашка кофе","locality":"nsk","kind":"cafe","coords":[55.029618,82.913092],"address":"улица Ленина, 12"},{"id":"osm-node-2242259691","title":"Чашка кофе","locality":"nsk","kind":"cafe","coords":[55.023437,82.922764],"address":"Красный проспект, 22","cuisine":"sandwich;regional;breakfast;ice_cream;crepe;tea;cake;coffee_shop;pasta;pancake;donut"},{"id":"osm-node-4501114184","title":"Чашка кофе","locality":"nsk","kind":"cafe","coords":[55.026602,82.923481],"address":"улица Максима Горького, 78"},{"id":"osm-node-5114077922","title":"Чашка кофе","locality":"nsk","kind":"cafe","coords":[55.026134,82.929188]},{"id":"osm-node-652432084","title":"Чашка кофе","locality":"nsk","kind":"cafe","coords":[54.835233,83.097333],"address":"Морской проспект, 54","cuisine":"coffee_shop"},{"id":"osm-way-501242437","title":"Чашка Кофе","locality":"nsk","kind":"restaurant","coords":[55.057497,82.887936],"address":"улица Жуковского, 100/5"},{"id":"osm-node-12107125786","title":"Чаюшки","locality":"nsk","kind":"cafe","coords":[55.054703,82.880781]},{"id":"osm-node-12079496077","title":"ЧеБеляшка","locality":"nsk","kind":"fast_food","coords":[55.117459,82.913998],"address":"улица Николая Шипилова, 6/1"},{"id":"osm-node-11435038629","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[54.860144,83.104345],"address":"улица Кутателадзе, 4/4"},{"id":"osm-node-11435038632","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.052568,82.894609],"address":"улица Дуси Ковальчук, 75а к2"},{"id":"osm-node-11435038633","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.019323,83.020021],"address":"улица Татьяны Снежиной, 40"},{"id":"osm-node-11435038634","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.039524,82.961197],"address":"улица Фрунзе, 238"},{"id":"osm-node-11435041989","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[54.988438,82.88754],"address":"улица Ватутина, 11/3"},{"id":"osm-node-11505575630","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[54.942752,82.965387],"address":"улица Александра Чистякова, 12","cuisine":"coffee_shop;international","takeaway":"yes"},{"id":"osm-node-11505575639","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.066184,82.934726]},{"id":"osm-node-11696793582","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.060865,82.912898],"address":"улица Дуси Ковальчук, 179/2"},{"id":"osm-node-11696793587","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.029635,82.917876],"address":"улица Ленина, 3"},{"id":"osm-node-11696793594","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[54.978283,82.875142],"address":"Степная улица, 25"},{"id":"osm-node-11696793630","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[54.988662,82.816141]},{"id":"osm-node-8941341218","title":"ЧебурекМи","locality":"nsk","kind":"fast_food","coords":[55.041446,82.925186],"address":"улица Мичурина, 12"},{"id":"osm-node-6457254058","title":"Чубурек Крымский","locality":"nsk","kind":"fast_food","coords":[55.046423,82.912258],"cuisine":"sandwich"},{"id":"osm-node-7353971685","title":"Чучвара","locality":"nsk","kind":"restaurant","coords":[55.031507,82.914388],"address":"Вокзальная магистраль, 16","cuisine":"oriental"},{"id":"osm-node-10760377645","title":"Шаверма","locality":"nsk","kind":"fast_food","coords":[54.990275,82.902359],"address":"Геодезическая, 2/1"},{"id":"osm-way-868240934","title":"Шатёр","locality":"nsk","kind":"cafe","coords":[54.984262,83.048055],"address":"улица Ключ-Камышенское Плато, 10/1 к8"},{"id":"osm-node-10277510743","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[55.063281,82.910955]},{"id":"osm-node-1222768668","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[55.03288,82.907829]},{"id":"osm-node-7809195885","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[54.924768,83.075051],"address":"Старое шоссе, 74","cuisine":"kebab"},{"id":"osm-node-9169801389","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[55.060402,82.907074],"cuisine":"asian","takeaway":"yes"},{"id":"osm-node-9782070161","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[54.864013,83.102355]},{"id":"osm-way-691704937","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[55.003014,83.020377]},{"id":"osm-way-698315822","title":"Шаурма","locality":"nsk","kind":"fast_food","coords":[55.01693,82.944659]},{"id":"osm-way-975585075","title":"Шаурма (Кафе \"Берёзка)","locality":"nsk","kind":"fast_food","coords":[55.056481,82.879049],"address":"улица Тимирязева, 71/5 к3"},{"id":"osm-node-9987673757","title":"Шаурма Rостовская","locality":"nsk","kind":"fast_food","coords":[55.060822,82.912681]},{"id":"osm-node-13323350041","title":"Шаурма на углях","locality":"nsk","kind":"fast_food","coords":[55.042699,82.925353],"address":"улица Гоголя, 24 к1","cuisine":"shawarma"},{"id":"osm-node-6514660154","title":"Шаурма на углях","locality":"nsk","kind":"fast_food","coords":[55.06583,82.9295],"address":"Дуси Ковальчук, 398а"},{"id":"osm-node-11296011422","title":"Шаурма-Кафе","locality":"nsk","kind":"fast_food","coords":[54.938737,82.8854],"address":"улица Виктора Уса, 7/1 к1"},{"id":"osm-node-2242259695","title":"Шафран","locality":"nsk","kind":"restaurant","coords":[55.023746,82.922677],"address":"Красный проспект, 24","cuisine":"kebab"},{"id":"osm-node-671899276","title":"Шафран","locality":"nsk","kind":"cafe","coords":[55.031252,82.912518],"address":"Вокзальная магистраль, 14"},{"id":"osm-node-9819082405","title":"Шах","locality":"nsk","kind":"restaurant","coords":[55.040345,82.966359],"address":"улица Кошурникова, 22/4","cuisine":"uyghur"},{"id":"osm-node-1154484313","title":"ШашлыкоFF","locality":"nsk","kind":"cafe","coords":[55.03178,82.919187],"address":"Красный проспект, 29/1","cuisine":"kebab"},{"id":"osm-node-1779689877","title":"ШашлыкоFF","locality":"nsk","kind":"cafe","coords":[55.02992,82.917039],"address":"Советская улица, 18","cuisine":"kebab;barbecue"},{"id":"osm-node-3472862613","title":"ШашлыкоFF","locality":"nsk","kind":"cafe","coords":[54.982535,82.891956],"address":"площадь Карла Маркса, 5","cuisine":"kebab"},{"id":"osm-node-4512506102","title":"ШашлыкоFF","locality":"nsk","kind":"restaurant","coords":[55.035234,82.901894],"address":"Вокзальная магистраль, 1","cuisine":"kebab;barbecue"},{"id":"osm-node-6570570920","title":"Шашлыкоff","locality":"nsk","kind":"restaurant","coords":[54.98139,82.897046],"address":"площадь Карла Маркса, 1","cuisine":"kebab"},{"id":"osm-node-6501508470","title":"ШашлыковF","locality":"nsk","kind":"restaurant","coords":[55.063355,82.912099],"delivery":"yes"},{"id":"osm-node-5458080032","title":"Шашлыкофф","locality":"nsk","kind":"bar","coords":[55.037381,82.976374],"address":"улица Бориса Богаткова, 221"},{"id":"osm-node-666176142","title":"шашлычная","locality":"nsk","kind":"cafe","coords":[55.052117,82.893351]},{"id":"osm-node-14096735501","title":"Шашлычная №1","locality":"nsk","kind":"restaurant","coords":[55.0337,82.996933],"address":"Гусинобродское шоссе, 8","cuisine":"oriental"},{"id":"osm-node-6464957186","title":"Шашлычный дворик","locality":"nsk","kind":"fast_food","coords":[55.040053,82.955926],"address":"улица Фрунзе, 67/2","cuisine":"kebab"},{"id":"osm-node-8839201318","title":"Шашлычный домик","locality":"nsk","kind":"fast_food","coords":[55.024372,82.899959],"address":"Фабричная улица, 55/2"},{"id":"osm-node-6342900116","title":"Шемрок Restopub","locality":"nsk","kind":"restaurant","coords":[55.044006,82.904933],"address":"Нарымская улица, 23","cuisine":"irish;international;seafood;fine_dining;grill;chicken;barbecue"},{"id":"osm-node-8006902296","title":"Шеф Ланч","locality":"nsk","kind":"fast_food","coords":[55.0307,82.904086],"address":"улица Ленина, 25"},{"id":"osm-node-1250749993","title":"Шикари","locality":"nsk","kind":"restaurant","coords":[55.026887,82.93562],"cuisine":"asian"},{"id":"osm-node-3822448269","title":"Шоколадница","locality":"nsk","kind":"cafe","coords":[55.043076,82.922277],"address":"улица Гоголя, 13","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-5720245335","title":"Шоколадница","locality":"nsk","kind":"cafe","coords":[55.055823,82.911956],"address":"Красный проспект, 101","cuisine":"coffee_shop"},{"id":"osm-node-5720245337","title":"Шоколадница","locality":"nsk","kind":"cafe","coords":[55.028504,82.937242],"address":"Военная улица, 5","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-5720245338","title":"Шоколадница","locality":"nsk","kind":"cafe","coords":[55.038679,82.961294],"address":"улица Фрунзе, 238","cuisine":"coffee_shop","takeaway":"yes"},{"id":"osm-node-1869499940","title":"Шоколадный бар \"Please Don't stick\"","locality":"nsk","kind":"restaurant","coords":[55.032123,82.919471],"address":"Красный проспект, 31"},{"id":"osm-node-11482411226","title":"Шокофория","locality":"nsk","kind":"cafe","coords":[55.066461,82.911651],"address":"Красный проспект, 218/2","cuisine":"coffee_shop"},{"id":"osm-node-14079304049","title":"Штолле","locality":"nsk","kind":"cafe","coords":[55.041277,82.91654],"address":"Красный проспект, 63","cuisine":"pie","takeaway":"yes"},{"id":"osm-node-1869499934","title":"Шульц","locality":"nsk","kind":"pub","coords":[55.031998,82.916177],"address":"Советская улица, 20"},{"id":"osm-node-6474541491","title":"Шурубор","locality":"nsk","kind":"cafe","coords":[55.0296,82.917271],"address":"улица Ленина, 3"},{"id":"osm-node-6474541790","title":"Шурубор","locality":"nsk","kind":"cafe","coords":[55.049211,82.914833]},{"id":"osm-node-8839201317","title":"Эдем","locality":"nsk","kind":"cafe","coords":[55.032428,82.972615]},{"id":"osm-node-13312852352","title":"Эми bistro&bakery","locality":"nsk","kind":"cafe","coords":[55.047705,82.92768],"address":"улица Семьи Шамшиных, 93"},{"id":"osm-node-9387406117","title":"Южане горожане","locality":"nsk","kind":"restaurant","coords":[55.01904,82.940001],"cuisine":"international"},{"id":"osm-node-1237468959","title":"Якитория","locality":"nsk","kind":"restaurant","coords":[55.026826,82.925726],"address":"Серебренниковская улица, 34","cuisine":"international;japanese"},{"id":"osm-way-163557921","title":"Янцзы","locality":"nsk","kind":"restaurant","coords":[54.83516,83.096758],"address":"Морской проспект, 54А","cuisine":"chinese"},{"id":"osm-node-6601955186","title":"Японский домик","locality":"nsk","kind":"fast_food","coords":[55.058111,82.909881],"address":"улица Дуси Ковальчук, 260","cuisine":"sushi","takeaway":"yes"},{"id":"osm-way-138292278","title":"Ярославна","locality":"nsk","kind":"cafe","coords":[54.941244,82.892101],"address":"улица Петухова, 12"},{"id":"osm-node-664104708","title":"Ясная поляна","locality":"nsk","kind":"restaurant","coords":[55.031484,82.968594]},{"id":"osm-node-6432908013","title":"Ячменный Солод","locality":"nsk","kind":"pub","coords":[55.125337,82.902368],"address":"Кубовая улица, 42"},{"id":"osm-node-9819018472","title":"Ёмкость","locality":"nsk","kind":"pub","coords":[55.056883,82.937367]},{"id":"osm-node-11873795122","title":"6-12-24","locality":"ob","kind":"cafe","coords":[55.00773,82.67339],"address":"проезд Мозжерина, 101"},{"id":"osm-node-8680932835","title":"Bud burgers","locality":"ob","kind":"fast_food","coords":[55.009819,82.668235]},{"id":"osm-node-11126813755","title":"BwCoffee","locality":"ob","kind":"cafe","coords":[54.992141,82.686064],"address":"Геодезическая улица, 7/1","cuisine":"coffee_shop"},{"id":"osm-node-9652792336","title":"French Bistro","locality":"ob","kind":"fast_food","coords":[55.009313,82.668893]},{"id":"osm-node-8680932841","title":"Shannon's","locality":"ob","kind":"pub","coords":[55.00959,82.667114]},{"id":"osm-node-13159413601","title":"Smoky Bar","locality":"ob","kind":"bar","coords":[55.009248,82.665967]},{"id":"osm-node-8680932837","title":"Жигулёво","locality":"ob","kind":"pub","coords":[55.009759,82.66754]},{"id":"osm-node-8680932852","title":"Пельмениссимо","locality":"ob","kind":"cafe","coords":[55.009334,82.666412]},{"id":"osm-node-9652792342","title":"Пельмениссимо","locality":"ob","kind":"cafe","coords":[55.009615,82.668443]},{"id":"osm-node-9652792343","title":"Пивоfactory","locality":"ob","kind":"pub","coords":[55.009622,82.668549]},{"id":"osm-node-8680932836","title":"Полетели!","locality":"ob","kind":"cafe","coords":[55.00969,82.668269]},{"id":"osm-node-8680932853","title":"Хамовники","locality":"ob","kind":"pub","coords":[55.009441,82.666384]},{"id":"osm-node-8680932834","title":"Чай & pie","locality":"ob","kind":"cafe","coords":[55.009733,82.667242],"cuisine":"coffee_shop"},{"id":"osm-node-9652792337","title":"Чай & pie","locality":"ob","kind":"fast_food","coords":[55.009381,82.668886],"takeaway":"yes"},{"id":"osm-node-9652792344","title":"Чай & pie","locality":"ob","kind":"fast_food","coords":[55.0094,82.67078],"takeaway":"yes"},{"id":"osm-node-6427144985","title":"Чашка кофе","locality":"ob","kind":"cafe","coords":[55.009517,82.667602],"cuisine":"breakfast;coffee_shop"},{"id":"osm-node-8680932839","title":"Чашка кофе","locality":"ob","kind":"cafe","coords":[55.009653,82.667846],"cuisine":"coffee_shop"},{"id":"osm-node-9652792340","title":"Чашка кофе","locality":"ob","kind":"fast_food","coords":[55.009565,82.668564]},{"id":"osm-node-13253578271","title":"Алекс","locality":"ordynskoye","kind":"bakery","coords":[54.364829,81.896095],"address":"проспект Революции, 34"},{"id":"osm-node-13253578211","title":"Матрешки","locality":"ordynskoye","kind":"cafe","coords":[54.367394,81.902118],"address":"Революции проспект, 22"},{"id":"osm-node-904123432","title":"Ремикс-теплоход ресторан","locality":"osm-place-1054438959","kind":"restaurant","coords":[54.775266,83.08269]},{"id":"osm-node-2368020464","title":"Кафе посредственной трапезы","locality":"osm-place-1070687903","kind":"cafe","coords":[54.235914,81.634759]},{"id":"osm-node-7871568880","title":"Столовая","locality":"osm-place-1070687903","kind":"restaurant","coords":[54.240479,81.653467],"address":"Октябрьская улица, 1"},{"id":"osm-node-4467408789","title":"Брудер","locality":"osm-place-1095809426","kind":"cafe","coords":[55.323667,78.779223],"cuisine":"regional"},{"id":"osm-way-168702255","title":"Столовая","locality":"osm-place-1114307046","kind":"fast_food","coords":[53.958687,79.639925],"address":"Советская улица, 2А"},{"id":"osm-node-1726131512","title":"Мираж","locality":"osm-place-1123520658","kind":"cafe","coords":[55.0409,82.376752]},{"id":"osm-way-1105541745","title":"Мираж","locality":"osm-place-1123520658","kind":"cafe","coords":[55.041587,82.375367]},{"id":"osm-node-8043560285","title":"Шурпапа","locality":"osm-place-1123520661","kind":"cafe","coords":[55.136435,82.598324],"cuisine":"beef_bowl;oriental"},{"id":"osm-way-184190291","title":"Солнышко","locality":"osm-place-1123644057","kind":"cafe","coords":[54.331747,81.558127],"address":"Новосибирск-Карасук трасса 132 км, 1"},{"id":"osm-way-184377933","title":"Столовая","locality":"osm-place-1123644065","kind":"restaurant","coords":[54.321581,81.53238],"address":"Советская улица, 25"},{"id":"osm-node-13972493509","title":"Грань Алтая","locality":"osm-place-1123694956","kind":"cafe","coords":[53.942774,83.438183],"address":"Заправочная, 48","cuisine":"regional"},{"id":"osm-node-4406034043","title":"Грань Алтая","locality":"osm-place-1123694956","kind":"restaurant","coords":[53.942014,83.438557],"address":"Заправочная, 48"},{"id":"osm-node-760160646","title":"Мираж","locality":"osm-place-1123694957","kind":"cafe","coords":[54.21991,83.317997]},{"id":"osm-node-3278816008","title":"Подорожник","locality":"osm-place-13105700821","kind":"fast_food","coords":[55.660549,84.700665],"cuisine":"international"},{"id":"osm-way-56121960","title":"Цезарь","locality":"osm-place-13105700821","kind":"cafe","coords":[55.660563,84.701076]},{"id":"osm-way-384803694","title":"Данилин","locality":"osm-place-280352878","kind":"cafe","coords":[54.343995,80.470802]},{"id":"osm-way-311111424","title":"Евразия","locality":"osm-place-280352878","kind":"cafe","coords":[54.341283,80.463882]},{"id":"osm-way-311290070","title":"Столовая","locality":"osm-place-280352878","kind":"cafe","coords":[54.332694,80.490954]},{"id":"osm-way-311290067","title":"У Антона","locality":"osm-place-280352878","kind":"cafe","coords":[54.330149,80.487539]},{"id":"osm-way-384803693","title":"Фартуна","locality":"osm-place-280352878","kind":"cafe","coords":[54.343845,80.470605]},{"id":"osm-node-6659847964","title":"Дядя Дёнер","locality":"linevo","kind":"fast_food","coords":[54.458457,83.374786]},{"id":"osm-node-13249928369","title":"Избушка","locality":"linevo","kind":"cafe","coords":[54.459818,83.377358]},{"id":"osm-node-4017401890","title":"Ричи","locality":"linevo","kind":"cafe","coords":[54.453925,83.391605]},{"id":"osm-node-12712923022","title":"Трактир","locality":"linevo","kind":"cafe","coords":[54.461893,83.360872]},{"id":"osm-node-4017401891","title":"Улыбка","locality":"linevo","kind":"cafe","coords":[54.457012,83.385417],"address":"бульвар Ветеранов Войны, 3"},{"id":"osm-node-11332753109","title":"Чак нори","locality":"linevo","kind":"fast_food","coords":[54.45767,83.375191],"address":"бульвар Ветеранов Войны, 14А","cuisine":"sushi"},{"id":"osm-node-997754946","title":"Хуторок","locality":"osm-place-281433268","kind":"cafe","coords":[55.227985,80.314563]},{"id":"osm-node-7842852385","title":"столовая «у Татьяны»","locality":"osm-place-281433500","kind":"cafe","coords":[55.121597,80.972651]},{"id":"osm-node-5511477796","title":"кафе \"Алтай\"","locality":"osm-place-282927019","kind":"cafe","coords":[54.053885,81.2742]},{"id":"osm-way-371861481","title":"Островок","locality":"osm-place-282927019","kind":"cafe","coords":[54.054792,81.275968]},{"id":"osm-node-1381659945","title":"У Татьяны","locality":"osm-place-284157569","kind":"cafe","coords":[55.370042,82.763008],"cuisine":"regional"},{"id":"osm-node-2345395697","title":"Калина","locality":"osm-place-289464809","kind":"cafe","coords":[55.086874,82.644088],"address":"Садовая улица, 40"},{"id":"osm-node-1311795398","title":"Куры гриль","locality":"osm-place-289464809","kind":"fast_food","coords":[55.085897,82.6447]},{"id":"osm-way-607439131","title":"Пекарня","locality":"osm-place-289464809","kind":"bakery","coords":[55.086155,82.644441]},{"id":"osm-node-3339367906","title":"Al Pacino","locality":"osm-place-290215681","kind":"cafe","coords":[54.700224,78.660862],"cuisine":"regional"},{"id":"osm-way-186884399","title":"Столовая","locality":"osm-place-290215681","kind":"cafe","coords":[54.700613,78.661788],"cuisine":"regional"},{"id":"osm-way-422035004","title":"Байкал","locality":"osm-place-3018154959","kind":"cafe","coords":[55.203118,76.146012]},{"id":"osm-way-167070916","title":"Престиж","locality":"osm-place-310421062","kind":"cafe","coords":[54.457798,82.144877],"address":"Советская улица, 57"},{"id":"osm-way-171030208","title":"Столовая","locality":"osm-place-310421073","kind":"restaurant","coords":[54.566615,82.245547],"address":"Агрогородок, 20/1а"},{"id":"osm-node-12942103890","title":"Пироги","locality":"osm-place-310421119","kind":"fast_food","coords":[54.807168,82.605735]},{"id":"osm-way-170049243","title":"Диана","locality":"osm-place-313668799","kind":"cafe","coords":[53.984334,78.736712]},{"id":"osm-node-7944912058","title":"Хлеб","locality":"osm-place-313668846","kind":"bakery","coords":[54.13494,78.788342],"address":"Лазорская улица, 27"},{"id":"osm-node-1200571938","title":"фермерская колбаса","locality":"osm-place-325566712","kind":"cafe","coords":[54.427528,82.039633]},{"id":"osm-node-4738017593","title":"Центральное","locality":"osm-place-332066989","kind":"cafe","coords":[55.200713,83.295064]},{"id":"osm-node-1231913498","title":"Лель","locality":"osm-place-378946471","kind":"cafe","coords":[55.109751,75.247086]},{"id":"osm-node-12022844569","title":"Бузовар","locality":"osm-place-378946518","kind":"cafe","coords":[55.268069,76.815465]},{"id":"osm-node-4544276690","title":"Чаны-Сервис","locality":"osm-place-378946518","kind":"cafe","coords":[55.268112,76.815457]},{"id":"osm-node-1628507835","title":"Рассвет","locality":"osm-place-378946524","kind":"cafe","coords":[55.266727,77.196366]},{"id":"osm-node-1445523832","title":"У камина","locality":"osm-place-378946533","kind":"cafe","coords":[55.299282,77.959122]},{"id":"osm-node-4985131022","title":"Ланта","locality":"osm-place-378946543","kind":"cafe","coords":[55.332051,78.451283]},{"id":"osm-node-7792837293","title":"Столовая","locality":"osm-place-384745123","kind":"cafe","coords":[54.524098,81.744155],"address":"Октябрьская улица, 57"},{"id":"osm-way-168888978","title":"Столовая","locality":"osm-place-384745144","kind":"cafe","coords":[54.077223,79.755745]},{"id":"osm-node-8555185017","title":"Журавли","locality":"osm-place-430034271","kind":"cafe","coords":[54.787726,85.0472]},{"id":"osm-way-181053798","title":"Старый добрый Уют","locality":"osm-place-430034271","kind":"cafe","coords":[54.787449,85.046263]},{"id":"osm-way-203011461","title":"Танай","locality":"osm-place-430034271","kind":"cafe","coords":[54.79746,85.017303]},{"id":"osm-node-1854126764","title":"Уют","locality":"osm-place-430034271","kind":"cafe","coords":[54.787776,85.046866]},{"id":"osm-node-11102157305","title":"Подорожник","locality":"osm-place-472661744","kind":"cafe","coords":[55.021602,82.468237]},{"id":"osm-node-6609348427","title":"Самовар","locality":"osm-place-472661744","kind":"cafe","coords":[55.021702,82.468333],"address":"Политотдельская улица, 188Г"},{"id":"osm-node-1445523879","title":"Горизонт","locality":"osm-place-517898588","kind":"cafe","coords":[55.320044,79.599047],"address":"М-51 1232 Километр, 1/3"},{"id":"osm-node-11103896605","title":"Горизонт 2","locality":"osm-place-517898588","kind":"cafe","coords":[55.321227,79.600075]},{"id":"osm-node-12886318888","title":"Булочная","locality":"osm-place-5915361733","kind":"bakery","coords":[54.573815,83.354564]},{"id":"osm-node-5921769986","title":"М-Гриль","locality":"osm-place-608085078","kind":"fast_food","coords":[55.121831,82.925164]},{"id":"osm-node-5648564921","title":"Соляночка","locality":"osm-place-610468592","kind":"cafe","coords":[55.124755,82.916989],"cuisine":"oriental"},{"id":"osm-node-11873795186","title":"Счастье","locality":"osm-place-610468592","kind":"cafe","coords":[55.140425,82.914998],"address":"Италия.ру, 10","cuisine":"coffee_shop"},{"id":"osm-node-4394540886","title":"Мираж","locality":"osm-place-627575059","kind":"bar","coords":[54.868978,83.5063],"address":"Центральная улица, 4"},{"id":"osm-node-802259450","title":"У Шмаковых","locality":"osm-place-662356600","kind":"cafe","coords":[55.240364,80.141389]},{"id":"osm-way-175822595","title":"Закусочная","locality":"osm-place-663979358","kind":"cafe","coords":[54.495774,79.663646],"address":"улица Мичурина, 14В"},{"id":"osm-way-585941664","title":"Пельменная","locality":"osm-place-663979358","kind":"fast_food","coords":[54.495587,79.658172],"address":"улица Ленина, 105","takeaway":"yes"},{"id":"osm-node-5850163985","title":"Максим","locality":"osm-place-667953317","kind":"cafe","coords":[55.296467,83.581919]},{"id":"osm-way-281990323","title":"Мошково","locality":"osm-place-667953317","kind":"cafe","coords":[55.293365,83.579935],"address":"Дорожная улица, 1"},{"id":"osm-node-1759304819","title":"Транзит","locality":"osm-place-667953317","kind":"cafe","coords":[55.30543,83.585623]},{"id":"osm-node-6631960645","title":"Домашний повар","locality":"osm-place-677283717","kind":"fast_food","coords":[55.15697,83.11857],"cuisine":"kebab"},{"id":"osm-node-9204556782","title":"Семья","locality":"osm-place-677283717","kind":"cafe","coords":[55.157489,83.117732],"address":"Линейная улица, 66Б"},{"id":"osm-way-188460974","title":"У часовни","locality":"osm-place-6906201902","kind":"cafe","coords":[55.16691,75.895812]},{"id":"osm-way-229335671","title":"Встреча","locality":"osm-place-691178974","kind":"cafe","coords":[54.921366,82.954942]},{"id":"osm-node-9190665477","title":"Любимая","locality":"osm-place-691178974","kind":"bakery","coords":[54.92935,82.91695],"address":"микрорайон Берёзки, 7/3"},{"id":"osm-node-10976284888","title":"Хлебный год","locality":"osm-place-691178974","kind":"restaurant","coords":[54.918572,82.958563],"address":"Советское шоссе, 7"},{"id":"osm-node-3625063803","title":"Подорожник","locality":"osm-place-691178979","kind":"fast_food","coords":[55.05134,83.131136],"address":"Промышленная улица, 2А к1","cuisine":"burger","takeaway":"yes"},{"id":"osm-node-445226884","title":"село Раздольное - поворот к ТЭЦ5","locality":"osm-place-691178979","kind":"pub","coords":[55.05097,83.128583]},{"id":"osm-way-1157193878","title":"Фуд-корт","locality":"osm-place-691178983","kind":"food_court","coords":[55.200746,83.087301]},{"id":"osm-node-9920940780","title":"Шампур","locality":"osm-place-720423420","kind":"cafe","coords":[54.843262,83.139238],"cuisine":"kebab"},{"id":"osm-node-1381684877","title":"Ковчег","locality":"osm-place-747870437","kind":"cafe","coords":[54.274363,83.559585]},{"id":"osm-node-7706618585","title":"ЭкоНива","locality":"osm-place-747999169","kind":"cafe","coords":[54.314266,84.239058],"address":"Березовая улица, 15А/3"},{"id":"osm-node-13961404857","title":"Крепость","locality":"osm-place-748002678","kind":"cafe","coords":[54.355109,84.112143]},{"id":"osm-node-4750039221","title":"Карина","locality":"osm-place-748035413","kind":"cafe","coords":[54.081879,83.386499]},{"id":"osm-node-5606341244","title":"Столовая","locality":"osm-place-748035449","kind":"fast_food","coords":[54.014582,83.512267],"address":"Молодёжная улица, 1"},{"id":"osm-way-171845037","title":"Казачий","locality":"osm-place-748072694","kind":"cafe","coords":[54.569633,83.314691]},{"id":"osm-way-1551738552","title":"Оазис","locality":"osm-place-748845608","kind":"cafe","coords":[54.227562,81.707826]},{"id":"osm-node-2402411553","title":"Столовая","locality":"osm-place-748857811","kind":"restaurant","coords":[54.645955,82.748038],"cuisine":"regional"},{"id":"osm-way-91719331","title":"Столовая","locality":"osm-place-748857811","kind":"cafe","coords":[54.627347,82.741386]},{"id":"osm-node-13358695601","title":"Лаки Пицца","locality":"osm-place-748931629","kind":"restaurant","coords":[55.239876,83.04034],"address":"Южная, 1","cuisine":"italian_pizza"},{"id":"osm-node-8163530619","title":"Восточная кухня","locality":"osm-place-751147345","kind":"cafe","coords":[54.656736,83.230354],"address":"51-й километр, 1"},{"id":"osm-node-1453427309","title":"Олеся","locality":"osm-place-751170223","kind":"cafe","coords":[54.656086,83.275343]},{"id":"osm-node-832371147","title":"Кафе-бар","locality":"osm-place-763222704","kind":"cafe","coords":[55.218984,82.909397]},{"id":"osm-node-832371060","title":"Столовая","locality":"osm-place-763222704","kind":"cafe","coords":[55.218966,82.909349]},{"id":"osm-way-708045539","title":"Столовая","locality":"osm-place-817068887","kind":"cafe","coords":[53.771523,79.289943]},{"id":"osm-way-206290930","title":"Вояж","locality":"osm-place-824053642","kind":"cafe","coords":[55.528127,83.847371]},{"id":"osm-node-6516401285","title":"АЗС-ГПН-кафетерий","locality":"osm-place-877596210","kind":"fast_food","coords":[55.477675,83.791508],"address":"Школьная улица, 4","cuisine":"hot_dog;sandwich;coffee_shop"},{"id":"osm-way-206290902","title":"Берёзка","locality":"osm-place-877596254","kind":"cafe","coords":[55.577306,83.963968]},{"id":"osm-way-237948442","title":"Берёзка 1","locality":"osm-place-890014199","kind":"cafe","coords":[55.609652,84.236513]},{"id":"osm-way-237948472","title":"Илья","locality":"osm-place-890014199","kind":"cafe","coords":[55.60905,84.232198]},{"id":"osm-way-240273263","title":"Наташа","locality":"osm-place-890014807","kind":"cafe","coords":[55.613951,84.208162]},{"id":"osm-way-240273264","title":"Престиж","locality":"osm-place-890014807","kind":"cafe","coords":[55.616616,84.197991]},{"id":"osm-way-167386618","title":"Дальнобойщик","locality":"osm-place-890083736","kind":"cafe","coords":[55.691278,83.189883]},{"id":"osm-way-430703599","title":"Байкал54","locality":"osm-place-890133231","kind":"cafe","coords":[55.113341,82.563937]},{"id":"osm-node-4238830781","title":"Столовая, гостиница","locality":"osm-place-890133514","kind":"cafe","coords":[55.095529,81.565407]},{"id":"osm-node-954388917","title":"ЛАДА","locality":"osm-place-895932109","kind":"cafe","coords":[55.138219,81.042221]},{"id":"osm-way-338155283","title":"Большеникольское АО","locality":"osm-place-895932314","kind":"bakery","coords":[54.605339,81.469131],"address":"Академическая улица, 25"},{"id":"osm-node-6400576339","title":"Столовая","locality":"osm-place-895932314","kind":"fast_food","coords":[54.604958,81.469345],"address":"Академическая улица, 27"},{"id":"osm-node-6410955582","title":"Чулымская столовая","locality":"osm-place-895932694","kind":"fast_food","coords":[54.585911,80.954521],"address":"Центральная улица, 1"},{"id":"osm-way-684303721","title":"Чулымская столовая","locality":"osm-place-895932694","kind":"fast_food","coords":[54.585837,80.954967],"address":"Центральная улица, 1"},{"id":"osm-way-113003415","title":"Просто хорошо","locality":"osm-place-911959278","kind":"cafe","coords":[56.352789,78.366078],"address":"улица Радищева, 10"},{"id":"osm-way-563056514","title":"столовая","locality":"osm-place-945917343","kind":"cafe","coords":[54.600277,82.218042]},{"id":"osm-node-384745124","title":"Лукоморье","locality":"osm-place-945973764","kind":"cafe","coords":[54.325055,81.722454]},{"id":"osm-node-8049468519","title":"Ёрш магазин разливных напитков","locality":"osm-place-945973774","kind":"pub","coords":[54.368177,81.864536],"address":"улица 40 лет Победы, 1"},{"id":"osm-way-195585295","title":"Столовая СПК \"МИрный труд\"","locality":"osm-place-959195005","kind":"cafe","coords":[56.146853,76.781983],"address":"Площадь, 8"},{"id":"osm-node-1553510299","title":"VIP","locality":"tatarsk","kind":"cafe","coords":[55.217743,75.963619],"address":"улица Ленина, 104"},{"id":"osm-way-148682995","title":"Восторг","locality":"tatarsk","kind":"cafe","coords":[55.21913,75.97991],"address":"улица Закриевского, 70"},{"id":"osm-node-9253183317","title":"Закусочная","locality":"tatarsk","kind":"fast_food","coords":[55.216447,75.960481]},{"id":"osm-node-9255356027","title":"Кафе-мороженое","locality":"tatarsk","kind":"cafe","coords":[55.218698,75.967095],"address":"улица Володарского, 2"},{"id":"osm-way-1005106720","title":"Отдых","locality":"tatarsk","kind":"cafe","coords":[55.2161,75.9559]},{"id":"osm-node-5355932022","title":"ПивГород","locality":"tatarsk","kind":"bar","coords":[55.217285,75.957471],"address":"улица Некрасова, 36"},{"id":"osm-node-1553513158","title":"Эдельвейс","locality":"tatarsk","kind":"cafe","coords":[55.220257,75.977585],"address":"улица Ленина, 78"},{"id":"osm-node-1874203990","title":"Эдельвейс","locality":"tatarsk","kind":"restaurant","coords":[55.220148,75.977264],"address":"улица Ленина, 80"},{"id":"osm-way-219755290","title":"Pub Привал","locality":"toguchin","kind":"cafe","coords":[55.232838,84.389477],"address":"улица Ломоносова, 1Д"},{"id":"osm-way-219735331","title":"Минутка","locality":"toguchin","kind":"cafe","coords":[55.241622,84.413399]},{"id":"osm-way-225532835","title":"Терраса","locality":"toguchin","kind":"cafe","coords":[55.237416,84.409698]}]};
const osmFoodTypes = {
  restaurant: ["dining", "restaurant", "Ресторан"],
  cafe: ["dining", "cafe", "Кафе"],
  fast_food: ["dining", "snackBar", "Закусочная"],
  food_court: ["dining", "foodCourt", "Фуд-корт"],
  bar: ["bars", "", "Бар"],
  pub: ["bars", "", "Паб"],
  biergarten: ["bars", "", "Пивной бар"],
  bakery: ["dining", "bakery", "Пекарня"],
};

const osmFoodCuisines = {
  asian: "asian", chinese: "chinese", japanese: "japanese", korean: "korean", vietnamese: "vietnamese",
  thai: "thai", indian: "indian", european: "european", russian: "russian",
  italian: "italian", pizza: "italian", italian_pizza: "italian", georgian: "georgian", caucasian: "caucasian", armenian: "armenian",
  azerbaijani: "azerbaijani", uzbek: "uzbek", central_asian: "centralAsian",
  mexican: "mexican", american: "american", german: "german", mediterranean: "mediterranean",
  turkish: "turkish", french: "french", ukrainian: "ukrainian", hawaiian: "hawaiian", greek: "greek",
};

function osmFoodIdentity(value = "") {
  return value.toLocaleLowerCase("ru").replaceAll("ё", "е").replace(/[^\p{L}\p{N}]+/gu, "");
}

function osmFoodAddress(value = "") {
  return osmFoodIdentity(value.split(",").slice(0, 2).join(" ")
    .replace(/(?:^|\s)(?:ул\.?|улица|проспект|пр-т|пр-кт)(?=\s|$)/giu, " ")
    .replace(/корпус|корп\./giu, "к"));
}

function osmFoodName(title) {
  const name = osmFoodIdentity(title.split(" · ")[0]);
  return name === "skuratov" ? "skuratovcoffee" : name;
}

function osmFoodOverlaps(left, right) {
  const name = osmFoodName(left.title);
  if (!name || name !== osmFoodName(right.title)) return false;
  const [lat, lng] = left.coords || [];
  const [otherLat, otherLng] = right.coords || [];
  const nearby = Math.hypot((lat - otherLat) * 111000, (lng - otherLng) * 64000) < 70;
  const address = osmFoodAddress(left.address);
  return nearby || Boolean(address && left.locality === right.locality && address === osmFoodAddress(right.address));
}

function osmFoodVenue(raw) {
  const { id, title, locality, kind, coords, address } = raw;
  const cuisines = (raw.cuisine || "").toLowerCase().split(/[;,]/).map((tag) => tag.trim());
  let [category, foodFormat, venueType] = osmFoodTypes[kind];
  const coffeeName = /кофейн|\bcoffee\b|\bskuratov\b|^академия кофе$|^чашка кофе$/iu.test(title);
  const drinksOnly = cuisines.includes("coffee_shop") && !cuisines.some((tag) =>
    ["burger", "kebab", "shawarma", "pizza", "grill", "diner", "russian"].includes(tag));
  if ((kind === "cafe" || kind === "fast_food") && (coffeeName || drinksOnly)) {
    [category, foodFormat, venueType] = ["coffee", "coffee", "Кофейня"];
  } else if (["cafe", "fast_food", "restaurant"].includes(kind)) {
    if (/шаурм|шаверм|донер|дёнер|\bd[oö]ner\b|\bshawarma\b/iu.test(title) ||
        cuisines.some((tag) => ["doner", "shawarma"].includes(tag)) || (kind === "fast_food" && cuisines.includes("kebab"))) {
      [foodFormat, venueType] = ["shawarma", "Шаурма и донер"];
    } else if (cuisines.some((tag) => ["pizza", "italian_pizza"].includes(tag)) || /пицц|\bpizza\b/iu.test(title)) {
      [foodFormat, venueType] = ["pizzeria", "Пиццерия"];
    } else if (/столовая|столовк/iu.test(title)) {
      [foodFormat, venueType] = ["canteen", "Столовая"];
    } else if (cuisines.includes("burger") || /бургер|\bburger\b/iu.test(title)) {
      [foodFormat, venueType] = ["burger", "Бургерная"];
    } else if (cuisines.includes("sushi") || /суши|\bsushi\b/iu.test(title)) {
      [foodFormat, venueType] = ["sushi", "Суши и роллы"];
    }
  }
  const osmPath = id.slice(4).replace("-", "/");
  const services = ["dineIn", "takeaway", "delivery"].filter((key) => /^(yes|only)$/i.test(raw[key]));
  return {
    id, title, locality, address, coords, category, foodFormat, venueType,
    url: "https://www.openstreetmap.org/" + osmPath,
    osmFood: true,
    cuisines: [...new Set(cuisines.map((tag) => osmFoodCuisines[tag]).filter(Boolean))],
    foodServices: services,
    barFormats: kind === "pub" ? ["pub"] : [],
  };
}

function osmFoodDirectory(curated) {
  const byName = new Map();
  function candidates(item) {
    const key = osmFoodName(item.title);
    if (!byName.has(key)) byName.set(key, []);
    return byName.get(key);
  }
  for (const item of curated.filter(isFoodVenue)) candidates(item).push({ ...item, locality: venueLocality(item) });
  const curatedClosures = curated.filter((item) => item.closureSource);
  const items = [];
  for (const raw of OSM_FOOD_DATA.venues.toSorted((a, b) => Number(Boolean(b.address)) - Number(Boolean(a.address)))) {
    const item = osmFoodVenue(raw);
    const matches = candidates(item);
    if (matches.some((existing) => osmFoodOverlaps(existing, item)) ||
        curatedClosures.some((existing) => osmFoodOverlaps(existing, item))) continue;
    matches.push(item);
    items.push(item);
  }
  return items.sort((a, b) => a.title.localeCompare(b.title, "ru"));
}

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
  river: "У воды", views: "Панорамный вид", grill: "Гриль", asian: "Паназиатская кухня", spa: "Спа-процедуры", halal: "Халяль",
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
  ...FOOD_EXPANSION_LOCALITIES,
  "osm-place-310421062": "Красный Яр (Ордынский район)",
  "osm-place-763222704": "Красный Яр (Новосибирский район)",
};
for (const [key, label] of Object.entries(OSM_FOOD_DATA.localities)) cityLocalities[key] ??= label;

function sortedCityLocalities(available) {
  return Object.entries(cityLocalities).filter(([key]) => available.has(key)).sort(([first, a], [second, b]) => {
    const rank = (key) => key === "nsk" ? 0 : key === "academy" ? 1 : 2;
    return rank(first) - rank(second) || a.localeCompare(b, "ru");
  });
}

function venueLocality(item) {
  return item.locality || "nsk";
}

function venueInLocality(item, area) {
  const placeArea = venueLocality(item);
  return !area || placeArea === area || (area === "nsk" && placeArea === "academy") ||
    (area === "academy" && cityRegion(item) === "academy");
}

function foodDirectoryLocality(item) {
  const locality = venueLocality(item);
  if (locality !== "nsk") return locality;
  const [lat, lng] = item.coords || [];
  if (item.region === "academy" || /академгородок/iu.test(item.address || "") ||
      (lat >= 54.81 && lat <= 54.91 && lng >= 83.06 && lng <= 83.15)) return "academy";
  return locality;
}

function venueInMapLocality(item, area, kind, region) {
  const diningView = kind === "food" || foodCategories.includes(kind);
  return diningView && !region ? (!area || foodDirectoryLocality(item) === area) : venueInLocality(item, area);
}

function venueMatchesKind(item, kind) {
  return !kind || kind === item.category || kind === item.secondaryCategory ||
    (kind === "food" && isFoodVenue(item)) ||
    (kind === "cinema" && item.tags?.includes("cinema")) ||
    (kind === "bars" && matchesFoodCategory(item, kind));
}

function cityMapLink(item, service = "2gis") {
  if ((!item.address && !item.osmFood && !item.directorySearch) || /вход подскажет/i.test(item.address || "")) return null;
  const locality = venueLocality(item);
  const query = [item.venue || item.title, item.address, item.mapLocality ?? cityLocalities[locality]].filter(Boolean).join(", ");
  if (service === "2gis") {
    return item.twoGisUrl || "https://2gis.ru/novosibirsk/search/" + encodeURIComponent(query);
  }
  if (item.yandexUrl) return item.yandexUrl;
  const url = new URL(locality === "nsk" && !item.mapLocality ? "https://yandex.ru/maps/65/novosibirsk/" : "https://yandex.ru/maps/");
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
  const words = state.query.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").trim().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const locality = venueLocality(item);
    if (!venueInMapLocality(item, state.locality, state.kind, state.region) || !venueMatchesKind(item, state.kind)) return false;
    if (state.region && state.region !== cityRegion(item)) return false;
    if (state.tag && !item.tags?.includes(state.tag)) return false;
    if (state.cuisine && !venueMatchesCuisine(item, state.cuisine)) return false;
    if (state.barFormat && !venueMatchesBarFormat(item, state.barFormat)) return false;
    if (state.foodFormat && !venueMatchesFoodFormat(item, state.foodFormat)) return false;
    if (state.foodService && !venueMatchesFoodService(item, state.foodService)) return false;
    if (state.eveningOffers && !venueEveningOffer(item)) return false;
    if (state.rinkStatus && rinkAvailability(item)?.state !== state.rinkStatus) return false;
    if (state.onlySaved && !state.saved.has("place:" + item.id)) return false;
    if (state.budget && (!Number.isFinite(item.guestCheck ?? item.averageCheck) || (item.guestCheck ?? item.averageCheck) > state.budget)) return false;
    if (!words.length) return true;
    const haystack = [item.title, ...(item.aliases || []), item.venueType, item.address, cityLocalities[locality], item.description, cityKinds[item.category],
      ...venueFoodSearchLabels(item), ...(item.tags || []).map((tag) => cityTags[tag])].join(" ").toLocaleLowerCase("ru-RU").replaceAll("ё", "е");
    return words.every((word) => haystack.includes(word));
  });
}

function downloadMapDirectory() {
  // Use the exact OSM extract bundled with the app, never the user's saved places.
  const file = new Blob([JSON.stringify(OSM_FOOD_DATA)], { type: "application/octet-stream" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "osm-food.json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

function installCityMap(getData, showDetails, toggleSaved) {
  document.querySelector(".map-credit-download")?.addEventListener("click", downloadMapDirectory);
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
  const deals = document.getElementById("city-map-evening-offers");
  const region = document.getElementById("city-map-region");
  const rinkStatus = document.getElementById("city-rink-status");
  const budget = document.getElementById("city-map-budget");
  const summary = document.getElementById("city-filter-summary");
  const secondary = [region, tag, cuisine, barFormat, foodFormat, foodService, budget, rinkStatus];
  const mode = [...root.querySelectorAll("[data-city-view]")];
  const saved = document.getElementById("city-map-saved");
  const total = document.getElementById("city-map-count");
  const fit = document.getElementById("city-map-fit");
  const panel = document.getElementById("city-map-panel");
  const expand = document.getElementById("city-map-expand");
  const academy = document.getElementById("city-map-academy");
  const winterFilters = document.getElementById("city-map-winter-filters");
  const winterButtons = [...winterFilters.querySelectorAll("button[data-winter-tag]")];
  const empty = node("div", "city-map-empty");
  const emptyMessage = node("p", "notice");
  const reset = node("button", "button neutral", "Сбросить фильтры");
  reset.type = "button";
  empty.append(emptyMessage, reset);
  const fallback = node("p", "notice");
  fallback.id = "city-map-fallback";
  fallback.setAttribute("role", "status");
  empty.hidden = fallback.hidden = true;
  panel.before(empty, fallback);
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
  deals.checked = params.get("deals") === "evening";
  const requestedBudget = params.get("budget");
  if ([...budget.options].some((option) => option.value === requestedBudget)) budget.value = requestedBudget;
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
  const listDefault = params.get("placesSaved") === "1" || ["winter", "coworking", "cinema"].includes(asked) || params.has("city");
  let view = params.get("view") === "map" ? "map" : params.get("view") === "list" || listDefault ? "list" : "map";
  let listLimit = 24;
  let profileScope;
  let profileItems = [];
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
  options(locality, Object.fromEntries(sortedCityLocalities(localitiesWithPlaces)));
  options(rinkStatus, rinkStatusLabels);
  const requestedCity = params.get("city");
  locality.value = localitiesWithPlaces.has(requestedCity) ? requestedCity : (requestedCity === "all" || params.get("placesSaved") === "1" ? "" : "nsk");
  if (Object.hasOwn(cityKinds, asked)) kind.value = asked;
  else if (params.has("barFormat")) kind.value = "bars";
  const requestedRegion = params.get("region");
  if (locality.value === "nsk" && Object.hasOwn(cityRegions, requestedRegion)) region.value = requestedRegion;
  if (Object.hasOwn(cityTags, params.get("tag"))) tag.value = params.get("tag");
  if (kind.value === "winter" && Object.hasOwn(rinkStatusLabels, params.get("rinkStatus"))) rinkStatus.value = params.get("rinkStatus");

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
    map = L.map(canvas, { scrollWheelZoom: false, touchZoom: true, minZoom: 4, maxZoom: 19, zoomSnap: 0.5 })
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
    else if (coords.length) map.fitBounds(coords, { paddingTopLeft: [34, 96], paddingBottomRight: [34, 42], maxZoom: 15, animate: false });
  }

  function drawMarkers() {
    if (!map || panel.hidden) return;
    const zoom = map.getZoom();
    const key = zoom + ":" + visible.map((item) => item.id).join("|");
    if (mapKey === key) return;
    mapKey = key;
    markers.clearLayers();
    // Check neighbouring buckets too so two close markers never straddle a cell boundary.
    const spacing = zoom < 14 ? 50 : 38;
    const buckets = new Map();
    const groups = [];
    for (const item of visible) {
      if (!item.coords) continue;
      const point = map.project(item.coords, zoom);
      const x = Math.floor(point.x / spacing), y = Math.floor(point.y / spacing);
      let nearest, distance = spacing * spacing;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const bucket = buckets.get((x + dx) + ":" + (y + dy));
          if (!bucket) continue;
          for (const group of bucket) {
            const d = (point.x - group.point.x) ** 2 + (point.y - group.point.y) ** 2;
            if (d < distance) { nearest = group; distance = d; }
          }
        }
      }
      if (!nearest) {
        nearest = { point, entries: [] };
        groups.push(nearest);
        const key = x + ":" + y;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(nearest);
      }
      nearest.entries.push(item);
    }
    for (const { entries: group } of groups) {
      const [first] = group;
      if (group.length > 1) {
        const center = first.coords;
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
    const data = getData();
    const scope = [locality.value, kind.value, region.value].join(":");
    if (profileScope !== scope) {
      const first = profileScope === undefined;
      profileScope = scope;
      const items = data.items.filter((item) => venueInMapLocality(item, locality.value, kind.value, region.value) && venueMatchesKind(item, kind.value) &&
        (!region.value || cityRegion(item) === region.value));
      profileItems = items;
      setVenueProfileOptions(tag, items, cityTags, (item, key) => item.tags?.includes(key), "Любые");
      for (const button of winterButtons) {
        button.disabled = Boolean(button.dataset.winterTag) && !items.some((item) => item.tags?.includes(button.dataset.winterTag));
      }
      setVenueProfileOptions(cuisine, items, FOOD_CUISINES, venueMatchesCuisine, "Любая кухня", first ? params.get("cuisine") : cuisine.value);
      setVenueProfileOptions(barFormat, kind.value === "bars" ? items : [], BAR_FORMATS, venueMatchesBarFormat, "Любой формат", first ? params.get("barFormat") : barFormat.value);
      setVenueProfileOptions(foodFormat, items, FOOD_FORMATS, venueMatchesFoodFormat, "Любой формат", first ? params.get("format") : foodFormat.value);
      setVenueProfileOptions(foodService, items, FOOD_SERVICES, venueMatchesFoodService, "Любой способ", first ? params.get("service") : foodService.value);
      deals.closest("label").hidden = !items.some(venueEveningOffer);
      if (deals.closest("label").hidden) deals.checked = false;
    }
    for (const button of winterButtons) button.setAttribute("aria-pressed", String(button.dataset.winterTag === tag.value));
    // Keep an explicit dining budget even when this area has no published checks.
    const dining = kind.value === "food" || foodCategories.includes(kind.value);
    const canBudget = profileItems.some((item) => Number.isFinite(item.guestCheck ?? item.averageCheck));
    budget.closest("label").hidden = !canBudget && !(dining && budget.value);
    if (budget.closest("label").hidden && budget.value) {
      budget.value = "";
      refreshChoiceSelect(budget);
    }
    if (summary) {
      const applied = secondary.filter((control) => control.value).length + Number(deals.checked);
      summary.textContent = applied ? "Выбрано " + applied : "";
      const details = summary.closest("details");
      if (details) details.hidden = [...secondary, deals].every((control) => control.closest("label").hidden);
    }
    visible = cityVisible(data.items, { locality: locality.value, kind: kind.value, query: query.value, tag: tag.value, region: region.value,
      cuisine: cuisine.value, barFormat: barFormat.value, foodFormat: foodFormat.value, foodService: foodService.value,
      rinkStatus: rinkStatus.value, eveningOffers: deals.checked,
      budget: Number(budget.value), onlySaved: saved.getAttribute("aria-pressed") === "true", saved: data.saved });
    const count = visible.length;
    const word = new Intl.PluralRules("ru-RU").select(count);
    total.textContent = count + " " + ({ one: "место", few: "места", many: "мест", other: "мест" }[word]);
    const oldActive = visible.find((item) => item.id === active);
    if (oldActive) showSelection(oldActive);
    else { selected.hidden = true; selected.replaceChildren(); }
    list.replaceChildren(...visible.slice(0, listLimit).map((item) => spot(item)));
    empty.hidden = count > 0;
    if (!count) {
      emptyMessage.textContent = saved.getAttribute("aria-pressed") === "true" && !data.saved.size
        ? "Здесь появятся места, которые ты сохранишь."
        : "Ничего не нашлось. Попробуй другое название или сбрось фильтры.";
      reset.textContent = "Показать все места";
    }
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
    showResults();
    syncFilters();
  }

  function updateListCredit() {
    // Leaflet already displays its own credit on the map.
    document.getElementById("city-osm-credit").hidden = list.hidden || !visible.some((item) => item.osmFood);
  }

  function showResults() {
    const unavailable = !window.L?.map;
    const mapped = visible.filter((item) => item.coords).length;
    const noPoints = visible.length > 0 && !mapped;
    const showList = view === "list" || unavailable || noPoints;
    fallback.hidden = !visible.length || view === "list" || (!unavailable && !noPoints);
    fallback.textContent = fallback.hidden ? "" : unavailable
      ? "Карта не загрузилась. Показываем места списком."
      : "Для этих мест пока нет точек на карте. Показываем их списком.";
    if (!showList && mapped < visible.length) {
      fallback.hidden = false;
      fallback.textContent = "На карте " + mapped + " из " + visible.length + ". Остальные места есть в списке.";
    }
    if ((showList || !visible.length) && panel.classList.contains("city-map-expanded")) setExpanded(false);
    panel.hidden = showList || !visible.length;
    list.hidden = !showList || !visible.length;
    updateListCredit();
    for (const button of mode) {
      button.setAttribute("aria-pressed", String(button.dataset.cityView === (showList ? "list" : "map")));
      button.disabled = button.dataset.cityView === "map" && (unavailable || noPoints);
    }
    if (!panel.hidden) {
      const firstView = !map;
      initializeMap();
      map?.invalidateSize();
      drawMarkers();
      if (firstView && (region.value || kind.value || query.value || locality.value && locality.value !== "nsk")) fitMarkers();
    }
  }

  function syncFilters() {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({
      city: locality.value || "all", places: kind.value, region: region.value, tag: tag.value, cuisine: cuisine.value,
      barFormat: barFormat.value, format: foodFormat.value, service: foodService.value, deals: deals.checked ? "evening" : "",
      budget: budget.value, rinkStatus: rinkStatus.value, q: query.value.trim(), view,
      placesSaved: saved.getAttribute("aria-pressed") === "true" ? "1" : ""
    })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }

  reset.addEventListener("click", () => {
    query.value = "";
    deals.checked = false;
    saved.setAttribute("aria-pressed", "false");
    for (const select of [kind, ...secondary]) {
      select.value = "";
      refreshChoiceSelect(select);
    }
    listLimit = 24;
    update();
    if (!panel.hidden) fitMarkers();
    total.tabIndex = -1;
    total.focus({ preventScroll: true });
  });
  for (const control of [locality, kind, ...secondary, deals, query]) control.addEventListener(control === query ? "input" : "change", () => {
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
    if (!panel.hidden) fitMarkers();
  });
  for (const button of winterButtons) button.addEventListener("click", () => {
    tag.value = button.dataset.winterTag;
    refreshChoiceSelect(tag);
    tag.dispatchEvent(new Event("change"));
  });
  saved.addEventListener("click", () => {
    saved.setAttribute("aria-pressed", String(saved.getAttribute("aria-pressed") !== "true"));
    listLimit = 24;
    update();
    if (!panel.hidden) fitMarkers();
  });
  for (const button of mode) button.addEventListener("click", () => {
    view = button.dataset.cityView;
    showResults();
    syncFilters();
    if (!panel.hidden) fitMarkers();
  });
  fit.addEventListener("click", fitMarkers);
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

function directEventPlanHref(item, now, baseUrl) {
  const starts = item.start;
  if (!Number.isFinite(starts?.getTime()) || starts <= now ||
      item.availability === "sold_out" || /отмен[её]н|перенес[её]н/i.test(item.title || "") ||
      (item.end && planDateKey(starts) !== planDateKey(item.end)) || !afterEventOrigin(item)) return null;
  const url = new URL(baseUrl);
  url.searchParams.set("planDay", planDateKey(starts));
  url.searchParams.set("planKind", "all");
  url.searchParams.set("pick", "event:" + item.id + ":" + starts.getTime());
  url.hash = "plan";
  return url.href;
}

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
    return close === null ? [] : [{ place, distance, walkingMinutes, arrival, close, hoursSource: hours[0] }];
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
    const origin = afterEventOrigin(event);
    if (!origin && !choice) {
      const place = eventFood(event, data.food, kind);
      if (place) stops.push({ label: "Ещё по пути", place, official: "Сайт места ↗" });
      return { key, stops };
    }
    const { time: end, estimated } = afterEventTime(event, time);
    const departure = new Date(end.getTime() + (choice?.delay ?? 0) * 60_000);
    const options = afterEventOptions(origin, data.food, departure, { family: kind === "family", limit: Infinity });
    const selected = options.find(({ place }) => place.id === choice?.placeId) || options[0];
    if (selected) {
      stops.push({ label: "После события", place: selected.place, walking: selected, arrival: new Date(selected.arrival), arrivalEstimated: estimated, directions: afterWalkingLink(origin, selected.place) });
    }
    return { key, stops, afterPlace: selected?.place.id, afterDelay: choice?.delay ?? 0, afterOptions: options, noAfterCafe: Boolean(origin && !selected) };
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
      const { close, hoursSource, walkingMinutes } = item.walking;
      const check = place.guestCheck ?? place.averageCheck;
      const notes = [afterWalkingLabel(item.walking), close ? "по графику до " + close : "по графику круглосуточно"];
      if (Number.isFinite(item.arrival?.getTime())) {
        const basis = Number.isFinite(walkingMinutes) ? (item.arrivalEstimated ? " · конец события оценён" : "") : " · расчёт по прямой";
        notes.push("приход ≈ " + afterClock.format(item.arrival) + basis);
      }
      if (Number.isFinite(check)) notes.push("чек ≈ " + eveningMoney(check));
      if (hoursSource) actions.append(external("Проверить часы ↗", hoursSource));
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
      if (selectedPlan.noAfterCafe) output.append(node("p", "plan-notice", "Пока нет подтверждённых вариантов рядом, которые открыты к приходу. Само событие остаётся в плане."));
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
  const { place, distance, walkingMinutes, close, hoursSource } = recommendation;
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
    distance, walkingMinutes, close, hoursSource, check, route: afterWalkingLink(origin, place)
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
    <label class="search choice-search" hidden><span aria-hidden="true">⌕</span>
      <input type="search" aria-label="Поиск по списку" placeholder="Поиск по списку" autocomplete="off">
    </label>
    <div class="choice-options" role="group" aria-labelledby="choice-picker-title"></div>`;
  document.body.append(dialog);

  const title = dialog.querySelector("h2");
  const list = dialog.querySelector(".choice-options");
  const search = dialog.querySelector(".choice-search");
  const input = search.querySelector("input");
  let opener;
  function normalize(value) {
    return value.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
  }
  input.addEventListener("input", () => {
    const query = normalize(input.value);
    for (const row of list.children) {
      row.hidden = !normalize(row.textContent).includes(query);
    }
    list.scrollTop = 0;
  });
  input.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    list.querySelector("button:not(:disabled):not([hidden])")?.focus();
  });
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
    const buttons = [...list.querySelectorAll("button:not(:disabled):not([hidden])")];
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
    input.value = "";
    search.hidden = select.options.length < 24;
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
    const arrival = Number.isFinite(pair.departure) && Number.isFinite(pair.walkingMinutes)
      ? " · к " + afterClock.format(pair.departure + pair.walkingMinutes * 60_000) : "";
    second.append(node("p", "evening-distance", afterWalkingLabel(pair) + arrival));
    if (pair.hoursSource && /^https:\/\//.test(pair.hoursSource)) {
      second.append(anchor("Уточнить часы работы ↗", pair.hoursSource, "listing-link", true));
    }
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

const cinemaTimeZone = "Asia/Novosibirsk";
const cinemaDate = new Intl.DateTimeFormat("en-CA", { timeZone: cinemaTimeZone });
const cinemaDayLabel = new Intl.DateTimeFormat("ru-RU", {
  timeZone: cinemaTimeZone, weekday: "short", day: "numeric", month: "long",
});
const cinemaClock = new Intl.DateTimeFormat("ru-RU", {
  timeZone: cinemaTimeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
const cinemaPrice = new Intl.NumberFormat("ru-RU");
let cinemaRequest, cinemaRequestedAt = 0;

function cinemaDay(date) {
  const parts = Object.fromEntries(cinemaDate.formatToParts(date).map(({ type, value }) => [type, value]));
  return parts.year + "-" + parts.month + "-" + parts.day;
}

function cinemaWindow(now, range) {
  const midnight = Date.parse(cinemaDay(now) + "T00:00:00+07:00");
  const day = 86_400_000;
  if (range === "tonight") return [midnight + 17 * 3_600_000, midnight + day];
  if (range === "weekend") {
    const weekday = new Date(midnight + 7 * 3_600_000).getUTCDay();
    const saturday = midnight + (weekday === 0 ? -1 : 6 - weekday) * day;
    return [Math.max(midnight, saturday), saturday + 2 * day];
  }
  const from = midnight + (range === "tomorrow" ? day : 0);
  return [from, from + day * (range === "week" ? 7 : 1)];
}

function cinemaNode(name, className, value) {
  const element = document.createElement(name);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function cinemaExternalLink(text, href) {
  const link = cinemaNode("a", "listing-link", text);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function cinemaBooking(href) {
  try {
    const url = new URL(href);
    if (url.protocol !== "https:" || url.port || url.username || url.password) return false;
    return (url.hostname === "afisha.yandex.ru" && url.searchParams.has("sessionKey")) ||
      (url.hostname === "kinoteatr.ru" && url.searchParams.has("openWidget"));
  } catch {
    return false;
  }
}

function loadCinemaSchedule() {
  const snapshot = staticEventFeed();
  if (!snapshot) return Promise.resolve(null);
  if (cinemaRequest && Date.now() - cinemaRequestedAt < 120_000) return cinemaRequest;
  cinemaRequestedAt = Date.now();
  cinemaRequest = fetch(new URL("cinema.json", new URL(snapshot, document.baseURI)), {
    signal: AbortSignal.timeout?.(8000),
  }).then(async (response) => {
    if (!response.ok) return null;
    const payload = await response.json();
    if (!payload?.venues || typeof payload.venues !== "object" || Array.isArray(payload.venues)) return null;
    const venues = new Map();
    for (const [id, sessions] of Object.entries(payload.venues)) {
      if (!Array.isArray(sessions)) continue;
      const valid = sessions.filter((item) => item && typeof item.title === "string" && item.title.trim() &&
        Number.isFinite(Date.parse(item.startsAt)) && cinemaBooking(item.bookingUrl));
      venues.set(id, valid);
    }
    return venues;
  }).catch(() => null);
  return cinemaRequest;
}

function cinemaSessions(feed, id, range, now, budget = null) {
  const [from, until] = cinemaWindow(now, range);
  return (feed?.get(id) || []).filter((item) => {
    const starts = Date.parse(item.startsAt);
    return starts > now.getTime() && starts >= from && starts < until &&
      (budget === null || (Number.isFinite(item.price) && item.price >= 0 && item.price <= budget));
  }).sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

function cinemaNextShowing(session, now) {
  const starts = new Date(session.startsAt);
  const day = cinemaDay(starts) === cinemaDay(now) ? "Сегодня" : cinemaDayLabel.format(starts);
  const price = Number.isFinite(session.price) ? "от " + cinemaPrice.format(session.price) + " ₽" : "Билеты";
  const link = cinemaExternalLink("", session.bookingUrl);
  link.className = "cinema-next";
  const time = cinemaNode("time", "", day + " · " + cinemaClock.format(starts));
  time.dateTime = session.startsAt;
  link.append(time, cinemaNode("strong", "", session.title), cinemaNode("span", "", price + " ↗"));
  link.setAttribute("aria-label", "Билеты на фильм «" + session.title + "», " + time.textContent +
    (Number.isFinite(session.price) ? ", " + price : ""));
  return link;
}

function cinemaProgram(sessions, now) {
  const program = cinemaNode("div", "cinema-program");
  const days = new Map();
  for (const session of sessions) {
    const date = new Date(session.startsAt);
    const day = cinemaDay(date);
    if (!days.has(day)) days.set(day, new Map());
    const films = days.get(day);
    if (!films.has(session.title)) films.set(session.title, []);
    films.get(session.title).push({ ...session, date });
  }
  for (const [day, films] of days) {
    const group = cinemaNode("div", "cinema-day");
    if (days.size > 1 || day !== cinemaDay(now)) {
      group.append(cinemaNode("strong", "", cinemaDayLabel.format(new Date(day + "T12:00:00+07:00"))));
    }
    for (const [title, showtimes] of films) {
      const row = cinemaNode("div", "cinema-film");
      const times = cinemaNode("div", "cinema-times");
      for (const session of showtimes) {
        const time = cinemaClock.format(session.date);
        if (session.date < now) {
          times.append(cinemaNode("span", "listing-link detail-muted", time + " · прошёл"));
          continue;
        }
        const label = Number.isFinite(session.price) ? time + " · от " + cinemaPrice.format(session.price) + " ₽" : time;
        const booking = cinemaExternalLink(label, session.bookingUrl);
        booking.setAttribute("aria-label", "Билеты на фильм «" + title + "», " + cinemaDayLabel.format(session.date) + ", " + label);
        times.append(booking);
      }
      row.append(cinemaNode("strong", "", title), times);
      group.append(row);
    }
    program.append(group);
  }
  return program;
}

function cinemaVenueToday(item) {
  const section = cinemaNode("section", "detail-section cinema-venue-today");
  const status = cinemaNode("p", "detail-muted", "Загружаем киносеансы…");
  status.setAttribute("role", "status");
  section.append(cinemaNode("h3", "", "Сеансы сегодня"), status);
  loadCinemaSchedule().then((feed) => {
    const now = new Date();
    const sessions = cinemaSessions(feed, item.id, "today", now);
    if (sessions.length) status.replaceWith(cinemaProgram(sessions, now));
    else status.textContent = "Сеансы на сегодня можно проверить в расписании площадки.";
  });
  return section;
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
      close.focus({ preventScroll: true });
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
    const offer = venueEveningOffer(item);
    if (offer) {
      const offerSection = node("section", "detail-section");
      offerSection.append(node("h3", "", offer.label), node("p", "detail-muted", offer.description),
        link(offer.sourceLabel, offer.source, "detail-credit"));
      children.push(offerSection);
    }
    if (item.osmFood) children.push(node("p", "detail-muted", "Данные OpenStreetMap. Перед визитом проверьте часы работы в карточке на карте."));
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
    if (item.tags?.includes("cinema")) children.push(cinemaVenueToday(item));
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
      (item.osmFood ? "OpenStreetMap" : item.starts ? "Страница события" : item.onlineOrder ? "Заказать" : item.directoryOnly ? "Справка о месте" : "Сайт места"), item.link));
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
    close.focus({ preventScroll: true });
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
    if (openedFrom?.isConnected) openedFrom.focus({ preventScroll: true });
    openedFrom = null;
    openedUrl = null;
  });

  return { show, openRequested };
}

const localSelections = [
  {"venueId":"pho-luu","title":"Pho Luu","address":"Гурьевская, 93","area":"Октябрьский рынок","reason":"За Октябрьским рынком, в частном секторе, подают фо бо и вьетнамские котлетки с рисом.","source":"https://t-j.ru/rekomenduiu-kafe-v-etnamskoi-kukhni-pho-luu-v-novosibirske/","district":"Октябрьский"},
  {"venueId":"tram-13","title":"Сибирский камерный театр (13 трамвай)","address":"Дуси Ковальчук, 179/2","area":"Площадь Калинина","reason":"Сюда стоит идти за игрой актёров вблизи. Присмотрись к «Шуткам Чехова» или «Скамейке».","source":"https://sibteatr.ru/","district":"Заельцовский"},
  {"venueId":"teahupoo-coffee","title":"Teahupoo Coffee","address":"Академгородок, ул. Ильича, 10","area":"Академгородок","reason":"Утро в Академе можно начать с вафель с беконовым джемом и коктейля на колд-брю.","source":"https://friendsorchestra.ru/teahupoo_coffee","district":"Советский"},
  {"venueId":"kino-rassvet","title":"Рассвет","address":"Рихарда Зорге, 47/2","area":"Затулинка","reason":"В «Гиганте» больше четырёхсот мест. Если любишь залы поменьше, выбирай сеанс в Relax.","source":"https://rassvetnsk.ru/schedule","district":"Кировский"},
  {"venueId":"nsk-na-zemle","title":"На Земле","address":"Николая Островского, 195/2","area":"Дзержинский район","reason":"У открытой кухни можно смотреть, как готовят обед. А на втором этаже есть игровая для детей.","source":"https://nazemle.space/about","district":"Дзержинский"},
  {"venueId":"kino-kinoatlas","title":"Киноатлас","address":"Гребенщикова, 2, ТЦ «Атлас»","area":"Родники","reason":"Если любишь кино в 3D, загляни в «Атлас» на Родниках. Здесь есть зал с лазерным проектором.","source":"https://www.culture.ru/institutes/63237/kinoteatr-kinoatlas","district":"Калининский"},
  {"venueId":"winter-lokomotiv","title":"Ледовый комплекс «Локомотив»","address":"Первомайская, 154","area":"Первомайка","reason":"Можно выйти на крытый лёд и без своих коньков. Перед поездкой проверь сеансы массового катания.","source":"https://czvs.net/press-tsentr/info/massovoe_kanie_v_lsk_-lokomotiv/","district":"Первомайский"},
  {"venueId":"nsk-klp-food-hall","title":"Фуд-холл 6/1","address":"Площадь Карла Маркса, 6/1, ТРЦ KLP","area":"Площадь Маркса","reason":"Если не можете договориться, где поесть, встречайтесь на третьем этаже KLP. Здесь больше двух десятков кухонь.","source":"https://klp.shopping/about","district":"Ленинский"},
  {"venueId":"jazz-house","title":"Новосибирский Дом джаза","address":"Вокзальная магистраль, 16","district":"Железнодорожный","area":"Вокзальная магистраль","reason":"Загляни в расписание творческих встреч и мастер-классов. Здесь можно и послушать джаз, и поговорить о нём с музыкантами.","source":"https://misty.club/"},
  {"venueId":"dom-da-vinci","title":"Дом да Винчи","address":"Коммунистическая, 34","district":"Центральный","area":"Коммунистическая","reason":"Если устал от суеты центра, полистай альбомы в библиотеке искусств. Заодно загляни на выставку.","source":"https://domdavinci.ngonb.ru/"},
  {"venueId":"planetarium","title":"Большой новосибирский планетарий","address":"Ключ-Камышенское Плато, 1/1","area":"Ключ-Камышенское плато","reason":"Загляни на второй этаж за 15 минут до сеанса. Там начинается экскурсия, а потом покажут фильм на куполе.","source":"https://nebo-nsk.ru/node/2017","district":"Октябрьский"},
  {"venueId":"winter-mamatov","title":"Лыжная база имени Виктора Маматова","address":"Охотская, 86/3","area":"Заельцовский район","reason":"Для первой прогулки хватит километрового круга без крутых подъёмов. Приезжай засветло, трасса без освещения.","source":"https://czvs.net/sportivnye-ob-ekty/lyzhnaya-baza-po-ul-okhotskaya-86-3/","district":"Заельцовский"},
  {"venueId":"scientists-house","title":"Дом учёных СО РАН","address":"Морской проспект, 23","district":"Советский","area":"Академгородок","reason":"Перед концертом загляни в Зимний сад. Прямо среди растений здесь проходят выставки.","source":"https://www.dusoran.ru/facility/zimnij_sad/"},
  {"venueId":"left-bank-theatre","title":"Театр «На левом берегу»","address":"Вертковская, 10","area":"Кировский район","reason":"За комедией на левом берегу иди в Дом радио. В афише театра есть даже водевиль.","source":"https://nalevomberegu.ru/","district":"Кировский"},
  {"venueId":null,"title":"Музей «На Каменском тракте»","address":"Проспект Дзержинского, 1а","district":"Дзержинский","area":"Берёзовая роща","reason":"Здесь воссоздали квартиру инженера 1950-х годов. Сходи со старшими в семье и посмотри, какие вещи они узнают.","source":"https://welcome-novosibirsk.ru/place-to-visit/museums/na-kamenskom-trakte-muzey-novosibirska/"},
  {"venueId":"sk-sever","title":"Спорткомплекс «Север»","address":"Учительская, 61","district":"Калининский","area":"Учительская","reason":"Если ни разу не был на баскетболе, загляни в расписание домашних игр «Новосибирска» и «Динамо».","source":"https://ncivs.ru/index/sk-sever/0-49"},
  {"venueId":null,"title":"Музей Первомайского района «Инская»","address":"Первомайская, 148","district":"Первомайский","area":"Первомайка","reason":"На старых снимках поищи первый паровоз и стройку моста через Иню. С этой железной дороги начинался район.","source":"https://welcome-novosibirsk.ru/place-to-visit/museums/muzey-inskaya-muzey-novosibirska/"},
  {"venueId":"osm-node-739386938","title":"Пышечная","address":"улица Станиславского, 11","district":"Ленинский","area":"Улица Станиславского","reason":"Пока ждёшь горячих пышек или беляшей, рассмотри старую мозаику со сценой чаепития.","source":"https://welcome-novosibirsk.ru/articles/acts/chto-posmotret-na-levom-beregu-novosibirska/"},
  {"venueId":"nature-museum","title":"Музей природы","address":"Вокзальная магистраль, 11","district":"Железнодорожный","area":"Вокзальная магистраль","reason":"Найди мамонтиху Матильду. Рядом с её скелетом стоит скелет шерстистого носорога. Попробуй угадать, кто выше.","source":"https://welcome-novosibirsk.ru/place-to-visit/museums/muzey-prirody/"},
  {"venueId":"kino-sinema-kainskaya","title":"Кинозал «Синема»","address":"Каинская, 4","district":"Центральный","area":"Каинская","reason":"Присмотрись к киноклубам и ретроспективам. Здесь можно поймать на большом экране классику, которую давно собирался посмотреть дома.","source":"https://kino-nso.ru/cinema"},
  {"venueId":"kommunalka","title":"Музей «Контора инженера Г. М. Будагова»","address":"Большевистская, 7","district":"Октябрьский","area":"У старого моста","reason":"На экскурсии в деревянной конторе можно самому разобраться, как работали старинные приборы для счёта и сигнализации.","source":"https://welcome-novosibirsk.ru/place-to-visit/museums/muzey-kontora-inzhenera-g-m-budagova-/"},
  {"venueId":"chisty-list","title":"Чистый Лист","address":"ул. Охотская, 86/5, 1 этаж","area":"Заельцовский район","reason":"После лыж на базе Маматова загляни сюда на поздний завтрак. Его подают весь день.","source":"https://volnasib.ru/cafe/","district":"Заельцовский"},
  {"venueId":"winter-tulsky","title":"Лыжная база имени Алика Тульского","address":"Ионосферная, 3 · Академгородок","district":"Советский","area":"Академгородок","reason":"На развилках смотри на километраж. Для разминки есть круг на километр, а для долгой прогулки — маршруты до 30 км.","source":"https://www.sportmaster.ru/media/routes/novosibirsk/ccskiing-novosibirsk/lyzhnaya-baza-im-alika-tulskogo/"},
  {"venueId":null,"title":"Парк «Бугринская роща»","address":"Саввы Кожевникова, 39","district":"Кировский","area":"Бугринка","reason":"На тюбинговой трассе есть подъёмник. Для тех, кто хочет пройтись по лесу, на базе дают лыжи напрокат.","source":"https://www.kir-nsk.ru/o-rayone/culture/park-bugr/"},
  {"venueId":"kino-cinemapublic-roshcha","title":"Синемапаблик","address":"Проспект Дзержинского, 2/2, ТЦ «Роща»","district":"Дзержинский","area":"Берёзовая роща","reason":"Для кино без огромного зала. Здесь их всего два, в каждом по 48 мест. После сеанса можно пройтись по роще.","source":"https://rassvetnsk.ru/theatre/sinemapablik/schedule"},
  {"venueId":null,"title":"Сосновый бор","address":"Учительская, 49","district":"Калининский","area":"Учительская","reason":"Возьми чай в термосе и иди гулять среди сосен. Зимой можно переобуться в лыжные ботинки и выйти на лыжню.","source":"https://www.culture.ru/institutes/99640/park-sosnovyi-bor"},
  {"venueId":"osm-node-4962958340","title":"Barcelona","address":"улица Одоевского, 1/8","district":"Первомайский","area":"КСМ","reason":"От остановки «Наумова» сюда пара минут пешком. Можно взять пиццу на всех, а детям заказать блины.","source":"https://rting.ru/novosibirsk/co/barcelona/2038547"},
  {"venueId":"aquaworld","title":"Аквамир","address":"Яринская, 8","district":"Ленинский","area":"Лесоперевалка","reason":"После горок дай себе передышку на медленной реке. А если соскучился по прибою, здесь есть бассейн с волнами.","source":"https://akvaparknsk.ru/"},
  {"venueId":"puppet-theatre","title":"Театр кукол","address":"Ленина, 22","district":"Железнодорожный","area":"Улица Революции","reason":"Возвращаясь с вечернего спектакля, посмотри на фасад с другой стороны улицы. В темноте особенно хорошо видны витражи с матрёшками.","source":"https://www.welcome-novosibirsk.ru/place-to-visit/theaters/novosibirskiy-oblastnoy-kukolnyi-teatr/"},
  {"venueId":"cc19","title":"Центр культуры ЦК19","address":"Свердлова, 13","district":"Центральный","area":"Улица Свердлова","reason":"Перед походом на выставку сверь музыкальную программу. В бывших залах Союза художников проходят и концерты.","source":"https://welcome-novosibirsk.ru/place-to-visit/museums/tsentr-kultury-tsk19/"},
  {"venueId":"pho-nem-river","title":"Pho Nem","address":"Владимира Заровного, 34","district":"Октябрьский","area":"Европейский берег","reason":"Попробуй нэмы с грибами муэр и стеклянной лапшой. К ним здесь делают вьетнамский кофе со льдом.","source":"https://edagda.ru/novosibirsk/restaurant/pho-nem"},
  {"venueId":"energiya-theatre","title":"Театральный центр «Энергия»","address":"Красный проспект, 171/4","district":"Заельцовский","area":"Заельцовская","reason":"Посмотри дипломный спектакль студентов театрального института. Интересно увидеть будущих артистов ещё до их первых ролей в городских театрах.","source":"https://nsk.ticketland.ru/doma-kultury/dk-energiya/"},
  {"venueId":"gusi-akadem","title":"Gusi в Академе","address":"Николаева, 12/2","district":"Советский","area":"Академпарк","reason":"Зайди на первый этаж одной из башен Технопарка. Как варят пиво, видно прямо из зала ресторана.","source":"https://gusi.rest/gusivacademe"},
  {"venueId":"fasol-club","title":"Клуб «Фасоль»","address":"Немировича-Данченко, 142, 5-й этаж","district":"Кировский","area":"Площадь Лыщинского","reason":"За живой музыкой поднимайся на пятый этаж ТЦ «Горский». С улицы легко пройти мимо концертного клуба.","source":"https://shopsinmalls.ru/cities/novosibirsk/3620-gorskij/241238"},
  {"venueId":"gusto-pryano-dzerzhinskogo","title":"Густо & Пряно","address":"Проспект Дзержинского, 28/1","district":"Дзержинский","area":"Проспект Дзержинского","reason":"Когда за одним столом хочется и хинкали, и пиццу, и лапшу из вока. Для большой компании удобно взять ещё шашлык на всех.","source":"https://rting.ru/novosibirsk/co/gusto_pryano/2057724"},
  {"venueId":"ryumkyy","title":"Рюмки","address":"Народная, 1","district":"Калининский","area":"Народная","reason":"Заходи с хорошим аппетитом. Сравни стейки в меню или возьми бургер, если до начала концерта осталось немного времени.","source":"https://ryumkyybar.ru/"},
  {"venueId":"winter-pervomayskiy","title":"Каток в Первомайском парке","address":"Маяковского, 5А","district":"Первомайский","area":"Первомайский парк","reason":"Ищи лёд у аттракциона «Автодром». Захвати свои коньки, проката здесь нет.","source":"https://nsknews.info/news/ledovym-sou-otkroet-katok-pervomaiskii-park-v-novosibirske"},
  {"venueId":null,"title":"Библиотека имени Н. А. Некрасова","address":"Римского-Корсакова, 5/1","district":"Ленинский","area":"Левобережье","reason":"Здесь собраны воспоминания сибиряков и книги о районе. В афише ищи встречи с местными авторами.","source":"https://v-leninskom-nsk.ru/about_ick"},
  {"venueId":"red-torch","title":"Красный факел","address":"Ленина, 19","district":"Железнодорожный","area":"Улица Ленина","reason":"Приди чуть раньше спектакля и рассмотри здание. Андрей Крячков спроектировал его для Купеческого собрания ещё до революции.","source":"https://red-torch.ru/o-teatre/istoriya-zdaniya/"},
  {"venueId":"actor-house","title":"Дом актёра","address":"Серебренниковская, 35","district":"Центральный","area":"Серебренниковская","reason":"Если билеты в любимый театр уже разобрали, проверь ещё одну афишу в центре. В Доме актёра тоже идут спектакли.","source":"https://live.mts.ru/novosibirsk/venues/theater/dom-aktera-g-novosibirsk"},
  {"venueId":"old-house","title":"Старый дом","address":"Большевистская, 45","district":"Октябрьский","area":"Речной вокзал","reason":"Ищи у моста дом с башенкой. Перед спектаклем можно успеть поужинать в соседней «Реке».","source":"https://www.culture.ru/institutes/28509/novosibirskii-gosudarstvennyi-dramaticheskii-teatr-staryi-dom"},
  {"venueId":null,"title":"Музей «Заельцовка»","address":"Красный проспект, 179","district":"Заельцовский","area":"Площадь Калинина","reason":"Здесь историю района уместили в три зала. Начни с того, что было на месте Заельцовки до появления городских улиц.","source":"https://www.culture.ru/institutes/47859/muzei-zaelcovka"},
  {"venueId":"winter-ob-sea","title":"Каток в парке «У моря Обского»","address":"Софийская, 15","district":"Советский","area":"ОбьГЭС","reason":"Со своими коньками можно кататься по одному билету весь день. Если захочется сменить лёд на лыжню, в парке есть прокат лыж.","source":"https://parkigoroda-nsk.ru/winter2026-2027/obskoe"},
  {"venueId":"winter-zatulinsky","title":"Каток в Затулинском парке","address":"Зорге, 47","district":"Кировский","area":"Затулинка","reason":"Со своими коньками билет действует весь день. Приходи пораньше, касса закрывается за час до конца проката.","source":"https://parkigoroda-nsk.ru/winter2026-2027/zatulinskiy"},
  {"venueId":"nsk-niva-par","title":"Нива Пар","address":"Кошурникова, 23/3","district":"Дзержинский","area":"Золотая Нива","reason":"После прогулки на морозе можно собраться здесь в бане и остаться на ужин. Перед поездкой уточни свободное время.","source":"https://yandex.com/maps/org/niva_par/171428592446/"},
  {"venueId":"mira-termy","title":"Мира Термы","address":"Окружная, 33","district":"Калининский","area":"Сосновый бор","reason":"Сначала прогуляйся по бору, потом загляни в термы. Перед покупкой сравни маршруты по зонам с бассейнами и банями.","source":"https://www.miratermy.ru/"},
  {"venueId":null,"title":"Дом культуры «40 лет ВЛКСМ»","address":"Узорная, 1/2","district":"Первомайский","area":"Матвеевка","reason":"В афише ДК у остановки «Матвеевка» поищи программу для детей. Бывают и спектакли, и цирковые представления.","source":"https://dk40let-2.muscom.ru/en/"},
  {"venueId":"kino-cinema-park-kontinent","title":"Синема Парк · Континент","address":"Троллейная, 130А, ТРЦ «Континент»","district":"Ленинский","area":"Юго-Западный жилмассив","reason":"На поздний сеанс после девяти заходи через центральный вход «Континента» и поднимайся по эскалатору на третий этаж.","source":"https://kinoteatr.ru/raspisanie-kinoteatrov/novosibirsk/continent/"},
  {"venueId":"akademiya-kofe-vokzalnaya","title":"Академия Кофе","address":"Вокзальная магистраль, 16","district":"Железнодорожный","area":"Вокзальная магистраль","reason":"Удобное место для кофе перед концертом. Дом джаза находится по тому же адресу, так что можно встретиться заранее и не спешить.","source":"https://zakaz.akademiacoffee.com/ru/locations/"},
  {"venueId":"muzkom","title":"Музыкальный театр","address":"Каменская, 43","district":"Центральный","area":"Центральный парк","reason":"Для свидания можно начать с прогулки по Центральному парку, а к началу спектакля выйти прямо к театру.","source":"https://muzkom.ru/contacts/"},
  {"venueId":"druzhba","title":"Музей на набережной","address":"Обская, 4","district":"Октябрьский","area":"Парк «Городское начало»","reason":"На выставке о прошлом этих мест можно увидеть лица жителей старого Кривощёкова. Их восстановили по находкам археологов.","source":"https://www.culture.ru/institutes/11551/muzei-na-naberezhnoi"},
  {"venueId":"skuratov-krasny-159","title":"Skuratov Coffee","address":"Красный проспект, 159","district":"Заельцовский","area":"Красный проспект","reason":"Здесь удобно встретиться за кофе перед спектаклем в «Энергии». Дальше можно идти по нечётной стороне Красного.","source":"https://skuratovcoffee.ru/nsk"},
  {"venueId":"artpub-akadem","title":"Арт П.А.Б.","address":"Терешковой, 12а","district":"Советский","area":"Академгородок","reason":"В «Интеграле» поднимись на второй этаж. Здесь можно застать новосибирскую рок-группу или вечер каверов.","source":"https://artpub.club/"},
  {"venueId":"chashka-kofe-arena","title":"Чашка кофе","address":"Немировича-Данченко, 162Б","district":"Кировский","area":"Парк «Арена»","reason":"После прогулки вдоль Оби можно согреться с чашкой кофе прямо в парке. Утром кофейня открывается в одиннадцать.","source":"https://chashkacoffee.ru/restaurants/chashka-kofe-v-parke-arena/"},
  {"venueId":null,"title":"ДК имени Чкалова","address":"Проспект Дзержинского, 34/1","district":"Дзержинский","area":"Сад Дзержинского","reason":"Загляни в концертную афишу, если хочется провести вечер в районе. Билеты можно забронировать по телефону кассы.","source":"https://www.dkchkalova.ru/"},
  {"venueId":"winter-rodnik","title":"Ледовая арена «Родник»","address":"Тюленина, 10","district":"Калининский","area":"Родники","reason":"Вариант для тех, кому на уличном катке холодно. Сначала найди в расписании свободный сеанс для массового катания.","source":"https://rodnik.ledokat.ru/"},
  {"venueId":null,"title":"Бассейн «Молодость»","address":"Аксёнова, 38","district":"Первомайский","area":"Первомайка","reason":"В крытом бассейне шесть дорожек по 25 метров. Для километра нужно проплыть туда и обратно 20 раз.","source":"https://nsk.ayle.ru/v-novosibirske/31145-molodost/"},
  {"venueId":"skuratov-geodezicheskaya","title":"Skuratov Coffee","address":"ул. Геодезическая, 2/1","district":"Ленинский","area":"Метро «Студенческая»","reason":"Для ранней встречи у метро сюда можно прийти ещё до семи утра. С собакой тоже пускают.","source":"https://skuratovcoffee.ru/nsk"},
  {"venueId":"city-happiness","title":"Музей счастья","address":"1905 года, 13","district":"Железнодорожный","area":"Улица Ленина","reason":"В маленьком особняке на углу с Ленина собрали талисманы из разных стран. Перед визитом договорись об экскурсии.","source":"https://www.tourister.ru/world/europe/russia/city/novosibirsk/museum/29667"},
  {"venueId":"typography","title":"Руинпаб «Типография»","address":"Красный проспект, 22","district":"Центральный","area":"Красный проспект","reason":"Загляни на вечер с друзьями в бывшую типографию. Часть удовольствия здесь в том, чтобы разглядывать само здание.","source":"https://ruinpub.ru/corporate"},
  {"venueId":"say-it-coffee","title":"Say It Coffee","address":"Большевистская, 35","district":"Октябрьский","area":"Речной вокзал","reason":"Зайди утром за овсянкой на кокосовом молоке и рафом. Если уже обед, в меню есть тыквенный крем-суп.","source":"https://www.restoclub.ru/nsk/place/say-it-coffee"},
  {"venueId":null,"title":"Аджикинежаль","address":"Красный проспект, 157/1","district":"Заельцовский","area":"Красный проспект","reason":"Закажи хинкали с разными начинками и сравни. Наряду с бараниной здесь есть вариант с цыплёнком и сулугуни.","source":"https://adjiki.ru/"},
  {"venueId":"hleb-nino","title":"Хлеб и Нино","address":"Терешковой, 12а","district":"Советский","area":"Академгородок","reason":"На первом этаже «Интеграла» бери хачапури по-аджарски. После ужина можно подняться этажом выше на концерт в «Арт П.А.Б.».","source":"https://www.tripadvisor.ru/Restaurant_Review-g298529-d18313353-Reviews-Khleb_i_Nino-Novosibirsk_Novosibirsky_District_Novosibirsk_Oblast_Siberian_Distr.html"},
  {"venueId":null,"title":"Детский музей «Мастерская предков»","address":"Зорге, 78/1","district":"Кировский","area":"Затулинка","reason":"В Доме творчества воссоздали мастерскую древнего ремесленника. Перед визитом с детьми позвони в музей и уточни время экскурсии.","source":"https://nsk.burocultura.ru/venues/detskiy-arheologo-kraevedcheskiy-muzey-masterskaya-predkov"},
  {"venueId":null,"title":"Берёзовая роща","address":"Планетная, 53","district":"Дзержинский","area":"Берёзовая роща","reason":"Встречайтесь у синих куполов у входа. Для прогулки с историей пройдите через парк к мемориалу за «Евразией».","source":"https://welcome-novosibirsk.ru/place-to-visit/parks-gardens/park-kultury-i-otdykha-berezovaya-roshcha/"},
  {"venueId":null,"title":"Дворец культуры имени Горького","address":"Богдана Хмельницкого, 40","district":"Калининский","area":"Богдашка","reason":"Хорошая точка для встречи на Богдашке. Можно начать с прогулки по улице и закончить её здесь на концерте.","source":"https://dkgnsk.ru/?page_id=68"},
  {"venueId":null,"title":"Библиотека имени М. А. Светлова","address":"Маяковского, 4","district":"Первомайский","area":"Остановка «Поликлиника»","reason":"В библиотеке на Маяковского есть детский отдел, а для старших читателей собирается клуб «Завалинка».","source":"https://bibliotekino.ru/vsyo-o-cbs/struktura-cbs/filial-biblioteka-im-m-a-svetlova/"},
  {"venueId":null,"title":"Каток на стадионе «Сибсельмаш»","address":"Пархоменко, 2а","district":"Ленинский","area":"У сквера Славы","reason":"Для прогулки на коньках смотри расписание малого поля. На большом часто идут соревнования.","source":"https://vse-na-katok.ru/novosibirsk/otkrytyj-katok-na-stadione-sibselmash-raspisanie-i-ceny/"},
  {"venueId":"fedorov-baths","title":"Фёдоровские бани","address":"Советская, 36","district":"Центральный","area":"Советская","reason":"После дня на ногах можно пойти в парную в самом центре. Сначала посмотри, когда женский и мужской дни.","source":"https://fedorovskiebany.ru/"},
  {"venueId":"nsk-reka-food-market","title":"Гастромаркет в ТК «РЕКА»","address":"Большевистская, 45/1, ТК «РЕКА»","district":"Октябрьский","area":"Михайловская набережная","reason":"С набережной заходи в блок Б. Если на первом этаже ничего не приглянулось, спустись ещё на этаж ниже.","source":"https://gastromarketreka.ru/"},
  {"venueId":"winter-red-banner","title":"Лыжная база «Красное знамя»","address":"Тимирязева, 5","district":"Заельцовский","area":"Тимирязева","reason":"Можно попробовать и классику, и коньковый ход. Длина трасс от одного до десяти километров, лыжи дают напрокат.","source":"https://www.sportmaster.ru/media/routes/novosibirsk/ccskiing-novosibirsk/lyzhnaya-baza-krasnoe-znamya/"},
  {"venueId":"akadem-kulturno","title":"Культурно","address":"Морской проспект, 22","district":"Советский","area":"Морской проспект","reason":"Кроме концертов в афише бывает музыкальное лото. Ищи его под названием «КультМузЛото».","source":"https://kulturnobar.ru/"},
  {"venueId":"sibir-arena","title":"Сибирь-Арена","address":"Немировича-Данченко, 160","district":"Кировский","area":"У Оби","reason":"Загляни в афишу между домашними матчами «Сибири». Здесь можно послушать концерт на трибунах ледовой арены.","source":"https://www.culture.ru/institutes/95099/mnogofunkcionalnaya-ledovaya-arena-sibir-arena"},
  {"venueId":null,"title":"Chilz Grill","address":"Богдана Хмельницкого, 4а","district":"Калининский","area":"Богдашка","reason":"Здесь готовят на углях. Забегай за шаурмой на ходу, а если есть время, посмотри, какие сегодня есть стейки.","source":"https://t.me/chilzgrill"},
  {"venueId":"yohoho-studencheskaya","title":"Йохохо · Студенческая","address":"Геодезическая, 2/1","district":"Ленинский","area":"Метро «Студенческая»","reason":"На выходных посмотри, кто играет в баре на Геодезической. Здесь бывают живые концерты и диджейские сеты.","source":"https://yohbar.ru/hello"},
  {"venueId":null,"title":"Заельцовский парк","address":"Парковая, 88","district":"Заельцовский","area":"Заельцовский бор","reason":"Выбери экотропу для неспешной прогулки по бору. Если идёшь с детьми, оставь время на игровые площадки.","source":"https://www.welcome-novosibirsk.ru/place-to-visit/parks-gardens/park-kultury-i-otdykha-zaeltsovskiy/"},
  {"venueId":"winter-flamingo","title":"Ледовая арена «Фламинго»","address":"Зорге, 82, корп. 3","district":"Кировский","area":"Затулинка","reason":"Если на улице мороз, проверь расписание на вечер выходного дня. Тогда на крытый лёд пускают всех желающих.","source":"https://www.ncvsm.ru/flamingo"}
];

const timedOffers = [
  {"venueId":"nsk-osteria-mario-aura","title":"Остерия Марио","address":"Военная, 5, ТРЦ «Аура», 4 этаж","weekdays":[1,2,3,4,5],"start":"12:00","end":"16:00","offer":"−20% на основное меню","terms":"По будням в ресторане на 4-м этаже.","source":"https://foodparkaura.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Центральный","excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"]},
  {"venueId":"nsk-aura-food-hall","title":"Русские блины","address":"Военная, 5, ТРЦ «Аура», 4 этаж","weekdays":[1,2,3,4,5,6,7],"start":"18:00","end":"22:00","offer":"−50% на готовые блюда","terms":"На готовую продукцию. Студентам и пенсионерам с документом предлагают ещё 15%. Уточни на кассе, как считают скидку.","source":"https://foodparkaura.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Центральный"},
  {"venueId":"nsk-aura-food-hall","title":"PhoBo","address":"Военная, 5, ТРЦ «Аура», 4 этаж","weekdays":[1,2,3,4,5,6,7],"start":"21:00","end":"22:00","offer":"−20% на супы фо","terms":"Скидка действует только на супы фо.","source":"https://foodparkaura.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Центральный"},
  {"venueId":"nsk-aura-food-hall","title":"Ваш Лаваш","address":"Военная, 5, ТРЦ «Аура», 4 этаж","weekdays":[1,2,3,4,5,6,7],"start":"21:00","end":"22:00","offer":"−30% на готовые блюда","terms":"После 21:00 и до закрытия, на всё готовое.","source":"https://foodparkaura.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Центральный"},
  {"venueId":"nsk-aura-food-hall","title":"Sushi Make","address":"Военная, 5, ТРЦ «Аура», 4 этаж","weekdays":[1,2,3,4,5,6,7],"start":"21:00","end":"22:00","offer":"−50% на готовые блюда","terms":"После 21:00 и до закрытия, на уже готовые блюда.","source":"https://foodparkaura.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Центральный"},
  {"venueId":"osm-node-11155923797","title":"Лаврушка","address":"Красный проспект, 38","weekdays":[1,2,3,4,5,6,7],"start":"20:00","end":"23:00","offer":"−25% на готовую еду","terms":"На часть блюд собственного приготовления. Вход с Орджоникидзе.","source":"https://t.me/Lavrushka_sib","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Центральный"},
  {"venueId":"osm-node-9969560803","title":"Сытый Прайд","address":"Красный проспект, 188","weekdays":[1,2,3,4,5],"start":"12:00","end":"16:00","offer":"−20% на все блюда кухни","terms":"По будням в обед.","source":"https://xn----8sbmrc8ahej3gb.xn--p1ai/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","district":"Заельцовский","excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"]},
  {"title":"Gusi","address":"Красный проспект, 64","district":"Центральный","venueId":"osm-node-14349593027","weekdays":[3],"start":"12:00","end":"00:00","offer":"−20% на гриль","terms":"Скидка только на блюда из раздела «Гриль».","source":"https://gusi.rest/gusi-na-krasnom","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","branches":[{"address":"Николаева, 12/2","district":"Советский","venueId":"gusi-akadem","source":"https://gusi.rest/gusivacademe"},{"address":"Площадь Карла Маркса, 1/1","district":"Ленинский","venueId":"osm-node-6570570929","source":"https://gusi.rest/gusivgorode"}]},
  {"title":"Gusi","address":"Красный проспект, 64","district":"Центральный","venueId":"osm-node-14349593027","weekdays":[4],"start":"12:00","end":"00:00","offer":"−20% на блюда для компании","terms":"Выбирай позиции из раздела «На компанию».","source":"https://gusi.rest/gusi-na-krasnom","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","branches":[{"address":"Николаева, 12/2","district":"Советский","venueId":"gusi-akadem","source":"https://gusi.rest/gusivacademe"},{"address":"Площадь Карла Маркса, 1/1","district":"Ленинский","venueId":"osm-node-6570570929","source":"https://gusi.rest/gusivgorode"}]},
  {"title":"Gusi","address":"Красный проспект, 64","district":"Центральный","venueId":"osm-node-14349593027","weekdays":[7],"start":"12:00","end":"00:00","offer":"Молочный коктейль детям в подарок","terms":"Семейное воскресенье в ресторанах Gusi. Уточни у официанта, какие коктейли участвуют.","source":"https://gusi.rest/gusi-na-krasnom","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","branches":[{"address":"Николаева, 12/2","district":"Советский","venueId":"gusi-akadem","source":"https://gusi.rest/gusivacademe"},{"address":"Площадь Карла Маркса, 1/1","district":"Ленинский","venueId":"osm-node-6570570929","source":"https://gusi.rest/gusivgorode"}]},
  {"title":"Утопия","address":"Ильича, 8","district":"Советский","venueId":null,"weekdays":[1,2,3,4],"start":"18:00","end":"20:00","offer":"−15% на кухню","terms":"В первые два часа после открытия. Скидка действует на блюда из меню кухни.","source":"https://barutopia.ru/akcii","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Дискавери","address":"Войкова, 54","district":"Дзержинский","venueId":null,"weekdays":[1,2,3,4],"start":"12:00","end":"16:00","offer":"−20% на основное меню","terms":"На обед с понедельника по четверг. На пятницу скидка не распространяется.","source":"https://www.restoran-discovery.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Остерия Марио","address":"Военная, 5, ТРЦ «Аура», 4 этаж","district":"Центральный","venueId":"nsk-osteria-mario-aura","weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"−20% по билету в кино","terms":"Покажи билет в кино, чтобы получить скидку на меню. Срок действия билета и сочетание с другими акциями уточни до заказа.","source":"https://foodparkaura.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Сибирский терем","address":"Проспект Дзержинского, 18","district":"Дзержинский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Дополнительный час в сауне","terms":"С понедельника по четверг действует 4 + 1, с пятницы по воскресенье 5 + 1. Уточни доступность номера при бронировании.","source":"https://www.sibterem154.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","branches":[{"address":"Лазарева, 27","district":"Дзержинский","venueId":null},{"address":"Толстого, 242","district":"Октябрьский","venueId":null}]},
  {"title":"Вафли мира","weekdays":[1,2,3,4],"start":"10:00","end":"12:00","offer":"−10% на вафли и напитки","terms":"С понедельника по четверг в двух точках сети.","source":"https://vaflimira.uds.app/c/news/1032289","verifiedOn":"2026-12-20","validThrough":null,"address":"Площадь Карла Маркса, 6/1, фуд-холл 6/1","district":"Ленинский","venueId":"nsk-klp-food-hall","kind":"food","branches":[{"address":"Мичурина, 12, Гастрокорт","district":"Центральный","venueId":"gastro-court"}]},
  {"title":"Вилка Ложка","weekdays":[1,2,3,4,5,6,7],"start":"20:00","end":"21:00","offer":"−30% на блюда своего приготовления","terms":"В последний час работы покажи свою карту на кассе. Скидки не складываются, бонусы не начисляют и не списывают.","source":"https://vilka-lozhka.ru/loyalty/","verifiedOn":"2026-12-20","validThrough":null,"address":"Богдана Хмельницкого, 1","district":"Калининский","venueId":"vilka-lozhka-141265770802797","kind":"food","branches":[{"address":"Ватутина, 31","district":"Ленинский","venueId":"osm-node-4135406127"},{"address":"Кошурникова, 39/1","district":"Дзержинский","venueId":"vilka-lozhka-70000001089727234"},{"address":"Мичурина, 10/1","district":"Центральный","venueId":"vilka-lozhka-70000001017207685"},{"address":"Большевистская, 12","district":"Октябрьский","venueId":"vilka-lozhka-141265769356632"}]},
  {"title":"Вилка Ложка","weekdays":[1,2,3,4,5,6,7],"start":"21:00","end":"22:00","offer":"−30% на блюда своего приготовления","terms":"В последний час работы покажи свою карту на кассе. Скидки не складываются, бонусы не начисляют и не списывают.","source":"https://vilka-lozhka.ru/loyalty/","verifiedOn":"2026-12-20","validThrough":null,"address":"Проспект Карла Маркса, 37","district":"Ленинский","venueId":"vilka-lozhka-141265769942290","kind":"food","branches":[{"address":"Челюскинцев, 3","district":"Железнодорожный","venueId":"vilka-lozhka-70000001083990691"},{"address":"Покрышкина, 6","district":"Ленинский","venueId":"vilka-lozhka-70000001028143573"},{"address":"Кирова, 108","district":"Октябрьский","venueId":"vilka-lozhka-70000001033631757"},{"address":"Ленина, 1","district":"Центральный","venueId":"vilka-lozhka-141265769356629"}]},
  {"title":"Солнечный день","weekdays":[1,2,3,4,5,6,7],"start":"20:00","end":"21:00","offer":"−50% на блюда своего приготовления","terms":"В последний час работы по карте почётного гостя. Выбор зависит от того, что осталось на раздаче. Перед поездкой уточни время закрытия.","source":"https://ngs.ru/text/food/2022/09/29/71691512/","verifiedOn":"2026-12-20","validThrough":null,"address":"Красина, 62","district":"Дзержинский","venueId":"sunny-day-141265771723464","kind":"food","branches":[{"address":"Восход, 3","district":"Октябрьский","venueId":"sunny-day-141265770938467","confirmFirst":true},{"address":"Проспект Димитрова, 7","district":"Железнодорожный","venueId":"sunny-day-141265770415573","confirmFirst":true},{"address":"Троллейная, 130А, ТРЦ «Континент»","district":"Ленинский","venueId":"sunny-new-kontinent","confirmFirst":true},{"address":"Красный проспект, 66","district":"Центральный","venueId":"sunny-new-krasny-66","confirmFirst":true},{"address":"Холодильная, 31","district":"Заельцовский","venueId":"sunny-new-holodilnaya","confirmFirst":true},{"address":"Первомайская, 168","district":"Первомайский","venueId":null,"confirmFirst":true},{"address":"Богдана Хмельницкого, 52","district":"Калининский","venueId":null,"confirmFirst":true},{"address":"Ленинградская, 100","district":"Октябрьский","venueId":null,"confirmFirst":true},{"address":"Большевистская, 22","district":"Октябрьский","venueId":null,"confirmFirst":true},{"address":"Проспект Академика Коптюга, 4","district":"Советский","venueId":"sunny-new-koptuga","source":"https://ngs.ru/text/food/2023/02/23/72082112/","confirmFirst":true},{"address":"Немировича-Данченко, 133","district":"Кировский","venueId":null,"confirmFirst":true},{"address":"Немировича-Данченко, 165","district":"Ленинский","venueId":"sunny-day-70000001022101091","confirmFirst":true}],"confirmFirst":true},
  {"title":"Солнечный день","weekdays":[1,2,3,4,5,6,7],"start":"21:00","end":"22:00","offer":"−50% на блюда своего приготовления","terms":"В последний час работы по карте почётного гостя. Выбор зависит от того, что осталось на раздаче. Перед поездкой уточни время закрытия.","source":"https://ngs.ru/text/food/2022/09/29/71691512/","verifiedOn":"2026-12-20","validThrough":null,"address":"Сибиряков-Гвардейцев, 22","district":"Кировский","venueId":"sunny-day-70000001061356335","kind":"food","branches":[{"address":"Вокзальная магистраль, 16","district":"Железнодорожный","venueId":"sunny-day-70000001042849242","source":"https://ngs.ru/text/food/2026/12/03/76805179/","confirmFirst":true},{"address":"Бориса Богаткова, 208/1","district":"Октябрьский","venueId":"sunny-day-70000001061356358","confirmFirst":true},{"address":"Писарева, 1","district":"Центральный","venueId":"sunny-day-70000001034435628","confirmFirst":true},{"address":"Дуси Ковальчук, 260","district":"Заельцовский","venueId":"sunny-day-70000001029598290","confirmFirst":true},{"address":"Дуси Ковальчук, 185","district":"Заельцовский","venueId":"sunny-day-70000001068523653","confirmFirst":true},{"address":"Красный проспект, 17","district":"Центральный","venueId":null,"confirmFirst":true}],"confirmFirst":true},
  {"title":"Солнечный день","weekdays":[1,2,3,4,5,6,7],"start":"19:00","end":"20:00","offer":"−50% на блюда своего приготовления","terms":"В последний час работы по карте почётного гостя. Выбор зависит от того, что осталось на раздаче. Перед поездкой уточни время закрытия.","source":"https://ngs.ru/text/food/2022/09/29/71691512/","verifiedOn":"2026-12-20","validThrough":null,"address":"Красный проспект, 50","district":"Центральный","venueId":null,"kind":"food","branches":[],"confirmFirst":true},
  {"title":"Грузинчик","address":"Народная, 1","district":"Калининский","venueId":null,"weekdays":[1,2,3,4,5],"start":"12:00","end":"17:00","offer":"−15% на обед","terms":"По будням в часы бизнес-ланча.","source":"https://gruzinchiknsk.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food","excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"]},
  {"title":"МММ Пицца","address":"Приморская, 5/1, ОбьГЭС","district":"Советский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"23:00","offer":"−10% на самовывоз","terms":"Заберите пиццу в пиццерии. Скидка на всю сумму заказа.","source":"https://mmmpizza.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Чучвара","address":"Площадь Карла Маркса, 7, ТРК «Сан Сити», 3 этаж","district":"Ленинский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"22:00","offer":"−10% на самовывоз","terms":"На блюда и безалкогольные напитки, кроме спецпредложений.","source":"https://chuchvara.taplink.ws/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Mozza Pizza","address":"Титова, 31","district":"Ленинский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"22:30","offer":"−10% на самовывоз","terms":"Выберите самовывоз при оформлении заказа. Скидка не действует на комбо и сеты.","source":"https://mozza-pizza.ru/sales/zaberi-menya-s-soboy/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Суши Ём","address":"Учительская, 8, корпус 6","district":"Дзержинский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"22:00","offer":"−15% на самовывоз","terms":"При заказе укажите промокод YOMSAM. С другими акциями не суммируется.","source":"https://sushiyom.ru/offer","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Panda Chef","address":"Дуси Ковальчук, 179/3","district":"Заельцовский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"22:00","offer":"−10% на самовывоз","terms":"Кроме напитков, заказных тортов, соусов, хлебных палочек, печенья с предсказанием и акционных блюд. Не суммируется со скидкой именинника.","source":"https://pandachef.ru/sale/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Sushi Lab","address":"Галущака, 3","district":"Заельцовский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"21:55","offer":"−10% на самовывоз","terms":"На всё меню, кроме сетов. Указано время приёма заказов.","source":"https://sushilab54.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Sushi Lab","address":"9-й Гвардейской Дивизии, 22, корпус 9","district":"Ленинский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"23:00","offer":"−10% на самовывоз","terms":"На всё меню, кроме сетов. Указано время приёма заказов.","source":"https://sushilab54.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Dziro","address":"Вокзальная магистраль, 3","district":"Железнодорожный","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"12:00","end":"22:30","offer":"−10% на самовывоз","terms":"Заберите заказ в кафе. Минимальной суммы нет.","source":"https://dziro.ru/page/dostavka-i-oplata","verifiedOn":"2026-12-20","validThrough":null,"kind":"food"},
  {"title":"Бани «Бодрость»","address":"Первомайская, 84","district":"Первомайский","venueId":null,"weekdays":[4,5],"start":"11:30","end":"20:00","offer":"Час в бане за 141 ₽ вместо 305 ₽","terms":"Четверг — женский день, пятница — мужской. Льгота на весь день. Сеансы в промежутке 11:30–20:00. Для женщин от 55 лет, мужчин от 60 лет и других льготников по документу. Полтора часа — 211 ₽, два — 260 ₽. В праздники уточни расписание.","source":"https://xn---54-6cddb2cbs3dh0c6a8h.xn--p1ai/page/preyskuranty-cen-po-banyam","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Бани № 26","address":"Чекалина, 35а","district":"Калининский","venueId":null,"weekdays":[4,5],"start":"11:30","end":"20:30","offer":"Час в бане за 141 ₽ вместо 305 ₽","terms":"Четверг — женский день, пятница — мужской. Льгота на весь день. Сеансы в промежутке 11:30–20:30. Для женщин от 55 лет, мужчин от 60 лет и других льготников по документу. Полтора часа — 211 ₽, два — 260 ₽. В праздники уточни расписание.","source":"https://xn---54-6cddb2cbs3dh0c6a8h.xn--p1ai/page/preyskuranty-cen-po-banyam","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Бани № 36","address":"Петропавловская, 5","district":"Ленинский","venueId":null,"weekdays":[4,5],"start":"10:30","end":"20:30","offer":"Час в бане за 141 ₽ вместо 305 ₽","terms":"В общих отделениях по четвергам и пятницам. Льгота на весь день. Сеансы в промежутке 10:30–20:30. Для женщин от 55 лет, мужчин от 60 лет и других льготников по документу. Полтора часа — 211 ₽, два — 260 ₽. В праздники уточни расписание.","source":"https://xn---54-6cddb2cbs3dh0c6a8h.xn--p1ai/page/preyskuranty-cen-po-banyam","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Каток в парке «У моря Обского»","address":"Софийская, 15","district":"Советский","venueId":"winter-ob-sea","weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"17:00","offer":"Льготный вход со своими коньками за 120 ₽ вместо 150 ₽","terms":"Пенсионерам, очникам, людям с инвалидностью и сопровождающим, детям до 18 лет из многодетных семей, участникам СВО и их семьям. Нужен оригинал документа. Временно до 17:00. В −25 °C каток закрыт.","source":"https://parkigoroda-nsk.ru/winter2026-2027/obskoe","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Лыжная база парка «У моря Обского»","address":"Софийская, 15","district":"Советский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"19:00","offer":"Лыжный комплект за 120 ₽ в час по льготе","terms":"Пенсионерам, очникам, людям с инвалидностью и сопровождающим, детям до 18 лет из многодетных семей, участникам СВО и их семьям. Нужен оригинал документа. В −25 °C прокат закрыт.","source":"https://parkigoroda-nsk.ru/winter2026-2027/obskoe","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Каток в Берёзовой роще","address":"Планетная, 53","district":"Дзержинский","venueId":"winter-birch-grove","weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"20:00","offer":"Со своими коньками от 140 ₽ по льготе","terms":"За весь день в будни 140 ₽ вместо 170 ₽, в выходные и праздники 160 ₽ вместо 220 ₽. Детям до 14 лет, пенсионерам, студентам и семьям от трёх человек с документом. Касса с 11:00 до 20:00, в пт–вс до 21:00.","source":"https://parkigoroda-nsk.ru/winter2026-2027/berezovay","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"5":["11:00","21:00"],"6":["11:00","21:00"],"7":["11:00","21:00"]}},
  {"title":"Каток в Центральном парке","address":"Мичурина, 8","district":"Центральный","venueId":"winter-central-park","weekdays":[1,2,3,4,5,6,7],"start":"12:00","end":"21:00","offer":"Прокат коньков за 86 ₽ в час вместо 163 ₽","terms":"Детям до 13 лет включительно, женщинам от 55 лет и мужчинам от 60 лет. Залог за пару — 2 000 ₽ наличными. Со своими коньками вход бесплатный.","source":"https://parkigoroda-nsk.ru/winter2026-2027/centralniy","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Каток в парке «Арена»","address":"Немировича-Данченко, 162Б","district":"Кировский","venueId":"winter-arena-park","weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"22:00","offer":"Бесплатный вход со своими коньками вместо 200 ₽","terms":"Детям до 7 лет, пенсионерам и людям с инвалидностью на весь день. Пн–пт с 11:00, выходные и праздники с 10:00. Закрытие в 22:00. Прокат платный. График зависит от погоды.","source":"https://parkigoroda-nsk.ru/winter2026-2027/arena","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"6":["10:00","22:00"],"7":["10:00","22:00"]},"hoursByDate":{"2026-12-31":["10:00","22:00"],"2027-01-01":["10:00","22:00"],"2027-01-02":["10:00","22:00"],"2027-01-03":["10:00","22:00"],"2027-01-04":["10:00","22:00"],"2027-01-05":["10:00","22:00"],"2027-01-06":["10:00","22:00"],"2027-01-07":["10:00","22:00"],"2027-01-08":["10:00","22:00"],"2027-01-09":["10:00","22:00"],"2027-01-10":["10:00","22:00"]}},
  {"title":"Каток на Михайловской набережной","address":"Большевистская, 12В","district":"Октябрьский","venueId":"winter-mihailovskaya","weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"22:00","offer":"Бесплатный вход со своими коньками вместо 200 ₽","terms":"Детям до 7 лет, пенсионерам и людям с инвалидностью на весь день. Пн–пт с 11:00, выходные и праздники с 10:00. Закрытие в 22:00. Прокат платный. График зависит от погоды.","source":"https://parkigoroda-nsk.ru/winter2026-2027/naberezhnaya","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"6":["10:00","22:00"],"7":["10:00","22:00"]},"hoursByDate":{"2026-12-31":["10:00","22:00"],"2027-01-01":["10:00","22:00"],"2027-01-02":["10:00","22:00"],"2027-01-03":["10:00","22:00"],"2027-01-04":["10:00","22:00"],"2027-01-05":["10:00","22:00"],"2027-01-06":["10:00","22:00"],"2027-01-07":["10:00","22:00"],"2027-01-08":["10:00","22:00"],"2027-01-09":["10:00","22:00"],"2027-01-10":["10:00","22:00"]}},
  {"title":"Каток в Заельцовском парке","address":"Парковая, 88","district":"Заельцовский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"21:00","offer":"Бесплатный вход со своими коньками вместо 150 ₽","terms":"Детям до 7 лет, пенсионерам и людям с инвалидностью на весь день. Пн–пт с 11:00, выходные и праздники с 10:00. Закрытие в 21:00. Прокат платный. График зависит от погоды.","source":"https://parkigoroda-nsk.ru/winter2026-2027/zael","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"6":["10:00","21:00"],"7":["10:00","21:00"]},"hoursByDate":{"2026-12-31":["10:00","21:00"],"2027-01-01":["10:00","21:00"],"2027-01-02":["10:00","21:00"],"2027-01-03":["10:00","21:00"],"2027-01-04":["10:00","21:00"],"2027-01-05":["10:00","21:00"],"2027-01-06":["10:00","21:00"],"2027-01-07":["10:00","21:00"],"2027-01-08":["10:00","21:00"],"2027-01-09":["10:00","21:00"],"2027-01-10":["10:00","21:00"]}},
  {"title":"Каток в Бугринской роще","address":"Саввы Кожевникова, 39","district":"Кировский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"20:00","offer":"Прокат коньков за 120 ₽ в час по льготе","terms":"Пенсионерам, очникам, людям с инвалидностью и сопровождающим, детям до 18 лет из многодетных семей, участникам СВО и их семьям. Нужен оригинал документа. Весь день с 11:00 до 20:00, до 21 декабря работают до 17:00. При заливке выдача с 13:00, в −25 °C закрыто.","source":"https://parkigoroda-nsk.ru/winter2026-2027/bugrinckaya","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDate":{"2026-12-20":["11:00","17:00"],"2026-12-21":["11:00","17:00"]}},
  {"title":"Синема Парк","address":"Военная, 5, Аура","district":"Центральный","venueId":"kino-cinema-park-aura","weekdays":[2],"start":"00:00","end":"00:00","offer":"«Супервторник» — билеты по специальной цене","terms":"Покупай на kinoteatr.ru или в приложении «Кинотеатры». В кассе обычная цена. Цена зависит от сеанса. Исключены премьеры, альтернативные и специальные показы, залы «Сапфир», праздники и их кануны. Без других скидок и бонусов.","source":"https://kinoteatr.ru/actions/super-vtornik/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2027-01-05","2027-02-23"],"kind":"leisure","branches":[{"address":"Красный проспект, 101, Ройял Парк","district":"Заельцовский","venueId":"kino-cinema-park-royal"},{"address":"Площадь Карла Маркса, 7, Сан Сити","district":"Ленинский","venueId":"kino-cinema-park-sun-city"},{"address":"Троллейная, 130А, Континент","district":"Ленинский","venueId":"kino-cinema-park-kontinent"}]},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[1,2,3,4,7],"start":"20:00","end":"21:00","offer":"«Релакс перед сном» — два часа от 1 900 ₽","terms":"Гостям от 14 лет. Маршрут № 4 в пн–чт стоит 1 900 ₽, в воскресенье 2 200 ₽. Время указано для входа. Кроме праздников и вечеров перед нерабочим днём. С 18 лет нужна регистрация в системе центра. Попроси тариф до оплаты, скидки не суммируются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2026-12-30"],"kind":"leisure"},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[1,3],"start":"09:00","end":"15:00","offer":"«Золотой возраст» — три часа от 1 900 ₽","terms":"Женщинам от 55 лет, мужчинам от 60 лет. Маршрут № 4 — 1 900 ₽, № 2 — 2 300 ₽. Вход до 15:00 с оригиналом документа с фото и датой рождения. Кроме праздников. С 18 лет нужна регистрация в системе центра. Попроси тариф до оплаты, скидки не суммируются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[1,2,3,4,5],"start":"09:00","end":"18:00","offer":"«Зумерский» — два часа от 1 900 ₽","terms":"От 14 до 22 лет включительно, вход до 18:00. Маршрут № 4 за 1 900 ₽. Нужен оригинал документа с фото и датой рождения. В праздники тариф не действует. С 18 лет нужна регистрация в системе центра. Попроси тариф до оплаты, скидки не суммируются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[1,2,3,4,5],"start":"09:00","end":"23:00","offer":"«День студента» — три часа от 2 000 ₽","terms":"Весь рабочий день в часы работы с 09:00 до 23:00. Для очников с оригиналом действующего студенческого. Маршрут № 4 за 2 000 ₽, № 2 за 2 600 ₽. Кроме праздников. С 18 лет нужна регистрация в системе центра. Попроси тариф до оплаты, скидки не суммируются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[2,4],"start":"09:00","end":"23:00","offer":"«Мамин час» — от 2 300 ₽ за двоих","terms":"Весь день в часы работы с 09:00 до 23:00, кроме праздников. Три часа для взрослого 18+ и ребёнка до 6 лет включительно. Маршрут № 4 за 2 300 ₽, № 2 за 2 700 ₽. Нужен оригинал свидетельства о рождении. С 18 лет нужна регистрация в системе центра. Попроси тариф до оплаты, скидки не суммируются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure"},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[2,4,6,7],"start":"09:00","end":"23:00","offer":"Семейный тариф со скидкой до 20%","terms":"Весь день для двух взрослых на одном маршруте № 2 или 4 и 1–4 детей 0–13 лет на детских маршрутах. Во вт и чт скидка 20%, в выходные и праздники 10%. С 31 декабря по 10 января тариф выходного дня. Нужны один чек и регистрация взрослых. Скидки не складываются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","hoursByDate":{"2026-12-31":["00:00","00:00"],"2027-01-01":["00:00","00:00"],"2027-01-02":["00:00","00:00"],"2027-01-03":["00:00","00:00"],"2027-01-04":["00:00","00:00"],"2027-01-05":["00:00","00:00"],"2027-01-06":["00:00","00:00"],"2027-01-07":["00:00","00:00"],"2027-01-08":["00:00","00:00"],"2027-01-09":["00:00","00:00"],"2027-01-10":["00:00","00:00"]}},
  {"title":"Аквамир","address":"Яринская, 8","district":"Ленинский","venueId":"aquaworld","weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"21:00","offer":"Детям до 4 лет вход бесплатно","terms":"Весь день с 10:00 до 21:00 с сопровождающим взрослым. Возьми оригинал документа о возрасте ребёнка. Взрослый покупает свою путёвку. В дни повышенного спроса уточни условия.","source":"https://akvaparknsk.ru/price","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Новосибирский зоопарк","address":"Тимирязева, 71/1","district":"Заельцовский","venueId":"zoo","weekdays":[1,2,3,4,5,6,7],"start":"10:00","end":"17:00","offer":"Льготный билет за 350 ₽ вместо 700 ₽","terms":"Весь день до закрытия касс. В будни вход с 10:00, в выходные и праздники с 09:00, касса до 17:00. Для граждан РФ с документом, в том числе детей 7–16 лет, очников учебных заведений РФ до 24 лет, женщин от 55 и мужчин от 60 лет.","source":"https://zoonovosib.ru/visitors/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"6":["09:00","17:00"],"7":["09:00","17:00"]},"hoursByDate":{"2026-12-31":["09:00","17:00"],"2027-01-01":["09:00","17:00"],"2027-01-02":["09:00","17:00"],"2027-01-03":["09:00","17:00"],"2027-01-04":["09:00","17:00"],"2027-01-05":["09:00","17:00"],"2027-01-06":["09:00","17:00"],"2027-01-07":["09:00","17:00"],"2027-01-08":["09:00","17:00"],"2027-01-09":["09:00","17:00"],"2027-01-10":["09:00","17:00"]}},
  {"title":"Боулинг «Фотон»","address":"Блюхера, 32","district":"Ленинский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"12:00","end":"20:00","offer":"Скидка 20% на боулинг для студентов и сотрудников НГТУ","terms":"Весь день на одну дорожку для преподавателей, сотрудников и студентов НГТУ. Скидки не складываются. Пн–чт с 12:00 до 20:00, пт–вс и праздники до 21:00.","source":"https://foton.nstu.ru/%D1%86%D0%B5%D0%BD%D1%8B/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"5":["12:00","21:00"],"6":["12:00","21:00"],"7":["12:00","21:00"]},"hoursByDate":{"2026-12-31":["00:00","00:00"],"2027-01-01":["00:00","00:00"],"2027-01-02":["00:00","00:00"],"2027-01-03":["00:00","00:00"],"2027-01-04":["00:00","00:00"],"2027-01-05":["00:00","00:00"],"2027-01-06":["00:00","00:00"],"2027-01-07":["00:00","00:00"],"2027-01-08":["00:00","00:00"],"2027-01-09":["00:00","00:00"],"2027-01-10":["00:00","00:00"]}},
  {"title":"Боулинг «Тёрки»","address":"Красный проспект, 2/1, 2-й этаж","district":"Центральный","venueId":null,"weekdays":[1,2,3,4,5],"start":"12:00","end":"16:00","offer":"Два часа боулинга за 700 ₽ с человека","terms":"Дневной тариф в будни. До или после игры можно бесплатно сыграть в бильярд и пинг-понг. Скидки не суммируются. В праздники уточни расписание.","source":"https://terkinsk.ru/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure"},
  {"title":"Боулинг «Квантум»","address":"Николая Островского, 200","district":"Дзержинский","venueId":null,"weekdays":[1,2,3,4,5],"start":"12:00","end":"14:00","offer":"Пенсионный тариф за 300 ₽","terms":"На входе в рабочие дни с пенсионным удостоверением. Включены боулинг, бильярд, настольный теннис и игровые симуляторы. Игры по очереди. Без других скидок.","source":"https://quantum36.ru/akcii/pens-tarif8167/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Боулинг «Квантум»","address":"Николая Островского, 200","district":"Дзержинский","venueId":null,"weekdays":[3],"start":"17:00","end":"23:59","offer":"Безлимит с едой и напитками за 2 400 ₽","terms":"По средам, последний заказ до 23:59. В каждом заказе по одному блюду и напитку из спецменю, без выноса. Дорожка на два часа, продление по очереди. Без сертификатов и других акций.","source":"https://quantum36.ru/akcii/polnyy-bezlimit6048/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure"},
  {"title":"Фёдоровские бани","address":"Советская, 36","district":"Центральный","venueId":"fedorov-baths","weekdays":[2,3,4,5,6,7],"start":"11:00","end":"23:00","offer":"Бесплатный вход в неделю дня рождения","terms":"Весь день по карте постоянного гостя, которую выдают после визита. В день рождения и три дня до или после. Мужчинам два часа, женщинам четыре. Вторник женский, понедельник санитарный. Вт–чт 11:00–23:00, пт 11:00–00:00, сб 10:00–00:00, вс 10:00–23:00.","source":"https://fedorovskiebany.ru/index.php?route=promo/promo/info&promo_id=6","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","hoursByDay":{"5":["11:00","00:00"],"6":["10:00","00:00"],"7":["10:00","23:00"]}},
  {"title":"Новосибирский цирк","address":"Челюскинцев, 21","district":"Железнодорожный","venueId":"mahogany-circus","weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Дети до 3 лет проходят бесплатно","terms":"Весь день на представления по афише. Ребёнок без отдельного места, нужен оригинал свидетельства о рождении. С трёх лет билет по полной цене. Кассы с 10:00 до 19:00.","source":"https://www.circus-novosibirsk.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Художественный музей · постоянная экспозиция","address":"Красный проспект, 5","district":"Центральный","venueId":null,"weekdays":[2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Вход за 350 ₽ вместо 450 ₽","terms":"Льгота на весь день для школьников, очников, пенсионеров и людей с инвалидностью III группы. Нужен документ. Дети до 5 лет включительно бесплатно. Пн выходной. Время работы и доступные залы проверь на дату визита.","source":"https://nsartmuseum.ru/ticket-prices","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Художественный музей · выставочные залы","address":"Свердлова, 10","district":"Центральный","venueId":"art-museum","weekdays":[2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Скидка 100 ₽ на билет на выставку","terms":"Льгота на весь день для школьников, очников, пенсионеров и людей с инвалидностью III группы. Нужен документ. Цоколь и 1–2-й этажи за 500 ₽, 3-й этаж за 550 ₽. Пн выходной. Расписание зависит от выставки.","source":"https://nsartmuseum.ru/ticket-prices","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Бассейн «Волна Сибири»","address":"Охотская, 86/5","district":"Заельцовский","venueId":null,"weekdays":[1,2,3,4,5,6,7],"start":"11:00","end":"14:00","offer":"Свободное плавание за 400 ₽ вместо 650 ₽","terms":"Пенсионерам, студентам, людям с инвалидностью, многодетным и ветеранам боевых действий. Проверь свободные дорожки по расписанию. С 31 декабря по 10 января льгота не действует.","source":"https://volnasib.ru/swimming-pool/","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Каток «Спартак»","address":"Мичурина, 10","district":"Центральный","venueId":"winter-spartak","weekdays":[2,3,4,5,6,7],"start":"16:00","end":"20:00","offer":"Прокат коньков за 200 ₽ в час вместо 350 ₽","terms":"Пенсионерам и детям до 10 лет включительно с размером коньков до 35 включительно. Льготный тариф весь день. Выдача вт–чт с 16:00 до 20:00, пт с 16:00 до 21:00, сб с 11:00 до 21:00, вс с 11:00 до 20:00. Нужен залог.","source":"https://katok.spartak-nsk.ru/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true,"hoursByDay":{"5":["16:00","21:00"],"6":["11:00","21:00"],"7":["11:00","20:00"]}},
  {"title":"Сандуны Сибирь","address":"Каменская, 19а","district":"Центральный","venueId":"sanduny","weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Двое детей с одним взрослым — бесплатно в первом разряде","terms":"Весь день по расписанию первого мужского или женского разряда. Для детей 3–12 лет, третий и последующие дети за полцены. До 3 лет бесплатно без отдельного места. Мужчины и женщины посещают раздельно.","source":"https://sibir.sanduny.ru/voprosy-i-otvety","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure"},
  {"title":"Сандуны Сибирь","address":"Каменская, 19а","district":"Центральный","venueId":"sanduny","weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Одно бесплатное посещение в день рождения или в следующие 7 дней","terms":"Весь день по расписанию выбранного разряда. По карте «Банного клуба» со статусом «Дубовый» и кешбэком от 5%. Скидка на основное меню 10%.","source":"https://sibir.sanduny.ru/voprosy-i-otvety","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure"},
  {"title":"Боулинг SkyCity","address":"Немировича-Данченко, 142, ТРК «Горский»","district":"Кировский","venueId":null,"weekdays":[6,7],"start":"10:00","end":"12:00","offer":"«Бодрое утро» — дорожка за 890 ₽ в час","terms":"На дорожке до шести игроков. Скидки не складываются. В праздничные и предпраздничные дни уточни условия перед бронированием.","source":"https://skynsk.ru/bowling","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure"},
  {"title":"Боулинг SkyCity","address":"Немировича-Данченко, 142, ТРК «Горский»","district":"Кировский","venueId":null,"weekdays":[1,2,3,4,7],"start":"21:00","end":"22:00","offer":"Два часа боулинга за 1 980 ₽","terms":"При бронировании двух часов с 21:00 дорожка стоит 990 ₽ в час на компанию до шести человек. Игра до полуночи. Не суммируется с другими акциями. В праздничные и предпраздничные дни другие часы.","source":"https://skynsk.ru/bowling","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10","2026-12-30"],"kind":"leisure"},
  {"title":"Бильярд SkyCity","address":"Немировича-Данченко, 142, ТРК «Горский»","district":"Кировский","venueId":null,"weekdays":[1,2,3,4,5],"start":"15:00","end":"18:00","offer":"Студентам скидка 50% на бильярд","terms":"Пн–пт на игру за одним бильярдным столом. Возьми студенческий. Не складывается с другими акциями. В праздничные дни уточни условия.","source":"https://skynsk.ru/stocks","verifiedOn":"2026-12-20","validThrough":null,"excludeDates":["2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05","2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10"],"kind":"leisure","special":true},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Многодетным семьям скидка 20%","terms":"Весь день на детские маршруты и взрослые № 2 и 4. Минимум один родитель и ребёнок до 17 лет включительно. По пятницам вход с 14 лет. Нужны удостоверение многодетной семьи и регистрация для взрослых. Скидки не складываются. С 31 декабря по 10 января в пятницу можно с малышами.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true},
  {"title":"Мира Термы","address":"Окружная, 33","district":"Калининский","venueId":"mira-termy","weekdays":[1,2,3,4,5,6,7],"start":"00:00","end":"00:00","offer":"Скидка 20% гостям с инвалидностью и сопровождающему","terms":"Весь день с подтверждающим медицинским документом. Для взрослых любой группы и детей с инвалидностью, а также одного сопровождающего от 18 лет. Взрослым нужна регистрация. По пятницам вход с 14 лет, кроме 1 и 8 января. Скидки не складываются.","source":"https://www.miratermy.ru/prices/","verifiedOn":"2026-12-20","validThrough":null,"kind":"leisure","special":true}
];

// The ceiling is for two guests together. Unknown amounts must never count as zero.
function duoTotal(pair) {
  if (!Number.isFinite(pair.ticket) || pair.ticket < 0 || !Number.isFinite(pair.check) || pair.check <= 0) return null;
  return 2 * (pair.ticket + pair.check);
}

function duoGroups(events, food, venues, cinema, now) {
  const midnight = Date.parse(planDateKey(now) + "T00:00:00+07:00");
  const until = midnight + 7 * planDayMs;
  const groups = new Map();
  const dining = food.filter(place => afterHours[place.id] && !place.closureSource);
  function add(event, start, venue) {
    if (!(start > now && start < until) || (+start - midnight) % planDayMs < 17 * 3600000) return;
    if (!Number.isFinite(event.price) || event.price < 0 || event.price >= 1500 ||
        ["sold_out", "canceled", "cancelled", "postponed"].includes(event.availability) ||
        /отмен[её]н|перенес[её]н|билетов нет|билеты (?:распроданы|проданы)/i.test(event.title)) return;
    if (!venue && !event.venue && !event.address && !event.theatreId && !event.sourceId) return;
    const origin = venue || afterEventOrigin(event);
    if (!origin?.coords || origin.closureSource) return;
    const end = afterEventTime(event, start);
    const options = afterEventOptions(origin, dining, end.time, {limit: Infinity});
    const group = [];
    for (const option of options) {
      const pair = eveningPair(event, start, origin, end, option);
      const total = duoTotal(pair);
      if (total === null || total > 3000 || group.some(x => x.placeId === pair.placeId)) continue;
      group.push(pair);
    }
    if (!group.length) return;
    const key = group[0].occurrence + ":" + +start;
    if (!groups.has(key) || group[0].ticket < groups.get(key)[0].ticket) groups.set(key, group);
  }
  for (const event of events) {
    for (const start of event.starts) add(event, start);
  }
  if (cinema) {
    for (const venue of venues) {
      for (const session of cinema.get(venue.id) || []) {
        add({
          id: "film-" + venue.id + "-" + session.title, category: "cinema", title: session.title,
          price: session.price, bookingUrl: session.bookingUrl, availability: session.availability
        }, new Date(session.startsAt), venue);
      }
    }
  }
  return [...groups.values()].sort(([a],[b]) => a.starts - b.starts || duoTotal(a) - duoTotal(b));
}

function duoShareLink(pair, base) {
  const url = new URL("./", base);
  url.searchParams.set("duo", pair.key);
  url.hash = "duo";
  return telegramShareUrl(url.href, pair.title + " и " + pair.place + " · около " + eveningMoney(duoTotal(pair)) + " на двоих");
}

const ideaDate = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Novosibirsk", weekday: "short", day: "numeric", month: "short"
});

function ideaDayLabel(time, now) {
  const date = planDateKey(new Date(time));
  if (date === planDateKey(now)) return "Сегодня";
  if (date === planDateKey(new Date(+now + planDayMs))) return "Завтра";
  return ideaDate.format(time);
}

// Local opening hours, including offers that run past midnight.
// Undated offers disappear automatically unless checked again within 30 days.
function ideaDealWindow(deal, now) {
  const midnight = Date.parse(planDateKey(now) + "T00:00:00+07:00");
  const verified = Date.parse(deal.verifiedOn + "T00:00:00+07:00");
  const expires = deal.validThrough ? Date.parse(deal.validThrough + "T00:00:00+07:00") + planDayMs : verified + 30 * planDayMs;
  if (!(now >= verified && now < expires)) return null;
  // Look past the New Year break, but never offer a date beyond the review period.
  for (let i = -1; i < 30 && midnight + i * planDayMs < expires; i++) {
    const day = midnight + i * planDayMs;
    const weekday = new Date(day + planNskOffsetMs).getUTCDay() || 7;
    const date = planDateKey(new Date(day));
    if ((!deal.weekdays.includes(weekday) && !deal.hoursByDate?.[date]) || deal.excludeDates?.includes(date) ||
        (deal.validFrom && deal.validFrom > date)) continue;
    const [from, to] = deal.hoursByDate?.[date] || deal.hoursByDay?.[weekday] || [deal.start, deal.end];
    const at = time => Date.parse(date + "T" + time + ":00+07:00");
    const start = at(from);
    const end = Math.min(expires, at(to) + (to <= from ? planDayMs : 0));
    // A programme with unspecified session times is never evidence that a venue is open now.
    const bySchedule = from === "00:00" && to === "00:00";
    if (start >= verified && start < end && now < end) return {start, end, active: !bySchedule && !deal.confirmFirst && start <= now, bySchedule, deal};
  }
  return null;
}

function guideText(value) {
  return String(value || "").toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9%]+/g," ").trim();
}

function guideMatches(item, district, query) {
  if (district && item.district !== district) return false;
  const text = guideText([item.title,item.address,item.district,item.area,item.reason,item.offer,item.terms].join(" "));
  return guideText(query).split(" ").every(part => text.includes(part));
}

function guideDealGroups(offers, now, {district="", query="", period="next", type=""} = {}) {
  const groups = new Map();
  const dayIndex = row => Math.floor((row.start + planNskOffsetMs) / planDayMs);
  const order = (a,b) => dayIndex(a) - dayIndex(b) ||
    Number(Boolean(a.deal.special)) - Number(Boolean(b.deal.special)) ||
    Number(b.active) - Number(a.active) || Number(a.bySchedule) - Number(b.bySchedule) ||
    (a.active ? a.end - b.end : a.start - b.start);
  for (const offer of offers) {
    if (type && (type === "special" ? !offer.special : type !== offer.kind)) continue;
    const {branches = [], ...base} = offer;
    const rows = [];
    for (const point of [base,...branches]) {
      const deal = {...base,...point};
      if (!guideMatches(deal, district, query)) continue;
      const row = ideaDealWindow(deal, now);
      if (!row || (period === "now" && !row.active) ||
          (period === "today" && !row.active && planDateKey(new Date(row.start)) !== planDateKey(now))) continue;
      rows.push(row);
    }
    if (!rows.length) continue;
    const key = offer.title + "|" + offer.offer;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(...rows);
  }
  return [...groups.values()].map(group => group.sort(order)).sort((a,b) => order(a[0],b[0]));
}

function guideDays(days) {
  const sorted = [...days].sort((a,b) => a - b);
  const names = ["","Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
  if (sorted.length === 7) return "Ежедневно";
  if (sorted.length >= 3 && sorted.at(-1) - sorted[0] === sorted.length - 1)
    return names[sorted[0]] + "–" + names[sorted.at(-1)].toLowerCase();
  return sorted.map(i => names[i]).join(", ");
}

function installIdeas({getEvents, getFood, places, cinemas, openItem, loaded}) {
  const get = id => document.getElementById(id);
  const byId = new Map(places.map(item => [item.id, item]));
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function button(label, fn, cls = "idea-action") {
    const b = el("button", cls, label);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }
  function link(label, url, cls = "idea-action") {
    const a = el("a", cls, label);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }
  function details(id, label) {
    return cardDetailLink(byId.get(id), openItem, label, "idea-action");
  }
  function filterBar(id, choices, choose) {
    const root = get(id);
    for (const [value, name] of choices) {
      const control = button(name, () => choose(value), "idea-filter");
      control.dataset.value = value;
      root.append(control);
    }
    return value => {
      for (const control of root.children) control.setAttribute("aria-pressed", String(control.dataset.value === value));
    };
  }
  const chosen = new Map();
  let day = "week", maxCards = 6, pending = true, lastDuoRender = 0;
  let previousDuo = "";
  const checkDay = filterBar("duo-dates", [["week","7 дней"],["today","Сегодня"],["tomorrow","Завтра"]], value => {
    day = value;
    maxCards = 6;
    pending = false;
    renderDuo(new Date());
  });

  function duoCard(group) {
    const slot = eveningSlot(group[0]);
    const card = el("article", "idea-card duo-card");
    function paint(pair) {
      chosen.set(slot, pair.key);
      const top = el("div", "duo-top");
      top.append(el("span","idea-kicker", eveningDayLabel.format(pair.starts)),
        el("strong","duo-price","≈ " + eveningMoney(duoTotal(pair))));
      const stops = el("div", "duo-stops");
      const stop = (clock, title, description) => {
        const row = el("div", "duo-stop");
        const label = el("div");
        label.append(el("h3", "", title), el("p","idea-note",description));
        row.append(el("strong", "duo-time", clock), label);
        return row;
      };
      const walk = link(afterWalkingLabel(pair) + " · 2ГИС ↗", pair.route, "duo-walk");
      const arrival = pair.departure + (pair.walkingMinutes ?? Math.max(5, Math.ceil(pair.distance / 55))) * 60000;
      stops.append(stop(afterClock.format(pair.starts), pair.title, pair.venue),
        walk, stop("≈ " + afterClock.format(arrival), pair.place, pair.placeAddress + (pair.close ? " · до " + pair.close : " · круглосуточно")));
      const cost = el("p", "duo-cost", (pair.ticket === 0 ? "Вход свободный" : "Билеты от " + eveningMoney(pair.ticket) + " × 2") +
        " + чек " + eveningMoney(pair.check) + " × 2");
      const actions = el("div", "idea-actions");
      if (/^https?:\/\//i.test(pair.eventUrl)) actions.append(link(pair.ticket ? "Билеты ↗" : "У организатора ↗", pair.eventUrl, "idea-action idea-primary"));
      actions.append(details(pair.placeId, "О месте"), link("Поделиться", duoShareLink(pair, location.href)));
      card.replaceChildren(top, stops, cost, actions);
      if (group.length > 1) {
        const index = group.indexOf(pair);
        const swap = button("Другое место после →", () => {
          pending = false;
          paint(group[(index + 1) % group.length]);
          card.querySelector(".duo-swap").focus({preventScroll:true});
        }, "duo-swap");
        card.append(swap);
      }
    }
    paint(group.find(pair => pair.key === chosen.get(slot)) || group[0]);
    return card;
  }

  async function renderDuo(now) {
    const version = ++lastDuoRender;
    checkDay(day);
    const status = get("duo-status");
    const list = get("duo-list");
    const more = get("duo-more");
    if (!list.childElementCount) status.textContent = "Сверяем билеты и часы работы…";
    const cinema = await loadCinemaSchedule();
    if (version !== lastDuoRender) return;
    const groups = duoGroups(getEvents(), getFood(), cinemas, cinema, now);
    const requested = new URL(location.href).searchParams.get("duo");
    let message = "";
    if (pending && requested) {
      const match = groups.find(group => group.some(pair => pair.key === requested));
      if (match) {
        chosen.set(eveningSlot(match[0]), requested);
        groups.unshift(...groups.splice(groups.indexOf(match), 1));
        message = "Первым показываем вечер, которым с тобой поделились.";
      } else if (loaded()) {
        message = "Этот маршрут уже недоступен. Можно выбрать другой.";
      }
    }
    const selected = planDateKey(new Date(+now + (day === "tomorrow" ? planDayMs : 0)));
    const filtered = groups.filter(([pair]) => day === "week" || planDateKey(new Date(pair.starts)) === selected);
    // Let different events appear before repeat screenings of the same film.
    const distinct = new Set(), first = [], repeats = [];
    for (const group of filtered) {
      const title = group[0].title.toLowerCase();
      (distinct.has(title) ? repeats : first).push(group);
      distinct.add(title);
    }
    const visible = [...first, ...repeats].slice(0, maxCards);
    if (!visible.length && loaded()) message += (message ? " " : "") + (day === "week" ?
      "На ближайшие семь дней пока нет пар с известной ценой и подходящим временем." :
      "На этот вечер ничего не нашлось. Посмотри варианты на семь дней.");
    status.textContent = !visible.length && !loaded() ? "Сверяем билеты и часы работы…" : message;
    const signature = JSON.stringify(visible.map(group => [chosen.get(eveningSlot(group[0])) || group[0].key, group]));
    if (signature !== previousDuo) {
      list.replaceChildren(...visible.map(duoCard));
      previousDuo = signature;
    }
    more.hidden = filtered.length <= maxCards;
  }
  get("duo-more").addEventListener("click", () => { maxCards += 6; renderDuo(new Date()); });

  const districts = [...new Set(localSelections.map(i => i.district))].sort((a,b) => a.localeCompare(b,"ru"));
  const pageSize = 10;
  const plural = new Intl.PluralRules("ru");
  const forms = {one:0, few:1, many:2};
  const numberOf = (n, variants) => n + " " + variants[forms[plural.select(n)] ?? 2];
  const addressCount = n => numberOf(n, ["адрес","адреса","адресов"]);
  function guideControls(prefix, render, resetExtra) {
    const area = get(prefix+"-area"), query = get(prefix+"-query"), reset = get(prefix+"-reset"), more = get(prefix+"-more");
    for (const name of districts) area.add(new Option(name, name));
    let limit = pageSize;
    function update() { limit = pageSize; render(new Date()); }
    area.addEventListener("change", update);
    query.addEventListener("input", update);
    reset.addEventListener("click", () => {
      query.value = area.value = "";
      refreshChoiceSelect(area);
      resetExtra?.();
      update();
    });
    more.addEventListener("click", () => { limit += pageSize; render(new Date()); });
    return {
      update,
      read: () => ({district:area.value, query:query.value.trim(), limit}),
      show(rows, summary, draw, filtered = false) {
        reset.hidden = !filtered && !area.value && !query.value;
        get(prefix+"-status").textContent = summary;
        more.hidden = limit >= rows.length;
        more.textContent = "Показать ещё " + Math.min(pageSize, Math.max(0,rows.length-limit));
        get(prefix+"-list").replaceChildren(...rows.slice(0,limit).map(draw));
      }
    };
  }
  function mapLink(item, label = "На карте ↗", cls = "idea-action") {
    return link(label, "https://2gis.ru/novosibirsk/search/" + encodeURIComponent(item.title + " " + item.address), cls);
  }
  function locationAction(item) {
    if (!byId.has(item.venueId)) return mapLink(item);
    const hall = ["nsk-aura-food-hall","nsk-klp-food-hall","gastro-court"].includes(item.venueId);
    return details(item.venueId, hall ? "О фуд-холле" : "О месте");
  }
  const localControls = guideControls("local",renderLocals);
  let lastLocal = "";
  function renderLocals() {
    const state = localControls.read();
    const key = JSON.stringify(state);
    if (lastLocal === key) return;
    lastLocal = key;
    const rows = localSelections.filter(item => guideMatches(item,state.district,state.query));
    const total = rows.length ? numberOf(rows.length,["место","места","мест"]) : "Ничего не нашлось. Попробуй другую улицу или убери район.";
    localControls.show(rows,total,item => {
      const card = el("article","idea-card local-card");
      const place = byId.get(item.venueId);
      const photo = place && venuePhoto(place, "local-photo", {decorative:true});
      const heading = el("div", "local-heading");
      const body = el("div");
      const area = item.area === item.district+" район" ? item.area : item.district + " · " + item.area;
      body.append(el("span","idea-kicker",area),el("h3","",item.title),el("p","idea-note",item.address));
      heading.append(body);
      if (photo) heading.append(photo);
      const actions = el("div","idea-actions");
      actions.append(locationAction(item),link("Подробнее ↗",item.source,"idea-source"));
      card.append(heading,el("p","idea-reason",item.reason),actions);
      return card;
    });
  }

  let period = "next", type = "", previousDeals = "";
  const dealControls = guideControls("deal", renderDeals, () => { period = "next"; type = ""; });
  const checkPeriod = filterBar("deal-time", [["next","Ближайшие"],["today","Сегодня"],["now","Уже идут"]], value => {
    period = value;
    dealControls.update();
  });
  const checkType = filterBar("deal-type", [["","Все"],["food","Еда"],["leisure","Досуг"],["special","Льготы"]], value => {
    type = value;
    dealControls.update();
  });
  function timing({start,end,bySchedule,active,deal},now) {
    if (deal.confirmFirst) return "Уточни в филиале · последний час работы";
    const day = ideaDayLabel(start, now);
    if (bySchedule) return day + " · по расписанию";
    return active ? "Уже идёт · до " + afterClock.format(end) : day + " · " + afterClock.format(start) + "–" + afterClock.format(end);
  }
  function dealCard(group,now) {
    const first = group[0], deal = first.deal;
    const card = el("article","idea-card deal-card");
    const info = el("div","deal-detail");
    const when = timing(first,now);
    info.append(el("strong","",deal.title),el("p","idea-note",deal.district+" · "+deal.address));
    const schedule = deal.hoursByDate || deal.hoursByDay ? "Время зависит от даты" : guideDays(deal.weekdays);
    card.append(el("span","idea-kicker",when),el("h3","",deal.offer),info,
      el("p","deal-rule",schedule + (deal.special ? " · Льготный тариф" : "")),el("p","idea-reason",deal.terms));
    if (group.length > 1) {
      const list = el("details","deal-branches");
      list.append(el("summary","",addressCount(group.length)+" · где и когда"));
      for (const row of group) {
        const point = row.deal;
        const line = el("div","deal-branch");
        line.append(mapLink(point,point.district+" · "+point.address+" ↗","branch-map"),
          el("span","idea-note",timing(row,now)));
        if (point.terms !== deal.terms) line.append(el("span","idea-note",point.terms));
        if (point.source !== deal.source) line.append(link("Условия филиала ↗",point.source,"idea-source"));
        list.append(line);
      }
      card.append(list);
    }
    const actions = el("div","idea-actions");
    actions.append(locationAction(deal),link("Условия ↗",deal.source,"idea-source"));
    const date = s => s.split("-").reverse().join(".");
    const checked = (deal.confirmFirst ? "Уточни акцию в филиале · источник от 2022 года" : "Проверено "+date(deal.verifiedOn))+(deal.validThrough ? " · до "+date(deal.validThrough)+" включительно" : "");
    card.append(el("p","idea-note deal-checked",checked),actions);
    return card;
  }
  function renderDeals(now) {
    checkPeriod(period);
    checkType(type);
    const state = {...dealControls.read(),period,type};
    const rows = guideDealGroups(timedOffers,now,state);
    const key = planDateKey(now)+JSON.stringify([state,rows]);
    if (previousDeals === key) return;
    previousDeals = key;
    const count = new Set(rows.flat().map(({deal}) => deal.district+"|"+deal.address.split(/, (?!корпус )/i, 2).join(", ").toLowerCase())).size;
    const summary = rows.length ? numberOf(rows.length,["предложение","предложения","предложений"])+" · "+addressCount(count) :
      period === "next" ? "По этим условиям пока нет предложений. Попробуй убрать один из фильтров." :
      "Подходящих скидок нет. В «Ближайших» можно посмотреть следующие даты.";
    dealControls.show(rows,summary,group => dealCard(group,now),Boolean(type || period !== "next"));
  }
  return (screen, now) => {
    if (screen === "duo") renderDuo(now);
    if (screen === "locals") renderLocals();
    if (screen === "deals") renderDeals(now);
  };
}
// The feed uses Novosibirsk civil time. Each showing has its own travel deadline.
const afterWorkReserve = 10;
const afterWorkCount = new Intl.PluralRules("ru-RU");
const afterWorkLeftBank = new Set(["metro-52.300", "metro-52.301", "metro-52.967", "sibir-arena", "left-bank-theatre"]);
const afterWorkDayLabel = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Novosibirsk", weekday: "short", day: "numeric", month: "short"
});

function afterWorkCoords(coords) {
  return Array.isArray(coords) && coords.length === 2 && coords.every(Number.isFinite) &&
    Math.abs(coords[0]) <= 90 && Math.abs(coords[1]) <= 180;
}

function afterWorkWalk(point, place) {
  if (!afterWorkCoords(point?.coords) || !afterWorkCoords(place?.coords)) return null;
  const [lat, lon] = point.coords;
  const [north, east] = place.coords;
  const distance = Math.ceil(111195 * Math.hypot(north - lat, (east - lon) * Math.cos((north + lat) * Math.PI / 360)));
  const routed = walkingRoutes[point.id]?.[place.id];
  if (Number.isFinite(routed) && routed > 0) return { distance, minutes: Math.ceil(routed) };
  // Short as the crow flies, but there is no pedestrian crossing at the metro bridge.
  if (point.id && afterWorkLeftBank.has(point.id) !== afterWorkLeftBank.has(place.id)) return null;
  // Approximate 4 km/h plus 1/3 for detours. Never present this as a routed distance.
  return { distance, minutes: Math.max(3, Math.ceil((distance + (point.accuracy || 0)) / 50)) };
}

function afterWorkOptions(events, { now, day, time, point, limit }) {
  const planned = Date.parse(day + "T" + time + ":00+07:00");
  const departure = Math.max(planned, +now);
  const midnight = Date.parse(day + "T00:00:00+07:00");
  const until = midnight + planDayMs;
  if (!Number.isFinite(departure) || !(departure < until) || !(limit > 0)) return [];
  const matches = [];
  const seen = new Set();
  for (const item of events) {
    if (["sold_out", "canceled", "cancelled", "postponed"].includes(item.availability) ||
        /отмен[её]н|перенес[её]н|билетов нет|билеты (?:распроданы|проданы)/i.test(item.title)) continue;
    const starts = item.starts.filter((date) => date > departure && date < until);
    if (!starts.length) continue;
    const place = afterEventOrigin(item);
    const walk = afterWorkWalk(point, place);
    if (!walk || walk.minutes > limit) continue;
    for (const start of starts) {
      const by = +start - (walk.minutes + afterWorkReserve) * 60000;
      const key = [place.id, item.title.trim().toLowerCase(), +start].join("\u0000");
      if (by < departure || seen.has(key)) continue;
      seen.add(key);
      matches.push({ item, start, by, ...walk });
    }
  }
  return matches.sort((a, b) => a.start - b.start || a.minutes - b.minutes || a.item.title.localeCompare(b.item.title, "ru"));
}

function installAfterWork({ root, getEvents, openEvent }) {
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  function button(className, text, action) {
    const el = node("button", className, text);
    el.type = "button";
    el.addEventListener("click", action);
    return el;
  }
  const filters = node("div", "aw-fields");
  function field(name, label, options, value) {
    const wrap = node("label", "aw-" + name);
    const select = node("select");
    select.setAttribute("aria-label", label);
    for (const [id, title] of options) select.add(new Option(title, id));
    if (value) select.value = value;
    wrap.append(node("span", "", label), select);
    filters.append(wrap);
    return select;
  }
  const day = field("day", "Когда", []);
  const times = Array.from({length: 24 * 12}, (_, step) => {
    const time = String(Math.floor(step / 12)).padStart(2, "0") + ":" + String(step % 12 * 5).padStart(2, "0");
    return [time, time];
  });
  const time = field("time", "Выхожу в", times, "18:00");
  enhanceTimeSelect(time, "Когда выходишь с работы?", {clock: true});
  const origin = field("origin", "Откуда", nearbyPoints.map((point) =>
    [point.id, (point.type === "metro" ? "м. " : "") + point.title]), "metro-52.297");
  const limit = field("limit", "Пешком", [15, 20, 30, 40].map((n) => [n, "до " + n + " мин"]), "30");
  const geoStatus = node("span", "aw-note");
  geoStatus.setAttribute("role", "status");
  const geo = button("aw-link", "От моего места", locate);
  const location = node("div", "aw-location");
  location.append(geo);
  filters.append(location);
  const note = node("p", "aw-note", "Время по Новосибирску. Путь оцениваем по расстоянию и оставляем 10 минут до начала. Проверь маршрут перед выходом.");
  const status = node("p", "aw-status");
  status.setAttribute("role", "status");
  const list = node("div", "aw-results");
  root.replaceChildren(filters, geoStatus, note, status, list);

  let gps = null;
  let request = 0;
  let today;
  let lastOrigin = origin.value;
  let previous;
  let previousEvents;
  function resetLocation(message = "") {
    request++;
    geo.disabled = false;
    geo.textContent = "От моего места";
    gps = null;
    if (origin.value === "gps") origin.value = lastOrigin;
    if (origin.options.length > nearbyPoints.length) origin.remove(nearbyPoints.length);
    refreshChoiceSelect(origin);
    geoStatus.textContent = message;
  }

  function locate() {
    if (gps) {
      resetLocation();
      render();
      return;
    }
    const token = ++request;
    geo.disabled = true;
    geoStatus.textContent = "Определяем, где ты…";
    function fail() {
      if (token === request) resetLocation("Не удалось определить место. Выбери станцию или ориентир.");
    }
    try {
      navigator.geolocation.getCurrentPosition(({coords}) => {
        if (token !== request) return;
        const pair = [coords.latitude, coords.longitude];
        if (!afterWorkCoords(pair) || !Number.isFinite(coords.accuracy) || coords.accuracy > 300) return fail();
        gps = {coords: pair, accuracy: Math.ceil(coords.accuracy)};
        origin.add(new Option("Моё место", "gps"));
        origin.value = "gps";
        refreshChoiceSelect(origin);
        geo.disabled = false;
        geo.textContent = "Сбросить геопозицию";
        geoStatus.textContent = "Координаты остаются на устройстве.";
        render();
      }, fail, {timeout: 10000, maximumAge: 60000, enableHighAccuracy: true});
    } catch { fail(); }
  }
  origin.addEventListener("change", () => {
    if (origin.value !== "gps") {
      lastOrigin = origin.value;
      resetLocation();
    }
  });
  for (const control of [origin, day, time, limit]) control.addEventListener("change", () => render());

  function eventRow({item, start, minutes, by, distance}) {
    const row = button("aw-event", "", () => openEvent({...item, start}, row));
    const clock = node("time", "aw-start", afterClock.format(start));
    clock.dateTime = start.toISOString();
    const details = node("span", "aw-details");
    const length = distance < 1000 ? Math.max(10, Math.round(distance / 10) * 10) + " м" :
      (distance / 1000).toLocaleString("ru-RU", {maximumFractionDigits: 1}) + " км";
    const venue = [item.venue, item.priceLabel].filter(Boolean).join(" · ");
    details.append(node("strong", "", item.title), node("span", "aw-note", venue),
      node("span", "aw-trip", "Выйти до " + afterClock.format(by) + " · ≈ " + minutes + " мин пешком"),
      node("span", "aw-note", distance < 10 ? "У места старта" : length + " по прямой"));
    const arrow = node("span", "aw-next", "›");
    arrow.setAttribute("aria-hidden", "true");
    row.append(clock, details, arrow);
    return row;
  }

  function render(now = new Date()) {
    if (today !== planDateKey(now)) {
      today = planDateKey(now);
      const selected = day.value;
      day.replaceChildren();
      for (let i = 0; i < 7; i++) {
        const date = new Date(+now + i * planDayMs);
        day.add(new Option(["Сегодня", "Завтра"][i] || afterWorkDayLabel.format(date), planDateKey(date)));
      }
      day.value = selected >= today ? selected : today;
      refreshChoiceSelect(day);
    }
    const events = getEvents();
    const point = gps || nearbyPoints.find((item) => item.id === origin.value);
    const params = { now, day: day.value, time: time.value, limit: +limit.value, point };
    const signature = [params.day, params.time, params.limit, origin.value, request, Math.ceil(+now / 60000)].join("|");
    if (signature === previous && events === previousEvents) return;
    previous = signature;
    previousEvents = events;
    const matches = afterWorkOptions(events, params);
    const left = Date.parse(day.value + "T" + time.value + ":00+07:00") < +now;
    const start = left ? "Считаем от текущего времени. " : "";
    if (matches.length) {
      const noun = {one: "событие", few: "события", many: "событий"}[afterWorkCount.select(matches.length)];
      status.textContent = start + "Можно успеть на " + matches.length + " " + noun + ".";
      list.replaceChildren(...matches.map(eventRow));
      return;
    }
    status.textContent = start + "Подходящих событий пока нет. Попробуй другую дату или точку старта.";
    list.replaceChildren();
    for (const other of day.options) {
      if (other.value <= params.day || !afterWorkOptions(events, {...params, day: other.value}).length) continue;
      list.append(button("aw-link", "Показать варианты · " + other.text.toLowerCase(), () => {
        day.value = other.value;
        refreshChoiceSelect(day);
        render();
      }));
      break;
    }
  }
  return render;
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
  const rangeButtons = [...document.querySelectorAll("#view-controls [data-range], .afisha-refine [data-range]")];
  const categoryButtons = [...get("category-controls").querySelectorAll("[data-category]")];
  const categoryGroup = get("category-controls");
  const categoryMore = get("category-more");
  function showCategories(expanded) {
    categoryGroup.classList.toggle("expanded", expanded);
    categoryMore.setAttribute("aria-expanded", String(expanded));
    categoryMore.textContent = expanded ? "Свернуть" : "Ещё";
  }
  categoryMore.addEventListener("click", () => {
    const opening = categoryMore.getAttribute("aria-expanded") !== "true";
    showCategories(opening);
    if (opening) categoryButtons[5].focus({ preventScroll: true });
  });
  const search = get("search");
  const savedToggle = get("saved-toggle");
  const foodGrid = get("food-grid");
  const foodSearch = get("food-search");
  const foodButtons = [...get("food-controls").querySelectorAll("[data-food]")];
  const foodFormatButtons = [...get("food-controls").querySelectorAll("[data-food-format]")];
  const foodBudgetQuick = get("food-budget-quick");
  const foodBudgetNote = get("food-budget-note");
  const foodEveningOffers = get("food-evening-offers");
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
    cinema: "Кино",
    stage: "Спектакль",
    concerts: "Концерт",
    sports: "Спорт",
    standup: "Стендап",
    musical: "Музыкальный театр",
    exhibitions: "Выставка",
    workshops: "Мастер-класс",
    excursions: "Экскурсия",
    family: "Для семьи",
    other: "Досуг",
    coffee: "Кофейня",
    dining: "Кафе и рестораны",
    wellness: "Спа и термы",
    bars: "Бар",
  };
  const rangeLabels = {today: "Сегодня", tomorrow: "Завтра", week: "Ближайшие 7 дней", tonight: "Сегодня вечером", weekend: "На выходных"};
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
  const venueCatalog = [...FOOD, ...VENUE_ADDITIONS, ...CITY_VENUES, ...REGIONAL_RINKS, ...BERDSK_ISKITIM_VENUES, ...REGIONAL_VENUES, ...DIRECTORY_VENUES, ...FOOD_EXPANSION_VENUES]
    .map(cityEntry).filter((item) => item.link);
  const placeCatalog = [...venueCatalog, ...osmFoodDirectory(venueCatalog).map(cityEntry)];
  const mapItems = placeCatalog.filter((item) => !item.closureSource);
  const cityItems = venueCatalog.filter((item) => !item.closureSource && venueLocality(item) === "nsk");
  const featuredIds = ["nsk-vah-kakoe-pesto", "nsk-petra-rooftop", "nsk-poke-top-gorkogo", "gorynich", "syrovarnya", "baranjar", "puppenhaus", "sibir-sibir", "kardamon", "taqueria-del-centro", "beerman-roof", "sparks-home"];
  const food = cityItems.filter((item) => foodCategories.includes(item.category));
  const featured = featuredIds.map((id) => food.find((item) => item.id === id)).filter(Boolean);
  const restaurants = [...featured, ...food.filter((item) => !featuredIds.includes(item.id) &&
    !["canteen", "shawarma", "snackBar", "foodCourt"].includes(venueFoodFormat(item)) &&
    (!item.foodServices || venueMatchesFoodService(item, "dineIn")))];
  const diningDirectory = [...featured, ...mapItems.filter((item) => isFoodVenue(item) && !featuredIds.includes(item.id))];
  const foodPlacesByCity = new Set(diningDirectory.map(foodDirectoryLocality));
  for (const [id, label] of sortedCityLocalities(foodPlacesByCity)) foodLocality.add(new Option(label, id));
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
  const scheduleScreens = new Set(["home", "afisha", "evening", "plan", "duo", "afterwork"]);
  const appTabs = document.querySelectorAll(".app-tabs [data-tab]");
  let activeScreen;

  function routeScreen() {
    const url = new URL(location.href);
    const params = url.searchParams;
    if (eveningPollPath.test(url.pathname) || params.has("eveningPoll") || params.has("eveningStats") || params.has("redeem")) return "evening";
    const anchor = url.hash.slice(1).split(/[?&]/, 1)[0];
    if (screenIds.has(anchor)) return anchor;
    if (params.has("planDay")) return "plan";
    if (params.has("places") || params.has("placesSaved") || params.has("city")) return "map";
    if (["day", "category", "saved"].some((key) => params.has(key)) || anchor === "places") return "afisha";
    return "home";
  }

  function showScreen() {
    activeScreen = routeScreen();
    for (const screen of screens) screen.hidden = screen.id !== activeScreen;
    get("app-back").hidden = ["home", "afisha", "food", "map"].includes(activeScreen);
    for (const tab of appTabs) {
      if (tab.dataset.tab === activeScreen) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    }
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
      else if (state.category === "cinema") destination = "?category=cinema#afisha";
      else if (state.category !== "all") destination = "?day=week&category=" + state.category + "#afisha";
    }
    if (activeScreen === "map") {
      destination = new URLSearchParams(location.search).get("places") === "winter"
        ? "?places=winter&city=all#map"
        : "?city=all&view=map#map";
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
  const currentBundle = document.querySelector('script[src*="app-v27.js"]')?.getAttribute("src");
  const currentStyle = document.querySelector('link[href*="styles-v27.css"]')?.getAttribute("href");
  let nextUpdateCheck = 0;
  const refreshVersion = get("refresh-version");
  if (staticEventFeed() && refreshVersion) {
    refreshVersion.hidden = false;
    refreshVersion.addEventListener("click", () => {
      const url = new URL(location.href);
      url.searchParams.set("v", refreshVersion.dataset.version || Date.now().toString(36));
      location.replace(url.href);
    });
  }
  async function checkForUpdate() {
    if (!staticEventFeed() || !currentBundle || document.hidden || Date.now() < nextUpdateCheck) return;
    nextUpdateCheck = Date.now() + 60_000;
    try {
      const index = new URL("./index.html", document.baseURI);
      index.searchParams.set("check", String(Math.floor(Date.now() / 60000)));
      const response = await fetch(index, { cache: "no-store" });
      if (!response.ok) return;
      const html = await response.text();
      const style = html.match(/href="(\.\/styles-v27\.css\?v=[a-f0-9]{12})"/)?.[1];
      const bundle = html.match(/<script src="(\.\/app-v27\.js\?v=[a-f0-9]{12})"/)?.[1];
      if (!bundle || !refreshVersion) return;
      const changed = bundle !== currentBundle || (style && style !== currentStyle);
      refreshVersion.textContent = changed ? "Доступно обновление · Обновить" : "Обновить приложение";
      refreshVersion.dataset.version = changed ? (bundle === currentBundle ? style : bundle).split("=")[1] : "";
    } catch { /* The current page continues to work offline. */ }
  }
  window.addEventListener("pageshow", checkForUpdate);
  document.addEventListener("visibilitychange", checkForUpdate);
  appMenu.addEventListener("toggle", checkForUpdate);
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
    freeOnly: requestedCategory !== "cinema" && queryParams.get("free") === "1",
    range: Object.hasOwn(rangeLabels, askedRange) ? askedRange : "today",
    category: Object.hasOwn(categories, requestedCategory) ? requestedCategory : "all", search: "", savedOnly: queryParams.get("saved") === "1",
    foodCategory: foodButtons.some((button) => button.dataset.food === requestedFoodKind) ? requestedFoodKind : (queryParams.has("barFormat") ? "bars" : "all"),
    foodSearch: requestedFoodSearch, eveningOffers: queryParams.get("deals") === "evening",
    foodBudget: queryParams.get("budget") === "1000" ? 1000 : 0,
  };
  let scheduleKey = "";
  let feedLoading = false;
  let lastRequested = 0;
  let scheduleLoaded = false;
  let homeScheduleSnapshot = null;
  let homeScheduleFailed = false;
  let homeIdeasKey = "";
  let eveningSchedule;
  let eveningScheduleRequest;
  let eveningScheduleAttempt = -Infinity;
  let eveningScheduleFailed = false;
  let foodLimit = 12;
  let foodFilterScope;

  const listingDetails = installDetails(() => [...placeCatalog, ...places, ...events, ...curated], () => food);
  const cinemaVenues = mapItems.filter((item) => item.tags?.includes("cinema"))
    .sort((a, b) => a.title.localeCompare(b.title, "ru"));
  const cinemaVenueSelect = get("cinema-venue");
  for (const venue of cinemaVenues) {
    const option = create("option", "", venue.title + " · " + cityLocalities[venueLocality(venue)]);
    option.value = venue.id;
    cinemaVenueSelect.append(option);
  }
  cinemaVenueSelect.addEventListener("change", render);
  let cinemaBudget = false;
  const cinemaBudgetButton = get("cinema-budget");
  cinemaBudgetButton.addEventListener("click", () => {
    cinemaBudget = !cinemaBudget;
    render();
  });
  get("cinema-clear").addEventListener("click", () => {
    cinemaBudget = false;
    state.range = "today";
    state.search = search.value = cinemaVenueSelect.value = "";
    refreshChoiceSelect(cinemaVenueSelect);
    render();
  });
  let cinemaRenderVersion = 0;
  let cinemaRenderedFeed, cinemaRenderedKey;

  const renderEvening = installEvening(() => ({
    events: eveningSchedule?.events ?? events,
    food,
    loaded: Boolean(eveningSchedule) || (eveningScheduleFailed && scheduleLoaded),
    canVote: Boolean(eveningSchedule) && !eveningScheduleFailed,
    now: new Date(eveningSchedule ? eveningSchedule.now + performance.now() - eveningSchedule.receivedAt : Date.now()),
  }), refreshEveningSchedule);
  const renderNearby = installNearby(() => food, listingDetails.show);
  const renderPlan = installPlanner(() => ({ events, food, restaurants, wellness, walks: WALKS, loaded: scheduleLoaded }), listingDetails.show);
  const renderIdeas = installIdeas({
    getEvents: () => events, getFood: () => food, places: mapItems, cinemas: cinemaVenues,
    openItem: listingDetails.show, loaded: () => scheduleLoaded
  });
  const renderAfterWork = installAfterWork({
    root: get("afterwork-content"), getEvents: () => events, openEvent: listingDetails.show
  });
  const renderCity = installCityMap(() => ({ items: mapItems, saved }), listingDetails.show, (id) => { toggleBookmark(id); render(); });

  function strip(value) {
    return String(value || "").toLocaleLowerCase("ru-RU").replace(/ё/g, "е");
  }

  function idFor(item, place) {
    return (place ? "place:" : "event:") + String(item.id);
  }

  function isMultiDay(item) {
    return !item.overnightSession && item.end && dayKey(item.start) !== dayKey(item.end);
  }

  function scheduled(now) {
    const midnight = Date.parse(dayKey(now) + "T00:00:00+07:00");
    return events.flatMap((item) => {
      if ((isMultiDay(item) && item.end > midnight) || (item.overnightSession && item.end > now)) return [item];
      if (item.overnightSession && item.end <= now) return [];
      const next = item.starts.find((date) => date >= midnight);
      return next ? [{...item, start: next}] : [];
    }).sort((a, b) => a.start - b.start);
  }

  function inRange(item, range, today, now) {
    const start = Date.parse(today + "T00:00:00Z");
    const weekday = new Date(start).getUTCDay();
    const from = range === "weekend" ? start + (weekday === 0 ? 0 : 6 - weekday) * dayMs :
      range === "tomorrow" ? start + dayMs : start;
    const through = from + (range === "weekend" && weekday !== 0 ? dayMs : range === "week" ? 6 * dayMs : 0);
    if (range === "tonight" && (isMultiDay(item) ||
      +item.start < Date.parse(today + "T17:00:00+07:00") ||
      (item.overnightSession ? item.end <= now : item.start < now))) return false;
    if (range === "weekend" && Math.max(+item.start, item.end ? +item.end : 0) < +now) return false;
    const eventDay = Date.parse(dayKey(item.start) + "T00:00:00Z");
    const lastDay = isMultiDay(item) || (item.overnightSession && item.end > now)
      ? Date.parse(dayKey(item.end) + "T00:00:00Z") : eventDay;
    return eventDay <= through && lastDay >= from;
  }

  function matches(item, place = false) {
    if (!state.savedOnly && state.freeOnly && (place || !(item.price === 0 ||
      (!Number.isFinite(item.price) && /^(?:бесплатно|вход свободный)[.!]?$/iu.test((item.priceLabel || "").trim()))))) return false;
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
    return (!foodLocality.value || foodDirectoryLocality(item) === foodLocality.value) && matchesFoodCategory(item, state.foodCategory);
  }

  function matchesFood(item) {
    if (!matchesFoodKind(item)) return false;
    const check = item.guestCheck ?? item.averageCheck;
    if (state.foodBudget && (!Number.isFinite(check) || check > state.foodBudget)) return false;
    if (state.eveningOffers && !venueEveningOffer(item)) return false;
    if (foodCuisine?.value && !venueMatchesCuisine(item, foodCuisine.value)) return false;
    if (foodBarFormat?.value && !venueMatchesBarFormat(item, foodBarFormat.value)) return false;
    if (foodFormat.value && !venueMatchesFoodFormat(item, foodFormat.value)) return false;
    if (foodService.value && !venueMatchesFoodService(item, foodService.value)) return false;
    if (!state.foodSearch) return true;
    const text = strip([item.title, ...(item.aliases || []), item.address, item.description, item.venueType, categories[item.category], cityLocalities[venueLocality(item)],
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
    setVenueProfileOptions(foodBarFormat, state.foodCategory === "bars" ? items : [], BAR_FORMATS, venueMatchesBarFormat, "Любой формат", first ? queryParams.get("barFormat") : foodBarFormat.value);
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
      timing.append(create("strong", "", clock.format(item.start) +
        (item.overnightSession && item.end ? "–" + clock.format(item.end) : "")));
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
    if (!place && !isMultiDay(item) && item.start < now && !(item.overnightSession && item.end > now)) content.append(create("p", "listing-schedule", "Время начала прошло"));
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
    const sourceLabel = foodCard ? (item.osmFood ? "OpenStreetMap ↗" : isOrder ? "Заказать ↗" : item.directoryOnly ? "Карточка в 2ГИС ↗" : "Сайт места ↗") :
      item.category === "concerts" ? "Афиша ↗" : "У организатора";
    const official = create("a", "listing-link", sourceLabel);
    official.href = item.link;
    official.target = "_blank";
    official.rel = "noopener noreferrer";
    official.setAttribute("aria-label", (isOrder ? "Заказать в «" : foodCard && !item.osmFood ? "Открыть сайт «" : "Открыть источник «") + item.title + "»");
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
    const plan = !place && !foodCard ? directEventPlanHref(item, new Date(), publicAppOrigin()) : null;
    if (plan) {
      const link = create("a", "listing-link detail-primary", "Собрать вечер");
      link.href = plan;
      actions.append(link);
    }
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
    const locality = foodDirectoryLocality(item);
    const address = [locality === "nsk" && item.address ? "" : cityLocalities[locality], item.address].filter(Boolean).join(" · ");
    if (address) body.append(create("p", "listing-meta", address));
    if (item.description) body.append(create("p", "listing-description", item.description));
    if (item.scheduleLabel) body.append(create("p", "listing-schedule", item.scheduleLabel));
    const offer = venueEveningOffer(item);
    if (offer) body.append(create("p", "listing-schedule", offer.label));
    if (item.guestCheck || item.averageCheck) body.append(create("p", "listing-price", (item.guestCheck ? "По чекам гостей ≈ " : "Средний чек ≈ ") + rubles.format(item.guestCheck || item.averageCheck) + " ₽"));
    else if (item.priceLabel) body.append(create("p", "listing-price", item.priceLabel));
    body.append(listingActions(item, true, true));
    node.append(body);
    return node;
  }

  function renderFood() {
    updateFoodFilters();
    const filterSummary = get("food-filter-summary");
    if (filterSummary) {
      const count = foodProfiles.filter((control) => control.value).length;
      filterSummary.textContent = (foodLocality.selectedOptions[0]?.textContent || "Вся область") + (count ? " · +" + count : "");
    }
    for (const button of foodButtons) {
      button.setAttribute("aria-pressed", String(state.foodCategory === button.dataset.food && (state.foodCategory !== "all" || !foodFormat.value && !state.eveningOffers && !state.foodBudget)));
    }
    for (const button of foodFormatButtons) {
      button.setAttribute("aria-pressed", String(foodFormat.value === button.dataset.foodFormat));
      button.disabled = !diningDirectory.some((item) =>
        (!foodLocality.value || foodDirectoryLocality(item) === foodLocality.value) &&
        venueMatchesFoodFormat(item, button.dataset.foodFormat));
    }
    foodBudgetQuick?.setAttribute("aria-pressed", String(Boolean(state.foodBudget)));
    if (foodBudgetNote) foodBudgetNote.hidden = !state.foodBudget;
    foodEveningOffers.setAttribute("aria-pressed", String(state.eveningOffers));
    const visible = diningDirectory.filter(matchesFood);
    foodGrid.replaceChildren(...visible.slice(0, foodLimit).map(foodCard));
    get("food-empty").hidden = Boolean(visible.length);
    get("food-count").textContent = visible.length ? "Показано " + Math.min(visible.length, foodLimit) + " из " + visible.length : "";
    get("food-more").hidden = visible.length <= foodLimit;
    get("food-osm-credit").hidden = !visible.some((item) => item.osmFood);
    const external = {
      title: state.foodSearch || FOOD_FORMATS[foodFormat.value] || (state.foodCategory === "all" ? "Где поесть" : cityKinds[state.foodCategory]),
      locality: foodLocality.value || "nsk",
      mapLocality: foodLocality.value ? undefined : "Новосибирская область",
      directorySearch: true,
    };
    const externalLinks = get("food-external-links");
    externalLinks.querySelector("[data-map-provider=gis]").href = cityMapLink(external);
    externalLinks.querySelector("[data-map-provider=yandex]").href = cityMapLink(external, "yandex");
    if (activeScreen === "food") {
      const filters = { city: foodLocality.value || "all", cuisine: foodCuisine.value, barFormat: foodBarFormat.value,
        format: foodFormat.value, service: foodService.value, q: state.foodSearch, deals: state.eveningOffers ? "evening" : "",
        budget: state.foodBudget ? String(state.foodBudget) : "" };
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
      foodReset.hidden = foodLocality.value === "nsk" && !state.foodSearch && !state.eveningOffers && !state.foodBudget &&
        state.foodCategory === "all" && foodProfiles.every((control) => !control.value);
    }
  }

  function renderWellness() {
    for (const button of wellnessButtons) button.setAttribute("aria-pressed", String(wellnessKind === button.dataset.wellness));
    const visible = wellnessKind === "family" ? familyLeisure : wellness.filter((item) => !wellnessKind || item.tags?.includes(wellnessKind));
    get("wellness-grid").replaceChildren(...visible.map(foodCard));
  }

  function scheduleSignature(now, list = scheduled(now)) {
    return dayKey(now) + "|" + list.map((item) => item.id + "=" + item.start.getTime() + (item.start < now ? "!" : "") + (item.end && item.end < now ? "~" : "")).join("|");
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
      homeScheduleSnapshot = { updatedAt: data.updatedAt, fresh: data.sources.some((source) => source.ok) };
      homeScheduleFailed = false;
      homeIdeasKey = "";
      showFeed(data.sources, data.updatedAt);
    } catch {
      homeScheduleFailed = true;
      const label = get("feed-label");
      if (label.textContent === "Проверяем афиши") label.textContent = "Источники временно недоступны";
    } finally {
      scheduleLoaded = true;
      feedLoading = false;
      render();
      listingDetails.openRequested();
    }
  }

  function renderHomeIdeas(now) {
    const list = get("home-ideas-list");
    const status = get("home-ideas-status");
    if (!list || !status) return;
    if (!homeScheduleSnapshot) {
      status.textContent = scheduleLoaded ? "Не удалось загрузить афишу. Попробуй чуть позже." : "Загружаем афишу…";
      return;
    }

    const today = dayKey(now);
    const upcoming = events.flatMap((item) => {
      if (item.availability === "sold_out" || /отмен[её]н|перенес[её]н/i.test(item.title)) return [];
      const start = item.starts.find((time) => time > now && dayKey(time) === today);
      return start ? [{ ...item, start }] : [];
    }).sort((a, b) => a.start - b.start);
    const ideas = [];
    const titles = new Set();
    for (const item of upcoming) {
      const key = strip(item.title) + "\u0000" + strip(item.venue);
      if (titles.has(key)) continue;
      titles.add(key);
      ideas.push(item);
      if (ideas.length === 3) break;
    }

    const updated = homeScheduleSnapshot.updatedAt && new Date(homeScheduleSnapshot.updatedAt);
    const date = updated && Number.isFinite(updated.getTime()) ? checkedTime.format(updated) : "";
    const lines = [];
    if (homeScheduleFailed || !homeScheduleSnapshot.fresh) {
      lines.push("Не все источники сейчас доступны.");
    }
    if (!ideas.length) lines.push("В доступной афише на сегодня больше нет событий, которые ещё не начались.");
    if (date) lines.push("Афиша за " + date + ".");
    if (ideas.length) lines.push("Наличие билетов уточняй у организатора.");
    const message = lines.join(" ");
    const key = JSON.stringify([message, ...ideas.map((item) => [item.id, item.start.getTime()])]);
    if (homeIdeasKey === key) return;
    homeIdeasKey = key;

    list.replaceChildren(...ideas.map((item) => {
      const article = create("article", "home-idea");
      const photo = venuePhoto(item, "home-idea-photo", { decorative: true });
      if (photo) article.append(photo);
      const body = create("div", "home-idea-body");
      const title = create("h3");
      title.append(cardDetailLink(item, listingDetails.show, item.title, "home-idea-link"));
      body.append(create("p", "home-idea-meta", clock.format(item.start) + " · " + (categories[item.category] || "Досуг")), title);
      if (item.venue) body.append(create("p", "home-idea-venue", item.venue));
      const price = priceText(item);
      if (price) body.append(create("p", "home-idea-price", price));
      article.append(body);
      return article;
    }));
    status.textContent = message;
  }

  function emptyMessage(remaining) {
    if (state.savedOnly) return ["Здесь будут сохранённые события", "Отметьте звёздочкой событие или площадку, чтобы вернуться к ним позже."];
    if (!scheduleLoaded) return ["Проверяем афишу", "События появятся после загрузки расписания."];
    if (state.freeOnly || state.range === "tonight" || state.range === "weekend" || state.search || state.category !== "all") return ["По этим фильтрам ничего нет", "Попробуйте другое слово или выберите все категории."];
    if (remaining) return ["На эту дату пока нет событий", "Посмотрите другую дату или проверьте расписание площадок ниже."];
    return ["Новых событий в подборке пока нет", "Перейдите на сайт площадки и посмотрите актуальное расписание."];
  }

  async function renderCinema(now) {
    const version = ++cinemaRenderVersion;
    const grid = get("cinema-grid");
    const status = get("cinema-status");
    if (!grid.childElementCount && !cinemaRenderedKey) status.textContent = "Проверяем расписание кинотеатров…";
    const feed = await loadCinemaSchedule();
    if (version !== cinemaRenderVersion || activeScreen !== "afisha" || state.category !== "cinema" || state.savedOnly) return;
    const query = strip(state.search);
    const selected = cinemaVenueSelect.value;
    const key = JSON.stringify([state.range, query, selected, cinemaBudget, Math.floor(now.getTime() / 60_000)]);
    if (cinemaRenderedFeed === feed && cinemaRenderedKey === key) return;
    cinemaRenderedFeed = feed;
    cinemaRenderedKey = key;
    const openCards = new Set([...grid.querySelectorAll("details[open]")].map((detail) => detail.dataset.venue));
    const venues = cinemaVenues.filter((venue) => !selected || selected === venue.id).flatMap((venue) => {
      const sessions = cinemaSessions(feed, venue.id, state.range, now, cinemaBudget ? 500 : null);
      const locality = cityLocalities[venueLocality(venue)];
      const venueMatches = strip([venue.title, locality, venue.address].join(" ")).includes(query);
      const shown = venueMatches ? sessions : sessions.filter((session) => strip(session.title).includes(query));
      if (!shown.length && (cinemaBudget || !venueMatches)) return [];
      return [{ venue, locality, sessions: shown, next: shown.length ? Date.parse(shown[0].startsAt) : Infinity }];
    }).sort((a, b) => a.next === b.next ? a.venue.title.localeCompare(b.venue.title, "ru") : a.next - b.next);
    const venueWord = { one: "кинотеатр", few: "кинотеатра", many: "кинотеатров", other: "кинотеатра" };
    const sessionCount = venues.reduce((sum, item) => sum + item.sessions.length, 0);
    const countLabel = venues.length + " " + venueWord[plural.select(venues.length)];
    const sessionWord = { one: "сеанс", few: "сеанса", many: "сеансов", other: "сеанса" };
    status.textContent = !feed ? "Расписание не загрузилось. Проверь сеансы на сайте кинотеатра." :
      !venues.length ? (cinemaBudget ? "На эти даты нет сеансов с указанной ценой до 500 ₽." : "По этому запросу ничего не нашлось.") :
      !sessionCount ? countLabel + " · На эти даты уточни сеансы у кинотеатра." :
      countLabel + " · " + sessionCount + " " + sessionWord[plural.select(sessionCount)] + " · время новосибирское";
    get("cinema-clear").hidden = Boolean(venues.length && sessionCount) || !(cinemaBudget || query || selected || state.range !== "today");
    grid.replaceChildren(...venues.map(({ venue, locality, sessions }) => {
      const card = create("article", "cinema-card");
      const actions = create("div", "cinema-card-actions");
      actions.append(cardDetailLink(venue, listingDetails.show, "О кинотеатре", "listing-link"));
      actions.append(cinemaExternalLink(venue.cinemaSourceLabel || "Расписание и билеты", venue.link));
      card.append(create("h3", "", venue.title), create("p", "detail-muted", [locality, venue.address].filter(Boolean).join(" · ")));
      if (sessions.length) {
        card.append(cinemaNextShowing(sessions[0], now));
        const program = create("details", "cinema-program");
        program.dataset.venue = venue.id;
        program.open = Boolean(openCards.has(venue.id) || ((selected || query) && venues.length === 1));
        program.append(create("summary", "", "Фильмы и сеансы · " + sessions.length));
        const fill = () => {
          if (program.open && program.childElementCount === 1) program.append(cinemaProgram(sessions, now));
        };
        fill();
        program.addEventListener("toggle", fill);
        card.append(program);
      } else {
        card.append(create("p", "detail-muted cinema-unlisted", "Расписание на сайте площадки"));
      }
      card.append(actions);
      return card;
    }));
  }

  function renderAfisha(now, remaining) {
    const today = dayKey(now);
    const visible = remaining.flatMap((item) => {
      if (!matches(item)) return [];
      if (state.savedOnly || inRange(item, state.range, today, now)) return [item];
      const time = item.starts.find((start) => start >= now && inRange({ ...item, start }, state.range, today, now));
      return time ? [{ ...item, start: time }] : [];
    }).sort((a, b) => a.start - b.start);
    const visiblePlaces = (["tonight", "weekend"].includes(state.range) && !state.savedOnly ? [] : places).filter((item) => (!item.expires || dayKey(item.expires) >= today) && matches(item, true));
    for (const button of rangeButtons) {
      button.setAttribute("aria-pressed", String(!state.savedOnly && state.range === button.dataset.range));
    }
    for (const button of categoryButtons) {
      button.setAttribute("aria-pressed", String(state.category === button.dataset.category));
    }
    savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
    get("afisha-free").setAttribute("aria-pressed", String(state.freeOnly && !state.savedOnly));
    theatreControls.hidden = !["stage", "musical"].includes(state.category);
    concertControls.hidden = state.category !== "concerts";
    const selectedCategory = categoryButtons.find((button) => button.dataset.category === state.category);
    const categoryLabel = selectedCategory?.textContent;
    get("afisha-title").textContent = state.savedOnly ? "Сохранённое" :
      state.category === "all" ? "Афиша" : state.category === "stage" ? "Театры" : categoryLabel || "Афиша";
    get("saved-places-link").hidden = !state.savedOnly;
    const showCinema = !state.savedOnly && state.category === "cinema";
    get("afisha-free").hidden = showCinema;
    cinemaBudgetButton.hidden = !showCinema;
    cinemaBudgetButton.setAttribute("aria-pressed", String(cinemaBudget));
    categoryGroup.classList.toggle("secondary-active", categoryButtons.slice(5).some((b) => b.dataset.category === state.category));
    get("afisha-cinema").hidden = !showCinema;
    get("afisha-schedule-info").hidden = showCinema;
    search.placeholder = showCinema ? "Фильм или кинотеатр" : "Событие или площадка";
    if (showCinema) {
      listingGrid.hidden = get("places").hidden = get("empty").hidden = true;
      renderCinema(now);
      return;
    }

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
    if (activeScreen === "home") {
      get("today-label").textContent = " · " + longDay.format(now);
      renderHomeIdeas(now);
    }
    if (activeScreen === "afisha") renderAfisha(now, remaining);
    if (activeScreen === "food") renderFood();
    if (activeScreen === "wellness") renderWellness();
    if (activeScreen === "map") renderCity();
    if (activeScreen === "plan") renderPlan();
    if (activeScreen === "evening") renderEvening();
    if (activeScreen === "nearby") renderNearby();
    if (activeScreen === "afterwork") renderAfterWork(now);
    renderIdeas(activeScreen, now);
  }

  function loadScreen() {
    if (activeScreen === "evening") {
      refreshEveningSchedule();
      return;
    }
    if (activeScreen === "afisha" && state.category === "cinema" && !state.savedOnly) renderCinema(new Date());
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

  get("afisha-free").addEventListener("click", () => {
    state.freeOnly = !state.freeOnly;
    state.savedOnly = false;
    render();
  });
  rangeButtons.forEach((button) => button.addEventListener("click", () => {
    state.range = button.dataset.range;
    state.savedOnly = false;
    render();
  }));
  categoryButtons.forEach((button) => button.addEventListener("click", () => {
    state.category = button.dataset.category;
    if (state.category === "cinema") state.freeOnly = false;
    showCategories(false);
    if (state.category === "sports" && state.range === "today") state.range = "week";
    if (state.category === "workshops" && state.range === "today") {
      const now = new Date();
      const today = dayKey(now);
      const hasWorkshopToday = events.some((item) => item.category === "workshops" &&
        item.starts.some((date) => date >= now && dayKey(date) === today));
      if (!hasWorkshopToday) state.range = "week";
    }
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
    state.eveningOffers = false;
    foodFormat.value = "";
    refreshChoiceSelect(foodFormat);
    foodLimit = 12;
    renderFood();
  }));
  for (const button of foodFormatButtons) button.addEventListener("click", () => {
    const next = foodFormat.value === button.dataset.foodFormat ? "" : button.dataset.foodFormat;
    state.foodCategory = "all";
    state.eveningOffers = false;
    updateFoodFilters();
    foodFormat.value = next;
    refreshChoiceSelect(foodFormat);
    foodLimit = 12;
    renderFood();
  });
  foodEveningOffers.addEventListener("click", () => {
    state.eveningOffers = !state.eveningOffers;
    if (state.eveningOffers) {
      state.foodCategory = "all";
      updateFoodFilters();
      foodFormat.value = "";
      refreshChoiceSelect(foodFormat);
    }
    foodLimit = 12;
    renderFood();
  });
  foodBudgetQuick?.addEventListener("click", () => {
    state.foodBudget = state.foodBudget ? 0 : 1000;
    foodLimit = 12;
    renderFood();
  });
  foodSearch.addEventListener("input", () => {
    state.foodSearch = foodSearch.value.trim();
    foodLimit = 12;
    renderFood();
  });
  for (const control of [foodLocality, ...foodProfiles]) control.addEventListener("change", () => {
    foodLimit = 12;
    renderFood();
  });
  get("food-empty-reset").addEventListener("click", () => foodReset.click());
  foodReset?.addEventListener("click", () => {
    state.foodCategory = "all";
    state.foodSearch = "";
    state.eveningOffers = false;
    state.foodBudget = 0;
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
    state.eveningOffers = false;
    state.foodBudget = 0;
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
    state.freeOnly = false;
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
    else if (!document.hidden && activeScreen === "home") renderHomeIdeas(new Date());
    else if (!document.hidden && ["duo", "afterwork", "deals"].includes(activeScreen)) render();
    else if (!document.hidden && activeScreen === "evening") renderEvening();
    else if (!document.hidden && activeScreen === "afisha" && state.category === "cinema" && !state.savedOnly) renderCinema(new Date());
  }, 60_000);
  setInterval(() => {
    if (!document.hidden) loadScreen();
  }, 10 * 60_000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    if (["home", "duo", "afterwork", "deals"].includes(activeScreen) || scheduleSignature(new Date()) !== scheduleKey) render();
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
  for (const select of document.querySelectorAll("select:not([data-native-select])")) enhanceChoiceSelect(select);
  render();
  savedSync.start();
  loadGuestChecks();
  listingDetails.openRequested();
  loadScreen();
  readStatus();
})();

(() => {
  const section = document.getElementById("partners");
  const actions = document.getElementById("partner-form-actions");
  const form = document.getElementById("partner-request");
  if (!section || !actions || !form) return;
  const cards = [...form.querySelectorAll("[data-partner-step]")];
  const status = document.getElementById("partner-request-status");
  const next = document.getElementById("partner-request-next");
  const back = document.getElementById("partner-request-back");
  const signIn = document.getElementById("partner-sign-in");
  let id, type, step, busy = false;

  function showStep(index) {
    step = index;
    cards.forEach((card, position) => {
      card.hidden = card.disabled = position !== index;
    });
    next.textContent = index === cards.length - 1 ? "Отправить заявку" : "Далее";
    back.hidden = index === 0;
    status.textContent = "";
    signIn.hidden = true;
    const field = cards[index].querySelector("input, textarea");
    field?.removeAttribute("aria-invalid");
    field?.focus();
  }
  function showReceipt(reference) {
    form.reset();
    form.hidden = true;
    actions.hidden = false;
    status.textContent = "Заявка №" + reference + " отправлена. Ответим по вашему контакту.";
    id = null;
  }

  for (const button of actions.querySelectorAll("[data-partner-kind]")) {
    button.addEventListener("click", () => {
      id = crypto.randomUUID().replaceAll("-", "");
      type = button.dataset.partnerKind;
      window.Telegram?.WebApp?.expand?.();
      form.reset();
      form.hidden = false;
      actions.hidden = true;
      showStep(0);
    });
  }

  back.addEventListener("click", () => { if (!busy && step > 0) showStep(step - 1); });
  form.querySelector("[data-no-website]").addEventListener("click", () => {
    form.elements.website.value = "";
    showStep(step + 1);
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const field = cards[step].querySelector("input, textarea");
    const value = field.value.trim();
    field.removeAttribute("aria-invalid");
    if (!value) {
      field.setAttribute("aria-invalid", "true");
      status.textContent = step === 2 ? "Вставьте ссылку или нажмите «Сайта нет»." : "Введите ответ, чтобы продолжить.";
      field.focus();
      return;
    }
    if (step === 2) {
      try {
        const input = value;
        const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(input) ? input : "https://" + input);
        if (!["http:", "https:"].includes(url.protocol) || !/\.[a-z0-9-]{2,}$/i.test(url.hostname) ||
            url.username || url.password || /\s/.test(input)) throw new Error();
        field.value = url.href;
      } catch {
        status.textContent = "Укажите адрес сайта или выберите «Сайта нет».";
        return;
      }
    }
    if (step < cards.length - 1) return showStep(step + 1);
    if (/^\+?[\d ()-]+$/.test(value)) {
      const digits = value.replace(/\D/g, "");
      const russian = value.startsWith("+") ? digits.startsWith("7") : /^[78]/.test(digits);
      if (russian ? digits.length !== 11 : digits.length < 8 || digits.length > 15) {
        field.setAttribute("aria-invalid", "true");
        status.textContent = russian ? "В российском номере должно быть 11 цифр." : "Проверьте номер телефона.";
        field.focus();
        return;
      }
    }
    const auth = window.Telegram?.WebApp?.initData;
    if (!auth) {
      status.textContent = "Чтобы отправить заявку, откройте бота и нажмите «Открыть афишу».";
      signIn.hidden = false;
      return;
    }
    signIn.hidden = true;
    busy = next.disabled = back.disabled = true;
    status.textContent = "Отправляем заявку…";
    try {
      const result = await fetchAppApi("/api/partner-requests", {
        method: "POST",
        headers: { authorization: "tma " + auth, "content-type": "application/json" },
        body: JSON.stringify({ id, type, ...Object.fromEntries(["name", "topic", "website", "contact"].map(
          (name) => [name, form.elements[name].value.trim()]
        )) }),
        signal: AbortSignal.timeout?.(10000),
      });
      const data = await result.json().catch(() => null);
      if (result.ok && typeof data?.reference === "string") showReceipt(data.reference);
      else if (result.status === 401) {
        status.textContent = "Вход через Telegram истёк. Откройте афишу заново из меню бота.";
        signIn.hidden = false;
      }
      else if (result.status === 429) status.textContent = "Слишком много заявок. Попробуйте позже.";
      else if (result.status === 400) status.textContent = "Проверьте ответы. Можно вернуться к предыдущему вопросу.";
      else status.textContent = "Заявка пока не дошла. Ответы остались в форме. Нажмите «Отправить заявку» ещё раз.";
    } catch {
      status.textContent = "Не удалось связаться с сервером заявок. Попробуйте ещё раз.";
    } finally {
      busy = next.disabled = back.disabled = false;
    }
  });
})();
