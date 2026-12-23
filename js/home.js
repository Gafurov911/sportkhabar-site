/* ===== Главная: слайдер, лента блоков, фильтры, виджеты =====
   Все блоки строятся из data/posts.js — HTML руками править не нужно. */
(function () {
  const { $, $$, ICONS: I, esc, CATS } = ST;
  const ALL = window.POSTS || [];
  // Архив: помеченные archived и всё, что старше 7 дней
  const ARCHIVE_DAYS = 7;
  const isArchived = p => p.archived || Date.now() - ST.parseDate(p.date).getTime() > ARCHIVE_DAYS * 864e5;
  const POSTS = ALL.filter(p => !isArchived(p));
  const ARCH = ALL.filter(isArchived);
  const PAGE_SIZE = 9;
  const SLIDE_TIME = 7000;

  const FILTERS = [
    { key: "all", label: "Все", test: () => true },
    { key: "football", label: "Футбол", test: p => p.category === "football" },
    { key: "mma", label: "ММА", test: p => p.category === "mma" },
    { key: "news", label: "Новости", test: p => p.type === "news" },
    { key: "articles", label: "Статьи", test: p => p.type === "article" },
    { key: "video", label: "Видео", test: p => p.video },
    { key: "archive", label: "Архив", test: () => true, source: () => ARCH }
  ];

  /* ---------- HERO-слайдер ---------- */
  let heroPosts = POSTS.filter(p => p.hero);
  if (!heroPosts.length) heroPosts = POSTS.slice(0, 3);
  const box = $("#heroBox");
  let cur = 0, timer = null;

  function renderHero() {
    if (!heroPosts.length) { $("#hero").remove(); return; }
    box.style.setProperty("--slide-time", SLIDE_TIME + "ms");
    box.innerHTML = `
      ${heroPosts.map((p, i) => `
        <article class="slide${i === 0 ? " is-active" : ""}" aria-hidden="${i !== 0}">
          ${ST.isPhoto(p)
            ? `<div class="slide__img slide__img--photo"><img class="ph-bg" src="${p.image}" alt="" aria-hidden="true" ${i ? 'loading="lazy"' : ""}><img class="ph-fg" src="${p.image}" alt="" ${i ? 'loading="lazy"' : ""}></div>`
            : `<div class="slide__img${p.slide ? " slide__img--auto" : ""}"><picture>${p.slide ? `<source media="(min-width: 761px)" srcset="${p.slide}">` : ""}<img src="${p.image}" alt="" ${i ? 'loading="lazy"' : ""}></picture></div>`}
          <div class="slide__content">
            <div class="slide__meta">${ST.tagHtml(p.category)}<span>${ST.timeAgo(p.date)}</span><span>${I.clock} ${ST.readTime(p)} мин</span></div>
            <h2 class="slide__title"><a href="${ST.postUrl(p)}">${esc(p.title)}</a></h2>
            <p class="slide__lead">${esc(p.lead)}</p>
            <div class="slide__cta"><a class="btn btn--red" href="${ST.postUrl(p)}">Читать ${I.right}</a>${p.video ? `<a class="btn btn--ghost" href="${ST.postUrl(p)}">${I.play} Смотреть</a>` : ""}</div>
          </div>
        </article>`).join("")}
      <div class="hero__stripes" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="hero__arrows"><button data-dir="-1" aria-label="Назад">${I.left}</button><button data-dir="1" aria-label="Вперёд">${I.right}</button></div>
      <div class="hero__counter"><b data-cur>01</b> / ${String(heroPosts.length).padStart(2, "0")}</div>
      <div class="hero__thumbs">${heroPosts.map((p, i) => `<button class="thumb${i === 0 ? " is-active" : ""}" data-go="${i}"><img src="${p.image}" alt=""><span>${esc(p.title)}</span><i class="thumb__bar"></i></button>`).join("")}</div>
      <div class="hero__dots">${heroPosts.map((p, i) => `<button class="${i === 0 ? "is-active" : ""}" data-go="${i}" aria-label="Слайд ${i + 1}"></button>`).join("")}</div>`;

    box.addEventListener("click", e => {
      const g = e.target.closest("[data-go]"); if (g) go(+g.dataset.go);
      const d = e.target.closest("[data-dir]"); if (d) go(cur + +d.dataset.dir);
    });
    box.addEventListener("mouseenter", () => { box.classList.add("is-paused"); stop(); });
    box.addEventListener("mouseleave", () => { box.classList.remove("is-paused"); go(cur); });

    // свайп на телефоне
    let sx = null;
    box.addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
    box.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
    fitTitles();
    addEventListener("resize", fitTitles);
    document.fonts && document.fonts.ready.then(fitTitles);
    go(0);
  }

  // Длинный заголовок автоматически уменьшается, чтобы влезть в 3 строки,
  // а плашка с категорией и временем всегда остаётся на своём месте.
  function fitTitles() {
    $$(".slide__title", box).forEach(t => {
      t.style.fontSize = "";
      let size = parseFloat(getComputedStyle(t).fontSize);
      while (size > 18) {
        t.style.fontSize = size + "px";
        // 24px — полоска под заголовком (::after)
        if (Math.round((t.scrollHeight - 24) / (size * 1.05)) <= 3) break;
        size -= 2;
      }
    });
  }

  function stop() { clearTimeout(timer); }
  function go(i) {
    const n = heroPosts.length;
    cur = (i + n) % n;
    $$(".slide", box).forEach((s, k) => { s.classList.toggle("is-active", k === cur); s.setAttribute("aria-hidden", k !== cur); });
    $$("[data-go]", box).forEach(b => {
      const on = +b.dataset.go === cur;
      b.classList.remove("is-active");
      if (on) { void b.offsetWidth; b.classList.add("is-active"); }
    });
    $("[data-cur]", box).textContent = String(cur + 1).padStart(2, "0");
    // перезапуск анимации полос
    $$(".hero__stripes i", box).forEach(s => { s.style.animation = "none"; void s.offsetWidth; s.style.animation = ""; });
    stop();
    if (!box.classList.contains("is-paused")) timer = setTimeout(() => go(cur + 1), SLIDE_TIME);
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : go(cur)));

  /* ---------- лента блоков ---------- */
  const grid = $("#grid"), filtersEl = $("#filters"), countEl = $("#feedCount"), moreWrap = $("#gridMore");
  let active = "all", shown = PAGE_SIZE;

  function card(p, i, isWide) {
    const wide = isWide ? " card--wide" : "";
    return `
      <a class="card card--${p.category}${wide} reveal" style="--d:${(i % 3) * 0.08}s" href="${ST.postUrl(p)}">
        <div class="card__media"><img src="${p.image}" alt="" loading="lazy"></div>
        <div class="card__top">${ST.tagHtml(p.category)}${p.video ? `<span class="card__play" aria-label="Видео">${I.playSolid}</span>` : ""}</div>
        <div class="card__body">
          <h3 class="card__title">${esc(p.title)}</h3>
          ${wide ? `<p class="card__lead">${esc(p.lead)}</p>` : ""}
          <div class="card__meta"><span>${ST.timeAgo(p.date)}</span><span>${I.book} ${ST.readTime(p)} мин</span></div>
        </div>
        <span class="card__bar"></span>
      </a>`;
  }

  function renderFilters() {
    filtersEl.innerHTML = FILTERS.map(f => `<button class="filter${f.key === active ? " is-active" : ""}" data-f="${f.key}">${f.label}</button>`).join("") + `<span class="filters__pill" id="pill"></span>`;
    filtersEl.addEventListener("click", e => {
      const b = e.target.closest("[data-f]"); if (!b) return;
      history.replaceState(null, "", "#" + b.dataset.f);
      setFilter(b.dataset.f, false);
    });
  }
  function movePill() {
    const a = $(".filter.is-active", filtersEl), pill = $("#pill");
    if (a && pill) { pill.style.left = a.offsetLeft + "px"; pill.style.width = a.offsetWidth + "px"; }
  }

  function renderGrid() {
    const f = FILTERS.find(x => x.key === active) || FILTERS[0];
    // в режиме «Все» посты из слайдера не дублируются в ленте
    let list = (f.source ? f.source() : POSTS).filter(f.test);
    if (active === "all") list = list.filter(p => !p.hero);
    if (active === "all" && list.length < 3) list = POSTS.slice();
    const page = list.slice(0, shown);
    // широкие блоки: из size:"wide" + автоматически добиваем ряды без «дыр»
    const wide = new Set(page.filter(p => p.size === "wide").map(p => p.id));
    for (const p of page) {
      if ((page.length + wide.size) % 3 === 0) break;
      wide.add(p.id);
    }
    grid.classList.remove("is-switching"); void grid.offsetWidth; grid.classList.add("is-switching");
    const emptyText = active === "archive" ? "Архив пока пуст. Сюда автоматически попадают новости старше 7 дней." : "В этом разделе пока нет материалов.";
    grid.innerHTML = page.length ? page.map((p, i) => card(p, i, wide.has(p.id))).join("") : `<div class="empty">${emptyText}</div>`;
    countEl.textContent = list.length + " " + ST.plural(list.length, "материал", "материала", "материалов");
    moreWrap.hidden = list.length <= shown;
    ST.reveal(grid); ST.tilt(grid);
  }

  function setFilter(key, scroll) {
    if (!FILTERS.some(f => f.key === key)) key = "all";
    active = key; shown = PAGE_SIZE;
    $$(".filter", filtersEl).forEach(b => b.classList.toggle("is-active", b.dataset.f === key));
    $("#feedTitle").textContent = key === "all" ? "Лента" : FILTERS.find(f => f.key === key).label;
    movePill(); renderGrid();
    ST.setActiveNav(key);
    if (scroll) $("#feed").scrollIntoView({ behavior: "smooth" });
  }

  $("#moreBtn").addEventListener("click", () => { shown += PAGE_SIZE; renderGrid(); });

  /* ---------- виджеты ---------- */
  // «Главное» — 5 самых свежих материалов.
  // «Ближайшие матчи» — футбол, «Октагон и ринг» — UFC, ММА и бокс (из data/events.js).
  function renderWidgets() {
    const top = POSTS.slice().sort((a, b) => ST.parseDate(b.date) - ST.parseDate(a.date)).slice(0, 5);
    $("#topList").innerHTML = top.map((p, i) => `<li><a href="${ST.postUrl(p)}"><span class="top-list__n">${i + 1}</span><span><span class="top-list__t">${esc(p.title)}</span><span class="top-list__m">${CATS[p.category].label} · ${ST.timeAgo(p.date)}</span></span></a></li>`).join("");

    const ev = ST.events || [];
    eventList("#events", ev.filter(e => e.category === "football").slice(0, 6), "Скоро добавим ближайшие матчи.");
    eventList("#fights", ev.filter(e => e.category !== "football").slice(0, 6), "Скоро добавим ближайшие бои.");
  }

  const EV_ICO = { football: "FB", mma: "MMA", boxing: "BOX" };
  function eventList(sel, list, emptyText) {
    const ul = $(sel);
    if (!ul) return;
    ul.innerHTML = list.length
      ? list.map((e, i) => `<li><span class="events__ico events__ico--${e.category}">${EV_ICO[e.category] || "FB"}</span><span><span class="events__t">${esc(e.title)}</span><br><span class="events__l">${esc(e.league)} · ${ST.eventWhen(e)}</span></span><span class="events__cd" data-i="${i}"></span></li>`).join("")
      : `<li><span class="events__l">${emptyText}</span></li>`;
    const cds = $$("[data-i]", ul);
    ST.onTick(now => cds.forEach(c => {
      const e = list[c.dataset.i], t = now.getTime();
      c.textContent = e.dateOnly ? "" : (t >= e.at ? "идёт" : ST.countdown(e.at, t));
    }));
  }

  /* ---------- старт ---------- */
  renderHero();
  renderFilters();
  renderWidgets();
  const initial = location.hash.slice(1) || "all";
  setFilter(initial, false);
  if (location.hash) setTimeout(() => $("#feed").scrollIntoView(), 50);
  addEventListener("hashchange", () => setFilter(location.hash.slice(1) || "all", true));
  addEventListener("resize", movePill);
  document.fonts && document.fonts.ready.then(movePill);
  ST.reveal(document);
})();
