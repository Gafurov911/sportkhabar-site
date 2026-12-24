/* ==========================================================================
   БЛИЖАЙШИЕ МАТЧИ И БОИ — бегущая строка вверху и виджет «Ближайшие события»
   --------------------------------------------------------------------------
   at — время начала ПО ДУШАНБЕ: "ГГГГ-ММ-ДДTчч:мм".
        Если точное время неизвестно — только дата: "ГГГГ-ММ-ДД".
   Прошедшие события исчезают сами через 3 часа после начала.
   category: "football" | "mma" | "boxing"
   ========================================================================== */

window.EVENTS = [
  // Обновлено 24 декабря
  { league: "Бокс", title: "Джейк Пол — Думбе, Дубай", at: "2026-12-25T00:00", category: "boxing" },
  { league: "Бокс", title: "Кэмерон — Майер, Дубай", at: "2026-12-25T00:00", category: "boxing" },
  { league: "ACA 211", title: "Туменов — Вартанян, титул в полусреднем весе", at: "2026-12-25T16:30", category: "mma" },
  { league: "ACA 211", title: "Шлеменко — Эмеев, титул в среднем весе", at: "2026-12-25T16:30", category: "mma" },
  { league: "ACA 211", title: "Мамадшоев — Барсола, Санкт-Петербург", at: "2026-12-25T16:30", category: "mma" },
  { league: "ALF 1 · грэпплинг", title: "Двалишвили — Пуллас, Тбилиси", at: "2026-12-25", category: "mma" },
  { league: "ALF 1 · грэпплинг", title: "Чимаев — Пейдж, Тбилиси", at: "2026-12-25T20:00", category: "mma" },
  { league: "OCTAGON 94", title: "Атахонов — Рахманжонов, титул в легчайшем весе", at: "2026-12-26", category: "mma" },
  { league: "АПЛ", title: "Астон Вилла — Лидс", at: "2026-12-26T17:30", category: "football" },
  { league: "АПЛ", title: "Тоттенхэм — Борнмут", at: "2026-12-26T20:00", category: "football" },
  { league: "АПЛ", title: "Халл Сити — Ливерпуль", at: "2026-12-26T22:30", category: "football" },
  { league: "АПЛ", title: "Ньюкасл — Ман Сити", at: "2026-12-27T01:00", category: "football" },
  { league: "АПЛ", title: "Ковентри — Челси", at: "2026-12-27T19:00", category: "football" },
  { league: "АПЛ", title: "Ман Юнайтед — Ноттингем Форест", at: "2026-12-27T21:30", category: "football" },
  { league: "АПЛ", title: "Кристал Пэлас — Арсенал", at: "2026-12-28T00:00", category: "football" },
  { league: "АПЛ", title: "Тоттенхэм — Брайтон", at: "2026-12-30T00:30", category: "football" },
  { league: "АПЛ", title: "Эвертон — Ман Сити", at: "2026-12-30T01:15", category: "football" },
  { league: "АПЛ", title: "Фулхэм — Арсенал", at: "2026-12-31T00:30", category: "football" },
  { league: "АПЛ", title: "Ман Юнайтед — Сандерленд", at: "2026-12-31T00:30", category: "football" },
  { league: "АПЛ", title: "Астон Вилла — Ливерпуль", at: "2026-12-31T01:15", category: "football" },
  { league: "АПЛ", title: "Ипсвич — Челси", at: "2026-12-31T01:15", category: "football" },
  { league: "АПЛ", title: "Лидс — Эвертон", at: "2027-01-02T01:00", category: "football" },
  { league: "АПЛ", title: "Брайтон — Ман Юнайтед", at: "2027-01-02T17:30", category: "football" },
  { league: "АПЛ", title: "Арсенал — Ипсвич", at: "2027-01-02T20:00", category: "football" },
  { league: "АПЛ", title: "Ливерпуль — Ковентри", at: "2027-01-02T20:00", category: "football" },
  { league: "АПЛ", title: "Борнмут — Астон Вилла", at: "2027-01-02T22:30", category: "football" },
  { league: "Ла Лига", title: "Эспаньол — Барселона", at: "2027-01-03T01:00", category: "football" },
  { league: "АПЛ", title: "Челси — Ньюкасл", at: "2027-01-03T19:00", category: "football" },
  { league: "Ла Лига", title: "Реал Мадрид — Хетафе", at: "2027-01-03T20:15", category: "football" },
  { league: "АПЛ", title: "Ман Сити — Тоттенхэм", at: "2027-01-03T21:30", category: "football" }
];
