// Данные танков для проекта Gravity Hangar.
// Источник: открытые данные Tanks Blitz (учебный проект).

import { asset } from '../utils/asset.js'

export const NATIONS = {
  "ussr": {
    "label": "СССР",
    "short": "СССР",
    "color": "#ff6a3d"
  },
  "germany": {
    "label": "Германия",
    "short": "Германия",
    "color": "#ffd166"
  },
  "usa": {
    "label": "США",
    "short": "США",
    "color": "#5ee7ff"
  },
  "uk": {
    "label": "Великобритания",
    "short": "Британия",
    "color": "#b69cff"
  },
  "france": {
    "label": "Франция",
    "short": "Франция",
    "color": "#7cf7b1"
  },
  "european": {
    "label": "Европа",
    "short": "Европа",
    "color": "#9db4ff"
  },
  "china": {
    "label": "Китай",
    "short": "Китай",
    "color": "#ff8fb1"
  },
  "japan": {
    "label": "Япония",
    "short": "Япония",
    "color": "#ffa8d8"
  },
  "other": {
    "label": "Сборная",
    "short": "Сборная",
    "color": "#c7d2e8"
  }
};

export const CLASSES = {
  "LIGHT": {
    "label": "Лёгкий танк",
    "short": "ЛТ",
    "color": "#7cf7b1"
  },
  "MEDIUM": {
    "label": "Средний танк",
    "short": "СТ",
    "color": "#5ee7ff"
  },
  "HEAVY": {
    "label": "Тяжёлый танк",
    "short": "ТТ",
    "color": "#ff8a3c"
  },
  "TANK_DESTROYER": {
    "label": "ПТ-САУ",
    "short": "ПТ",
    "color": "#b69cff"
  }
};

