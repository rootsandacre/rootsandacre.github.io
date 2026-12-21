#!/usr/bin/env node
/**
 * Volume 4 Side A — coffee pages, QR redirects and the /playlist directory.
 *
 *   node scripts/build-side-a.js
 *
 * Writes:
 *  - coffee/<slug>/index.html  — one page per coffee: playlist hero, Roaster's
 *    notes, details, House process lot panel (four of them), the live Spotify
 *    tracklist, where to buy, the rest of Side A. Indexable; listed in
 *    sitemap.xml by build-pages.js. English only (decided Dec 2026).
 *  - playlist/v4a1 … v4a9/index.html — the QR targets printed on the coffee
 *    cards. They can never change, so each one forwards to its coffee page with
 *    ?src=qr. On a QR arrival the coffee page makes "Playlist on Spotify" the gold
 *    button (they already hold the bag); everyone else gets "Buy this coffee".
 *  - playlist/index.html — the Instagram bio link: all nine, each card opening
 *    its coffee page, with a Play button straight to Spotify.
 *
 * All coffee data lives in scripts/side-a-coffees.js (see its header for where
 * each field comes from). Styling: the "PLAYLIST PAGES" and "COFFEE PAGES"
 * blocks at the end of css/styles.css.
 *
 * Spotify links: buttons use open.spotify.com/…?go=1; js/playlist.js swaps in an
 * intent:// URL on Android only. Never use the spotify: scheme — Instagram on iOS
 * shows "page failed to load" for it. See the notes in js/playlist.js.
 *
 * GA4 events: playlist_scan (coffee page opened from a QR), playlist_open
 * (Spotify tapped on a coffee page), playlist_hub_open (Play tapped on the
 * directory), coffee_buy_click (a buy button; param `channel`).
 *
 * Covers: assets/images/playlist/v4aN.jpg + side-a.jpg — 720px web copies of
 * Content/volume-4-record-drop/side-a/playlist-covers/ (1080px originals). If a
 * cover changes, re-export with:  sips -Z 720 -s formatOptions 80 <src> --out <dest>
 *
 * After editing css/styles.css or js/playlist.js, re-run this AND build-pages.js
 * (both stamp a content hash into the asset URLs).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { SITE, waLink } = require('./site-facts.js');
const COFFEES = require('./side-a-coffees.js');

const ROOT = path.join(__dirname, '..');
const ORIGIN = SITE.origin;
const GA4 = SITE.ga4Id;
const SP = 'https://open.spotify.com/playlist/';

// Same cache-busting as build-pages.js: a content hash in the query string.
const v = (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 8);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (c) => String(c.n).padStart(2, '0');
const cover = (c) => `/assets/images/playlist/${c.id}.jpg`;
const coffeeUrl = (c) => `/coffee/${c.slug}/`;
const spotifyUrl = (c) => `${SP}${c.spotify}?go=1`;
// "Fermented twice, **with Mossto**" → <strong>
const strongify = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
// Keep "Roots & Acre", "45 days" etc. from breaking across lines
const nb = (s) => esc(s).replace(/Roots &amp; Acre/g, 'Roots&nbsp;&amp;&nbsp;Acre');

const PLAY_ICON = `<svg class="pl-btn__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`;
const MARK_ICON = `<svg viewBox="0 0 164 109" aria-hidden="true"><circle cx="54.5" cy="54.5" r="52" fill="none" stroke="currentColor" stroke-width="9"/><circle cx="109.5" cy="54.5" r="52" fill="none" stroke="currentColor" stroke-width="9"/></svg>`;

function head({ title, description, image, url, canonical, robots = 'index, follow', extraHead = '', scripts = '', navLink = ['/playlist/', 'Side A'] }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="${robots}" />
  <meta name="theme-color" content="#18312c" />
  ${canonical ? `<link rel="canonical" href="${ORIGIN}${canonical}" />\n  ` : ''}<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Roots &amp; Acre" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${ORIGIN}${url}" />
  <meta property="og:image" content="${ORIGIN}${image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/assets/symbol.svg" type="image/svg+xml" />
  <link rel="preload" href="${image}" as="image" />
  <link rel="stylesheet" href="/assets/fonts/fonts.css?v=${v('assets/fonts/fonts.css')}" />
  <link rel="stylesheet" href="/css/styles.css?v=${v('css/styles.css')}" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4}');${scripts}
  </script>${extraHead}
</head>
<body class="pl-page">
  <header class="site-nav">
    <div class="site-nav__inner">
      <a class="site-nav__brand" href="/">
        <img src="/assets/symbol.svg" alt="Roots and Acre" />
        <img class="site-nav__wordmark" src="/assets/wordmark.svg" alt="" width="119" height="10" />
      </a>
      <nav class="site-nav__links" aria-label="Primary">
        <a href="/#top">The Story</a>
        <a href="/#buy">Buy the Harvest</a>
        <a href="/#bar-lab">The Bar &amp; Lab</a>
        <a href="/#wholesale">Wholesale</a>
        <a href="/faq/">FAQ</a>
      </nav>
      <a class="btn btn--sm pl-nav-link" href="${navLink[0]}">${navLink[1]}</a>
    </div>
  </header>
`;
}

function foot() {
  return `
  <footer class="site-footer pl-footer">
    <div class="site-footer__grid">
      <div>
        <img class="site-footer__logo" src="/assets/logo-full-apricot-trans.png" alt="Roots and Acre Coffee Roastery" />
        <p class="site-footer__mission">The bridge between Indonesia’s coffee farmers and the people who love what they grow.</p>
      </div>
      <div class="site-footer__col">
        <div class="site-footer__col-title">Explore</div>
        <a href="/">rootsandacre.com</a>
        <a href="/#buy">Buy the Harvest</a>
        <a href="/#bar-lab">The Bar &amp; Lab</a>
      </div>
      <div class="site-footer__col">
        <div class="site-footer__col-title">Follow</div>
        <a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a>
        <a href="/playlist/">All Side A coffees</a>
      </div>
    </div>
    <div class="site-footer__bottom">
      <span>© 2026 Roots &amp; Acre · Sunter, Jakarta Utara</span>
      <span>Volume 4 · Side A</span>
    </div>
  </footer>
  <script src="/js/playlist.js?v=${v('js/playlist.js')}" defer></script>
</body>
</html>
`;
}

function spotifyAttrs(c, event) {
  return `href="${spotifyUrl(c)}" data-spotify="${c.spotify}" data-event="${event}" data-playlist="${c.id}" data-coffee="${esc(c.coffee)}"`;
}

function buyAttrs(c, channel) {
  return `data-buy="${channel}" data-playlist="${c.id}" data-coffee="${esc(c.coffee)}"`;
}

// ---- One page per coffee ------------------------------------------------------
function coffeePage(c) {
  const hpl = COFFEES.filter((o) => o.houseProcess);
  const others = COFFEES.filter((o) => o.id !== c.id);
  const notesSentence = c.tastingNotes.map((t, i) => (i ? t.toLowerCase() : t[0] + t.slice(1).toLowerCase())).join(', ');
  const description = `${c.name}: ${c.tastingNotes.join(', ').toLowerCase()}. ${c.fact} Roaster's notes, the drink-along playlist and where to buy. Roots & Acre Volume 4 · Side A.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${ORIGIN}${coffeeUrl(c)}#product`,
    name: `${c.name} — Roots & Acre Volume 4 Side A`,
    description: [...c.notes, c.pull].join(' '),
    image: `${ORIGIN}${cover(c)}`,
    url: `${ORIGIN}${coffeeUrl(c)}`,
    category: 'Specialty coffee beans',
    brand: { '@id': `${ORIGIN}/#business` },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Producer', value: c.details.producer },
      { '@type': 'PropertyValue', name: 'Origin', value: c.details.origin },
      { '@type': 'PropertyValue', name: 'Process', value: c.details.process },
      { '@type': 'PropertyValue', name: 'Varietal', value: c.details.varietal },
      { '@type': 'PropertyValue', name: 'Elevation', value: c.details.elevation },
      { '@type': 'PropertyValue', name: 'Tasting notes', value: c.tastingNotes.join(', ') },
    ],
  };

  // QR arrivals (?src=qr, added by /playlist/v4aN): count the scan.
  const scanScript = `
    if (/[?&]src=qr\\b/.test(location.search)) gtag('event', 'playlist_scan', { playlist_id: '${c.id}', coffee: ${JSON.stringify(c.coffee)} });`;

  const shopCard = (key, logo, label, text) => {
    const url = c.shop[key] || SITE[key];
    const btn = c.shop[key] ? `Buy on ${label}` : `Find it on ${label}`;
    return `
          <div class="buy-card">
            <img class="buy-card__logo" src="/assets/brands/${logo}" alt="" width="44" height="44" />
            <div class="buy-card__title">${label}</div>
            <p>${text}</p>
            <a class="btn btn--primary btn--md" href="${esc(url)}" target="_blank" rel="noopener" ${buyAttrs(c, key)}>${btn}</a>
          </div>`;
  };
  const waText = `Hi Roots & Acre! I'd like to order ${c.name} (Volume 4 · Side A).`;

  const buySection = c.soldOut ? `
    <section class="cf-buy" id="buy">
      <div class="cf-buy__inner">
        <div class="cf-buy__head">
          <p class="eyebrow">Sold out</p>
          <h2>This lot has found its homes</h2>
          <p>${esc(c.name)} has sold out. The playlist stays right here. Message us and we’ll point you to a coffee from this week’s lineup that you’ll like.</p>
        </div>
        <p class="cf-buy__soldout"><a class="btn btn--primary btn--md" href="${esc(waLink(`Hi Roots & Acre! ${c.name} sold out. What would you recommend from this week's lineup?`))}" target="_blank" rel="noopener" ${buyAttrs(c, 'whatsapp')}>Ask us what’s roasting</a></p>
      </div>
    </section>` : `
    <section class="cf-buy" id="buy">
      <div class="cf-buy__inner">
        <div class="cf-buy__head">
          <p class="eyebrow">Take it home</p>
          <h2>Buy ${nb(c.name)}</h2>
          <p>Roasted fresh in North Jakarta. Pick whichever checkout suits you; prices and bag sizes are on each listing.</p>
        </div>
        <div class="buy__grid">${shopCard('tokopedia', 'tokopedia.png', 'Tokopedia', 'Order this lot for delivery anywhere in Indonesia.')}${shopCard('shopee', 'shopee.svg', 'Shopee', 'Same lot, same roast. Check out through Shopee if that’s easier.')}
          <div class="buy-card">
            <img class="buy-card__logo" src="/assets/brands/whatsapp.svg" alt="" width="44" height="44" />
            <div class="buy-card__title">WhatsApp</div>
            <p>Message us and we’ll sort your order directly, or help you pick between lots.</p>
            <a class="btn btn--primary btn--md" href="${esc(waLink(waText))}" target="_blank" rel="noopener" ${buyAttrs(c, 'whatsapp')}>Order on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>`;

  const hplPanel = c.houseProcess ? `
    <section class="cf-hpl-wrap" id="house-process">
      <div class="cf-hpl">
        <img class="cf-hpl__mark" src="/assets/symbol.svg" alt="" />
        <div>
          <div class="cf-hpl__eyebrow">House process lot</div>
          <p class="cf-hpl__line">A collaboration between ${nb(c.details.producer).replace(/ /g, '&nbsp;')} and Roots&nbsp;&amp;&nbsp;Acre.</p>
          <p class="cf-hpl__others">One of ${hpl.length === 4 ? 'four' : hpl.length} house process lots on Side A. The other ${hpl.length - 1 === 3 ? 'three' : hpl.length - 1}: ${hpl.filter((o) => o.id !== c.id).map((o) => `<a href="${coffeeUrl(o)}">${esc(o.name)}</a>`).join(' · ')}</p>
        </div>
      </div>
    </section>` : '';

  const tracks = c.tracks.map((t, i) => `
          <li class="cf-track${i === 0 ? ' cf-track--lead' : ''}"><span class="cf-track__title">${esc(t.title)}</span><span class="cf-track__artist">${esc(t.artists)}</span></li>`).join('');

  const minis = others.map((o) => `
          <li><a class="pl-mini" href="${coffeeUrl(o)}">${o.houseProcess ? '<span class="pl-mini__hpl">House process lot</span>' : ''}<img src="${cover(o)}" alt="" width="160" height="160" loading="lazy" decoding="async" /><span class="pl-mini__num">No. ${num(o)}</span><span class="pl-mini__name">${esc(o.farm)}</span><span class="pl-mini__process">${esc(o.process)}</span></a></li>`).join('');

  return head({
    title: `${esc(c.name)} · Volume 4 Side A · Roots &amp; Acre`,
    description,
    image: cover(c),
    url: coffeeUrl(c),
    canonical: coffeeUrl(c),
    scripts: scanScript,
    extraHead: `\n  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  }) + `
  <main>
    <section class="pl-hero">
      <div class="pl-hero__glow" style="background-image:url('${cover(c)}')" aria-hidden="true"></div>
      <span class="pl-hero__shape-circle" aria-hidden="true"></span>
      <span class="pl-hero__shape-quarter" aria-hidden="true"></span>
      <div class="pl-hero__inner">
        <div class="pl-sleeve">
          <img class="pl-sleeve__cover" src="${cover(c)}" alt="Playlist cover for ${esc(c.name)}" width="720" height="720" />
          <span class="pl-sleeve__disc" aria-hidden="true"></span>
        </div>
        <div class="pl-hero__content">
          <div class="pl-eyebrow-row">
            <span class="hero__rule"></span>
            <span class="hero__eyebrow">Volume 4 · Side A · No. ${num(c)}</span>
          </div>${c.houseProcess ? `
          <a class="hpl-tag" href="#house-process">${MARK_ICON}<span>House process lot</span></a>` : ''}${c.soldOut ? `
          <span class="cf-soldout-tag"><span>Sold out</span></span>` : ''}
          <h1 class="pl-title">${esc(c.farm)} <strong>${esc(c.process)}</strong></h1>
          <p class="cf-notes">${c.tastingNotes.map((t) => esc(t).replace(/ /g, '&nbsp;')).join(' · ')}</p>
          <p class="pl-lede">${esc(c.fact)} Brew a cup, press play, and let the coffee and the music meet halfway.</p>
          <div class="cf-ctas" id="cf-ctas">
            <a class="btn btn--gold btn--lg" data-cta="buy" href="#buy">${c.soldOut ? 'Sold out: see why' : 'Buy this coffee'}</a>
            <a class="btn btn--ghost btn--lg pl-btn" data-cta="spotify" ${spotifyAttrs(c, 'playlist_open')}>${PLAY_ICON}Playlist on Spotify</a>
          </div>
          <script>
            /* Scanned the QR on the card (/playlist/${c.id} forwards here with ?src=qr):
               they already have the coffee, so the playlist leads. A sold-out
               coffee always leads with the playlist. */
            (function () {
              if (!${c.soldOut ? 'true' : `/[?&]src=qr\\b/.test(location.search)`}) return;
              var box = document.getElementById('cf-ctas');
              var buy = box.querySelector('[data-cta=buy]'), sp = box.querySelector('[data-cta=spotify]');
              buy.className = 'btn btn--ghost btn--lg';
              sp.className = 'btn btn--gold btn--lg pl-btn';
              box.insertBefore(sp, buy);
            })();
          </script>
        </div>
      </div>
    </section>

    <div class="torn torn--dark-to-paper" aria-hidden="true"></div>

    <section class="cf-story">
      <div class="cf-story__inner">
        <div>
          <p class="eyebrow">Roaster’s notes</p>
          <h2>${strongify(c.heading)}</h2>
          ${c.notes.filter(Boolean).map((p) => `<p class="cf-note">${esc(p)}</p>`).join('\n          ')}
          <p class="cf-note cf-note--pull">${esc(c.pull)}</p>
        </div>

        <aside class="cf-details" aria-label="Coffee details">
          <div class="cf-details__title">The coffee</div>
          <dl>
            <dt><span>Producer</span></dt><dd>${esc(c.details.producer)}</dd>
            <dt><span>Origin</span></dt><dd>${esc(c.details.origin)}</dd>
            <dt><span>Process</span></dt><dd>${esc(c.details.process).replace(/(\d+) days/, '$1&nbsp;days')}</dd>
            <dt><span>Varietal</span></dt><dd>${esc(c.details.varietal)}</dd>
            <dt><span>Elevation</span></dt><dd>${esc(c.details.elevation)}</dd>
            <dt><span>Tastes like</span></dt><dd>${esc(notesSentence)}</dd>
          </dl>
        </aside>
      </div>
    </section>
