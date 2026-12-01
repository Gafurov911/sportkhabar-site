/* ===== Общие части страниц: шапка, меню, окна, подвал =====
   Шапка и подвал один раз описаны здесь и подставляются на каждую страницу. */
(function () {
  const { ICONS: I, esc } = ST;

  const NAV = [
    { key: "all", label: "Главная", icon: I.home },
    { key: "football", label: "Футбол", icon: I.ball },
    { key: "mma", label: "ММА", icon: I.glove },
    { key: "news", label: "Новости", icon: I.news },
    { key: "articles", label: "Статьи", icon: I.article },
    { key: "video", label: "Видео", icon: I.play },
    { key: "archive", label: "Архив", icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/></svg>' }
  ];

  const TOURNAMENTS = [
    { name: "Премьер-лига (АПЛ)", sub: "Англия", q: "АПЛ", cat: "football", ico: "PL" },
    { name: "Лига чемпионов", sub: "Европа", q: "Лига чемпионов", cat: "football", ico: "UCL" },
    { name: "Ла Лига", sub: "Испания", q: "Ла Лига", cat: "football", ico: "LL" },
    { name: "Высшая лига Таджикистана", sub: "Чемпионат страны", q: "Таджикистан", cat: "football", ico: "TJ" },
    { name: "UFC", sub: "Турниры и рейтинги", q: "UFC", cat: "mma", ico: "UFC" },
    { name: "ACA", sub: "Лига ACA", q: "ACA", cat: "mma", ico: "ACA" }
  ];

  const href = key => "index.html#" + key;

  const topbar = `
  <div class="topbar">
    <div class="container topbar__in">
      <span class="live-label"><i></i><span>Скоро</span></span>
      <div class="ticker" aria-label="Ближайшие события"><div class="ticker__track" id="ticker"></div></div>
      <button class="clock" id="clockBtn" aria-expanded="false" aria-controls="clockPop" title="Мировое время">
        <span class="clock__city">Душанбе</span>
        <span class="clock__time"><span data-h>00</span><span class="clock__colon">:</span><span data-m>00</span><span class="clock__sec" data-s>:00</span></span>
        <span class="clock__date" data-date></span>
      </button>
    </div>
  </div>`;

  const header = `
  <header class="header" id="header">
    <div class="container header__in">
      <a class="logo" href="index.html" aria-label="365 Sport Radar — на главную">
        <img class="logo__img" src="images/logo-365-sport-radar.png" alt="365 Sport Radar" width="1044" height="316">
      </a>
      <nav class="nav" id="nav" aria-label="Главное меню">
        ${NAV.map(n => `<a class="nav__link" data-nav="${n.key}" href="${href(n.key)}">${n.label}</a>`).join("")}
        <div class="dd" id="tournamentsDd">
          <button class="nav__link" aria-expanded="false" aria-haspopup="true">Турниры ${I.chevron}</button>
          <div class="mega" role="menu">
            <div class="mega__title">Турниры и лиги</div>
            ${TOURNAMENTS.map(t => `
              <button class="mega__item" role="menuitem" data-search="${esc(t.q)}">
                <span class="mega__ico mega__ico--${t.cat}">${t.ico}</span>
                <span><span class="mega__name">${t.name}</span><br><span class="mega__sub">${t.sub}</span></span>
              </button>`).join("")}
          </div>
        </div>
        <span class="nav__ink" id="navInk"></span>
      </nav>
      <div class="header__actions">
        <button class="icon-btn" data-open="search" aria-label="Поиск">${I.search}</button>
        <button class="icon-btn icon-btn--user" data-open="login" aria-label="Войти">${I.user}</button>
        <button class="btn btn--red header__login" data-open="subscribe">Подписаться</button>
        <button class="icon-btn burger" id="burger" aria-label="Меню" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
    <nav class="mnav" id="mnav" aria-label="Разделы">
      ${NAV.map(n => `<a data-nav="${n.key}" href="${href(n.key)}" class="${n.key === "all" ? "is-home" : ""}">${n.key === "all" ? I.home : n.icon + n.label}</a>`).join("")}
      <a href="#" data-open="search" data-tour>${I.cup}Турниры</a>
    </nav>
  </header>`;

  const clockPop = `
  <div class="clock-pop" id="clockPop" role="dialog" aria-label="Мировое время">
    <div class="analog">
      <svg viewBox="0 0 200 200">
        <defs><radialGradient id="cg" cx="50%" cy="40%"><stop offset="0" stop-color="#14305c"/><stop offset="1" stop-color="#071730"/></radialGradient></defs>
        <circle cx="100" cy="100" r="96" fill="url(#cg)" stroke="rgba(255,255,255,.12)" stroke-width="2"/>
        <g id="ticks"></g>
        <text x="100" y="64" text-anchor="middle" fill="#9fb2cf" font-size="11" font-family="Montserrat" font-weight="800" font-style="italic">365 RADAR</text>
        <line class="hand hand--h" x1="100" y1="108" x2="100" y2="56" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        <line class="hand hand--m" x1="100" y1="112" x2="100" y2="34" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <g class="hand hand--s"><line x1="100" y1="120" x2="100" y2="24" stroke="#3aa8ff" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="120" r="4" fill="#3aa8ff"/></g>
        <circle cx="100" cy="100" r="6" fill="#3aa8ff" stroke="#071730" stroke-width="2"/>
      </svg>
    </div>
    <div class="clock-pop__big" data-big>00:00:00</div>
    <div class="clock-pop__date" data-full-date></div>
    <ul class="world" id="world"></ul>
  </div>`;

  const drawer = `
  <div class="backdrop" id="backdrop"></div>
  <aside class="drawer" id="drawer" aria-label="Меню" aria-hidden="true">
    <div class="drawer__head">
      <a class="logo" href="index.html"><img class="logo__img" src="images/logo-365-sport-radar.png" alt="365 Sport Radar" width="1044" height="316"></a>
      <button class="icon-btn" data-close="drawer" aria-label="Закрыть">${I.close}</button>
    </div>
    <nav class="drawer__nav">
      ${NAV.map((n, i) => `<a style="--i:${i}" data-nav="${n.key}" href="${href(n.key)}"><span class="num">0${i + 1}</span>${n.label}</a>`).join("")}
      <button style="--i:7" data-open="search"><span class="num">08</span>Поиск</button>
      <button style="--i:8" data-open="login"><span class="num">09</span>Войти</button>
    </nav>
    <div class="drawer__foot">
      <button class="btn btn--red" data-open="subscribe">Подписаться на новости</button>
      <div class="socials">
        <a href="#" aria-label="Telegram">${I.tg}</a><a href="#" aria-label="Instagram">${I.ig}</a><a href="#" aria-label="YouTube">${I.yt}</a><a href="#" aria-label="TikTok">${I.tt}</a>
      </div>
    </div>
  </aside>`;

  const search = `
  <div class="search" id="search" role="dialog" aria-modal="true" aria-label="Поиск">
    <button class="icon-btn search__close" data-close="search" aria-label="Закрыть поиск">${I.close}</button>
    <div class="search__in">
      <div class="search__top">${I.search}<input class="search__input" id="searchInput" type="search" placeholder="Найти новость, клуб, бойца…" autocomplete="off"></div>
      <div class="search__hint">
        ${["UFC", "Лига чемпионов", "Таджикистан", "АПЛ", "Ла Лига", "Бокс"].map(q => `<button class="chip" data-q="${q}">${q}</button>`).join("")}
      </div>
      <div class="search__results" id="searchResults"></div>
    </div>
  </div>`;

  const modals = `
  <div class="modal" id="subscribe" role="dialog" aria-modal="true" aria-labelledby="subTitle">
    <div class="modal__bg" data-close="subscribe"></div>
    <div class="modal__box">
      <button class="icon-btn modal__close" data-close="subscribe" aria-label="Закрыть">${I.close}</button>
      <div class="modal__icon">${I.bell}</div>
      <h3 class="modal__title" id="subTitle">Будь первым<br>в игре</h3>
      <p class="modal__text">Главные новости футбола и ММА — одним письмом каждое утро.</p>
      <form class="form" data-form="subscribe">
        <div class="field"><input id="subEmail" type="email" placeholder=" " required><label for="subEmail">Ваш e-mail</label></div>
        <div class="form__row">
          <label class="check"><input type="checkbox" checked> Футбол</label>
          <label class="check"><input type="checkbox" checked> ММА</label>
        </div>
        <button class="btn btn--red" type="submit">Подписаться</button>
      </form>
    </div>
  </div>

  <div class="modal" id="login" role="dialog" aria-modal="true" aria-labelledby="loginTitle">
    <div class="modal__bg" data-close="login"></div>
    <div class="modal__box">
      <button class="icon-btn modal__close" data-close="login" aria-label="Закрыть">${I.close}</button>
      <h3 class="modal__title" id="loginTitle">Личный кабинет</h3>
      <p class="modal__text">Сохраняйте статьи и получайте уведомления о матчах.</p>
      <div class="seg" id="loginSeg"><button class="is-active" data-mode="in">Вход</button><button data-mode="up">Регистрация</button></div>
      <form class="form" data-form="login">
        <div class="field" data-only="up" hidden><input id="lgName" type="text" placeholder=" "><label for="lgName">Имя</label></div>
        <div class="field"><input id="lgEmail" type="email" placeholder=" " required><label for="lgEmail">E-mail</label></div>
        <div class="field"><input id="lgPass" type="password" placeholder=" " required minlength="4"><label for="lgPass">Пароль</label></div>
        <button class="btn btn--red" type="submit" id="loginSubmit">Войти</button>
      </form>
    </div>
  </div>`;

  const tabbar = `
  <nav class="tabbar" aria-label="Нижнее меню">
    <a data-nav="all" href="${href("all")}">${I.home}Главная</a>
    <a data-nav="football" href="${href("football")}">${I.ball}Футбол</a>
    <a data-nav="mma" href="${href("mma")}">${I.glove}ММА</a>
    <a data-nav="video" href="${href("video")}">${I.play}Видео</a>
    <button data-open="search">${I.search}Поиск</button>
  </nav>
  <button class="to-top" id="toTop" aria-label="Наверх">
    <svg class="ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" id="toTopRing"/></svg>${I.up}
  </button>
  <div class="toasts" id="toasts" aria-live="polite"></div>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer__in">
        <div>
          <a class="logo" href="index.html"><img class="logo__img" src="images/logo-365-sport-radar.png" alt="365 Sport Radar" width="1044" height="316"></a>
          <p class="footer__about">Спортивный портал Таджикистана: футбол, ММА, турниры и видео. Новости, которые двигаются так же быстро, как игра.</p>
          <div class="socials">
            <a href="#" aria-label="Telegram">${I.tg}</a><a href="#" aria-label="Instagram">${I.ig}</a><a href="#" aria-label="YouTube">${I.yt}</a><a href="#" aria-label="TikTok">${I.tt}</a>
          </div>
        </div>
        <div><h4>Разделы</h4><ul class="footer__links">${NAV.map(n => `<li><a href="${href(n.key)}">${n.label}</a></li>`).join("")}</ul></div>
        <div><h4>Турниры</h4><ul class="footer__links">${TOURNAMENTS.slice(0, 5).map(t => `<li><button data-search="${esc(t.q)}">${t.name}</button></li>`).join("")}</ul></div>
        <div><h4>Редакция</h4><ul class="footer__links">
          <li><button data-open="subscribe">Подписка на новости</button></li>
          <li><button data-open="login">Личный кабинет</button></li>
          <li><a href="mailto:info@sports.tj">info@sports.tj</a></li>
          <li><a href="#" data-toast="Раздел «Реклама» скоро откроется">Реклама на сайте</a></li>
        </ul></div>
      </div>
      <div class="footer__big">SPORT RADAR</div>
    </div>
    <div class="container footer__bottom">
      <span>© ${new Date().getFullYear()} 365 Sport Radar. Все права защищены.</span>
      <span>Сделано с ❤ в Душанбе</span>
    </div>
  </footer>`;

  const preloader = `<div class="preloader" id="preloader"><div class="radar"><i class="radar__sweep"></i><i class="radar__blip"></i><i class="radar__blip"></i></div><img class="preloader__img" src="images/logo-365-sport-radar.png" alt="365 Sport Radar"></div>`;

  const head = document.getElementById("site-header");
  const foot = document.getElementById("site-footer");
  let showPreloader = false;
  try { showPreloader = !sessionStorage.getItem("st_seen"); sessionStorage.setItem("st_seen", "1"); } catch (e) {}
  if (head) head.outerHTML = (showPreloader ? preloader : "") + topbar + header + clockPop + drawer + search + modals;
  if (foot) foot.outerHTML = footer + tabbar;

  ST.NAV = NAV;
})();
