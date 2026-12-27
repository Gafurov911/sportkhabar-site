/* ==========================================================================
   БЛИЖАЙШИЕ МАТЧИ И БОИ — бегущая строка вверху и виджет «Ближайшие события»
   --------------------------------------------------------------------------
   at — время начала ПО ДУШАНБЕ: "ГГГГ-ММ-ДДTчч:мм".
        Если точное время неизвестно — только дата: "ГГГГ-ММ-ДД".
   Прошедшие события исчезают сами через 3 часа после начала.
   category: "football" | "mma" | "boxing"
   ========================================================================== */

window.EVENTS = [
  // Обновлено 27 декабря
  { league: "АПЛ", title: "Ковентри — Челси", at: "2026-12-27T19:00", category: "football" },
  { league: "АПЛ", title: "Ман Юнайтед — Ноттингем Форест", at: "2026-12-27T21:30", category: "football" },
  { league: "АПЛ", title: "Кристал Пэлас — Арсенал", at: "2026-12-28T00:00", category: "football" },
  { league: "АПЛ", title: "Тоттенхэм — Брайтон", at: "2026-12-30T00:30", category: "football" },
  { league: "АПЛ", title: "Халл Сити — Лидс", at: "2026-12-30T00:30", category: "football" },
  { league: "АПЛ", title: "Эвертон — Ман Сити", at: "2026-12-30T01:15", category: "football" },
  { league: "АПЛ", title: "Фулхэм — Арсенал", at: "2026-12-31T00:30", category: "football" },
  { league: "АПЛ", title: "Ман Юнайтед — Сандерленд", at: "2026-12-31T00:30", category: "football" },
  { league: "АПЛ", title: "Астон Вилла — Ливерпуль", at: "2026-12-31T01:15", category: "football" },
  { league: "АПЛ", title: "Ипсвич — Челси", at: "2026-12-31T01:15", category: "football" },
  { league: "Super RIZIN 6", title: "Густаво — Асакура, Нагоя", at: "2026-12-31", category: "mma" },
  { league: "АПЛ", title: "Лидс — Эвертон", at: "2027-01-02T01:00", category: "football" },
  { league: "АПЛ", title: "Брайтон — Ман Юнайтед", at: "2027-01-02T17:30", category: "football" },
  { league: "Ла Лига", title: "Райо Вальекано — Атлетико", at: "2027-01-02T18:00", category: "football" },
  { league: "АПЛ", title: "Арсенал — Ипсвич", at: "2027-01-02T20:00", category: "football" },
  { league: "АПЛ", title: "Ливерпуль — Ковентри", at: "2027-01-02T20:00", category: "football" },
  { league: "АПЛ", title: "Борнмут — Астон Вилла", at: "2027-01-02T22:30", category: "football" },
  { league: "Ла Лига", title: "Эспаньол — Барселона", at: "2027-01-03T01:00", category: "football" },
  { league: "Ла Лига", title: "Вильярреал — Севилья", at: "2027-01-03T18:00", category: "football" },
  { league: "АПЛ", title: "Челси — Ньюкасл", at: "2027-01-03T19:00", category: "football" },
  { league: "Ла Лига", title: "Реал Мадрид — Хетафе", at: "2027-01-03T20:15", category: "football" },
  { league: "АПЛ", title: "Ман Сити — Тоттенхэм", at: "2027-01-03T21:30", category: "football" },
  { league: "Ла Лига", title: "Сельта — Депортиво", at: "2027-01-04T01:00", category: "football" },
  { league: "Ла Лига", title: "Бетис — Алавес", at: "2027-01-05T01:00", category: "football" }
];
