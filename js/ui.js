/* ===== Интерфейс: меню, поиск, окна, уведомления, эффекты ===== */
(function () {
  const { $, $$, ICONS: I, esc } = ST;
  const POSTS = window.POSTS || [];

  /* ---------- прелоадер ---------- */
  const pre = $("#preloader");
  if (pre) window.addEventListener("load", () => setTimeout(() => { pre.classList.add("is-done"); setTimeout(() => pre.remove(), 800); }, 650));

  /* ---------- уведомления ---------- */
  ST.toast = function (text) {
    const box = $("#toasts");
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<span class="toast__i">${I.check}</span>${esc(text)}`;
    box.appendChild(t);
    setTimeout(() => { t.classList.add("is-out"); setTimeout(() => t.remove(), 400); }, 2800);
  };

  /* ---------- открытие/закрытие слоёв ---------- */
  const layers = [];
  const lockScroll = () => document.body.classList.toggle("no-scroll", layers.length > 0);

  function open(id) {
    closeDd();
    if (id !== "drawer") close("drawer");
    const el = document.getElementById(id);
    if (!el || el.classList.contains("is-open")) return;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    layers.push(id);
    if (id === "drawer") { $("#backdrop").classList.add("is-open"); $("#burger").classList.add("is-open"); $("#burger").setAttribute("aria-expanded", "true"); }
    if (id === "search") setTimeout(() => $("#searchInput").focus(), 120);
    if (id === "subscribe" || id === "login") setTimeout(() => { const i = $("input:not([hidden])", el); if (i) i.focus(); }, 200);
    lockScroll();
  }
  function close(id) {
    const el = document.getElementById(id);
    if (!el || !el.classList.contains("is-open")) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    layers.splice(layers.indexOf(id), 1);
    if (id === "drawer") { $("#backdrop").classList.remove("is-open"); $("#burger").classList.remove("is-open"); $("#burger").setAttribute("aria-expanded", "false"); }
    lockScroll();
  }
  ST.open = open; ST.close = close;

  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); open(o.dataset.open); return; }
    const c = e.target.closest("[data-close]");
    if (c) { close(c.dataset.close); return; }
    const s = e.target.closest("[data-search]");
    if (s) { e.preventDefault(); open("search"); runSearch(s.dataset.search); return; }
    const t = e.target.closest("[data-toast]");
    if (t) { e.preventDefault(); ST.toast(t.dataset.toast); }
  });
  $("#burger").addEventListener("click", () => ($("#drawer").classList.contains("is-open") ? close("drawer") : open("drawer")));
  $("#backdrop").addEventListener("click", () => close("drawer"));
  // ссылки в бургер-меню закрывают его
  $$("#drawer a[data-nav]").forEach(a => a.addEventListener("click", () => close("drawer")));

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (layers.length) close(layers[layers.length - 1]); closeDd(); }
    if ((e.key === "/" || (e.key === "k" && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open("search"); }
  });

  /* ---------- выпадающее меню «Турниры» ---------- */
  const dd = $("#tournamentsDd");
  function closeDd() { if (dd) { dd.classList.remove("is-open"); $("button", dd).setAttribute("aria-expanded", "false"); } }
  if (dd) {
    const b = $("button", dd);
    b.addEventListener("click", e => { e.stopPropagation(); const o = matchMedia("(hover:hover)").matches || !dd.classList.contains("is-open"); dd.classList.toggle("is-open", o); b.setAttribute("aria-expanded", o); });
    document.addEventListener("click", e => { if (!dd.contains(e.target)) closeDd(); });
    let tm;
    dd.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover)").matches) { clearTimeout(tm); dd.classList.add("is-open"); } });
    dd.addEventListener("mouseleave", () => { tm = setTimeout(closeDd, 220); });
  }

  /* ---------- активный пункт меню + «чернильная» полоска ---------- */
  const ink = $("#navInk");
  function moveInk(target) {
    if (!ink) return;
    if (!target || !target.offsetParent) { ink.style.opacity = 0; return; }
    ink.style.opacity = 1;
    ink.style.left = target.offsetLeft + 12 + "px";
    ink.style.width = target.offsetWidth - 24 + "px";
  }
  ST.setActiveNav = function (key) {
    $$("[data-nav]").forEach(a => a.classList.toggle("is-active", a.dataset.nav === key));
    moveInk($(`.nav [data-nav="${key}"]`));
    const m = $(`#mnav [data-nav="${key}"]`);
    if (m) m.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };
  $$(".nav .nav__link[data-nav]").forEach(a => {
    a.addEventListener("mouseenter", () => moveInk(a));
    a.addEventListener("mouseleave", () => moveInk($(".nav .nav__link.is-active")));
  });
  window.addEventListener("resize", () => moveInk($(".nav .nav__link.is-active")));
  document.fonts && document.fonts.ready.then(() => moveInk($(".nav .nav__link.is-active")));

  /* ---------- поиск ---------- */
  const input = $("#searchInput"), results = $("#searchResults");
  const norm = s => s.toLowerCase().replace(/ё/g, "е");
  function runSearch(q) {
    if (q !== undefined) input.value = q;
    const v = norm(input.value.trim());
    if (!v) {
      results.innerHTML = `<div class="search__empty">Популярное сейчас:</div>` + POSTS.slice(0, 4).map(row).join("");
      return;
    }
    const found = POSTS.filter(p => norm([p.title, p.lead, (p.tags || []).join(" "), ST.CATS[p.category].label].join(" ")).includes(v));
    results.innerHTML = found.length
      ? found.map(p => row(p, v)).join("")
      : `<div class="search__empty">Ничего не нашли по запросу «${esc(input.value)}». Попробуйте иначе.</div>`;
  }
  function row(p, v) {
    let t = esc(p.title);
    if (v) {
      const i = norm(p.title).indexOf(v);
      if (i > -1) t = esc(p.title.slice(0, i)) + "<mark>" + esc(p.title.slice(i, i + v.length)) + "</mark>" + esc(p.title.slice(i + v.length));
    }
    return `<a class="result" href="${ST.postUrl(p)}"><img src="${p.image}" alt="" loading="lazy"><div><div class="result__t">${t}</div><div class="result__m">${ST.tagHtml(p.category)}<span>${ST.timeAgo(p.date)}</span></div></div></a>`;
  }
  if (input) {
    input.addEventListener("input", () => runSearch());
    $$(".chip[data-q]").forEach(c => c.addEventListener("click", () => runSearch(c.dataset.q)));
    input.addEventListener("keydown", e => { if (e.key === "Enter") { const f = $(".result", results); if (f) location.href = f.href; } });
    runSearch();
  }

  /* ---------- формы ---------- */
  const seg = $("#loginSeg");
  if (seg) seg.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", seg).forEach(x => x.classList.toggle("is-active", x === b));
    const up = b.dataset.mode === "up";
    $$('[data-only="up"]').forEach(f => (f.hidden = !up));
    $("#loginSubmit").textContent = up ? "Создать аккаунт" : "Войти";
  });
  $$("form[data-form]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    const kind = f.dataset.form;
    close(kind);
    ST.toast(kind === "subscribe" ? "Готово! Вы подписаны на рассылку 365 Sport Radar" : "Добро пожаловать в 365 Sport Radar!");
    f.reset();
  }));

  /* ---------- шапка при прокрутке, кнопка «наверх» ---------- */
  const header = $("#header"), toTop = $("#toTop"), ring = $("#toTopRing");
  const C = 2 * Math.PI * 26;
  if (ring) { ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C; }
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("is-scrolled", y > 40);
    toTop.classList.toggle("is-visible", y > 600);
    if (ring) ring.style.strokeDashoffset = C - C * Math.min(1, y / (max || 1));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- появление при прокрутке ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" }) : null;
  ST.reveal = function (root) {
    $$(".reveal:not(.is-in)", root).forEach(el => (io ? io.observe(el) : el.classList.add("is-in")));
  };

  /* ---------- 3D-наклон карточек и блик за курсором ---------- */
  ST.tilt = function (root) {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    $$(".card", root).forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  };

  /* ---------- окно подписки само один раз ---------- */
  try {
    if (!localStorage.getItem("st_sub")) setTimeout(() => {
      if (!layers.length) { open("subscribe"); localStorage.setItem("st_sub", "1"); }
    }, 45000);
  } catch (e) {}
})();
