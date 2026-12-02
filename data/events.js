/* ==========================================================================
   БЛИЖАЙШИЕ МАТЧИ И БОИ — бегущая строка вверху и виджет «Ближайшие события»
   --------------------------------------------------------------------------
   at — время начала ПО ДУШАНБЕ: "ГГГГ-ММ-ДДTчч:мм".
        Если точное время неизвестно — только дата: "ГГГГ-ММ-ДД".
   Прошедшие события исчезают сами через 3 часа после начала.
   category: "football" | "mma" | "boxing"
   ========================================================================== */

window.EVENTS = [
  // АПЛ, 15-й тур (середина недели)
  { league: "АПЛ", title: "Ливерпуль — Сандерленд", at: "2026-12-03T00:30", category: "football" },
  { league: "АПЛ", title: "Ман Сити — Лидс", at: "2026-12-03T00:30", category: "football" },
  { league: "АПЛ", title: "Челси — Кристал Пэлас", at: "2026-12-03T00:30", category: "football" },
  { league: "АПЛ", title: "Брентфорд — Арсенал", at: "2026-12-03T01:15", category: "football" },
  { league: "АПЛ", title: "Ньюкасл — Ман Юнайтед", at: "2026-12-03T01:15", category: "football" },
  { league: "АПЛ", title: "Тоттенхэм — Фулхэм", at: "2026-12-04T01:00", category: "football" },
  // ACA
  { league: "ACA 210", title: "Мырзабеков — Туменов, Бишкек", at: "2026-12-04", category: "mma" },
  // Выходные
  { league: "АПЛ", title: "Челси — Ливерпуль", at: "2026-12-05T17:30", category: "football" },
  { league: "UFC", title: "Адесанья — Магомедов, Эр-Рияд", at: "2026-12-05T23:00", category: "mma" },
  { league: "RCC Intro 41", title: "Назруллоев — Дос Рейс, Екатеринбург", at: "2026-12-05", category: "mma" },
  { league: "Бокс", title: "Бенавидес — Цеслак, Глендейл", at: "2026-12-05", category: "boxing" },
  { league: "Ла Лига", title: "Барселона — Сельта", at: "2026-12-06T01:00", category: "football" },
  { league: "АПЛ", title: "Брентфорд — Ман Сити", at: "2026-12-06T01:00", category: "football" },
  { league: "Ла Лига", title: "Атлетик — Реал Мадрид", at: "2026-12-06T20:15", category: "football" },
  { league: "АПЛ", title: "Тоттенхэм — Арсенал", at: "2026-12-06T21:30", category: "football" },
  { league: "Ла Лига", title: "Атлетико — Бетис", at: "2026-12-07T01:00", category: "football" },
  // Лига чемпионов, 6-й тур
  { league: "Лига чемпионов", title: "Барселона — Ман Сити", at: "2026-12-09T01:00", category: "football" },
  { league: "Лига чемпионов", title: "Астон Вилла — ПСЖ", at: "2026-12-09T01:00", category: "football" },
  { league: "Лига чемпионов", title: "Ман Юнайтед — Лейпциг", at: "2026-12-09T01:00", category: "football" },
  { league: "Лига чемпионов", title: "Арсенал — Реал Мадрид", at: "2026-12-10T01:00", category: "football" },
  { league: "Лига чемпионов", title: "Боруссия Д — Интер", at: "2026-12-10T01:00", category: "football" },
  { league: "Лига чемпионов", title: "Ливерпуль — Порту", at: "2026-12-10T01:00", category: "football" },
  // PFL
  { league: "PFL MENA 12", title: "Фахми — Джирун, Эль-Хобар", at: "2026-12-11", category: "mma" },
  // Бокс
  { league: "Бокс", title: "Фьюри — Джошуа, Кардифф", at: "2026-12-11", category: "boxing" },
  { league: "Бокс", title: "Бивол — Смит, Екатеринбург", at: "2026-12-12", category: "boxing" },
  // АПЛ и Ла Лига, 16-й тур
  { league: "АПЛ", title: "Ман Сити — Челси", at: "2026-12-12T22:30", category: "football" },
  { league: "Ла Лига", title: "Малага — Барселона", at: "2026-12-12T22:30", category: "football" },
  // UFC 335
  { league: "UFC 335", title: "Оливейра — Лопес, Лас-Вегас", at: "2026-12-13", category: "mma" },
  { league: "Бокс", title: "Цзю — Лара, Голд-Кост", at: "2026-12-13", category: "boxing" },
  { league: "Ла Лига", title: "Реал Мадрид — Осасуна", at: "2026-12-13", category: "football" },
  { league: "Ла Лига", title: "Атлетико — Валенсия", at: "2026-12-13T18:00", category: "football" },
  { league: "АПЛ", title: "Арсенал — Борнмут", at: "2026-12-13T19:00", category: "football" },
  { league: "АПЛ", title: "Кристал Пэлас — Ман Юнайтед", at: "2026-12-14T00:00", category: "football" },
  // ACA 211
  { league: "ACA 211", title: "Шлеменко — Емеев, Санкт-Петербург", at: "2026-12-25", category: "mma" }
];
