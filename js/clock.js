/* ===== Часы: цифровые в шапке, аналоговые в поп-апе, мировое время, таймеры ===== */
(function () {
  const { $, $$, TZ } = ST;
  const listeners = [];
  ST.onTick = fn => { listeners.push(fn); fn(new Date()); };

  const CITIES = [
    { name: "Душанбе", tz: "Asia/Dushanbe" },
    { name: "Москва", tz: "Europe/Moscow" },
    { name: "Лондон", tz: "Europe/London" },
    { name: "Мадрид", tz: "Europe/Madrid" },
    { name: "Лас-Вегас", tz: "America/Los_Angeles" }
  ];

  function parts(date, tz) {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
    const o = {};
    f.formatToParts(date).forEach(p => (o[p.type] = p.value));
    return { h: o.hour, m: o.minute, s: o.second };
  }

  // засечки циферблата
  const ticks = $("#ticks");
  if (ticks) {
    let html = "";
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0;
      html += `<line x1="100" y1="${big ? 10 : 12}" x2="100" y2="${big ? 22 : 17}" stroke="${big ? "#fff" : "rgba(255,255,255,.3)"}" stroke-width="${big ? 3 : 1.5}" stroke-linecap="round" transform="rotate(${i * 6} 100 100)"/>`;
    }
    ticks.innerHTML = html;
  }

  const el = {
    h: $("[data-h]"), m: $("[data-m]"), s: $("[data-s]"), date: $("[data-date]"),
    big: $("[data-big]"), full: $("[data-full-date]"), world: $("#world"),
    hh: $(".hand--h"), hm: $(".hand--m"), hs: $(".hand--s")
  };
  let lastSec = null, secTurns = 0;

  function tick() {
    const now = new Date();
    const t = parts(now, TZ);
    if (el.h) {
      el.h.textContent = t.h; el.m.textContent = t.m;
      if (t.s !== lastSec) {
        el.s.textContent = ":" + t.s;
        el.s.classList.remove("tick"); void el.s.offsetWidth; el.s.classList.add("tick");
      }
      el.date.textContent = now.toLocaleDateString("ru-RU", { timeZone: TZ, weekday: "short", day: "numeric", month: "long" });
    }
    if (el.big) {
      el.big.textContent = `${t.h}:${t.m}:${t.s}`;
      el.full.textContent = now.toLocaleDateString("ru-RU", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" });
      const h = +t.h % 12, m = +t.m, s = +t.s;
      // секундная стрелка крутится без «отката» на 12
      if (lastSec !== null && s === 0 && lastSec === "59") secTurns++;
      el.hh.style.transform = `rotate(${h * 30 + m * 0.5}deg)`;
      el.hm.style.transform = `rotate(${m * 6 + s * 0.1}deg)`;
      el.hs.style.transform = `rotate(${secTurns * 360 + s * 6}deg)`;
      el.world.innerHTML = CITIES.map(c => {
        const p = parts(now, c.tz);
        return `<li><span>${c.name}</span><b>${p.h}:${p.m}</b></li>`;
      }).join("");
    }
    lastSec = t.s;
    listeners.forEach(fn => fn(now));
  }

  // ---- бегущая строка с таймерами до событий ----
  // Время в data/events.js — по Душанбе: "2026-12-05T23:00" или только дата "2026-12-13".
  // Прошедшие события скрываются сами (через 3 часа после начала).
  const start = Date.now();
  const parseAt = s => new Date(s.length > 10 ? s + ":00+05:00" : s + "T12:00:00+05:00").getTime();
  const events = (window.EVENTS || []).map(e => {
    if (e.at == null) return Object.assign({}, e, { at: start + (e.inHours || 0) * 3600e3 });
    return Object.assign({}, e, { dateOnly: e.at.length <= 10, at: parseAt(e.at) });
  }).filter(e => e.at + (e.dateOnly ? 86400e3 : 3 * 3600e3) > start)
    .sort((a, b) => a.at - b.at);
  ST.events = events;

  ST.eventWhen = function (e) {
    const d = new Date(e.at);
    const day = d.toLocaleDateString("ru-RU", { timeZone: TZ, weekday: "short", day: "numeric", month: "short" });
    return e.dateOnly ? day : day + ", " + d.toLocaleTimeString("ru-RU", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
  };
  ST.eventStatus = function (e, now) {
    if (e.dateOnly) return "";
    if (now >= e.at) return "идёт";
    return "через " + ST.countdown(e.at, now);
  };

  ST.countdown = function (at, now) {
    let d = Math.max(0, Math.floor((at - now) / 1000));
    const days = Math.floor(d / 86400); d %= 86400;
    const h = String(Math.floor(d / 3600)).padStart(2, "0");
    const m = String(Math.floor((d % 3600) / 60)).padStart(2, "0");
    const s = String(d % 60).padStart(2, "0");
    return (days ? days + "д " : "") + `${h}:${m}:${s}`;
  };

  const track = $("#ticker");
  if (track && events.length) {
    const list = events.slice(0, 14);
    const item = (e, i) => `<span class="ticker__item"><i class="dot dot--${e.category}"></i>${e.league} · <b>${e.title}</b> · ${ST.eventWhen(e)} <span class="cd" data-cd="${i}"></span></span>`;
    const one = list.map(item).join("");
    track.innerHTML = one + one; // дубль для бесшовной прокрутки
    track.style.animationDuration = Math.max(40, list.length * 9) + "s";
    const cds = $$("[data-cd]", track);
    ST.onTick(now => cds.forEach(c => (c.textContent = ST.eventStatus(list[c.dataset.cd], now.getTime()))));
  }

  // ---- открытие поп-апа ----
  const btn = $("#clockBtn"), pop = $("#clockPop");
  if (btn && pop) {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const open = !pop.classList.contains("is-open");
      pop.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", e => {
      if (!pop.contains(e.target)) { pop.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }

  tick();
  setInterval(tick, 1000);
})();
