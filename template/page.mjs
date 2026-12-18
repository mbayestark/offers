// Shared page template. Contains NO client-specific text: everything comes from the client's config.json,
// and generic UI words come from template/labels.<lang>.json (overridable with "labels" in the config).

const esc = (s = '') => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

// Small stroke icon set (inline SVG, decorative). Use the key in a card's "icon" field.
export const ICONS = {
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14.5h2"/>',
  chat: '<path d="M4 18.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8z"/><path d="M8 9h8M8 12.5h5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/>',
  form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  chart: '<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>',
  centers: '<circle cx="12" cy="5.5" r="2.5"/><circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M10.7 7.7 6.8 15.3M13.3 7.7l3.9 7.6M8 17.5h8"/>',
  map: '<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  water: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',
  sensor: '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
  document: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  home: '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  camera: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18"/><path d="M8 7.5h3M8 11h3M8 14.5h3M16.5 12.5v.01M16.5 16v.01"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
};

// opts.full: the whole proposal on one page (complete.html), ignoring c.tabs.
export function renderPage(c, L, opts = {}) {
  const offerUrl = `https://${c.hostname}/`;
  // c.header.brand === 'author': the top bar shows the author's MND identity (+ c.header.label) and the client logo
  // moves to the hero; contact buttons are dropped (the reader already has the author's contact).
  const authorBar = c.header?.brand === 'author';
  const tabbed = !opts.full && c.tabs?.length;
  const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${L.months[m - 1]} ${y}`; };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.check}</svg>`;

  let sectionNo = 0;
  const head = (s) => {
    sectionNo++;
    return `<header class="section-head">
      <p class="eyebrow"><span>${String(sectionNo).padStart(2, '0')}</span>${esc(s.eyebrow || '')}</p>
      <h2 id="${esc(s.id)}-h">${esc(s.heading)}</h2>
      ${s.intro ? `<p class="intro">${esc(s.intro)}</p>` : ''}
    </header>`;
  };
  const browserFrame = (i, extra = '') => `
  <figure class="shot ${extra}">
    <div class="browser"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>
      <img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" decoding="async"${i.width ? ` width="${i.width}" height="${i.height}"` : ''}></div>
    ${i.caption ? `<figcaption>${esc(i.caption)}</figcaption>` : ''}
  </figure>`;
  const phoneFrame = (i) => `
  <figure class="shot phone-shot">
    <div class="phone"><img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" decoding="async"${i.width ? ` width="${i.width}" height="${i.height}"` : ''}></div>
    ${i.caption ? `<figcaption>${esc(i.caption)}</figcaption>` : ''}
  </figure>`;

  const render = {
    hero: (s) => `
    <section class="hero" aria-labelledby="top-h">
      <div class="wrap hero-grid${s.image ? '' : ' no-visual'}">
        <div class="hero-text">
          ${authorBar && c.client.logo ? `<p class="client-for"><span>${esc(L.proposalFor)}</span><img src="${esc(c.client.logo.src)}" alt="${esc(c.client.name)}" width="${c.client.logo.width}" height="${c.client.logo.height}"></p>` : `<p class="kicker">${esc(s.eyebrow)}</p>`}
          <h1 id="top-h">${esc(s.heading)}</h1>
          <p class="lead">${esc(s.lead)}</p>
          <div class="hero-actions">
            ${s.primaryTarget ? `<a class="btn primary" href="#${esc(s.primaryTarget)}">${esc(s.primaryLabel || L.heroPrimary)}</a>` : ''}
            ${s.whatsappCta && c.author.whatsapp ? `<a class="btn ghost" href="https://wa.me/${esc(c.author.whatsapp.replace(/\D/g, ''))}?text=${encodeURIComponent(s.whatsappCta.text)}" target="_blank" rel="noopener">${esc(s.whatsappCta.label)}</a>` : ''}
            ${authorBar ? '' : `<a class="btn ghost" href="#contact">${esc(L.contactButton)}</a>`}
          </div>
        </div>
        ${s.image ? `<div class="hero-visual">${browserFrame(s.image, 'tilt')}</div>` : ''}
      </div>
      <div class="wrap">
        <dl class="meta">
          <div><dt>${esc(L.metaFor)}</dt><dd>${esc(c.client.fullName)}${c.client.audience ? ` · ${esc(c.client.audience)}` : ''}</dd></div>
          <div><dt>${esc(L.metaBy)}</dt><dd>${esc(c.author.name)}${c.author.role ? `<span>${esc(c.author.role)}</span>` : ''}</dd></div>
          <div><dt>${esc(L.metaDate)}</dt><dd>${esc(longDate(c.dates.prepared))}</dd></div>
          <div><dt>${esc(L.metaStatus)}</dt><dd>${esc(c.dates.status)}</dd></div>
        </dl>
        ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
      </div>
    </section>`,
    cards: (s) => `
    ${head(s)}
    <div class="cards ${s.items.length === 4 ? 'four' : ''}">${s.items.map((i) => `
      <article class="card">${icon(i.icon)}<h3>${esc(i.title)}</h3><p>${esc(i.text)}</p>${i.links?.length ? `<p class="card-links">${i.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join('')}</p>` : ''}</article>`).join('')}
    </div>`,
    gallery: (s) => {
      // The hero already shows its image, so it is not repeated. An odd count puts the first one full width.
      const heroSrc = c.sections.find((x) => x.type === 'hero')?.image?.src;
      const browsers = s.items.filter((i) => i.frame !== 'phone' && i.src !== heroSrc);
      const phones = s.items.filter((i) => i.frame === 'phone');
      const [first, ...rest] = browsers.length % 2 ? browsers : [null, ...browsers];
      return `
    ${head(s)}
    ${first ? browserFrame(first, 'featured') : ''}
    ${rest.length ? `<div class="shots-2">${rest.map((i) => browserFrame(i)).join('')}</div>` : ''}
    ${phones.length ? `<div class="phones-row">
      ${s.phonesText ? `<div class="phones-text">${icon('phone')}<h3>${esc(s.phonesText.title)}</h3><p>${esc(s.phonesText.text)}</p></div>` : ''}
      ${phones.map(phoneFrame).join('')}
    </div>` : ''}`;
    },
    timeline: (s) => `
    ${head(s)}
    <ol class="timeline" style="--steps:${s.items.length}">${s.items.map((i, n) => `
      <li><span class="dot" aria-hidden="true">${n + (s.startAt ?? 0)}</span>
        <div class="step"><p class="step-label">${esc(i.label)}</p><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p>
        ${i.when ? `<p class="when"><span class="sr-only">${esc(L.timelineWhen)}</span>${esc(i.when)}</p>` : ''}</div></li>`).join('')}
    </ol>`,
    // Levels to choose from (e.g. Vitrine / Agence / Plateforme). One can be marked "recommended".
    tiers: (s) => `
    ${head(s)}
    <div class="tiers" style="--n:${s.items.length}">${s.items.map((t, n) => `
      <article class="tier${t.recommended ? ' rec' : ''}" aria-labelledby="${esc(s.id)}-t${n}">
        ${t.recommended ? `<p class="badge">${esc(L.tierRecommended)}</p>` : ''}
        <h3 id="${esc(s.id)}-t${n}">${esc(t.name)}</h3>
        <p class="tagline">${esc(t.tagline)}</p>
        <p class="price"><span>${esc(L.tierPrice)}</span>${esc(t.price)}${t.recurring ? `<small>${esc(t.recurring)}</small>` : ''}</p>
        <ul class="ticks">${t.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>`).join('')}
    </div>
    ${s.note ? `<p class="tiers-note">${esc(s.note)}</p>` : ''}`,
    list: (s) => `
    ${head(s)}
    <ul class="crosses">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`,
    facts: (s) => `
    ${head(s)}
    <dl class="facts">${s.items.map((i) => `<div><dt>${esc(i.label)}</dt><dd>${esc(i.value)}</dd></div>`).join('')}</dl>`,
    steps: (s) => `
    ${head(s)}
    <ol class="steps">${s.items.map((i, n) => `<li><span class="num" aria-hidden="true">${n + 1}</span><p>${esc(i)}</p></li>`).join('')}</ol>`,
    contact: (s) => {
      const links = [];
      if (c.author.email) links.push(`<a class="btn light" href="mailto:${esc(c.author.email)}?subject=${encodeURIComponent(s.shareSubject)}">${esc(L.writeEmail)}</a>`);
      if (c.author.whatsapp) links.push(`<a class="btn light" href="https://wa.me/${esc(c.author.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener">${esc(L.whatsapp)}</a>`);
      // Share link always points to the final hostname, never to *.pages.dev.
      links.push(`<a class="btn outline-light" href="mailto:?subject=${encodeURIComponent(s.shareSubject)}&amp;body=${encodeURIComponent(`${s.shareBody} ${offerUrl}`)}">${esc(L.share)}</a>`);
      const phone = c.author.whatsapp ? c.author.whatsapp.replace(/^\+221(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4') : '';
      return `
    <p class="eyebrow light">${esc(s.eyebrow || '')}</p>
    <h2 id="${esc(s.id)}-h">${esc(s.heading)}</h2>
    <p class="contact-text">${esc(s.text)} <strong>${esc(c.author.name)}</strong>${c.author.email ? ` · ${esc(c.author.email)}` : ''}${phone ? ` · ${esc(phone)}` : ''}</p>
    <div class="actions">${links.join('')}</div>
    <p class="small">${esc(L.offerAddress)} <a href="${esc(offerUrl)}">${esc(c.hostname)}</a></p>`;
    },
  };

  // Sections alternate background bands; consecutive "half" sections share one band side by side.
  const renderSections = (sections) => {
    const blocks = [];
    for (const s of sections) {
      if (!render[s.type]) throw new Error(`Unknown section type "${s.type}" (known: ${Object.keys(render).join(', ')})`);
      const prev = blocks[blocks.length - 1];
      if (s.half && prev && prev.half && prev.items.length < 2) prev.items.push(s);
      else blocks.push({ half: !!s.half, items: [s] });
    }
    let band = 0;
    return blocks.map((b) => {
      const s = b.items[0];
      if (s.type === 'hero') return render.hero(s);
      if (s.type === 'contact') return `<section id="${esc(s.id)}" class="band contact" aria-labelledby="${esc(s.id)}-h"><div class="wrap">${render.contact(s)}</div></section>`;
      const cls = band++ % 2 ? 'band alt' : 'band';
      if (b.items.length > 1) {
        return `<div class="${cls}"><div class="wrap halves">${b.items.map((x) => `<section id="${esc(x.id)}" aria-labelledby="${esc(x.id)}-h">${render[x.type](x)}</section>`).join('')}</div></div>`;
      }
      return `<section id="${esc(s.id)}" class="${cls}" aria-labelledby="${esc(s.id)}-h"><div class="wrap">${render[s.type](s)}</div></section>`;
    }).join('\n');
  };

  // Optional tabs: c.tabs = [{ id, label, sections: [section ids] }], shown as a second row of the sticky header.
  // Sections in no tab (e.g. contact) stay outside the panels and always show.
  // No JavaScript (the CSP has no script-src): each tab is a link to #t-<id>, and CSS shows the panel that is,
  // or contains, the URL target; the first panel shows when nothing is targeted. Browsers without :has() show
  // every panel, so the tab bar degrades to an in-page menu.
  let body, tabCss = '', tabBar = '';
  if (tabbed) {
    const byId = new Map(c.sections.map((s) => [s.id, s]));
    const inTab = new Set();
    const panels = c.tabs.map((t, i) => {
      const secs = t.sections.map((id) => {
        if (!byId.has(id)) throw new Error(`Tab "${t.id}" lists unknown section "${id}"`);
        if (inTab.has(id)) throw new Error(`Section "${id}" is in two tabs`);
        inTab.add(id);
        return byId.get(id);
      });
      sectionNo = 0;
      const next = c.tabs[i + 1];
      return `<div class="tab-panel" id="t-${esc(t.id)}" role="region" aria-label="${esc(t.label)}">
${renderSections(secs)}
${next ? `<p class="wrap tab-next"><a class="btn primary" href="#t-${esc(next.id)}">${esc(L.tabNext)} ${esc(next.label)} <span aria-hidden="true">→</span></a></p>` : ''}
</div>`;
    }).join('\n');
    const first = c.sections.findIndex((s) => inTab.has(s.id));
    const before = c.sections.slice(0, first).filter((s) => !inTab.has(s.id));
    const after = c.sections.slice(first).filter((s) => !inTab.has(s.id));
    tabBar = `<nav class="tabbar" aria-label="${esc(L.tabsLabel)}"><div class="wrap">${c.tabs.map((t) => `<a href="#t-${esc(t.id)}">${esc(t.label)}</a>`).join('')}</div></nav>`;
    body = `${renderSections(before)}\n<div class="tabbed">\n${panels}\n</div>\n${renderSections(after)}`;
    const on = (t) => `body:has(#t-${t.id}:target, #t-${t.id} :target) .tabbar a[href="#t-${t.id}"]`;
    tabCss = `@supports selector(:has(*)) {
.tab-panel { display: none; }
.tab-panel:target, .tab-panel:has(:target), .tabbed:not(:has(.tab-panel:target, .tab-panel :target)) .tab-panel:first-of-type { display: block; }
body:not(:has(.tab-panel:target, .tab-panel :target)) .tabbar a:first-child, ${c.tabs.map(on).join(', ')} { color: var(--brand); background: var(--tint); font-weight: 700; }
}
@media print { .tab-panel { display: block !important; } .tabbar, .tab-next { display: none; } }`;
  } else if (opts.full) {
    // Document view: a table of contents after the title block, numbered like the section heads.
    const numbered = c.sections.filter((s) => s.type !== 'hero' && s.type !== 'contact');
    const toc = `<nav class="toc" aria-labelledby="toc-h"><div class="wrap"><h2 id="toc-h">${esc(L.toc)}</h2><ol>${numbered.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.heading)}</a></li>`).join('')}</ol></div></nav>`;
    const hero = c.sections.findIndex((s) => s.type === 'hero');
    body = renderSections(c.sections.slice(0, hero + 1)) + '\n' + toc + '\n' + renderSections(c.sections.slice(hero + 1));
  } else {
    body = renderSections(c.sections);
  }

  const nav = (tabbed || opts.full) ? '' : c.sections.filter((s) => s.nav && s.id !== 'contact').map((s) => `<a href="#${esc(s.id)}">${esc(s.nav)}</a>`).join('');
  const footer = (c.footer || L.footer).replace('{date}', longDate(c.dates.prepared)).replace('{client}', c.client.name);

  return { offerUrl, html: (css) => `<!doctype html>
<html lang="${esc(c.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="${esc(c.theme.brand)}">
<title>${esc(c.title)}</title>
<link rel="canonical" href="${esc(opts.full ? offerUrl + 'complete' : offerUrl)}">
<link rel="preload" href="fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}${tabCss}</style>
</head>
<body${opts.full ? ' class="doc"' : ''}>
<!--email_off-->
<a class="skip" href="#main">${esc(L.skip)}</a>
<header class="top"><div class="wrap top-inner">
  ${authorBar
    ? `<a class="wordmark author" href="#top-h"><img src="brand/mnd-mark.svg" alt="" width="34" height="34"><span><strong>${esc(c.author.name)}</strong>${c.header.label ? `<small>${esc(c.header.label)}</small>` : ''}</span></a>`
    : `<a class="wordmark${c.client.logo ? ' has-logo' : ''}" href="#top-h">${c.client.logo ? `<img src="${esc(c.client.logo.src)}" alt="${esc(c.client.name)}" width="${c.client.logo.width}" height="${c.client.logo.height}">` : esc(c.client.name)}</a>`}
  <nav aria-label="${esc(L.navLabel)}">${nav}</nav>
  ${c.tabs?.length
    ? (opts.full
      ? `<a class="btn small-btn" href="./"><span class="long">${esc(L.tabsView)}</span><span class="short">${esc(L.tabsViewShort)}</span></a>`
      : `<a class="btn small-btn" href="complete"><span class="long">${esc(L.fullProposal)}</span><span class="short">${esc(L.fullProposalShort)}</span></a>`)
    : `<a class="btn small-btn" href="#contact">${esc(L.contactButton)}</a>`}
</div>${tabBar}</header>
<main id="main"${opts.full ? ' class="paper"' : ''}>
${body}
</main>
<footer class="foot"><div class="wrap">
  <p>${esc(footer)}</p>
  <p class="sig"><a class="signature" href="https://mbayediouf.com" rel="author"><img src="brand/mnd-signature-dark.svg" alt="${esc(L.signature)}" width="267" height="20"></a></p>
</div></footer>
<!--/email_off-->
</body>
</html>
` };
}
