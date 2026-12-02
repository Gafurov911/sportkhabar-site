/* ==========================================================================
   Команды для постеров: код (3 буквы) и цвета кружка.
   Эмблема берётся из статьи клуба в английской Википедии (WIKI ниже).
   Если эмблемы нет — кружок в клубных цветах с кодом. Неизвестная команда
   тоже получит кружок (код из названия, цвет — из фирменной палитры).
   Чтобы добавить клуб — допишите строку T(...) и его статью в WIKI.
   ========================================================================== */
// Статьи английской Википедии — оттуда при публикации берётся эмблема клуба
const WIKI = {
  ARS: "Arsenal F.C.",
  AVL: "Aston Villa F.C.",
  BOU: "AFC Bournemouth",
  BRE: "Brentford F.C.",
  BHA: "Brighton & Hove Albion F.C.",
  BUR: "Burnley F.C.",
  CHE: "Chelsea F.C.",
  CRY: "Crystal Palace F.C.",
  COV: "Coventry City F.C.",
  EVE: "Everton F.C.",
  FUL: "Fulham F.C.",
  HUL: "Hull City A.F.C.",
  IPS: "Ipswich Town F.C.",
  LEE: "Leeds United F.C.",
  LIV: "Liverpool F.C.",
  MCI: "Manchester City F.C.",
  MUN: "Manchester United F.C.",
  NEW: "Newcastle United F.C.",
  NFO: "Nottingham Forest F.C.",
  SUN: "Sunderland A.F.C.",
  TOT: "Tottenham Hotspur F.C.",
  WHU: "West Ham United F.C.",
  WOL: "Wolverhampton Wanderers F.C.",
  ATH: "Athletic Bilbao",
  ATM: "Atlético Madrid",
  BAR: "FC Barcelona",
  BET: "Real Betis",
  CEL: "RC Celta de Vigo",
  GIR: "Girona FC",
  OSA: "CA Osasuna",
  RMA: "Real Madrid CF",
  RSO: "Real Sociedad",
  SEV: "Sevilla FC",
  VAL: "Valencia CF",
  VIL: "Villarreal CF",
  ESP: "RCD Espanyol",
  MAL: "RCD Mallorca",
  RAY: "Rayo Vallecano",
  ALA: "Deportivo Alavés",
  DEP: "Deportivo de La Coruña",
  ELC: "Elche CF",
  GET: "Getafe CF",
  LEV: "Levante UD",
  RAC: "Racing de Santander",
  MLG: "Málaga CF",
  LPA: "UD Las Palmas",
  RBL: "RB Leipzig",
  ROM: "AS Roma",
  VFB: "VfB Stuttgart",
  LIL: "Lille OSC",
  OM: "Olympique de Marseille",
  OL: "Olympique Lyonnais",
  BJK: "Beşiktaş J.K.",
  SLA: "SK Slavia Prague",
  BAY: "FC Bayern Munich",
  BVB: "Borussia Dortmund",
  B04: "Bayer 04 Leverkusen",
  PSG: "Paris Saint-Germain FC",
  INT: "Inter Milan",
  MIL: "AC Milan",
  JUV: "Juventus FC",
  NAP: "SSC Napoli",
  ATA: "Atalanta BC",
  BEN: "S.L. Benfica",
  POR: "FC Porto",
  SPO: "Sporting CP",
  AJA: "AFC Ajax",
  PSV: "PSV Eindhoven",
  CLB: "Club Brugge KV",
  GAL: "Galatasaray S.K. (football)",
  FEN: "Fenerbahçe S.K. (football)",
  CLT: "Celtic F.C.",
  IST: "FC Istiklol",
  RAV: "FC Ravshan Kulob",
  KHA: "FC Khatlon",
  REG: "FC Regar-TadAZ Tursunzoda",
  KHU: "FC Khujand",
  ESH: "FC Eskhata Khujand",
  CSK: "CSKA Pamir Dushanbe",
  KHO: "FC Khosilot Farkhor",
  PAR: "FC Parvoz Bobojon Ghafurov",
  BRK: "FC Barkchi",
  IRS: "FC Istaravshan",
  TJK: "Tajikistan national football team",
  ITA: "Italy national football team",
  UZB: "Uzbekistan national football team",
  KAZ: "Kazakhstan national football team",
  KGZ: "Kyrgyzstan national football team"
};

const T = (code, c1, c2, ...names) => ({ code, c1, c2, names, wiki: WIKI[code + ":" + names[0]] || WIKI[code] });