${hplPanel}
    <section class="cf-setlist">
      <div class="cf-setlist__inner">
        <div class="cf-setlist__head">
          <div>
            <p class="eyebrow">The drink-along</p>
            <h2>What’s on the playlist</h2>
          </div>
          <a class="btn btn--primary btn--md pl-btn cf-setlist__play" ${spotifyAttrs(c, 'playlist_open')}>${PLAY_ICON}Play all ${c.tracks.length}</a>
        </div>
        <ol class="cf-tracks">${tracks}
        </ol>
      </div>
    </section>
${buySection}

    <section class="pl-more cf-more">
      <div class="pl-more__inner">
        <p class="eyebrow">The rest of Side A</p>
        <h2>Eight more coffees, eight more playlists</h2>
        <ul class="pl-mini-grid">${minis}
        </ul>
        <p class="pl-more__all"><a class="btn btn--primary btn--md" href="/playlist/">See all nine</a></p>
      </div>
    </section>
  </main>
` + foot();
}

// ---- QR targets: forward to the coffee page -------------------------------------
function qrRedirect(c) {
  const to = `${coffeeUrl(c)}?src=qr`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(c.name)} · Roots &amp; Acre</title>
  <meta name="robots" content="noindex, follow" />
  <meta name="theme-color" content="#18312c" />
  <link rel="canonical" href="${ORIGIN}${coffeeUrl(c)}" />
  <meta http-equiv="refresh" content="0; url=${to}" />
  <script>location.replace(${JSON.stringify(to)});</script>
  <style>body{margin:0;background:#18312c;color:#ffecd3;font:16px/1.6 Mulish,system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center}a{color:#ffc06d}</style>
</head>
<body>
  <!-- Printed on the Volume 4 Side A card No. ${num(c)}. Never delete this file. -->
  <p>Opening ${esc(c.name)}…<br /><a href="${to}">Tap here if nothing happens</a></p>
</body>
</html>
`;
}

