// Static site builder — BURNMYWALLET portfolio.
//
//   node site/build.mjs
//
// Reads site/content.ar.json and site/content.en.json, writes one real HTML file
// per route in both languages (Arabic at the root, English under /en/), plus
// 404.html, sitemap.xml and robots.txt. No client framework, no hydration: every
// page is complete HTML with its own title, description and canonical URL.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(new URL(import.meta.url).pathname), '..');
const ORIGIN = 'https://burnmywallet.github.io';
const LANGS = ['ar', 'en'];

const CONTENT = {
  ar: JSON.parse(readFileSync(join(ROOT, 'site/content.ar.json'), 'utf8')),
  en: JSON.parse(readFileSync(join(ROOT, 'site/content.en.json'), 'utf8')),
};

const assetVersion = (path) =>
  createHash('sha1').update(readFileSync(join(ROOT, path))).digest('hex').slice(0, 8);
const CSS_V = assetVersion('assets/style.css');
const JS_V = assetVersion('assets/app.js');

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const clip = (s = '', n = 158) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const pad = (n) => String(n).padStart(2, '0');
const prefixFor = (lang) => (lang === 'en' ? '/en' : '');

// ---------------------------------------------------------------- shared chrome

const THEME_ORDER = ['midnight', 'obsidian', 'light', 'warm'];

function themeDots(t) {
  return THEME_ORDER.map(
    (key) =>
      `<button class="theme-dot" type="button" data-theme-set="${key}" aria-pressed="false" aria-label="${esc(
        t.themes[key]
      )}" title="${esc(t.themes[key])}"></button>`
  ).join('');
}

function navBar(t, prefix, current) {
  return t.nav
    .map((item) => {
      const current_ = item.path === current ? ' aria-current="page"' : '';
      return `<a class="nav-link" href="${prefix}${item.path}"${current_}>${esc(item.label)}</a>`;
    })
    .join('\n          ');
}

function header(lang, t, prefix, current, altHref) {
  const otherLang = lang === 'ar' ? 'en' : 'ar';
  return `<header class="site-head">
      <div class="wrap head-row">
        <a class="brand" href="${prefix}/" aria-label="${esc(t.brand)}">
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="brand-name">${esc(t.brand)}</span>
        </a>
        <nav class="nav" id="site-nav" aria-label="${esc(t.ui.navLabel)}">
          ${navBar(t, prefix, current)}
        </nav>
        <div class="head-tools">
          <a class="lang" href="${altHref}" hreflang="${otherLang}" lang="${otherLang}" title="${esc(
    t.ui.langSwitchLabel
  )}">${esc(t.ui.langSwitch)}</a>
          <div class="themes" role="group" aria-label="${esc(t.themeLabel)}">${themeDots(t)}</div>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(
            t.ui.menu
          )}"><span></span><span></span></button>
        </div>
      </div>
    </header>`;
}

function footer(t, prefix) {
  const links = t.nav
    .map((item) => `<a href="${prefix}${item.path}">${esc(item.label)}</a>`)
    .join('\n          ');
  return `<footer class="site-foot">
      <div class="wrap foot-grid">
        <div class="foot-brand">
          <span class="brand-name">${esc(t.brand)}</span>
          <p class="foot-line">${esc(t.hero.role)}</p>
          <p class="foot-line">${esc(t.ui.updatedLabel)}: ${esc(t.ui.updatedValue)}</p>
        </div>
        <nav class="foot-nav" aria-label="${esc(t.ui.navLabel)}">
          ${links}
        </nav>
        <div class="foot-meta">
          <p class="copyright" dir="ltr">${esc(t.ui.copyright)}</p>
          <p>${esc(t.ui.builtWith)}</p>
        </div>
      </div>
    </footer>`;
}

function altPathFor(lang, path) {
  if (lang === 'ar') return '/en' + (path === '/' ? '/' : path);
  const stripped = path.replace(/^\/en/, '');
  return stripped === '' ? '/' : stripped;
}