const LIST = [
  // АПЛ
  T("ARS", "#EF0107", "#FFFFFF", "арсенал"),
  T("AVL", "#670E36", "#95BFE5", "астон вилла"),
  T("BOU", "#DA291C", "#000000", "борнмут"),
  T("BRE", "#E30613", "#FFFFFF", "брентфорд"),
  T("BHA", "#0057B8", "#FFFFFF", "брайтон", "брайтон энд хоув альбион"),
  T("BUR", "#6C1D45", "#99D6EA", "бёрнли", "бернли"),
  T("CHE", "#034694", "#FFFFFF", "челси"),
  T("CRY", "#1B458F", "#C4122E", "кристал пэлас"),
  T("COV", "#59CBE8", "#FFFFFF", "ковентри", "ковентри сити"),
  T("EVE", "#003399", "#FFFFFF", "эвертон"),
  T("FUL", "#FFFFFF", "#000000", "фулхэм"),
  T("HUL", "#F18A01", "#000000", "халл", "халл сити"),
  T("IPS", "#0044A9", "#FFFFFF", "ипсвич", "ипсвич таун"),
  T("LEE", "#FFFFFF", "#1D428A", "лидс", "лидс юнайтед"),
  T("LIV", "#C8102E", "#F6EB61", "ливерпуль"),
  T("MCI", "#6CABDD", "#FFFFFF", "манчестер сити", "ман сити", "сити"),
  T("MUN", "#DA291C", "#FBE122", "манчестер юнайтед", "мю", "ман юнайтед"),
  T("NEW", "#241F20", "#FFFFFF", "ньюкасл"),
  T("NFO", "#DD0000", "#FFFFFF", "ноттингем форест", "ноттингем", "форест"),
  T("SUN", "#EB172B", "#FFFFFF", "сандерленд"),
  T("TOT", "#FFFFFF", "#132257", "тоттенхэм"),
  T("WHU", "#7A263A", "#1BB1E7", "вест хэм"),
  T("WOL", "#FDB913", "#231F20", "вулверхэмптон", "вулверхэмптон уондерерс", "вулвз"),
  // Ла Лига
  T("ATH", "#EE2523", "#FFFFFF", "атлетик", "атлетик бильбао"),
  T("ATM", "#CB3524", "#FFFFFF", "атлетико", "атлетико мадрид"),
  T("BAR", "#A50044", "#004D98", "барселона", "барса"),
  T("BET", "#0BB363", "#FFFFFF", "бетис", "реал бетис"),
  T("CEL", "#8AC3EE", "#FFFFFF", "сельта"),
  T("GIR", "#CD2534", "#FFFFFF", "жирона"),
  T("OSA", "#D91A21", "#0A346F", "осасуна"),
  T("RMA", "#FFFFFF", "#FEBE10", "реал мадрид", "реал"),
  T("RSO", "#0067B1", "#FFFFFF", "реал сосьедад", "сосьедад"),
  T("SEV", "#FFFFFF", "#D4021D", "севилья"),
  T("VAL", "#FFFFFF", "#EE3524", "валенсия"),
  T("VIL", "#FFE667", "#005187", "вильярреал"),
  T("ESP", "#007FC8", "#FFFFFF", "эспаньол"),
  T("MAL", "#E20613", "#FFFFFF", "мальорка"),
  T("RAY", "#FFFFFF", "#E53027", "райо вальекано", "райо"),
  T("ALA", "#0761AF", "#FFFFFF", "алавес"),
  T("DEP", "#0055A4", "#FFFFFF", "депортиво"),
  T("ELC", "#05642C", "#FFFFFF", "эльче"),
  T("GET", "#005999", "#FFFFFF", "хетафе"),
  T("LEV", "#B4053F", "#004A99", "леванте"),
  T("RAC", "#00A651", "#FFFFFF", "расинг"),
  T("MLG", "#0B6CB7", "#FFFFFF", "малага"),
  T("LPA", "#FFE400", "#0055A4", "лас-пальмас"),
  // Европа
  T("RBL", "#DD0741", "#FFFFFF", "лейпциг", "рб лейпциг"),
  T("ROM", "#8E1F2F", "#F0BC42", "рома"),
  T("VFB", "#FFFFFF", "#E32219", "штутгарт"),
  T("LIL", "#E01E13", "#24216A", "лилль"),
  T("OM", "#2FAEE0", "#FFFFFF", "марсель"),
  T("OL", "#FFFFFF", "#DA0812", "лион"),
  T("BJK", "#000000", "#FFFFFF", "бешикташ"),
  T("SLA", "#E10019", "#FFFFFF", "славия"),
  T("BAY", "#DC052D", "#FFFFFF", "бавария"),
  T("BVB", "#FDE100", "#000000", "боруссия", "боруссия дортмунд", "боруссия д"),
  T("B04", "#E32221", "#000000", "байер", "байер леверкузен"),
  T("PSG", "#004170", "#DA291C", "псж", "пари сен-жермен"),
  T("INT", "#010E80", "#000000", "интер"),
  T("MIL", "#FB090B", "#000000", "милан"),
  T("JUV", "#FFFFFF", "#000000", "ювентус"),
  T("NAP", "#12A0D7", "#FFFFFF", "наполи"),
  T("ATA", "#1E71B8", "#000000", "аталанта"),
  T("BEN", "#E83030", "#FFFFFF", "бенфика"),
  T("POR", "#00428C", "#FFFFFF", "порту"),
  T("SPO", "#008057", "#FFFFFF", "спортинг"),
  T("AJA", "#D2122E", "#FFFFFF", "аякс"),
  T("PSV", "#ED1C24", "#FFFFFF", "псв"),
  T("CLB", "#000000", "#009AD7", "брюгге", "club brugge"),
  T("GAL", "#A90432", "#FDB912", "галатасарай"),
  T("FEN", "#FFED00", "#00205B", "фенербахче"),
  T("CLT", "#018749", "#FFFFFF", "селтик"),
  // Таджикистан
  T("IST", "#E30613", "#FFFFFF", "истиклол"),
  T("RAV", "#0A3D91", "#FFFFFF", "равшан"),
  T("KHA", "#1C9A3F", "#FFFFFF", "хатлон"),
  T("REG", "#0057A8", "#FFFFFF", "регар-тадаз", "регар"),
  T("KHU", "#F2A900", "#000000", "худжанд"),
  T("ESH", "#7B1F2B", "#FFFFFF", "эсхата"),
  T("CSK", "#C8102E", "#0033A0", "цска-памир", "цска памир"),
  T("SOR", "#2BB9C4", "#FFFFFF", "соро компания"),
  T("KHO", "#F5C400", "#0A5C36", "хосилот"),
  T("PAR", "#0F4FB8", "#FFFFFF", "парвоз"),
  T("BRK", "#7A1F2B", "#FFFFFF", "баркчи"),
  T("IRS", "#3A7D44", "#FFFFFF", "истаравшан"),
  // Сборные
  T("TJK", "#C8102E", "#00843D", "таджикистан", "сборная таджикистана"),
  T("ITA", "#0066B3", "#FFFFFF", "италия"),
  T("UZB", "#1EB53A", "#0099B5", "узбекистан"),
  T("KAZ", "#00AFCA", "#FEC50C", "казахстан"),
  T("KGZ", "#E8112D", "#FFEF00", "кыргызстан")
];

