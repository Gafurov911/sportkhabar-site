/* ===== Страница статьи: news/<id>.html (или article.html?id=...) ===== */
(function () {
  const { $, $$, ICONS: I, esc, CATS } = ST;
  const POSTS = window.POSTS || [];
  const id = document.body.dataset.id || new URLSearchParams(location.search).get("id");
  const idx = POSTS.findIndex(p => p.id === id);
  const root = $("#article");

  if (idx === -1) {
    document.title = "Материал не найден — 365 Sport Khabar";
    root.innerHTML = `<section class="container not-found"><h1>404</h1><h2>Материал не найден</h2><p style="color:var(--muted);margin:14px 0 26px">Возможно, ссылка устарела. Загляните в свежую ленту.</p><a class="btn btn--red" href="index.html">На главную</a></section>`;
    ST.setActiveNav("all");
    return;
  }

  const p = POSTS[idx];
  const prev = POSTS[(idx - 1 + POSTS.length) % POSTS.length];
  const next = POSTS[(idx + 1) % POSTS.length];
  const related = POSTS.filter(x => x.id !== p.id && x.category === p.category).slice(0, 4);
  const upcoming = (ST.events || []).slice(0, 5);
  const initials = p.author.split(" ").map(w => w[0]).join("").slice(0, 2);

  document.title = p.title + " — 365 Sport Khabar";
  const md = $('meta[name="description"]'); if (md) md.content = p.lead;

  const titleWords = esc(p.title).split(" ").map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");

  const body = p.body.map(par => {
    if (par.startsWith("## ")) return `<h2 class="reveal">${esc(par.slice(3))}</h2>`;
    if (par.startsWith("> ")) return `<div class="callout reveal reveal--scale"><small>Главное</small>${esc(par.slice(2))}</div>`;
    return `<p class="reveal">${esc(par)}</p>`;
  }).join("");

  root.innerHTML = `
    <section class="a-hero">
      ${ST.isPhoto(p)
        ? `<div class="a-hero__img a-hero__img--photo" id="heroImg"><img class="ph-bg" src="${esc(p.image)}" alt="" aria-hidden="true"><img class="ph-fg" src="${esc(p.image)}" alt="${esc(p.title)}"></div>`
        : `<div class="a-hero__img" id="heroImg"><picture>${p.slide ? `<source media="(min-width: 761px)" srcset="${esc(p.slide)}">` : ""}<img src="${p.image}" alt=""></picture></div>`}
      <div class="container a-hero__in">
        <div class="crumbs"><a href="index.html">Главная</a>›<a href="index.html#${p.category}">${CATS[p.category].label}</a>›<span>${p.type === "article" ? "Статья" : "Новость"}</span></div>
        <div style="display:flex;gap:8px;margin-bottom:16px">${ST.tagHtml(p.category)}${p.video ? `<span class="tag tag--ghost">${I.playSolid} Видео</span>` : ""}</div>
        <h1 class="a-title">${titleWords}</h1>
        <div class="a-meta">
          <span class="a-author"><span class="avatar">${initials}</span>${esc(p.author)}</span>
          <span>${I.clock} ${ST.formatDate(p.date, true)}</span>
          <span>${I.book} ${ST.readTime(p)} мин чтения</span>
        </div>
      </div>
    </section>

    <div class="container a-layout">
      <aside class="a-side">
        <button class="icon-btn like" id="likeBtn" aria-label="Нравится">${I.heart}</button>
        <button class="icon-btn" id="saveBtn" aria-label="Сохранить">${I.bookmark}</button>
        <div class="share-wrap" id="shareWrap">
          <button class="icon-btn" id="shareBtn" aria-label="Поделиться">${I.share}</button>
          <div class="share-pop">
            <button data-share="copy">Копировать ссылку</button>
            <button data-share="tg">Telegram</button>
            <button data-share="wa">WhatsApp</button>
          </div>
        </div>
        <hr>
        <div class="fs-ctrl" style="flex-direction:column"><button id="fsUp" aria-label="Крупнее">A+</button><button id="fsDown" aria-label="Мельче">A−</button></div>
      </aside>

      <article>
        <p class="a-lead reveal">${esc(p.lead)}</p>
        ${p.figure ? `<figure class="a-figure reveal"><img src="${esc(p.figure)}" alt="${esc(p.title)}" loading="lazy"></figure>` : ""}
        ${p.credit ? `<p class="a-credit"><a href="${esc(p.credit.url)}" target="_blank" rel="noopener">${esc(p.credit.text)}</a></p>` : ""}
        <div class="a-body" id="aBody">${body}</div>
        <div class="a-tags">${(p.tags || []).map(t => `<button class="chip" data-search="${esc(t)}">#${esc(t)}</button>`).join("")}</div>
        <nav class="pn">
          <a href="${ST.postUrl(prev)}"><img src="${prev.image}" alt=""><small>← Предыдущий</small><b>${esc(prev.title)}</b></a>
          <a href="${ST.postUrl(next)}"><img src="${next.image}" alt=""><small>Следующий →</small><b>${esc(next.title)}</b></a>
        </nav>
      </article>

      <aside class="a-aside">
        <div class="panel">
          <div class="panel__title">Читайте также</div>
          ${related.map(r => `<a class="mini" href="${ST.postUrl(r)}"><img src="${r.image}" alt="" loading="lazy"><span><span class="mini__t">${esc(r.title)}</span><span class="mini__m" style="display:block">${ST.timeAgo(r.date)}</span></span></a>`).join("")}
        </div>
        ${upcoming.length ? `<div class="panel">
          <div class="panel__title">Ближайшие события</div>
          <ul class="events">${upcoming.map(e => `<li><span class="events__ico events__ico--${e.category}">${{ football: "FB", mma: "MMA", boxing: "BOX" }[e.category] || "FB"}</span><span><span class="events__t">${esc(e.title)}</span><br><span class="events__l">${esc(e.league)} · ${ST.eventWhen(e)}</span></span></li>`).join("")}</ul>
        </div>` : ""}
      </aside>
    </div>

    <section class="section container">
      <div class="section__head"><h2 class="section__title">Ещё по теме</h2><a class="btn btn--ghost" href="index.html#${p.category}">Все материалы ${I.right}</a></div>
      <div class="grid" id="relGrid"></div>
    </section>`;

  // похожие карточки внизу (до 3 шт.)
  const more = POSTS.filter(x => x.id !== p.id).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 3);
  $("#relGrid").innerHTML = more.map((r, i) => `
    <a class="card card--${r.category} reveal" style="--d:${i * 0.08}s" href="${ST.postUrl(r)}">
      <div class="card__media"><img src="${r.image}" alt="" loading="lazy"></div>
      <div class="card__top">${ST.tagHtml(r.category)}${r.video ? `<span class="card__play">${I.playSolid}</span>` : ""}</div>
      <div class="card__body"><h3 class="card__title">${esc(r.title)}</h3><div class="card__meta"><span>${ST.timeAgo(r.date)}</span><span>${I.book} ${ST.readTime(r)} мин</span></div></div>
      <span class="card__bar"></span>
    </a>`).join("");

  ST.setActiveNav(p.category);
  ST.reveal(document); ST.tilt(document);

  /* ---------- индикатор чтения + параллакс обложки ---------- */
  const bar = $("#readProgress"), hero = $("#heroImg"), art = $("article", root);
  function onScroll() {
    const r = art.getBoundingClientRect();
    const total = r.height - innerHeight * 0.6;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / (total || 1)))})`;
    if (scrollY < 900) hero.style.transform = `translateY(${scrollY * 0.35}px)`;
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- лайк / сохранение (запоминаются в браузере) ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch (e) { return []; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const likeBtn = $("#likeBtn"), saveBtn = $("#saveBtn");
  function paint() {
    const liked = store.get("st_likes").includes(p.id);
    likeBtn.classList.toggle("is-liked", liked);
    const saved = store.get("st_saved").includes(p.id);
    saveBtn.style.color = saved ? "var(--gold)" : "";
    saveBtn.querySelector("svg").style.fill = saved ? "currentColor" : "none";
  }
  function toggle(key, msgOn, msgOff) {
    const list = store.get(key), i = list.indexOf(p.id);
    if (i > -1) list.splice(i, 1); else list.push(p.id);
    store.set(key, list); paint();
    ST.toast(i > -1 ? msgOff : msgOn);
  }
  likeBtn.addEventListener("click", () => toggle("st_likes", "Спасибо за оценку!", "Оценка снята"));
  saveBtn.addEventListener("click", () => toggle("st_saved", "Материал сохранён", "Удалено из сохранённых"));
  paint();

  /* ---------- поделиться ---------- */
  const wrap = $("#shareWrap");
  $("#shareBtn").addEventListener("click", e => { e.stopPropagation(); wrap.classList.toggle("is-open"); });
  document.addEventListener("click", e => { if (!wrap.contains(e.target)) wrap.classList.remove("is-open"); });
  wrap.addEventListener("click", e => {
    const b = e.target.closest("[data-share]"); if (!b) return;
    const url = location.href, text = encodeURIComponent(p.title);
    if (b.dataset.share === "copy") {
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => ST.toast("Ссылка скопирована"), () => ST.toast("Скопируйте ссылку из адресной строки"));
    } else {
      const link = b.dataset.share === "tg" ? `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${text}` : `https://wa.me/?text=${text}%20${encodeURIComponent(url)}`;
      window.open(link, "_blank", "noopener");
    }
    wrap.classList.remove("is-open");
  });

  /* ---------- размер шрифта ---------- */
  const aBody = $("#aBody");
  let fs = 18;
  try { fs = +localStorage.getItem("st_fs") || (innerWidth < 760 ? 16.5 : 18); } catch (e) {}
  const setFs = v => { fs = Math.min(24, Math.max(14, v)); aBody.style.setProperty("--fs", fs + "px"); try { localStorage.setItem("st_fs", fs); } catch (e) {} };
  setFs(fs);
  $("#fsUp").addEventListener("click", () => setFs(fs + 1));
  $("#fsDown").addEventListener("click", () => setFs(fs - 1));
})();