// ---- Directory: every Side A coffee (link in bio) -------------------------------
function hub() {
  const items = COFFEES.map((c) => `
          <li class="pl-card">
            <a class="pl-card__cover" href="${coffeeUrl(c)}" aria-label="${esc(c.name)}: roaster's notes and playlist">
              ${c.houseProcess ? '<span class="pl-mini__hpl">House process lot</span>' : ''}<img src="${cover(c)}" alt="" width="360" height="360" loading="lazy" decoding="async" />
            </a>
            <div class="pl-card__body">
              <span class="pl-card__num">No. ${num(c)}</span>
              <h3 class="pl-card__name"><a href="${coffeeUrl(c)}">${esc(c.farm)}</a></h3>
              <p class="pl-card__process">${esc(c.process)}</p>
              <div class="pl-card__actions">
                <a class="btn btn--primary btn--sm pl-card__btn" ${spotifyAttrs(c, 'playlist_hub_open')}>${PLAY_ICON}Play</a>
                <a class="pl-card__more" href="${coffeeUrl(c)}">Notes <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </li>`).join('');

  return head({
    title: 'Volume 4 · Side A: nine coffees, nine playlists · Roots &amp; Acre',
    description: 'Nine coffees, nine drink-along playlists. Roaster’s notes, playlists and where to buy every Roots & Acre Volume 4 · Side A coffee.',
    image: '/assets/images/playlist/side-a.jpg',
    url: '/playlist/',
    canonical: '/playlist/',
    navLink: ['/', 'Visit the site'],
  }) + `
  <main>
    <section class="pl-hero pl-hero--hub">
      <div class="pl-hero__glow" style="background-image:url('/assets/images/playlist/side-a.jpg')" aria-hidden="true"></div>
      <span class="pl-hero__shape-circle" aria-hidden="true"></span>
      <span class="pl-hero__shape-quarter" aria-hidden="true"></span>
      <div class="pl-hero__inner">
        <div class="pl-sleeve">
          <img class="pl-sleeve__cover" src="/assets/images/playlist/side-a.jpg" alt="Volume 4 Side A playlist cover" width="720" height="720" />
          <span class="pl-sleeve__disc" aria-hidden="true"></span>
        </div>
        <div class="pl-hero__content">
          <div class="pl-eyebrow-row">
            <span class="hero__rule"></span>
            <span class="hero__eyebrow">Volume 4 · Side A</span>
          </div>
          <h1 class="pl-title">Drink <strong>along</strong></h1>
          <p class="pl-lede">Nine coffees, nine playlists. Every bag on Side A comes with its own soundtrack. Pick the one in your cup and press play, or open a coffee for its roaster’s notes.</p>
          <a class="btn btn--gold btn--lg pl-btn" href="#side-a">${PLAY_ICON}Choose a coffee</a>
        </div>
      </div>
    </section>

    <div class="torn torn--dark-to-paper" aria-hidden="true"></div>

    <section class="pl-more" id="side-a">
      <div class="pl-more__inner">
        <p class="eyebrow">The Side A tracklist</p>
        <h2>Nine coffees, nine playlists</h2>
        <ol class="pl-grid">${items}
        </ol>
      </div>
    </section>
  </main>
` + foot();
}

// ---- Write ----------------------------------------------------------------------
const write = (rel, html) => {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, html);
};

for (const c of COFFEES) {
  write(path.join('coffee', c.slug, 'index.html'), coffeePage(c));
  write(path.join('playlist', c.id, 'index.html'), qrRedirect(c));
  const shop = ['tokopedia', 'shopee'].filter((k) => !c.shop[k]);
  console.log(`wrote coffee/${c.slug}/  ←  playlist/${c.id}${c.houseProcess ? '  [house process]' : ''}${c.soldOut ? '  [SOLD OUT]' : ''}${shop.length ? `  (no ${shop.join('/')} listing URL yet: store front)` : ''}`);
}
write(path.join('playlist', 'index.html'), hub());
console.log('wrote playlist/index.html  (directory: all nine)');
