/* ==========================================================================
   Сборка для поисковиков: node tools/build.js
   --------------------------------------------------------------------------
   Из data/*.js создаёт:
     images/auto/    — картинки к постам без своего фото (tools/media.js)
     news/<id>.html  — отдельная страница каждой статьи: текст, заголовок,
                       описание, Open Graph и разметка NewsArticle прямо в HTML
     sitemap.xml     — карта сайта для Google
     robots.txt      — ссылка на карту сайта
   Запускается автоматически при каждой публикации (GitHub Actions).
   Шаблон страницы — article.html, поэтому VERSION и стили всегда совпадают.
   ========================================================================== */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://sportkhabar.com";
const NAME = "365 Sport Khabar";
const LOGO = SITE + "/images/logo-365-sport-khabar.png";
const COVER = SITE + "/images/og-cover.png";

/* ---------- данные ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["posts", "news", "archive"]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data", f + ".js"), "utf8"), ctx, { filename: f + ".js" });
}
const POSTS = ctx.window.POSTS || [];

/* ---------- помощники ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const iso = d => d + (d.length === 16 ? ":00" : "") + "+05:00";
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);
const CATS = { football: "Футбол", mma: "ММА", boxing: "Бокс", other: "Другие виды" };
const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const human = d => { const [y, m, day] = d.slice(0, 10).split("-"); return `${+day} ${MONTHS[m - 1]} ${y}` + (d.length > 10 ? ", " + d.slice(11, 16) : ""); };
const url = p => `${SITE}/news/${p.id}.html`;
// соцсети не показывают SVG — для превью берём фирменную обложку, пока нет фото
const abs = f => SITE + "/" + f.replace(/^\//, "");
let MEDIA = {};
const shareImg = p => {
  const m = MEDIA[p.id] || {};
  if (m.og) return abs(m.og);
  return /\.(jpe?g|png|webp)$/i.test(p.image) ? abs(p.image) : COVER;
};

/* ---------- шаблон ---------- */
const tpl = fs.readFileSync(path.join(ROOT, "article.html"), "utf8");

function page(p) {
  const desc = clip(p.lead, 160);
  const ld = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: clip(p.title, 110),
    description: desc,
    datePublished: iso(p.date),
    dateModified: iso(p.date),
    articleSection: CATS[p.category],
    keywords: (p.tags || []).join(", "),
    inLanguage: "ru",
    image: [shareImg(p)],
    mainEntityOfPage: url(p),
    author: { "@type": "Organization", name: p.author || NAME, url: SITE + "/about.html" },
    publisher: { "@type": "Organization", name: NAME, logo: { "@type": "ImageObject", url: LOGO } }
  };
  const head = `
  <link rel="canonical" href="${url(p)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${NAME}">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url(p)}">
  <meta property="og:image" content="${shareImg(p)}">
  <meta property="article:published_time" content="${iso(p.date)}">
  <meta property="article:section" content="${CATS[p.category]}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;

  const body = p.body.map(par => {
    if (par.startsWith("## ")) return `<h2>${esc(par.slice(3))}</h2>`;
    if (par.startsWith("> ")) return `<div class="callout"><small>Главное</small>${esc(par.slice(2))}</div>`;
    return `<p>${esc(par)}</p>`;
  }).join("\n          ");

  // этот же текст js/article.js затем показывает в полном оформлении
  const main = `<main id="article">
    <article class="container" style="padding-top:40px;padding-bottom:40px;max-width:860px">
      <div class="crumbs"><a href="index.html">Главная</a>›<a href="index.html#${p.category}">${CATS[p.category]}</a></div>
      <h1 class="a-title">${esc(p.title)}</h1>
      <div class="a-meta"><span>${esc(p.author || NAME)}</span><time datetime="${iso(p.date)}">${human(p.date)}</time></div>
      <div style="margin-top:30px">
        <p class="a-lead">${esc(p.lead)}</p>${p.figure ? `
        <figure class="a-figure"><img src="${esc(p.figure)}" alt="${esc(p.title)}"></figure>` : ""}${p.credit ? `
        <p class="a-credit"><a href="${esc(p.credit.url)}" target="_blank" rel="noopener">${esc(p.credit.text)}</a></p>` : ""}
        <div class="a-body">
          ${body}
        </div>
      </div>
    </article>
  </main>`;

  let html = tpl
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="/">')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)} — ${NAME}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">${head}`)
    .replace('<meta name="robots" content="noindex, follow">\n', "")
    .replace('<body data-page="article">', `<body data-page="article" data-id="${esc(p.id)}">`)
    .replace(/<main id="article">[\s\S]*?<\/main>/, main)
    .replace(/\s*<!-- Содержимое статьи[^\n]*-->/, "")
    .replace(/\s*<!-- Старые ссылки[\s\S]*?<\/script>/, "");
  return html;
}

/* ---------- запись ---------- */
(async () => {
MEDIA = (await require("./media").run(POSTS)) || {};
for (const p of POSTS) {
  const m = MEDIA[p.id];
  if (!m) continue;
  if (m.image) p.image = m.image;
  if (m.figure) p.figure = m.figure;
  if (m.credit) p.credit = m.credit;
}
const out = path.join(ROOT, "news");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
const seen = new Set();
for (const p of POSTS) {
  if (!p || !p.id || seen.has(p.id)) continue;
  if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error("Недопустимый id: " + p.id + " (только латиница, цифры и дефис)");
  seen.add(p.id);
  fs.writeFileSync(path.join(out, p.id + ".html"), page(p));
}

const posts = POSTS.filter(p => seen.has(p.id));
const newest = posts.map(p => p.date).sort().pop() || new Date().toISOString().slice(0, 16);
const urls = [
  { loc: SITE + "/", lastmod: iso(newest), freq: "hourly", pri: "1.0" },
  ...posts.map(p => ({ loc: url(p), lastmod: iso(p.date), freq: p.archived ? "monthly" : "daily", pri: p.archived ? "0.5" : "0.8" })),
  ...["about", "contacts", "privacy"].map(f => ({ loc: `${SITE}/${f}.html`, freq: "yearly", pri: "0.3" }))
];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<changefreq>${u.freq}</changefreq><priority>${u.pri}</priority></url>`).join("\n") +
  `\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Готово: ${seen.size} страниц в news/, sitemap.xml (${urls.length} адресов), robots.txt`);
})().catch(e => { console.error(e); process.exit(1); });
