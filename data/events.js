/* ==========================================================================
   БЛИЖАЙШИЕ МАТЧИ И БОИ — бегущая строка вверху и виджет «Ближайшие события»
   --------------------------------------------------------------------------
   at — время начала ПО ДУШАНБЕ: "ГГГГ-ММ-ДДTчч:мм".
        Если точное время неизвестно — только дата: "ГГГГ-ММ-ДД".
   Прошедшие события исчезают сами через 3 часа после начала.
   category: "football" | "mma" | "boxing"
   ========================================================================== */

window.EVENTS = [
  // Обновлено 2 января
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
  { league: "АПЛ", title: "Ман Юнайтед — Ньюкасл", at: "2027-01-08T01:00", category: "football" },
  { league: "Кубок Англии", title: "Брэдфорд — Арсенал", at: "2027-01-09T00:45", category: "football" },
  { league: "Кубок Англии", title: "Ноттингем Форест — Ливерпуль", at: "2027-01-09T22:15", category: "football" },
  { league: "Бокс · WBA/WBO", title: "Серрано — Фалзон", at: "2027-01-10", category: "boxing" },
  { league: "Кубок Англии", title: "Эксетер — Ман Сити", at: "2027-01-10T01:00", category: "football" },
  { league: "Ла Лига", title: "Реал Мадрид — Леванте", at: "2027-01-10T01:00", category: "football" },
  { league: "Кубок Англии", title: "Челси — Ман Юнайтед", at: "2027-01-10T21:30", category: "football" },
  { league: "Ла Лига", title: "Осасуна — Барселона", at: "2027-01-11T01:00", category: "football" },
  { league: "Бокс · WBC/WBA/WBO", title: "Ивата — Сантьяго", at: "2027-01-11T13:00", category: "boxing" },
  { league: "UFC Dallas", title: "Я. Родригес — Гарсия", at: "2027-01-17T06:00", category: "mma" }
];