const TANK_DATA = [
  {
    "slug": "is-4",
    "name": "ИС-4",
    "nameEn": "IS-4",
    "tier": 10,
    "className": "HEAVY",
    "nation": "ussr",
    "health": 2070,
    "speed": 38,
    "damage": 420,
    "pen": 258,
    "caliber": 122,
    "reload": 11,
    "dpm": 2291,
    "role": "Броневой редут",
    "tagline": "Стена, о которую разбивается атака",
    "description": "Тяжёлый танк с колоссальным запасом прочности и мощной бронёй. IS-4 не любит спешки: он медленно занимает направление и превращает его в неприступный рубеж. Пока он держит линию, союзники могут работать по флангам.",
    "armor": {
      "hull": [
        170,
        160,
        100
      ],
      "turret": [
        250,
        200,
        100
      ]
    },
    "tags": [
      "Броня",
      "Живучесть",
      "Танк-стена"
    ],
    "featured": false,
    "image": "/assets/tanks/is-4.webp",
    "thumb": "/assets/tanks/thumbs/is-4.webp"
  },
  {
    "slug": "is-7",
    "name": "ИС-7",
    "nameEn": "IS-7",
    "tier": 10,
    "className": "HEAVY",
    "nation": "ussr",
    "health": 2040,
    "speed": 40,
    "damage": 460,
    "pen": 251,
    "caliber": 130,
    "reload": 12.4,
    "dpm": 2226,
    "role": "Тяжёлый прорыв",
    "tagline": "Легенда, которая ведёт за собой",
    "description": "Советский тяжёлый танк, созданный для прорыва обороны. Щучий нос, крепкая башня и 130-мм орудие позволяют ему держать удар и задавать темп атаки. Быстрый для своего веса — он прощает ошибки и всегда оказывается там, где решается бой.",
    "armor": {
      "hull": [
        150,
        150,
        100
      ],
      "turret": [
        240,
        185,
        94
      ]
    },
    "tags": [
      "Броня",
      "Прорыв",
      "Альфа"
    ],
    "featured": true,
    "image": "/assets/tanks/is-7.webp",
    "thumb": "/assets/tanks/thumbs/is-7.webp"
  },
  {
    "slug": "obj-140",
    "name": "Об. 140",
    "nameEn": "Obj. 140",
    "tier": 10,
    "className": "MEDIUM",
    "nation": "ussr",
    "health": 1440,
    "speed": 64,
    "damage": 310,
    "pen": 244,
    "caliber": 100,
    "reload": 5.79,
    "dpm": 3212,
    "role": "Универсальный средний",
    "tagline": "Эталон манёвренного боя",
    "description": "Низкий силуэт, отличная динамика и точное 100-мм орудие. Объект 140 чувствует себя уверенно в любой роли: может занять выгодную позицию, поддержать тяжей или разобрать отставшего противника. Один из самых сбалансированных танков в игре.",
    "armor": {
      "hull": [
        100,
        80,
        45
      ],
      "turret": [
        240,
        160,
        50
      ]
    },
    "tags": [
      "Манёвр",
      "Точность",
      "Универсал"
    ],
    "featured": false,
    "image": "/assets/tanks/obj-140.webp",
    "thumb": "/assets/tanks/thumbs/obj-140.webp"
  },
  {
    "slug": "object-268-4",
    "name": "Объект 268/4",
    "nameEn": "Object 268/4",
    "tier": 10,
    "className": "TANK_DESTROYER",
    "nation": "ussr",
    "health": 1480,
    "speed": 40,
    "damage": 670,
    "pen": 270,
    "caliber": 152,
    "reload": 16.5,
    "dpm": 2436,
    "role": "Штурмовая ПТ-САУ",
    "tagline": "Броня, которая идёт вперёд",
    "description": "Штурмовая самоходка с бронёй рубки и 152-мм орудием. Объект 268/4 не боится заходить в ближний бой: он выдерживает попадания и отвечает таким уроном, что противник быстро теряет инициативу. Настоящий таран на гусеницах.",
    "armor": {
      "hull": [
        260,
        100,
        50
      ],
      "turret": [
        300,
        150,
        60
      ]
    },
    "tags": [
      "Штурм",
      "Альфа",
      "Броня"
    ],
    "featured": false,
    "image": "/assets/tanks/object-268-4.webp",
    "thumb": "/assets/tanks/thumbs/object-268-4.webp"
  },
  {
    "slug": "t-62a",
    "name": "Т-62А",
    "nameEn": "T-62A",
    "tier": 10,
    "className": "MEDIUM",
    "nation": "ussr",
    "health": 1520,
    "speed": 55,
    "damage": 330,
    "pen": 245,
    "caliber": 100,
    "reload": 6.9,
    "dpm": 2870,
    "role": "Снайперский средний",
    "tagline": "Тихий, точный, смертельный",
    "description": "Средний танк с низким профилем и великолепной 100-мм пушкой. Т-62А предпочитает дистанцию и работу от рельефа, но в ближнем бою тоже способен удивить. Каждый выстрел должен быть точным — зато он почти всегда находит цель.",
    "armor": {
      "hull": [
        100,
        80,
        45
      ],
      "turret": [
        240,
        160,
        50
      ]
    },
    "tags": [
      "Точность",
      "Обзор",
      "Рельеф"
    ],
    "featured": false,
    "image": "/assets/tanks/t-62a.webp",
    "thumb": "/assets/tanks/thumbs/t-62a.webp"
  },
  {
    "slug": "amx-50-b",
    "name": "AMX 50 B",
    "nameEn": "AMX 50 B",
    "tier": 10,
    "className": "HEAVY",
    "nation": "france",
    "health": 1840,
    "speed": 53,
    "damage": 415,
    "pen": 257,
    "caliber": 120,
    "reload": 8.9,
    "dpm": 2798,
    "role": "Французский барабан",
    "tagline": "Четыре удара и красивый уход",
    "description": "AMX 50 B — мобильный тяжёлый танк с барабаном на 4 снаряда. Он способен быстро выдать огромный урон и уйти до ответа. Броня у него условная, поэтому лучшая тактика — внезапность, движение и вера в собственную скорость.",
    "armor": {
      "hull": [
        120,
        60,
        40
      ],
      "turret": [
        100,
        60,
        40
      ]
    },
    "tags": [
      "Барабан",
      "Скорость",
      "Фланг"
    ],
    "featured": false,
    "image": "/assets/tanks/amx-50-b.webp",
    "thumb": "/assets/tanks/thumbs/amx-50-b.webp"
  },
  {
    "slug": "e-100",
    "name": "E 100",
    "nameEn": "E 100",
    "tier": 10,
    "className": "HEAVY",
    "nation": "germany",
    "health": 2200,
    "speed": 30,
    "damage": 460,
    "pen": 256,
    "caliber": 128,
    "reload": 10.5,
    "dpm": 2629,
    "role": "Немецкий супертяж",
    "tagline": "Держит удар, отвечает уроном",
    "description": "E 100 сочетает толстую броню и 150-мм орудие. Он не самый быстрый танк на поле, но в ближнем бою его сложно остановить. Углы и правильная постановка корпуса превращают его в настоящую головную боль для противника.",
    "armor": {
      "hull": [
        200,
        120,
        150
      ],
      "turret": [
        250,
        150,
        150
      ]
    },
    "tags": [
      "Броня",
      "Альфа",
      "Ближний бой"
    ],
    "featured": false,
    "image": "/assets/tanks/e-100.webp",
    "thumb": "/assets/tanks/thumbs/e-100.webp"
  },
  {
    "slug": "fv215b-183",
    "name": "FV215b 183",
    "nameEn": "FV215b 183",
    "tier": 10,
    "className": "TANK_DESTROYER",
    "nation": "uk",
    "health": 1440,
    "speed": 38,
    "damage": 950,
    "pen": 300,
    "caliber": 183,
    "reload": 22,
    "dpm": 2591,
    "role": "Классическая «Бабаха»",
    "tagline": "183 мм и священный страх",
    "description": "Орудие калибра 183 мм, чудовищный разовый урон и долгое заряжание. FV215b 183 — танк, ради которого противники меняют маршрут. Один меткий выстрел способен перевернуть бой, главное — успеть его сделать.",
    "armor": {
      "hull": [
        152,
        50,
        50
      ],
      "turret": [
        254,
        100,
        50
      ]
    },
    "tags": [
      "Бабаха",
      "Альфа",
      "Страх"
    ],
    "featured": true,
    "image": "/assets/tanks/fv215b-183.webp",
    "thumb": "/assets/tanks/thumbs/fv215b-183.webp"
  },
  {
    "slug": "fv4005",
    "name": "FV4005",
    "nameEn": "FV4005",
    "tier": 10,
    "className": "TANK_DESTROYER",
    "nation": "uk",
    "health": 1350,
    "speed": 40,
    "damage": 650,
    "pen": 290,
    "caliber": 150,
    "reload": 13,
    "dpm": 3000,
    "role": "Барабанный монстр",
    "tagline": "Два выстрела — и цели нет",
    "description": "Британская ПТ-САУ с 183-мм орудием и барабаном. FV4005 не умеет долго терпеть внимание, зато умеет заканчивать бои одним точным залпом. Его силуэт огромен, а урон — легендарен. Танк для тех, кто любит драму.",
    "armor": {
      "hull": [
        200,
        50,
        50
      ],
      "turret": [
        254,
        100,
        50
      ]
    },
    "tags": [
      "Барабан",
      "Альфа",
      "Стекло"
    ],
    "featured": false,
    "image": "/assets/tanks/fv4005.webp",
    "thumb": "/assets/tanks/thumbs/fv4005.webp"
  },
  {
    "slug": "grille-15",
    "name": "Grille 15",
    "nameEn": "Grille 15",
    "tier": 10,
    "className": "TANK_DESTROYER",
    "nation": "germany",
    "health": 1360,
    "speed": 53,
    "damage": 580,
    "pen": 303,
    "caliber": 150,
    "reload": 11,
    "dpm": 3164,
    "role": "Снайперская ПТ-САУ",
    "tagline": "Стреляет первой, уходит последней",
    "description": "Современная немецкая ПТ-САУ с 150-мм орудием. Grille 15 любит открытые дистанции и точную стрельбу, а хорошая подвижность позволяет быстро менять позицию. Если вы видите её в прицеле — вы уже опоздали.",
    "armor": {
      "hull": [
        50,
        30,
        20
      ],
      "turret": [
        30,
        16,
        16
      ]
    },
    "tags": [
      "Точность",
      "Скорость",
      "Снайпер"
    ],
    "featured": false,
    "image": "/assets/tanks/grille-15.webp",
    "thumb": "/assets/tanks/thumbs/grille-15.webp"
  },
  {
    "slug": "jg-pz-e-100",
    "name": "Jg.Pz. E 100",
    "nameEn": "Jg.Pz. E 100",
    "tier": 10,
    "className": "TANK_DESTROYER",
    "nation": "germany",
    "health": 1570,
    "speed": 30,
    "damage": 800,
    "pen": 299,
    "caliber": 170,
    "reload": 19.1,
    "dpm": 2513,
    "role": "Толстолобая ПТ",
    "tagline": "800 урона в упор",
    "description": "Самый тяжеловооружённый истребитель танков Германии. Jg.Pz. E 100 способен выдержать попадание и ответить 800 урона — после такого мало кто остаётся в строю. Его стиль: медленно, уверенно, прямо по центру.",
    "armor": {
      "hull": [
        250,
        120,
        100
      ],
      "turret": [
        250,
        120,
        100
      ]
    },
    "tags": [
      "Альфа",
      "Броня",
      "Штурм"
    ],
    "featured": false,
    "image": "/assets/tanks/jg-pz-e-100.webp",
    "thumb": "/assets/tanks/thumbs/jg-pz-e-100.webp"
  },
  {
    "slug": "kranvagn",
    "name": "Kranvagn",
    "nameEn": "Kranvagn",
    "tier": 10,
    "className": "HEAVY",
    "nation": "european",
    "health": 1930,
    "speed": 34,
    "damage": 410,
    "pen": 250,
    "caliber": 120,
    "reload": 7,
    "dpm": 3514,
    "role": "Шведский барабанщик",
    "tagline": "Выглянул — выдал — спрятался",
    "description": "Kranvagn — тяжёлый танк с барабаном и отличными углами наклона башни. Его стиль игры похож на танец: короткий выход из-за рельефа, очередь в противника и снова укрытие. Очень требователен к чувству тайминга.",
    "armor": {
      "hull": [
        225,
        80,
        40
      ],
      "turret": [
        300,
        100,
        50
      ]
    },
    "tags": [
      "Барабан",
      "УВН",
      "Рельеф"
    ],
    "featured": false,
    "image": "/assets/tanks/kranvagn.webp",
    "thumb": "/assets/tanks/thumbs/kranvagn.webp"
  },
  {
    "slug": "leopard-1",
    "name": "Leopard 1",
    "nameEn": "Leopard 1",
    "tier": 10,
    "className": "MEDIUM",
    "nation": "germany",
    "health": 1400,
    "speed": 63,
    "damage": 370,
    "pen": 255,
    "caliber": 105,
    "reload": 6.77,
    "dpm": 3279,
    "role": "Хрустальная пушка",
    "tagline": "Точность важнее брони",
    "description": "Leopard 1 — один из самых точных и мобильных средних танков. Его броня почти отсутствует, зато орудие и динамика позволяют диктовать дистанцию. Лучшая защита — не быть там, куда летит снаряд.",
    "armor": {
      "hull": [
        70,
        35,
        25
      ],
      "turret": [
        120,
        60,
        40
      ]
    },
    "tags": [
      "Точность",
      "Скорость",
      "Снайпер"
    ],
    "featured": false,
    "image": "/assets/tanks/leopard-1.webp",
    "thumb": "/assets/tanks/thumbs/leopard-1.webp"
  },
  {
    "slug": "m48-patton",
    "name": "M48 Patton",
    "nameEn": "M48 Patton",
    "tier": 10,
    "className": "MEDIUM",
    "nation": "usa",
    "health": 1480,
    "speed": 48,
    "damage": 340,
    "pen": 248,
    "caliber": 105,
    "reload": 7.1,
    "dpm": 2873,
    "role": "Глаза команды",
    "tagline": "Видит всё, решает всё",
    "description": "M48 Patton — средний танк с отличным обзором и комфортным орудием. Он не сияет в лобовом столкновении, но отлично работает от башни и рельефа. Тот, кто умеет контролировать дистанцию, получает в его лице надёжного напарника.",
    "armor": {
      "hull": [
        152,
        76,
        38
      ],
      "turret": [
        178,
        76,
        50
      ]
    },
    "tags": [
      "Обзор",
      "Рельеф",
      "Поддержка"
    ],
    "featured": false,
    "image": "/assets/tanks/m48-patton.webp",
    "thumb": "/assets/tanks/thumbs/m48-patton.webp"
  },
  {
    "slug": "maus",
    "name": "Maus",
    "nameEn": "Maus",
    "tier": 10,
    "className": "HEAVY",
    "nation": "germany",
    "health": 2280,
    "speed": 25,
    "damage": 460,
    "pen": 250,
    "caliber": 128,
    "reload": 11.8,
    "dpm": 2339,
    "role": "Супертяжёлый танк",
    "tagline": "Двухсоттонный бункер",
    "description": "Самый известный сверхтяжёлый танк в истории. Maus медленный и огромный, но его броня и запас прочности превращают его в живую крепость. Он не гонится за противником — он заставляет противника считаться с собой. Идеальная стена для союзников.",
    "armor": {
      "hull": [
        200,
        180,
        160
      ],
      "turret": [
        240,
        210,
        200
      ]
    },
    "tags": [
      "Супертяж",
      "Броня",
      "Живучесть"
    ],
    "featured": true,
    "image": "/assets/tanks/maus.webp",
    "thumb": "/assets/tanks/thumbs/maus.webp"
  },
  {
    "slug": "progetto-65",
    "name": "Progetto 65",
    "nameEn": "Progetto 65",
    "tier": 10,
    "className": "MEDIUM",
    "nation": "european",
    "health": 1440,
    "speed": 56,
    "damage": 350,
    "pen": 240,
    "caliber": 105,
    "reload": 5,
    "dpm": 4200,
    "role": "Итальянский автомат",
    "tagline": "Гибкий ритм огня",
    "description": "Progetto 65 — средний танк с автоматом заряжания, который сам решает, как стрелять. Можно выдать очередь, а можно растянуть огонь и сохранить темп. Высокая мобильность и хорошее орудие делают его одним из самых интересных СТ в игре.",
    "armor": {
      "hull": [
        120,
        60,
        40
      ],
      "turret": [
        180,
        80,
        50
      ]
    },
    "tags": [
      "Автомат",
      "Манёвр",
      "Темп"
    ],
    "featured": false,
    "image": "/assets/tanks/progetto-65.webp",
    "thumb": "/assets/tanks/thumbs/progetto-65.webp"
  },
  {
    "slug": "sheridan",
    "name": "Sheridan",
    "nameEn": "Sheridan",
    "tier": 10,
    "className": "LIGHT",
    "nation": "usa",
    "health": 1360,
    "speed": 67,
    "damage": 570,
    "pen": 235,
    "caliber": 152,
    "reload": 15,
    "dpm": 2280,
    "role": "Лёгкий рейдер",
    "tagline": "900 урона в корму",
    "description": "Sheridan — лёгкий танк с тяжёлым орудием. Он быстр, глазаст и смертельно опасен для отставших противников. Играть на нём нужно дерзко: зашли в тыл, выдали удар, ушли до ответки. Ошибок не прощает, но и награждает щедро.",
    "armor": {
      "hull": [
        60,
        30,
        20
      ],
      "turret": [
        50,
        30,
        20
      ]
    },
    "tags": [
      "Скорость",
      "Разведка",
      "Фланг"
    ],
    "featured": true,
    "image": "/assets/tanks/sheridan.webp",
    "thumb": "/assets/tanks/thumbs/sheridan.webp"
  },
  {
    "slug": "super-conqueror",
    "name": "Super Conqueror",
    "nameEn": "Super Conqueror",
    "tier": 10,
    "className": "HEAVY",
    "nation": "uk",
    "health": 1960,
    "speed": 36,
    "damage": 400,
    "pen": 252,
    "caliber": 120,
    "reload": 9.3,
    "dpm": 2581,
    "role": "Британский тяж",
    "tagline": "Король игры от рельефа",
    "description": "Super Conqueror — тяжёлый танк с превосходным орудием и крепкой башней. Он создан для игры от рельефа: выехал, нанёс урон, спрятался. В умелых руках его башня становится практически неуязвимой, а точность позволяет наказывать за любую ошибку.",
    "armor": {
      "hull": [
        170,
        100,
        50
      ],
      "turret": [
        254,
        150,
        90
      ]
    },
    "tags": [
      "Рельеф",
      "Точность",
      "Башня"
    ],
    "featured": false,
    "image": "/assets/tanks/super-conqueror.webp",
    "thumb": "/assets/tanks/thumbs/super-conqueror.webp"
  },
  {
    "slug": "t110e5",
    "name": "T110E5",
    "nameEn": "T110E5",
    "tier": 10,
    "className": "HEAVY",
    "nation": "usa",
    "health": 1940,
    "speed": 42,
    "damage": 400,
    "pen": 254,
    "caliber": 120,
    "reload": 9.6,
    "dpm": 2500,
    "role": "Универсальный тяж",
    "tagline": "Держит фланг в одиночку",
    "description": "T110E5 — американский тяжёлый танк, которому комфортно почти везде. Крепкая башня позволяет играть от рельефа, точное орудие наказывает за ошибки, а подвижность помогает вовремя менять фланг. Отличный выбор для тех, кто любит гибкий стиль.",
    "armor": {
      "hull": [
        203,
        100,
        50
      ],
      "turret": [
        254,
        127,
        50
      ]
    },
    "tags": [
      "Броня",
      "Универсал",
      "Рельеф"
    ],
    "featured": false,
    "image": "/assets/tanks/t110e5.webp",
    "thumb": "/assets/tanks/thumbs/t110e5.webp"
  },
  {
    "slug": "t57-heavy",
    "name": "T57 Heavy",
    "nameEn": "T57 Heavy",
    "tier": 10,
    "className": "HEAVY",
    "nation": "usa",
    "health": 1920,
    "speed": 37,
    "damage": 375,
    "pen": 252,
    "caliber": 120,
    "reload": 8.6,
    "dpm": 2616,
    "role": "Барабанный тяж",
    "tagline": "Четыре снаряда, один шанс",
    "description": "Американский тяжёлый танк с автоматической пушкой на 4 снаряда. T57 Heavy способен за пару секунд выставить огромный урон и сразу уйти на перезаряд. Главное — правильно выбрать момент и не остаться без поддержки.",
    "armor": {
      "hull": [
        203,
        50,
        30
      ],
      "turret": [
        203,
        127,
        50
      ]
    },
    "tags": [
      "Барабан",
      "Альфа",
      "Засада"
    ],
    "featured": true,
    "image": "/assets/tanks/t57-heavy.webp",
    "thumb": "/assets/tanks/thumbs/t57-heavy.webp"
  },
  {
    "slug": "type-5-heavy",
    "name": "Type 5 Heavy",
    "nameEn": "Type 5 Heavy",
    "tier": 10,
    "className": "HEAVY",
    "nation": "japan",
    "health": 2300,
    "speed": 27,
    "damage": 700,
    "pen": 255,
    "caliber": 152,
    "reload": 21,
    "dpm": 2000,
    "role": "Японский супертяж",
    "tagline": "Огромный, злой, живучий",
    "description": "Type 5 Heavy — тяжёлый танк с колоссальным запасом прочности и 140-мм орудием. Он медленный и заметный, но способен продавливать направление, не обращая внимания на часть попаданий. Настоящий японский утёс.",
    "armor": {
      "hull": [
        260,
        150,
        120
      ],
      "turret": [
        280,
        180,
        150
      ]
    },
    "tags": [
      "Супертяж",
      "Живучесть",
      "Орудие"
    ],
    "featured": false,
    "image": "/assets/tanks/type-5-heavy.webp",
    "thumb": "/assets/tanks/thumbs/type-5-heavy.webp"
  },
  {
    "slug": "wz-113",
    "name": "WZ-113",
    "nameEn": "WZ-113",
    "tier": 10,
    "className": "HEAVY",
    "nation": "china",
    "health": 1960,
    "speed": 45,
    "damage": 410,
    "pen": 259,
    "caliber": 122,
    "reload": 9.11,
    "dpm": 2700,
    "role": "Китайский тяж",
    "tagline": "Большой урон, агрессивный стиль",
    "description": "WZ-113 — тяжёлый танк с большим разовым уроном и хорошей подвижностью. Он любит давить и продавливать направление, но требует понимания, когда остановиться. Агрессивная машина для игроков, которые не боятся идти первыми.",
    "armor": {
      "hull": [
        200,
        100,
        60
      ],
      "turret": [
        250,
        140,
        60
      ]
    },
    "tags": [
      "Альфа",
      "Агрессия",
      "Прорыв"
    ],
    "featured": false,
    "image": "/assets/tanks/wz-113.webp",
    "thumb": "/assets/tanks/thumbs/wz-113.webp"
  },
  {
    "slug": "obj-704",
    "name": "Об. 704",
    "nameEn": "Obj. 704",
    "tier": 9,
    "className": "TANK_DESTROYER",
    "nation": "ussr",
    "health": 1400,
    "speed": 37,
    "damage": 640,
    "pen": 286,
    "caliber": 152,
    "reload": 15.4,
    "dpm": 2494,
    "role": "Тяжёлая ПТ-САУ",
    "tagline": "Один выстрел меняет бой",
    "description": "Классическая советская ПТ-САУ с 152-мм орудием. Объект 704 не прощает ошибок: если он поймал цель в прицел, у той остаётся мало вариантов. Хорошая подвижность для своего класса позволяет менять позицию и появляться в неожиданных местах.",
    "armor": {
      "hull": [
        120,
        90,
        60
      ],
      "turret": [
        250,
        150,
        60
      ]
    },
    "tags": [
      "Альфа",
      "Засада",
      "Пробитие"
    ],
    "featured": false,
    "image": "/assets/tanks/obj-704.webp",
    "thumb": "/assets/tanks/thumbs/obj-704.webp"
  },
  {
    "slug": "t30",
    "name": "T30",
    "nameEn": "T30",
    "tier": 9,
    "className": "TANK_DESTROYER",
    "nation": "usa",
    "health": 1440,
    "speed": 38,
    "damage": 400,
    "pen": 248,
    "caliber": 120,
    "reload": 9.7,
    "dpm": 2474,
    "role": "Тяжёлая ПТ-САУ",
    "tagline": "Каждый выстрел — событие",
    "description": "T30 — это платформа с 155-мм орудием и башней, которая всё ещё может вращаться. Он медлительный и уязвимый с бортов, но его альфа-урон заставляет даже супертяжей уважительно держаться на дистанции. Любимец тех, кто ценит большие цифры.",
    "armor": {
      "hull": [
        152,
        50,
        50
      ],
      "turret": [
        203,
        127,
        50
      ]
    },
    "tags": [
      "Альфа",
      "Башня",
      "Снайпер"
    ],
    "featured": false,
    "image": "/assets/tanks/t30.webp",
    "thumb": "/assets/tanks/thumbs/t30.webp"
  },
  {
    "slug": "isu-152",
    "name": "ИСУ-152",
    "nameEn": "ISU-152",
    "tier": 8,
    "className": "TANK_DESTROYER",
    "nation": "ussr",
    "health": 898,
    "speed": 43,
    "damage": 640,
    "pen": 286,
    "caliber": 152,
    "reload": 14.4,
    "dpm": 2667,
    "role": "Зверобой",
    "tagline": "152 мм чистого урона",
    "description": "Легендарная «Зверобой» с гаубицей 152 мм. ИСУ-152 — машина одного удачного выстрела: 640 урона способны выключить из боя большинство противников. Играйте из засады, выбирайте цель и не давайте врагу увидеть ваше орудие.",
    "armor": {
      "hull": [
        90,
        90,
        60
      ],
      "turret": [
        250,
        150,
        60
      ]
    },
    "tags": [
      "Альфа",
      "Засада",
      "152 мм"
    ],
    "featured": false,
    "image": "/assets/tanks/isu-152.webp",
    "thumb": "/assets/tanks/thumbs/isu-152.webp"
  },
  {
    "slug": "tiger-ii",
    "name": "Tiger II",
    "nameEn": "Tiger II",
    "tier": 8,
    "className": "HEAVY",
    "nation": "germany",
    "health": 1430,
    "speed": 35,
    "damage": 310,
    "pen": 225,
    "caliber": 105,
    "reload": 10.5,
    "dpm": 1771,
    "role": "Классический тяж",
    "tagline": "Комфорт и точность",
    "description": "Tiger II — эталонный немецкий тяжёлый танк. Точное орудие, крепкая башня и понятная игра от брони делают его отличным выбором для освоения тяжей. Он не так быстр, как одноклассники, но берёт аккуратностью и стабильностью.",
    "armor": {
      "hull": [
        150,
        80,
        80
      ],
      "turret": [
        185,
        80,
        80
      ]
    },
    "tags": [
      "Точность",
      "Броня",
      "Рельеф"
    ],
    "featured": false,
    "image": "/assets/tanks/tiger-ii.webp",
    "thumb": "/assets/tanks/thumbs/tiger-ii.webp"
  },
  {
    "slug": "type-59",
    "name": "Type 59",
    "nameEn": "Type 59",
    "tier": 8,
    "className": "MEDIUM",
    "nation": "china",
    "health": 1090,
    "speed": 56,
    "damage": 280,
    "pen": 181,
    "caliber": 100,
    "reload": 8.7,
    "dpm": 1931,
    "role": "Легендарный премиум",
    "tagline": "100 мм уверенности",
    "description": "Type 59 — один из самых узнаваемых премиумных средних танков. Крепкая башня, хорошая подвижность и приятное орудие позволяют ему уверенно чувствовать себя в бою любого уровня. Легенда, которая не стареет.",
    "armor": {
      "hull": [
        100,
        80,
        45
      ],
      "turret": [
        200,
        130,
        60
      ]
    },
    "tags": [
      "Премиум",
      "Башня",
      "Манёвр"
    ],
    "featured": false,
    "image": "/assets/tanks/type-59.webp",
    "thumb": "/assets/tanks/thumbs/type-59.webp"
  },
  {
    "slug": "kv-2",
    "name": "КВ-2",
    "nameEn": "KV-2",
    "tier": 6,
    "className": "HEAVY",
    "nation": "ussr",
    "health": 680,
    "speed": 35,
    "damage": 320,
    "pen": 167,
    "caliber": 107,
    "reload": 9.7,
    "dpm": 1979,
    "role": "Король мемов",
    "tagline": "Один выстрел — один фраг",
    "description": "КВ-2 — это 152-мм гаубица, чудовищная альфа и долгое заряжание. Его выстрел слышно на другой стороне карты, а попадание по лёгкой цели часто заканчивает бой сразу. Медленный, огромный и абсолютно незабываемый.",
    "armor": {
      "hull": [
        75,
        60,
        40
      ],
      "turret": [
        75,
        60,
        40
      ]
    },
    "tags": [
      "Альфа",
      "Мем",
      "Гаубица"
    ],
    "featured": true,
    "image": "/assets/tanks/kv-2.webp",
    "thumb": "/assets/tanks/thumbs/kv-2.webp"
  },
  {
    "slug": "t-34-85",
    "name": "Т-34-85",
    "nameEn": "T-34-85",
    "tier": 6,
    "className": "MEDIUM",
    "nation": "ussr",
    "health": 696,
    "speed": 54,
    "damage": 200,
    "pen": 144,
    "caliber": 85,
    "reload": 8.28,
    "dpm": 1450,
    "role": "Рабочая лошадка",
    "tagline": "Простой, быстрый, надёжный",
    "description": "Т-34-85 — идеальный танк для первых агрессивных боёв. 85-мм орудие, хорошая подвижность и отличная манёвренность позволяют ему крутить тяжёлых противников и поддерживать атаку. Он не требует сложных схем, но щедро вознаграждает за смелость.",
    "armor": {
      "hull": [
        45,
        45,
        40
      ],
      "turret": [
        90,
        75,
        52
      ]
    },
    "tags": [
      "Манёвр",
      "Ближний бой",
      "Кручение"
    ],
    "featured": false,
    "image": "/assets/tanks/t-34-85.webp",
    "thumb": "/assets/tanks/thumbs/t-34-85.webp"
  },
  {
    "slug": "bt-7",
    "name": "БТ-7",
    "nameEn": "BT-7",
    "tier": 3,
    "className": "LIGHT",
    "nation": "ussr",
    "health": 376,
    "speed": 45,
    "damage": 65,
    "pen": 78,
    "caliber": 45,
    "reload": 4.7,
    "dpm": 830,
    "role": "Быстрый разведчик",
    "tagline": "Скорость — главная броня",
    "description": "Колёсно-гусеничный танк, созданный для стремительных рейдов. БТ-7 не предназначен держать удар: его стиль — скорость, разведка и внезапные атаки. На открытой карте он способен запутать противника и оказаться в самом неожиданном месте.",
    "armor": {
      "hull": [
        20,
        15,
        13
      ],
      "turret": [
        15,
        15,
        15
      ]
    },
    "tags": [
      "Скорость",
      "Разведка",
      "Рейд"
    ],
    "featured": false,
    "image": "/assets/tanks/bt-7.webp",
    "thumb": "/assets/tanks/thumbs/bt-7.webp"
  }
];

export const TANKS = TANK_DATA.map((tank) => ({
  ...tank,
  image: asset(tank.image),
  thumb: asset(tank.thumb),
}));

export const TIER_LABELS = {
  1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V',
  6: 'VI', 7: 'VII', 8: 'VIII', 9: 'IX', 10: 'X'
};

export const getTank = (slug) => TANKS.find((tank) => tank.slug === slug);
