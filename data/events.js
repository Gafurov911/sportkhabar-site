/* ==========================================================================
   БЛИЖАЙШИЕ МАТЧИ И БОИ — бегущая строка вверху и виджет «Ближайшие события»
   --------------------------------------------------------------------------
   at — время начала ПО ДУШАНБЕ: "ГГГГ-ММ-ДДTчч:мм".
        Если точное время неизвестно — только дата: "ГГГГ-ММ-ДД".
   Прошедшие события исчезают сами через 3 часа после начала.
   category: "football" | "mma" | "boxing"
   ========================================================================== */

window.EVENTS = [
  // Обновлено 30 декабря
  { league: "HYPE Armenia", title: "Царукян — Чикадзе, Ереван", at: "2026-12-30T20:00", category: "mma" },
  { league: "АПЛ", title: "Фулхэм — Арсенал", at: "2026-12-31T00:30", category: "football" },
  { league: "АПЛ", title: "Ман Юнайтед — Сандерленд", at: "2026-12-31T00:30", category: "football" },
  { league: "АПЛ", title: "Астон Вилла — Ливерпуль", at: "2026-12-31T01:15", category: "football" },
  { league: "АПЛ", title: "Ипсвич — Челси", at: "2026-12-31T01:15", category: "football" },
  { league: "Super RIZIN 6", title: "Шайдуллаев — Акимото, Нагоя", at: "2026-12-31T09:00", category: "mma" },
  { league: "U-Next Boxing 8", title: "Иока — Габальо, Токио", at: "2026-12-31T10:00", category: "boxing" },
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
  { league: "Ла Лига", title: "Бетис — Алавес", at: "2027-01-05T01:00", category: "football" },
  { league: "АПЛ", title: "Арсенал — Брентфорд", at: "2027-01-06T00:30", category: "football" },
  { league: "АПЛ", title: "Эвертон — Астон Вилла", at: "2027-01-06T00:30", category: "football" },
  { league: "АПЛ", title: "Сандерленд — Ливерпуль", at: "2027-01-06T01:15", category: "football" },
  { league: "АПЛ", title: "Кристал Пэлас — Челси", at: "2027-01-07T00:30", category: "football" },
  { league: "АПЛ", title: "Фулхэм — Тоттенхэм", at: "2027-01-07T00:30", category: "football" },
  { league: "АПЛ", title: "Лидс — Ман Сити", at: "2027-01-07T01:15", category: "football" },
  { league: "АПЛ", title: "Ман Юнайтед — Ньюкасл", at: "2027-01-08T01:00", category: "football" }
];