function shell({ lang, t, path, title, description, main, jsonLd }) {
  const dir = t.dir;
  const is404 = path === '/404.html';
  const altHref = is404 ? '/en/' : altPathFor(lang, path);
  const arHref = lang === 'ar' ? path : altHref;
  const enHref = lang === 'en' ? path : altHref;
  const url = ORIGIN + path;
  const prefix = prefixFor(lang);

  return `<!doctype html>
<html lang="${lang}" dir="${dir}" data-theme="midnight">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<script>(function(){var d=document.documentElement;d.classList.add('js');try{var s=localStorage.getItem('burnmywallet-theme');if(!s){s=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'midnight';}d.setAttribute('data-theme',s);}catch(e){}})();</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="author" content="Abdelrahman Khamis (BURNMYWALLET)" />
<link rel="canonical" href="${url}" />
${is404 ? '' : `<link rel="alternate" hreflang="ar" href="${ORIGIN}${arHref}" />
<link rel="alternate" hreflang="en" href="${ORIGIN}${enHref}" />
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${arHref}" />`}
<meta name="theme-color" content="#08090c" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${esc(t.brand)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:locale" content="${lang === 'ar' ? 'ar_EG' : 'en_US'}" />
<meta property="og:image" content="${ORIGIN}/assets/share.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Abdelrahman Khamis — BURNMYWALLET" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${ORIGIN}/assets/share.jpg" />
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
<link rel="preload" href="/assets/fonts/ibm-plex-sans-arabic-400-arabic.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/assets/fonts/ibm-plex-sans-arabic-700-arabic.woff2" as="font" type="font/woff2" crossorigin />
${path === '/' || path === '/en/' ? '<link rel="preload" as="image" href="/assets/portrait.webp" imagesrcset="/assets/portrait-400.webp 400w, /assets/portrait.webp 800w" imagesizes="(max-width: 900px) 92vw, 420px" type="image/webp" />' : ''}
<link rel="stylesheet" href="/assets/fonts/fonts.css" />
<link rel="stylesheet" href="/assets/style.min.css?v=${CSS_V}" />
<script type="application/ld+json">
${JSON.stringify(jsonLd)}
</script>
</head>
<body>
    <a class="skip" href="#main">${esc(t.ui.skip)}</a>
    ${header(lang, t, prefix, path.replace(/^\/en/, ''), altHref)}
    <main id="main" class="page">
${main}
    </main>
    ${footer(t, prefix)}
    <script src="/assets/app.js?v=${JS_V}" defer></script>
</body>
</html>
`;
}

function personLd(lang, t) {
  const knows = t.skills.groups.flatMap((g) => g.items).slice(0, 12);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdelrahman Khamis',
    alternateName: t.brand,
    jobTitle: t.hero.role,
    url: `${ORIGIN}/`,
    image: `${ORIGIN}/assets/portrait.jpg`,
    email: 'mailto:ujarangel@gmail.com',
    sameAs: ['https://github.com/burnmywallet'],
    knowsAbout: knows,
  };
}

function breadcrumbLd(lang, t, crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(c.item ? { item: c.item } : {}),
    })),
  };
}

// ---------------------------------------------------------------- blocks

function ledgerRows(t, prefix) {
  return t.work.items
    .map(
      (item, i) => `<li class="ledger-row">
            <a class="ledger-link" href="${prefix}/work/${item.slug}/">
              <span class="ledger-idx">${pad(i + 1)}</span>
              <span class="ledger-main">
                <span class="ledger-name">${esc(item.name)}</span>
                <span class="ledger-sub">${esc(item.sub)}</span>
              </span>
              <span class="ledger-meta">
                <span class="ledger-stack">${esc(item.stack.slice(0, 3).join(' · '))}</span>
                <span class="status status--${item.status.state}">${esc(item.status.label)}</span>
              </span>
              <span class="ledger-arrow" aria-hidden="true">↗</span>
            </a>
          </li>`
    )
    .join('\n          ');
}

function specialtyCards(t) {
  return t.specialties.cards
    .map(
      (c) => `<article class="card reveal">
              <div class="card-head">
                <span class="card-kicker">${esc(c.key)}</span>
                <span class="chip">${esc(c.note)}</span>
              </div>
              <h3 class="card-title">${esc(c.title)}</h3>
              <p class="card-text">${esc(c.desc)}</p>
              <ul class="card-list">${c.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
            </article>`
    )
    .join('\n            ');
}

function projectCards(t, prefix) {
  return t.work.items
    .map(
      (item) => `<a class="card proj-card reveal" href="${prefix}/work/${item.slug}/" data-platform="${item.platform}">
              <div class="card-head">
                <span class="card-kicker">${esc(t.work.platformLabels[item.platform] || item.platform)}</span>
                <span class="status status--${item.status.state}">${esc(item.status.label)}</span>
              </div>
              <h2 class="proj-name">${esc(item.name)}</h2>
              <p class="proj-sub">${esc(item.sub)}</p>
              <p class="proj-objective">${esc(item.objective)}</p>
              <div class="card-foot">
                <span>${esc(item.stack.slice(0, 2).join(' · '))}</span>
                <span class="link-more">${esc(t.work.readMore)}<span class="arrow" aria-hidden="true">→</span></span>
              </div>
            </a>`
    )
    .join('\n            ');
}

function factRow(items) {
  return items
    .map((f) => `<div class="fact"><dd>${esc(f.v)}</dd><dt>${esc(f.k)}</dt></div>`)
    .join('');
}

// ---------------------------------------------------------------- pages

function homePage(lang, t, prefix) {
  const h = t.hero;
  const stats = h.stats
    .map((s) => `<div class="stat"><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`)
    .join('');
  return `<section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow"><span class="idx">01</span>${esc(h.role)}</p>
          <h1 class="display">${esc(h.headline)}</h1>
          <p class="lede">${esc(h.lead)}</p>
          <div class="actions">
            <a class="btn btn--primary" href="${prefix}/work/">${esc(h.ctaPrimary)}<span class="arrow" aria-hidden="true">→</span></a>
            <a class="btn" href="${prefix}/contact/">${esc(h.ctaSecondary)}</a>
          </div>
          <p class="hero-note">${esc(h.tagline)}</p>
          <dl class="stats">${stats}</dl>
          <p class="stats-note">${esc(h.statsNote)}</p>
        </div>
        <aside class="hero-aside">
          <figure class="portrait">
            <picture>
              <source type="image/webp" srcset="/assets/portrait-400.webp 400w, /assets/portrait.webp 800w" sizes="(max-width: 900px) 92vw, 420px" />
              <img src="/assets/portrait.jpg" alt="Abdelrahman Khamis" width="1000" height="1000" loading="eager" fetchpriority="high" decoding="async" />
            </picture>
            <figcaption><span>Abdelrahman Khamis</span><span>${esc(t.brand)}</span></figcaption>
          </figure>
          <div class="panel">
            <p class="panel-title">${esc(h.panelTitle)}</p>
            <ul class="chips">${h.panelStack.map((s) => `<li class="chip">${esc(s)}</li>`).join('')}</ul>
            <p class="panel-line">${esc(h.panelLine)}</p>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section--rule" id="systems">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">02</span>${esc(t.work.eyebrow)}</p>
          <h2 class="h2">${esc(t.ui.systemsTitle)}</h2>
          <p class="section-sub">${esc(t.ui.systemsSub)}</p>
          <a class="link-more" href="${prefix}/work/">${esc(t.ui.systemsAll)}<span class="arrow" aria-hidden="true">→</span></a>
        </header>
        <ol class="ledger">
          ${ledgerRows(t, prefix)}
        </ol>
      </div>
    </section>

    <section class="section section--rule" id="specialties">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">03</span>${esc(t.specialties.eyebrow)}</p>
          <h2 class="h2">${esc(t.specialties.title)}</h2>
          <p class="section-sub">${esc(t.specialties.sub)}</p>
        </header>
        <div class="cards">
            ${specialtyCards(t)}
        </div>
      </div>
    </section>

    <section class="section section--rule">
      <div class="wrap">
        <div class="cta reveal">
          <div>
            <h2 class="h2">${esc(t.home.ctaTitle)}</h2>
            <p>${esc(t.home.ctaText)}</p>
          </div>
          <a class="btn btn--primary" href="${prefix}/contact/">${esc(t.home.ctaBtn)}<span class="arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>`;
}

function workPage(lang, t, prefix) {
  const filters = t.work.filters
    .map(
      (f, i) =>
        `<button class="filter" type="button" data-filter="${f.id}" aria-pressed="${i === 0}">${esc(f.label)}</button>`
    )
    .join('');
  return `<section class="section">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">02</span>${esc(t.work.eyebrow)}</p>
          <h1 class="display display--sm">${esc(t.work.title)}</h1>
          <p class="section-sub">${esc(t.work.sub)}</p>
        </header>
        <div class="filters" role="group" aria-label="${esc(t.work.eyebrow)}">${filters}</div>
        <div class="cards" id="work-grid">
            ${projectCards(t, prefix)}
        </div>
        <div class="empty-state" id="work-empty" hidden>
          <strong>${esc(t.work.emptyTitle)}</strong>
          <p>${esc(t.work.emptyText)}</p>
        </div>
      </div>
    </section>`;
}

function projectPage(lang, t, prefix, item) {
  const L = t.projectLabels;
  const index = t.work.items.findIndex((x) => x.id === item.id);
  const prev = t.work.items[index - 1];
  const next = t.work.items[index + 1];

  const sections = [];
  const parts = [];

  const block = (id, title, inner) => {
    const idx = pad(sections.length + 1);
    sections.push({ id, title });
    parts.push(`<section class="proj-sec reveal" id="${id}">
            <div class="proj-sec-head">
              <h2 class="eyebrow"><span class="idx">${idx}</span>${esc(title)}</h2>
            </div>
            ${inner}
          </section>`);
  };

  block(
    'objective',
    L.objective,
    `<p class="body-text">${esc(item.objective)}</p>
            ${item.note ? `<p class="callout">${esc(item.note)}</p>` : ''}`
  );

  block('role', L.role, `<blockquote class="role-quote">${esc(item.role)}</blockquote>`);

  if (item.architecture) {
    block(
      'architecture',
      L.architecture,
      `<p class="body-text">${esc(item.architecture.text)}</p>
            <div class="arch-layers">${item.architecture.layers
              .map(
                (layer) => `<article class="arch-layer">
                <h3>${esc(layer.t)}</h3>
                <ul>${layer.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </article>`
              )
              .join('')}</div>`
    );
  }

  if (item.built && item.built.length) {
    block('features', L.features, `<ul class="built-list">${item.built.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`);
  }

  if (item.groups && item.groups.length) {
    block(
      'capabilities',
      L.capabilities,
      `<div class="group-grid">${item.groups
        .map(
          (g, i) => `<article class="group">
                <h3><span class="num">${pad(i + 1)}</span>${esc(g.t)}</h3>
                <ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </article>`
        )
        .join('')}</div>`
    );
  }

  if (item.challenges && item.challenges.length) {
    block(
      'challenges',
      L.challenges,
      `<div class="challenge-list">${item.challenges
        .map(
          (c) => `<article class="challenge">
                <h3>${esc(c.t)}</h3>
                <p>${esc(c.d)}</p>
              </article>`
        )
        .join('')}</div>`
    );
  }

  if (item.nextGroups && item.nextGroups.length) {
    block(
      'direction',
      L.direction,
      `<div class="group-grid">${item.nextGroups
        .map(
          (g) => `<article class="group">
                <h3>${esc(g.t)}</h3>
                <ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              </article>`
        )
        .join('')}</div>`
    );
  }

  const toc = sections.map((s) => `<a href="#${s.id}">${esc(s.title)}</a>`).join('');

  const pagerLink = (target, dir) =>
    target
      ? `<a href="${prefix}/work/${target.slug}/"><span class="dir">${esc(dir)}</span><span class="name">${esc(
          target.name
        )}</span></a>`
      : `<a class="pager-ghost" href="${prefix}/work/"><span class="dir">${esc(t.work.back)}</span><span class="name">${esc(
          t.work.title
        )}</span></a>`;

  return `<article>
      <header class="proj-head wrap">
        <nav class="crumbs" aria-label="${esc(t.ui.navLabel)}">
          <a href="${prefix}/">${esc(t.ui.home)}</a><span class="sep">/</span>
          <a href="${prefix}/work/">${esc(t.meta.work.title)}</a><span class="sep">/</span>
          <span aria-current="page">${esc(item.name)}</span>
        </nav>
        <p class="proj-kicker"><span class="proj-count" dir="ltr">${pad(index + 1)} / ${pad(
    t.work.items.length
  )}</span><span class="status status--${item.status.state}">${esc(item.status.label)}</span></p>
        <h1 class="display display--sm">${esc(item.name)}</h1>
        <p class="lede">${esc(item.sub)}</p>
        <ul class="chips">${item.stack.map((s) => `<li class="chip">${esc(s)}</li>`).join('')}</ul>
        <dl class="facts">${factRow(item.facts)}</dl>
        ${
          item.arch
            ? `<figure class="arch">
          <div class="arch-col"><span class="arch-label">${esc(t.ui.uiLayer)}</span><ul class="chips">${item.arch.ui
            .map((x) => `<li class="chip">${esc(x)}</li>`)
            .join('')}</ul></div>
          <div class="arch-col"><span class="arch-label">${esc(t.ui.svcLayer)}</span><ul class="chips">${item.arch.svc
            .map((x) => `<li class="chip">${esc(x)}</li>`)
            .join('')}</ul></div>
          <div class="arch-col"><span class="arch-label">${esc(t.ui.dataLayer)}</span><ul class="chips">${item.arch.data
            .map((x) => `<li class="chip">${esc(x)}</li>`)
            .join('')}</ul></div>
        </figure>`
            : ''
        }
      </header>

      <div class="wrap proj-body">
        <nav class="toc" aria-label="${esc(t.ui.onThisPage)}">
          <p class="toc-title">${esc(t.ui.onThisPage)}</p>
          ${toc}
        </nav>
        <div class="proj-main">
          ${parts.join('\n          ')}
        </div>
      </div>

      <div class="wrap">
        <nav class="pager" aria-label="${esc(t.work.back)}">
          ${pagerLink(prev, t.ui.prev)}
          ${pagerLink(next, t.ui.next)}
        </nav>
      </div>
    </article>`;
}

function stackPage(lang, t) {
  return `<section class="section">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">03</span>${esc(t.skills.eyebrow)}</p>
          <h1 class="display display--sm">${esc(t.skills.title)}</h1>
          <p class="section-sub">${esc(t.metrics.sub)}</p>
        </header>
        <dl class="facts">${factRow(t.metrics.items)}</dl>
        <p class="stats-note">${esc(t.metrics.caption)}</p>
      </div>

      <div class="wrap section">
        <div class="split">
          ${t.skills.groups
            .map(
              (g) => `<div class="skill-group reveal">
            <h3>${esc(g.t)}</h3>
            <ul>${g.items.map((i) => `<li class="chip">${esc(i)}</li>`).join('')}</ul>
          </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`;
}

function aboutPage(lang, t) {
  return `<section class="section">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">04</span>${esc(t.about.eyebrow)}</p>
          <h1 class="display display--sm">${esc(t.about.title)}</h1>
        </header>
        <div>
          ${t.about.p.map((p) => `<p class="body-text">${esc(p)}</p>`).join('\n          ')}
        </div>
      </div>

      <div class="wrap section">
        <div class="cards">
          ${t.about.points
            .map(
              (p) => `<article class="card reveal">
            <h2 class="card-title">${esc(p.t)}</h2>
            <p class="card-text">${esc(p.d)}</p>
          </article>`
            )
            .join('\n          ')}
        </div>
      </div>

      <div class="wrap section">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">05</span>${esc(t.path.eyebrow)}</p>
          <h2 class="h2">${esc(t.path.title)}</h2>
          <p class="section-sub">${esc(t.path.sub)}</p>
        </header>
        <div class="timeline">
          ${t.path.items
            .map(
              (p) => `<div class="tl-row reveal">
            <span class="tl-when">${esc(p.when)}</span>
            <span class="tl-title">${esc(p.t)}</span>
            <span class="tl-meta">${esc(p.tag)}</span>
          </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`;
}

function contactPage(lang, t) {
  const email = (t.contact.cards.find((c) => c.href.startsWith('mailto:')) || {}).value || '';
  return `<section class="section">
      <div class="wrap">
        <header class="section-head">
          <p class="eyebrow"><span class="idx">05</span>${esc(t.contact.eyebrow)}</p>
          <h1 class="display display--sm">${esc(t.contact.title)}</h1>
          <p class="section-sub">${esc(t.contact.sub)}</p>
        </header>

        <div class="contact-grid">
          <div class="contact-cards">
            ${t.contact.cards
              .map(
                (c) => `<a class="contact-card" href="${esc(c.href)}"${
                  c.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''
                }>
              <span class="label">${esc(c.label)}</span>
              <span class="value" dir="ltr">${esc(c.value)}<span class="arrow" aria-hidden="true"> →</span></span>
            </a>`
              )
              .join('\n            ')}
          </div>

          <form class="form" data-contact-form data-email="${esc(email)}" data-subject="${esc(t.ui.emailSubject)}">
            <div class="field">
              <label for="f-name">${esc(t.contact.name)}</label>
              <input id="f-name" name="name" type="text" autocomplete="name" required />
            </div>
            <div class="field">
              <label for="f-email">${esc(t.contact.email)}</label>
              <input id="f-email" name="email" type="email" autocomplete="email" required />
            </div>
            <div class="field">
              <label for="f-message">${esc(t.contact.message)}</label>
              <textarea id="f-message" name="message" required></textarea>
            </div>
            <button class="btn btn--primary" type="submit">${esc(t.contact.send)}<span class="arrow" aria-hidden="true">→</span></button>
            <p class="form-note">${esc(t.ui.formNote)}</p>
          </form>
        </div>
      </div>
    </section>`;
}

function notFoundPage(lang, t, prefix) {
  return `<section class="wrap notfound">
      <p class="code">404</p>
      <h1 class="h2">${esc(t.meta.notFound.title)}</h1>
      <p>${esc(t.meta.notFound.description)}</p>
      <div class="actions">
        <a class="btn btn--primary" href="${prefix}/">${esc(t.meta.notFound.cta)}<span class="arrow" aria-hidden="true">→</span></a>
        <a class="btn" href="/en/">English</a>
      </div>
    </section>`;
}

// ---------------------------------------------------------------- routes

function build() {
  const pages = [];

  for (const lang of LANGS) {
    const t = CONTENT[lang];
    const prefix = prefixFor(lang);
    const meta = t.meta;

    pages.push({
      lang,
      path: `${prefix}/`,
      title: `${t.brand} · ${meta.home.title}`,
      description: meta.home.description,
      main: homePage(lang, t, prefix),
      jsonLd: personLd(lang, t),
    });

    pages.push({
      lang,
      path: `${prefix}/work/`,
      title: `${meta.work.title} · ${t.brand}`,
      description: meta.work.description,
      main: workPage(lang, t, prefix),
      jsonLd: breadcrumbLd(lang, t, [
        { name: t.ui.home, item: `${ORIGIN}${prefix}/` },
        { name: meta.work.title, item: `${ORIGIN}${prefix}/work/` },
      ]),
    });

    for (const item of t.work.items) {
      pages.push({
        lang,
        path: `${prefix}/work/${item.slug}/`,
        title: `${item.name} · ${item.sub} · ${t.brand}`,
        description: clip(item.objective),
        main: projectPage(lang, t, prefix, item),
        jsonLd: breadcrumbLd(lang, t, [
          { name: t.ui.home, item: `${ORIGIN}${prefix}/` },
          { name: meta.work.title, item: `${ORIGIN}${prefix}/work/` },
          { name: item.name, item: `${ORIGIN}${prefix}/work/${item.slug}/` },
        ]),
      });
    }

    pages.push({
      lang,
      path: `${prefix}/stack/`,
      title: `${meta.stack.title} · ${t.brand}`,
      description: meta.stack.description,
      main: stackPage(lang, t, prefix),
      jsonLd: breadcrumbLd(lang, t, [
        { name: t.ui.home, item: `${ORIGIN}${prefix}/` },
        { name: meta.stack.title, item: `${ORIGIN}${prefix}/stack/` },
      ]),
    });

    pages.push({
      lang,
      path: `${prefix}/about/`,
      title: `${meta.about.title} · ${t.brand}`,
      description: meta.about.description,
      main: aboutPage(lang, t, prefix),
      jsonLd: breadcrumbLd(lang, t, [
        { name: t.ui.home, item: `${ORIGIN}${prefix}/` },
        { name: meta.about.title, item: `${ORIGIN}${prefix}/about/` },
      ]),
    });

    pages.push({
      lang,
      path: `${prefix}/contact/`,
      title: `${meta.contact.title} · ${t.brand}`,
      description: meta.contact.description,
      main: contactPage(lang, t, prefix),
      jsonLd: breadcrumbLd(lang, t, [
        { name: t.ui.home, item: `${ORIGIN}${prefix}/` },
        { name: meta.contact.title, item: `${ORIGIN}${prefix}/contact/` },
      ]),
    });
  }

  for (const page of pages) {
    const t = CONTENT[page.lang];
    const dir = page.path === '/' ? ROOT : join(ROOT, page.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), shell({ ...page, t }));
  }

  // 404 — Arabic shell, links to both languages
  {
    const t = CONTENT.ar;
    const path = '/404.html';
    writeFileSync(
      join(ROOT, '404.html'),
      shell({
        lang: 'ar',
        t,
        path,
        title: `${t.meta.notFound.title} · ${t.brand}`,
        description: t.meta.notFound.description,
        main: notFoundPage('ar', t, ''),
        jsonLd: breadcrumbLd('ar', t, [{ name: t.ui.home, item: `${ORIGIN}/` }, { name: t.meta.notFound.title }]),
      })
    );
  }

  // sitemap with language alternates
  const urls = pages
    .map((page) => {
      const ar = page.lang === 'ar' ? page.path : altPathFor(page.lang, page.path);
      const en = page.lang === 'en' ? page.path : altPathFor(page.lang, page.path);
      return `  <url>
    <loc>${ORIGIN}${page.path}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${ORIGIN}${ar}" />
    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${ar}" />
  </url>`;
    })
    .join('\n');

  writeFileSync(
    join(ROOT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
  );

  writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

  // ship a minified stylesheet next to the readable source
  const css = readFileSync(join(ROOT, 'assets/style.css'), 'utf8');
  writeFileSync(join(ROOT, 'assets/style.min.css'), minifyCss(css));

  console.log(`pages  ${pages.length}`);
  for (const page of pages) console.log(`  ${page.path}`);
  console.log('+ 404.html, sitemap.xml, robots.txt');
}


// Conservative CSS minifier: drops comments and redundant whitespace without
// touching anything inside quotes.
function minifyCss(src) {
  let out = '';
  let quote = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      out += c;
      if (c === quote && src[i - 1] !== '\\') quote = null;
      continue;
    }
    if (c === '"' || c === "'") { quote = c; out += c; continue; }
    if (c === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 1;
      continue;
    }
    out += c;
  }
  return out
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>~+])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/^\s+|\s+$/g, '') + '\n';
}

build();