// короткие названия для плотных таблиц расписания
const SHORT = { MCI: "Ман Сити", MUN: "МЮ", NFO: "Ноттингем", BHA: "Брайтон", WOL: "Вулвз", WHU: "Вест Хэм",
  CRY: "Кр. Пэлас", AVL: "Астон Вилла", ATM: "Атлетико", RMA: "Реал", RSO: "Сосьедад", RAY: "Райо", PSG: "ПСЖ", BVB: "Боруссия" };
// тёмные эмблемы, которым нужна светлая подложка
const DISC = new Set(["TOT", "JUV", "NEW", "INT"]);
for (const t of LIST) { if (SHORT[t.code]) t.short = SHORT[t.code]; if (DISC.has(t.code)) t.disc = true; }

const MAP = new Map();
for (const t of LIST) for (const n of t.names) MAP.set(n, t);

const norm = s => String(s).toLowerCase().replace(/[«»"'“”]/g, "").replace(/ё/g, "е").replace(/\s+/g, " ").trim();
const PALETTE = [["#1E88FF", "#5ED65C"], ["#0F4FB8", "#2BB9C4"], ["#14305C", "#5ED65C"], ["#2BB9C4", "#FFFFFF"], ["#0B6E4F", "#FFFFFF"]];
const TRANSLIT = { а:"A",б:"B",в:"V",г:"G",д:"D",е:"E",ж:"Z",з:"Z",и:"I",й:"Y",к:"K",л:"L",м:"M",н:"N",о:"O",п:"P",р:"R",с:"S",т:"T",у:"U",ф:"F",х:"K",ц:"C",ч:"C",ш:"S",щ:"S",ы:"Y",э:"E",ю:"U",я:"Y" };

function team(name) {
  const n = norm(name);
  const key = MAP.has(n) ? n : n.replace(/^(фк|сборная)\s+/, "");
  if (MAP.has(key)) return { name, ...MAP.get(key) };
  // неизвестная команда: код из первых букв, цвет — стабильно из палитры
  const letters = n.replace(/[^a-zа-я ]/g, "").split(" ").filter(Boolean);
  const raw = letters.length > 1 ? letters.map(w => w[0]).join("") + letters[0].slice(1) : letters[0] || "?";
  const code = [...raw].map(c => TRANSLIT[c] || c.toUpperCase()).join("").slice(0, 3);
  let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const [c1, c2] = PALETTE[h % PALETTE.length];
  return { name, code, c1, c2 };
}

// топ-клубы: их матчи на постерах крупно, с VS посередине
const TOP = new Set(["RMA", "BAR", "ATM", "PSG", "ARS", "MUN", "MCI", "LIV", "CHE", "TOT", "NEW", "BAY", "BVB", "INT", "MIL", "JUV", "NAP"]);
const topScore = (h, a) => (TOP.has(team(h).code) ? 1 : 0) + (TOP.has(team(a).code) ? 1 : 0);

module.exports = { team, topScore };
