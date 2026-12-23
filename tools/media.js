/* ==========================================================================
   Картинки к постам — автоматически при публикации (вызывает tools/build.js)
   --------------------------------------------------------------------------
   Для каждого поста, у которого нет своего фото (image = images/covers/*.svg):
     • photo: "Old Trafford" или "File:….jpg" — свободное фото с Wikimedia
                              Commons (скачивается с подписью автора и лицензией);
     • poster: { … }        — фирменный постер (счёт, расписание, бой);
     • ничего не указано    — постер-заголовок из названия поста.
   Готовые файлы: images/auto/<id>-….jpg, их список — data/media.js
   (подменяет image/figure у постов на сайте). Свой файл в image всегда главнее.
   Нужны Chrome и puppeteer-core; без них шаг пропускается.
   ========================================================================== */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { team, topScore } = require("./teams");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "images", "auto");
// версия шаблона = содержимое media.js и teams.js: правка дизайна сама перерисует постеры
const TPL_VERSION = crypto.createHash("sha1").update(fs.readFileSync(__filename) + fs.readFileSync(path.join(__dirname, "teams.js"))).digest("hex");
const W = 1200, H = 675;
const TMP = path.join(OUT, ".render.html");
const UA = "SportKhabarBot/1.0 (https://sportkhabar.com; info@sportkhabar.com)";
const FREE = /^(cc0|cc[- ]by(-sa)?[- ]\d|public domain|pd|attribution)/i;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hash = o => crypto.createHash("sha1").update(TPL_VERSION + JSON.stringify(o)).digest("hex").slice(0, 8);
const isCover = img => !img || /^images\/covers\//.test(img);
const file = p => "file://" + path.join(ROOT, p);
const CATS = { football: "Футбол", mma: "ММА", boxing: "Бокс", other: "Спорт" };
const BG = { football: "covers/football-1.svg", mma: "covers/mma-1.svg", boxing: "covers/mma-2.svg", other: "covers/news-1.svg" };

/* ---------- элементы ---------- */
function luminance(hex) {
  const v = parseInt(hex.slice(1), 16), r = v >> 16, g = (v >> 8) & 255, b = v & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
/* эмблемы клубов: images/auto/crests/<код>.png, скачиваются из Википедии (crests()) */
const CRESTS = path.join(OUT, "crests");
const slug = t => (t.wiki || t.code).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const crestFile = t => t.wiki && path.join(CRESTS, slug(t) + ".png");
const hasCrest = name => { const f = crestFile(team(name)); return !!f && fs.existsSync(f); };

function badge(name, size) {
  const t = team(name);
  if (hasCrest(name)) return `<div class="crest${t.disc ? " crest--disc" : ""}" style="--s:${size}px"><img src="file://${crestFile(t)}" alt=""></div>`;
  const ink = luminance(t.c1) > 0.62 ? (luminance(t.c2) < 0.5 ? t.c2 : "#061228") : "#fff";
  return `<div class="badge" style="--s:${size}px;--c1:${t.c1};--c2:${t.c2};color:${ink}"><span>${esc(t.code)}</span></div>`;
}
/* ---------- бои: полосы «ИМЯ VS ИМЯ» с датой и местом ---------- */
// more: ["19 декабря: Наботов — Варданян, FNC 36", "Бивол — Смит, 12 дек."] или [{ a, b, note }]
function bouts(s) {
  const list = [{ a: s.a, b: s.b, note: s.note, main: true }];
  for (const m of s.more || []) {
    if (m && typeof m === "object") { list.push({ a: m.a, b: m.b, note: m.note || s.note }); continue; }
    const r = String(m).match(/^(?:(.+?):\s*)?(.+?)\s+[—–-]\s+(.+?)(?:,\s*(.+))?$/);
    if (!r) continue;
    const note = [r[1], r[4]].filter(Boolean).join(" · ");
    list.push({ a: r[2], b: r[3], note: note || s.note }); // без своей даты — тот же вечер
  }
  return list.slice(0, 4);
}
function bout(f, h) {
  return `<div class="bout${f.main ? " bout--main" : ""}" style="--h:${h}px">
    ${f.note ? `<div class="bout-pill">${esc(f.note)}</div>` : ""}
    <div class="bout-row">
      <span class="bout-n bout-n--a fitw">${esc(f.a)}</span>
      <span class="bout-vs">VS</span>
      <span class="bout-n fitw">${esc(f.b)}</span>
    </div>
  </div>`;
}

/* ---------- матч: две большие эмблемы и VS (или счёт) посередине ---------- */
const isTime = t => /^\d{1,2}:\d{2}$/.test(String(t || "").trim());
function duel(h, a, mid, opt = {}) {
  const size = opt.size || 170;
  const score = mid && !isTime(mid);
  return `<div class="duel" style="--c:${size}px">
    <div class="duel-side">${badge(h, size)}${opt.names ? `<b>${esc(h)}</b>` : ""}</div>
    <div class="duel-mid">${score ? `<span class="duel-score">${esc(mid)}</span>` : `<span class="duel-vs">VS</span>${mid ? `<span class="duel-time">${esc(mid)}</span>` : ""}`}</div>
    <div class="duel-side">${badge(a, size)}${opt.names ? `<b>${esc(a)}</b>` : ""}</div>
  </div>`;
}
// главные матчи: заданные в main, иначе с участием топ-клубов
function topMatches(s) {
  const all = (s.days || []).flatMap(d => (d.matches || []).map(m => ({ m, day: d.day })));
  if (s.main && s.main.length) return s.main.map(([h, a]) => all.find(x => x.m[0] === h && x.m[1] === a) || { m: [h, a] });
  return all.map(x => ({ ...x, t: topScore(x.m[0], x.m[1]) })).filter(x => x.t > 0).sort((x, y) => y.t - x.t);
}

/* ---------- постеры: полная версия (в статью и для соцсетей) ---------- */
function posterBody(p, s) {
  if (s.type === "score") return `
    <div class="score">
      <div class="side">${badge(s.home, 190)}<b>${esc(s.home)}</b></div>
      <div class="num">${esc(s.score)}</div>
      <div class="side">${badge(s.away, 190)}<b>${esc(s.away)}</b></div>
    </div>
    ${s.note ? `<div class="note">${esc(s.note)}</div>` : ""}`;

  if (s.type === "fight") {
    const list = bouts(s);
    const h = Math.min(list.length === 1 ? 230 : 150, Math.floor(500 / list.length));
    return `<div class="bouts">${list.map(f => bout(f, h)).join("")}</div>`;
  }

  if (s.type === "match") return `
    ${s.note ? `<div class="m-pill">${esc(s.note)}</div>` : ""}
    ${duel(s.home, s.away, s.time || s.score, { size: 200, names: true })}`;

  if (s.type === "fixtures") {
    const flat = (s.days || []).flatMap(d => (d.matches || []).map(m => ({ m, day: d.day })));
    if (flat.length <= 3) { // мало матчей — каждый крупно
      const size = flat.length === 1 ? 190 : flat.length === 2 ? 140 : 100;
      return `${s.title ? `<div class="fx-title">${esc(s.title)}</div>` : ""}
        <div class="duels">${flat.map(({ m, day }) => `<div class="duel-wrap">${day ? `<div class="duel-day">${esc(day)}</div>` : ""}${duel(m[0], m[1], m[2], { size, names: true })}</div>`).join("")}</div>`;
    }
    const count = (s.days || []).reduce((n, d) => n + (d.day ? 1 : 0) + (d.matches || []).length, 0);
    const two = count > 12; // много строк — две колонки и короткие названия
    const nm = x => (two ? team(x).short || x : x);
    const rows = [];
    for (const d of s.days || []) {
      if (d.day) rows.push(`<div class="fx-day">${esc(d.day)}</div>`);
      for (const [h, a, t] of d.matches || []) rows.push(`
        <div class="fx${topScore(h, a) ? " fx--top" : ""}">
          <span class="fx-t fx-t--h">${esc(nm(h))}</span>${badge(h, 40)}
          <span class="fx-time${t && !isTime(t) ? " fx-time--score" : ""}">${esc(t || "—")}</span>
          ${badge(a, 40)}<span class="fx-t">${esc(nm(a))}</span>
        </div>`);
    }
    const n = two ? Math.ceil(rows.length / 2) : rows.length;
    const rh = Math.min(two ? 62 : 56, Math.floor((s.title ? 420 : 480) / n)); // высота строки под количество матчей
    return `${s.title ? `<div class="fx-title">${esc(s.title)}</div>` : ""}
      <div class="fx-list${two ? " fx-list--two" : ""}" style="--rows:${n};--rh:${rh}px">${rows.join("")}</div>`;
  }

  // заголовок
  return `
    <div class="head">
      ${s.kicker ? `<div class="kicker">${esc(s.kicker)}</div>` : ""}
      <div class="head-t fit">${esc(s.title || p.title)}</div>
    </div>`;
}

/* ---------- обложка: без мелкого текста (карточки и слайдер) ---------- */
function coverBody(p, s) {
  if (s.type === "score") return `<div class="cv">${badge(s.home, 200)}<div class="num">${esc(s.score)}</div>${badge(s.away, 200)}</div>`;
  if (s.type === "fight") return `<div class="cv cv--fight">${bout({ a: s.a, b: s.b, note: s.note, main: true }, 210)}</div>`;
  if (s.type === "match") return `<div class="cv cv--duel">${duel(s.home, s.away, s.time || s.score, { size: 190 })}</div>`;
  if (s.type === "fixtures") {
    const top = topMatches(s);
    if (top.length) return `<div class="cv cv--duel">${duel(top[0].m[0], top[0].m[1], top[0].m[2], { size: 190 })}</div>`;
    // топ-матчей нет — эмблемы первых четырёх пар
    const ms = (s.main && s.main.length ? s.main : (s.days || []).flatMap(d => d.matches || [])).slice(0, 4);
    return `<div class="cv cv--col"><div class="cv-league">${esc(s.league || CATS[p.category])}</div>
      <div class="cv-pairs">${ms.map(([h, a]) => `<div class="pair">${badge(h, 84)}${badge(a, 84)}</div>`).join("")}</div></div>`;
  }
  return `<div class="cv cv--col"><img class="cv-logo" src="${file("images/logo-365-sport-khabar.svg")}"><div class="cv-league">${esc(s.kicker || CATS[p.category])}</div></div>`;
}

function page(p, s, mode) {
  const font = f => file("fonts/" + f);
  const league = s.league || CATS[p.category];
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: M; src: url("${font("montserrat-cyrillic-wght-normal.woff2")}"); font-weight: 100 900; unicode-range: U+0400-045F, U+2116; }
  @font-face { font-family: M; src: url("${font("montserrat-latin-wght-normal.woff2")}"); font-weight: 100 900; unicode-range: U+0000-00FF, U+2000-206F; }
  @font-face { font-family: M; src: url("${font("montserrat-cyrillic-wght-italic.woff2")}"); font-weight: 100 900; font-style: italic; unicode-range: U+0400-045F, U+2116; }
  @font-face { font-family: M; src: url("${font("montserrat-latin-wght-italic.woff2")}"); font-weight: 100 900; font-style: italic; unicode-range: U+0000-00FF, U+2000-206F; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
  body { font-family: M, sans-serif; color: #fff; position: relative;
    background: url("${file("images/" + BG[p.category])}") center / cover, #061228; }
  body::before { content: ""; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 45%, rgba(6,18,40,.15), rgba(6,18,40,.75) 80%); }
  .wrap { position: absolute; inset: 0; padding: 40px 48px; display: flex; flex-direction: column; }
  .top { display: flex; align-items: center; justify-content: space-between; height: 56px; }
  .logo { height: 54px; }
  .pill { font-weight: 800; font-size: 22px; letter-spacing: .04em; text-transform: uppercase;
    padding: 8px 22px; border-radius: 999px; background: linear-gradient(90deg,#1E88FF,#2BB9C4); box-shadow: 0 8px 24px -8px rgba(30,136,255,.9); }
  .main { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 0; }
  .foot { display: flex; justify-content: flex-end; font-weight: 700; font-size: 18px; color: rgba(255,255,255,.55); letter-spacing: .06em; }

  .badge { width: var(--s); height: var(--s); border-radius: 50%; flex-shrink: 0; display: grid; place-items: center;
    background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--c1) 80%, #fff), var(--c1) 55%, color-mix(in srgb, var(--c1) 70%, #000));
    border: calc(var(--s) * .055) solid var(--c2);
    box-shadow: 0 0 0 calc(var(--s) * .03) rgba(255,255,255,.18), 0 calc(var(--s) * .12) calc(var(--s) * .3) -.1em rgba(0,0,0,.7); }
  .badge span { font-weight: 900; font-style: italic; font-size: calc(var(--s) * .3); letter-spacing: .02em; }
  .badge--fighter { border-width: calc(var(--s) * .04); }
  .crest { width: var(--s); height: var(--s); flex-shrink: 0; display: grid; place-items: center; position: relative; }
  .crest::before { content: ""; position: absolute; inset: -12%; border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,.22), rgba(255,255,255,.06) 55%, transparent 70%); }
  .crest--disc::before { inset: 2%; background: radial-gradient(circle, #fff 60%, rgba(255,255,255,.85) 70%, transparent 72%); }
  .crest--disc img { left: 13%; top: 13%; width: 74%; height: 74%; }
  .crest img { position: absolute; left: 4%; top: 4%; width: 92%; height: 92%; object-fit: contain;
    filter: drop-shadow(0 calc(var(--s) * .05) calc(var(--s) * .08) rgba(0,0,0,.55)); }
  .badge--fighter span { font-size: calc(var(--s) * .36); }

  /* матч: эмблемы + VS */
  .duel { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: calc(var(--c) * .22); width: 100%; }
  .duel-side { display: flex; flex-direction: column; align-items: center; gap: calc(var(--c) * .1); min-width: 0; }
  .duel-side b { font-weight: 800; font-size: calc(var(--c) * .15 + 10px); text-align: center; line-height: 1.15; }
  .duel-mid { display: flex; flex-direction: column; align-items: center; gap: 6px; }
  .duel-vs { font-weight: 900; font-style: italic; font-size: calc(var(--c) * .55); line-height: 1; padding: 0 .08em;
    background: linear-gradient(180deg, #9ff59c, #5ED65C 45%, #2BB9C4); -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 0 16px rgba(94,214,92,.7)); }
  .duel-time { font-weight: 800; font-size: calc(var(--c) * .14 + 10px); padding: .2em .8em; border-radius: 10px; background: rgba(6,18,40,.7); border: 1px solid rgba(43,185,196,.5); }
  .duel-score { font-weight: 900; font-style: italic; font-size: calc(var(--c) * .6); line-height: 1; text-shadow: 0 6px 40px rgba(30,136,255,.6); white-space: nowrap; }
  .duels { width: 100%; display: flex; flex-direction: column; justify-content: center; gap: 8px; margin-top: -10px; }
  .duel-wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .duel-day { font-weight: 700; font-size: 20px; color: rgba(255,255,255,.6); }
  .m-pill { font-weight: 800; font-size: 22px; letter-spacing: .05em; text-transform: uppercase; color: #061228; margin-bottom: 26px;
    padding: .3em 1.1em; border-radius: 999px; background: linear-gradient(90deg, #5ED65C, #2BB9C4); box-shadow: 0 8px 22px -6px rgba(94,214,92,.8); }
  .cv--duel { left: 0; right: 0; padding: 0 215px; }
  .m-slide .cv.cv--duel { left: 600px; right: 0; top: 30px; transform: none; padding: 0 20px; }
  .m-slide .cv.cv--duel .duel { --c: 150px !important; }

  /* бои */
  .bouts { width: 100%; display: flex; flex-direction: column; justify-content: center; gap: 14px; }
  .bout { position: relative; height: var(--h); display: flex; flex-direction: column; align-items: center; justify-content: center;
    margin: 0 -48px; padding: 0 60px;
    background: linear-gradient(90deg, rgba(30,136,255,0) 0%, rgba(20,70,150,.55) 18%, #1d6fd6 50%, rgba(20,70,150,.55) 82%, rgba(30,136,255,0) 100%); }
  .bout::before, .bout::after { content: ""; position: absolute; left: 6%; right: 6%; height: 2px;
    background: linear-gradient(90deg, transparent, #2BB9C4 30%, #5ED65C 50%, #2BB9C4 70%, transparent); opacity: .7; }
  .bout::before { top: 0; } .bout::after { bottom: 0; }
  .bout--main { background: linear-gradient(90deg, rgba(30,136,255,0) 0%, rgba(20,80,170,.65) 16%, #2386f0 50%, rgba(20,80,170,.65) 84%, rgba(30,136,255,0) 100%); }
  .bout-pill { position: absolute; top: 0; left: 50%; transform: translate(-50%, -50%); white-space: nowrap;
    font-weight: 800; font-size: calc(var(--h) * .14 + 6px); letter-spacing: .06em; text-transform: uppercase; color: #061228;
    padding: .28em 1.1em; border-radius: 999px; background: linear-gradient(90deg, #5ED65C, #2BB9C4);
    box-shadow: 0 0 0 3px #061228, 0 8px 22px -6px rgba(94,214,92,.8); }
  .bout-row { width: 100%; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: calc(var(--h) * .16);
    margin-top: calc(var(--h) * .1); }
  .bout-n { font-weight: 900; font-style: italic; text-transform: uppercase; letter-spacing: -.01em; line-height: 1;
    font-size: calc(var(--h) * .4); white-space: nowrap; overflow: hidden; padding: .08em .22em;
    background: linear-gradient(180deg, #ffffff 30%, #cfe4ff 70%, #9cc8ff); -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 3px 0 rgba(6,18,40,.55)) drop-shadow(0 0 18px rgba(43,185,196,.45)); }
  .bout-n--a { text-align: right; }
  .bout-vs { font-weight: 900; font-style: italic; font-size: calc(var(--h) * .44); line-height: 1; padding: 0 .06em;
    background: linear-gradient(180deg, #9ff59c, #5ED65C 45%, #2BB9C4); -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 0 14px rgba(94,214,92,.7)); }
  .cv--fight { left: 0; right: 0; padding: 0; }
  /* текст в центральных ~780px: карточки показывают только середину картинки */
  .cv--fight .bout { width: 100%; margin: 0; padding: 0 215px; }
  .m-slide .cv.cv--fight { left: 560px; right: -30px; top: 30px; transform: none; padding: 0; }
  .m-slide .cv.cv--fight .bout { --h: 170px !important; padding: 0 40px; }

  .score { display: flex; align-items: center; gap: 46px; }
  .side { width: 330px; display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .side b { font-weight: 800; font-size: 32px; text-align: center; line-height: 1.15; }
  .num { font-weight: 900; font-style: italic; font-size: 128px; line-height: 1; letter-spacing: -.02em;
    text-shadow: 0 6px 40px rgba(30,136,255,.6); white-space: nowrap; }
  .num--vs { font-size: 96px; background: linear-gradient(90deg,#1E88FF,#5ED65C); -webkit-background-clip: text; color: transparent; text-shadow: none; }
  .note { margin-top: 26px; font-weight: 700; font-size: 26px; color: rgba(255,255,255,.8); }
  .more { margin-top: 26px; font-weight: 700; font-size: 22px; color: rgba(255,255,255,.75); }
  .more i { font-style: normal; margin: 0 14px; color: #2BB9C4; }

  .fx-title { font-weight: 900; font-style: italic; font-size: 40px; text-transform: uppercase; margin-bottom: 14px; align-self: center; }
  .fx-list { width: 900px; display: grid; grid-template-rows: repeat(var(--rows), var(--rh));
    background: rgba(6,18,40,.62); border: 1px solid rgba(43,185,196,.35); border-radius: 22px; padding: 10px 26px; }
  .fx-list--two { width: 100%; grid-auto-flow: column; grid-template-columns: 1fr 1fr; column-gap: 34px; }
  .fx { display: flex; align-items: center; gap: 14px; font-weight: 700; font-size: min(26px, calc(var(--rh) * .48)); min-height: 0; }
  .fx .badge, .fx .crest { --s: min(46px, calc(var(--rh) * .78)) !important; }
  .fx + .fx { border-top: 1px solid rgba(255,255,255,.08); }
  .fx-t { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .fx-t--h { text-align: right; }
  .fx-time { font-weight: 800; font-size: 1.05em; min-width: 88px; text-align: center; font-variant-numeric: tabular-nums; }
  .fx-time--score { font-weight: 900; padding: .15em .5em; border-radius: 10px; background: rgba(255,255,255,.1); }
  .fx--top { background: linear-gradient(90deg, transparent, rgba(30,136,255,.22), transparent); }
  .fx-day { display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; font-weight: 600; font-size: min(22px, calc(var(--rh) * .42)); color: rgba(255,255,255,.6); }
  .fx-list--two .fx { font-size: min(21px, calc(var(--rh) * .42)); gap: 10px; }
  .fx-list--two .fx .badge, .fx-list--two .fx .crest { --s: min(40px, calc(var(--rh) * .7)) !important; }

  .head { align-self: stretch; }
  .kicker { display: inline-block; font-weight: 800; font-size: 22px; color: #5ED65C; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 18px; }
  .head-t { font-weight: 900; font-size: 64px; line-height: 1.08; max-height: calc(64px * 1.08 * 4); overflow: hidden; }
  .head::after { content: ""; display: block; width: 90px; height: 6px; border-radius: 6px; margin-top: 26px; background: linear-gradient(90deg,#1E88FF,#5ED65C); }

  .cv { position: absolute; left: 0; right: 0; top: 70px; height: 300px; display: flex; align-items: center; justify-content: center; gap: 34px; }
  .cv .num { font-size: 120px; }
  .cv--col { flex-direction: column; gap: 22px; }
  .cv-league { font-weight: 900; font-style: italic; font-size: 64px; text-transform: uppercase; letter-spacing: .01em; text-shadow: 0 6px 30px rgba(0,0,0,.6); text-align: center; max-width: 900px; line-height: 1; }
  .cv-pairs { display: flex; gap: 34px; }
  .pair { display: flex; }
  .pair .badge + .badge { margin-left: -8px; }
  .pair { gap: 4px; }
  .pair .crest + .crest, .pair .badge + .crest, .pair .crest + .badge { margin-left: 0; }
  .cv-logo { height: 120px; }
  /* слайдер: картинка справа, слева место для заголовка */
  .m-slide .cv { left: 690px; right: 0; top: 0; height: 330px; transform: scale(.6); }
  </style></head><body>${mode === "cover"
    ? coverBody(p, s)
    : mode === "slide"
    ? `<div class="m-slide">${coverBody(p, s)}</div>`
    : `<div class="wrap">
        <div class="top"><img class="logo" src="${file("images/logo-365-sport-khabar.svg")}"><div class="pill">${esc(league)}</div></div>
        <div class="main">${posterBody(p, s)}</div>
        <div class="foot">sportkhabar.com</div>
      </div>`}
  <script>
   window.__ready = document.fonts.ready.then(() => {
    // плашка с датой: не шире 86% полосы
    document.querySelectorAll(".bout-pill").forEach(p => {
      let size = parseFloat(getComputedStyle(p).fontSize);
      const cs = getComputedStyle(p.parentElement);
      const room = p.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      while (p.offsetWidth > room * .9 && size > 12) { size -= 1; p.style.fontSize = size + "px"; }
    });
    // имена бойцов: уменьшаем, пока не влезут в свою половину
    document.querySelectorAll(".bout").forEach(b => {
      const ns = b.querySelectorAll(".fitw");
      let size = parseFloat(getComputedStyle(ns[0]).fontSize);
      const over = () => [...ns].some(n => n.scrollWidth > n.clientWidth + 1);
      while (over() && size > 18) { size -= 2; ns.forEach(n => n.style.fontSize = size + "px"); }
    });
    // длинный заголовок: уменьшаем, пока не влезет в 4 строки
    document.querySelectorAll(".fit").forEach(el => {
      let size = 64;
      while (el.scrollHeight > el.clientHeight + 2 && size > 34) { size -= 2; el.style.fontSize = size + "px"; el.style.maxHeight = (size * 1.08 * 4) + "px"; }
    });
   });
  </script></body></html>`;
}

/* ---------- Wikimedia Commons ---------- */
// photo: "File:Имя.jpg" — точный файл; photo: "Old Trafford" — поиск: берётся первый файл,
// в названии которого есть все слова запроса, со свободной лицензией и шириной от 1000 px
const strip = v => String(v || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const api = q => fetch("https://commons.wikimedia.org/w/api.php?format=json&" + q, { headers: { "User-Agent": UA } })
  .then(r => { if (!r.ok) throw new Error("Commons API " + r.status); return r.json(); });
const INFO = "prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1600";

function usable(page) {
  const info = page && page.imageinfo && page.imageinfo[0];
  if (!info || !/^image\/(jpeg|png|webp)$/.test(info.mime) || info.width < 1000) return null;
  const m = info.extmetadata || {};
  const lic = strip(m.LicenseShortName && m.LicenseShortName.value);
  if (!FREE.test(lic) || /\b(nc|nd)\b/i.test(lic)) return null;
  return { info, lic, author: strip(m.Artist && m.Artist.value) || "неизвестен" };
}

async function commons(query) {
  let pick;
  if (/^(File|Файл):/i.test(query)) {
    const name = "File:" + String(query).replace(/^(File|Файл):/i, "");
    const r = await api(INFO + "&action=query&titles=" + encodeURIComponent(name));
    pick = usable(Object.values(r.query.pages)[0]);
    if (!pick) throw new Error("файл не найден или лицензия/размер не подходят");
  } else {
    const words = String(query).toLowerCase().split(/\s+/).filter(w => w.length > 1);
    const r = await api(INFO + "&action=query&generator=search&gsrnamespace=6&gsrlimit=25&gsrsearch=" + encodeURIComponent(query));
    const pages = Object.values((r.query && r.query.pages) || {}).sort((a, b) => a.index - b.index);
    // подходящие файлы; горизонтальные (для широкой шапки) — в приоритете
    const ok = [];
    for (const pg of pages) {
      const t = pg.title.toLowerCase().replace(/[_-]/g, " ");
      if (!words.every(w => t.includes(w))) continue;
      const u = usable(pg);
      if (u) ok.push(u);
    }
    pick = ok.find(u => u.info.width >= u.info.height * 1.2) || ok[0];
    if (!pick) throw new Error("подходящее свободное фото не найдено");
  }
  const img = await fetch(pick.info.thumburl || pick.info.url, { headers: { "User-Agent": UA } });
  if (!img.ok) throw new Error("скачивание " + img.status);
  return {
    buf: Buffer.from(await img.arrayBuffer()),
    credit: { text: `Фото: ${pick.author.slice(0, 80)} / Wikimedia Commons, ${pick.lic}`, url: pick.info.descriptionurl }
  };
}

/* ---------- эмблемы из Википедии ---------- */
const teamsOf = s => s.type === "score" ? [s.home, s.away]
  : s.type === "fixtures" ? (s.days || []).flatMap(d => (d.matches || []).flatMap(m => [m[0], m[1]])) : [];

async function crests(POSTS) {
  fs.mkdirSync(CRESTS, { recursive: true });
  const need = new Map();
  for (const p of POSTS) if (p && p.poster && isCover(p.image)) for (const n of teamsOf(p.poster)) {
    const t = team(n); if (t.wiki && !hasCrest(n)) need.set(t.wiki, t);
  }
  let got = 0;
  for (const t of need.values()) {
    const miss = path.join(CRESTS, slug(t) + ".none");
    if (fs.existsSync(miss) && Date.now() - fs.statSync(miss).mtimeMs < 3 * 864e5) continue; // не нашли недавно — ждём 3 дня
    try {
      const url = "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages" +
        "&piprop=thumbnail&pithumbsize=360&pilicense=any&titles=" + encodeURIComponent(t.wiki);
      const r = await fetch(url, { headers: { "User-Agent": UA } }).then(x => x.json());
      const pg = Object.values((r.query && r.query.pages) || {})[0];
      const src = pg && pg.thumbnail && pg.thumbnail.source;
      if (!src) throw new Error("нет картинки в статье");
      const img = await fetch(src, { headers: { "User-Agent": UA } });
      if (!img.ok) throw new Error("скачивание " + img.status);
      fs.writeFileSync(crestFile(t), Buffer.from(await img.arrayBuffer()));
      got++;
    } catch (e) { fs.writeFileSync(miss, String(e.message)); console.log(`  ! эмблема ${t.wiki}: ${e.message}`); }
  }
  return got;
}

/* ---------- главное ---------- */
async function run(POSTS) {
  let puppeteer;
  try { puppeteer = require("puppeteer-core"); }
  catch { console.log("Картинки: puppeteer-core не установлен — шаг пропущен"); return null; }
  const exe = process.env.CHROME_PATH || ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find(f => fs.existsSync(f));
  if (!exe) { console.log("Картинки: Chrome не найден — шаг пропущен"); return null; }

  fs.mkdirSync(OUT, { recursive: true });
  const newCrests = await crests(POSTS).catch(e => (console.log("  ! эмблемы: " + e.message), 0));
  const browser = await puppeteer.launch({ executablePath: exe, args: ["--no-sandbox", "--allow-file-access-from-files"] });
  const tab = await browser.newPage();
  await tab.setViewport({ width: W, height: H });

  const keep = new Set();
  const media = {};
  const shot = async (p, s, mode) => {
    const name = `${p.id}-${mode}-${hash({ s, c: p.category, t: s.type === "headline" ? p.title : "", e: teamsOf(s).map(hasCrest) })}.jpg`;
    keep.add(name);
    const out = path.join(OUT, name);
    if (!fs.existsSync(out)) {
      // через файл, чтобы Chrome подгрузил локальные шрифты, логотип и фон
      fs.writeFileSync(TMP, page(p, s, mode));
      await tab.goto("file://" + TMP, { waitUntil: "load" });
      await tab.evaluate(() => window.__ready || document.fonts.ready); // шрифты загружены, тексты подогнаны
      await tab.screenshot({ path: out, type: "jpeg", quality: 86 });
      made++;
    }
    return "images/auto/" + name;
  };
  let made = 0, photos = 0;
  const seen = new Set();

  for (const p of POSTS) {
    if (!p || !p.id || seen.has(p.id)) continue;
    seen.add(p.id);
    if (!isCover(p.image)) continue; // своё фото владельца — ничего не генерируем
    const m = {};
    const s = p.poster || { type: "headline" };
    try {
      {
        if (p.photo) {
          const key = `${p.id}-photo-${hash(p.photo)}`;
          const out = path.join(OUT, key + ".jpg"), meta = path.join(OUT, key + ".json");
          keep.add(key + ".jpg"); keep.add(key + ".json");
          try {
            if (!fs.existsSync(out) || !fs.existsSync(meta)) {
              const r = await commons(p.photo);
              fs.writeFileSync(out, r.buf); fs.writeFileSync(meta, JSON.stringify(r.credit));
              photos++;
            }
            m.image = "images/auto/" + key + ".jpg";
            m.credit = JSON.parse(fs.readFileSync(meta, "utf8"));
          } catch (e) { console.log(`  ! фото ${p.id}: ${e.message} — будет постер`); }
        }
        if (!m.image) {
          m.image = await shot(p, s, "cover");
          m.slide = await shot(p, s, "slide"); // слайдер и шапка статьи: рисунок справа
        }
      }
      if (s.type !== "headline") {
        const poster = await shot(p, s, "poster");
        if (!p.figure) m.figure = poster;
        m.og = poster;
      } else if (!m.credit) {
        m.og = await shot(p, s, "poster");
      }
    } catch (e) { console.log(`  ! ${p.id}: ${e.message}`); }
    if (Object.keys(m).length) media[p.id] = m;
  }
  await browser.close();

  // убираем старые файлы, которые больше не нужны
  for (const f of fs.readdirSync(OUT)) if (!keep.has(f) && f !== "crests") fs.rmSync(path.join(OUT, f), { force: true });

  fs.writeFileSync(path.join(ROOT, "data", "media.js"),
    "/* Создаётся автоматически (tools/media.js) — не править вручную */\nwindow.MEDIA = " + JSON.stringify(media) + ";\n" +
    "(window.POSTS || []).forEach(function (p) { var m = window.MEDIA[p.id]; if (!m) return;\n" +
    "  if (m.image) p.image = m.image; if (m.slide) p.slide = m.slide; if (m.figure) p.figure = m.figure; if (m.credit) p.credit = m.credit; });\n");
  console.log(`Картинки: новых эмблем ${newCrests}, новых постеров ${made}, фото с Commons ${photos}, всего постов с картинками ${Object.keys(media).length}`);
  return media;
}

module.exports = { run, page };
