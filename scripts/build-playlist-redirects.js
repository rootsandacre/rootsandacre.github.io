#!/usr/bin/env node
/**
 * Volume 4 Side A — playlist pages.
 *
 * The coffee cards carry a QR to https://rootsandacre.com/playlist/v4aN
 * (v4a = Volume 4 Side A, N = card number 1–9). Each URL is a landing page with
 * that coffee's playlist cover and one big "Open in Spotify" button. Because the
 * QR holds OUR address, the destination can change later (other platform) without
 * reprinting a card — edit PLAYLISTS below and re-run.
 *
 * Why a button and not an automatic redirect: iOS (and Android Chrome) only hand
 * a link to the installed Spotify app when a person TAPS it. A script/timer
 * redirect counts as "untrusted" and just loads the web page in the browser.
 * Buttons link to open.spotify.com/…?go=1; js/playlist.js swaps in an intent://
 * URL on Android only. Never use the spotify: scheme — Instagram on iOS shows
 * "page failed to load" for it. See the notes in js/playlist.js.
 *
 *   node scripts/build-playlist-redirects.js
 *
 * Writes playlist/v4a1/index.html … playlist/v4a9/index.html, plus the hub page
 * playlist/index.html (all nine playlists — the Instagram bio link).
 * GitHub Pages serves /playlist/v4a1 (no slash) by redirecting to /playlist/v4a1/.
 * These pages are noindex and are NOT in sitemap.xml. GA4 events: playlist_scan
 * (page opened = a scan), playlist_open (button tapped), playlist_hub_open (hub).
 *
 * Styling: the "PLAYLIST PAGES" block at the end of css/styles.css.
 * Covers: assets/images/playlist/v4aN.jpg + side-a.jpg — 720px web copies of
 * Content/volume-4-record-drop/side-a/playlist-covers/ (1080px originals). If a
 * cover changes, re-export with:  sips -Z 720 -s formatOptions 80 <src> --out <dest>
 *
 * Playlist links verified 4 Dec 2026: Content/volume-4-record-drop/side-a/spotify-codes/README.md
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SITE = require('./site-facts.js');

// Same cache-busting as build-pages.js: a content hash in the query string, so a
// CSS/JS change can't be served stale against fresh HTML. Re-run after editing
// css/styles.css or js/playlist.js.
const ROOT = path.join(__dirname, '..');
const v = (rel) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 8);
const GA4 = (SITE.SITE || SITE).ga4Id || SITE.ga4Id;
const ORIGIN = (SITE.SITE || SITE).origin || 'https://rootsandacre.com';

// `coffee` stays exactly as before: it is the GA4 event value and matches the
// Spotify playlist title. `farm` / `process` are just for display.
const PLAYLISTS = {
  v4a1: { coffee: 'Finca Suprapto – VST Natural',      farm: 'Finca Suprapto', process: 'VST Natural',              spotify: '1RZgt4lYzKrkPljsA0o4sI' },
  v4a2: { coffee: 'Gedong Alas – 45 Natural',          farm: 'Gedong Alas',    process: '45 Natural',               spotify: '7yA3pQAfj1u45rxyTR0cIU' },
  v4a3: { coffee: 'Pandansari – HSN',                  farm: 'Pandansari',     process: 'Hermetically Sealed Natural', spotify: '6Nx2c1RXTwhzIkgMDGmGPG' },
  v4a4: { coffee: 'Gedong Alas – Hybrid Mossto Honey', farm: 'Gedong Alas',    process: 'Hybrid Mossto Honey',      spotify: '3OUWYDgeVOjdiFjrY6eRq5' },
  v4a5: { coffee: 'Nikami – O.X. Natural',             farm: 'Nikami',         process: 'O.X. Natural',             spotify: '0EJabDcO7stFxm0QI0E2RB' },
  v4a6: { coffee: 'Bunge Lungi – HSN',                 farm: 'Bunge Lungi',    process: 'Hermetically Sealed Natural', spotify: '7IxtPsfLflxv4jqWZFrG3r' },
  v4a7: { coffee: 'Gedong Alas – Hybrid Wash',         farm: 'Gedong Alas',    process: 'Hybrid Wash',              spotify: '1zEnZ8d75PSwn2TqCvt03D' },
  v4a8: { coffee: 'Pandansari – Submerged Natural',    farm: 'Pandansari',     process: 'Submerged Natural',        spotify: '1KT0kxCRSgIRTQcuTtiCTB' },
  v4a9: { coffee: 'Gedong Alas – HSN',                 farm: 'Gedong Alas',    process: 'Hermetically Sealed Natural', spotify: '2nmZJwyGeWhOgbaJReqEkU' },
};

const SP = 'https://open.spotify.com/playlist/';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (id) => id.replace('v4a', '').padStart(2, '0');
const cover = (id) => `/assets/images/playlist/${id}.jpg`;

const PLAY_ICON = `<svg class="pl-btn__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`;

function head({ title, description, image, url, scanEvent, navLink = ['/playlist/', 'Side A playlists'] }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#18312c" />
  <meta property="og:type" content="music.playlist" />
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
    gtag('config', '${GA4}');${scanEvent ? `\n    ${scanEvent}` : ''}
  </script>
</head>
<body class="pl-page">
  <header class="site-nav">
    <div class="site-nav__inner">
      <a class="site-nav__brand" href="/">
        <img src="/assets/symbol.svg" alt="Roots and Acre" />
        <span class="site-nav__wordmark">Roots &amp; Acre</span>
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
        <a href="${esc(SITE.instagram || 'https://www.instagram.com/rootsandacre/')}" target="_blank" rel="noopener">Instagram</a>
        <a href="/playlist/">All Side A playlists</a>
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

function spotifyAttrs(id, p, event) {
  return `href="${SP}${p.spotify}?go=1" data-spotify="${p.spotify}" data-event="${event}" data-playlist="${id}" data-coffee="${esc(p.coffee)}"`;
}

// ---- One page per coffee (QR target) -----------------------------------------
function page(id, p) {
  const others = Object.entries(PLAYLISTS).filter(([k]) => k !== id).map(([k, o]) => `
          <li>
            <a class="pl-mini" href="/playlist/${k}/">
              <img src="${cover(k)}" alt="" width="160" height="160" loading="lazy" decoding="async" />
              <span class="pl-mini__num">No. ${num(k)}</span>
              <span class="pl-mini__name">${esc(o.farm)}</span>
              <span class="pl-mini__process">${esc(o.process)}</span>
            </a>
          </li>`).join('');

  return head({
    title: `${esc(p.farm)} · ${esc(p.process)} — drink-along playlist · Roots &amp; Acre`,
    description: `The drink-along playlist for ${p.farm} ${p.process}, No. ${num(id)} of Roots & Acre Volume 4 · Side A.`,
    image: cover(id),
    url: `/playlist/${id}/`,
    scanEvent: `gtag('event', 'playlist_scan', { playlist_id: '${id}', coffee: ${JSON.stringify(p.coffee)} });`,
  }) + `
  <main>
    <section class="pl-hero">
      <div class="pl-hero__glow" style="background-image:url('${cover(id)}')" aria-hidden="true"></div>
      <span class="pl-hero__shape-circle" aria-hidden="true"></span>
      <span class="pl-hero__shape-quarter" aria-hidden="true"></span>
      <div class="pl-hero__inner">
        <div class="pl-sleeve">
          <img class="pl-sleeve__cover" src="${cover(id)}" alt="Playlist cover for ${esc(p.farm)} ${esc(p.process)}" width="720" height="720" />
          <span class="pl-sleeve__disc" aria-hidden="true"></span>
        </div>
        <div class="pl-hero__content">
          <div class="pl-eyebrow-row">
            <span class="hero__rule"></span>
            <span class="hero__eyebrow">Volume 4 · Side A · No. ${num(id)}</span>
          </div>
          <h1 class="pl-title">${esc(p.farm)}<strong>${esc(p.process)}</strong></h1>
          <p class="pl-lede">Your drink-along playlist is ready. Brew a cup, press play, and let the coffee and the music meet halfway.</p>
          <a class="btn btn--gold btn--lg pl-btn" ${spotifyAttrs(id, p, 'playlist_open')}>${PLAY_ICON}Open in Spotify</a>
          <p class="pl-fallback">No Spotify app? <a href="${SP}${p.spotify}" data-spotify-web target="_blank" rel="noopener">Listen in your browser</a></p>
        </div>
      </div>
    </section>

    <div class="torn torn--dark-to-paper" aria-hidden="true"></div>

    <section class="pl-more">
      <div class="pl-more__inner">
        <p class="eyebrow">The rest of Side A</p>
        <h2>Eight more coffees, eight more playlists</h2>
        <ul class="pl-mini-grid">${others}
        </ul>
        <p class="pl-more__all"><a class="btn btn--primary btn--md" href="/playlist/">See all nine</a></p>
      </div>
    </section>
  </main>
` + foot();
}

// ---- Hub page: every Side A playlist (link in bio) ---------------------------
function hub() {
  const items = Object.entries(PLAYLISTS).map(([id, p]) => `
          <li class="pl-card">
            <a class="pl-card__cover" ${spotifyAttrs(id, p, 'playlist_hub_open')} aria-label="Open ${esc(p.farm)} ${esc(p.process)} in Spotify">
              <img src="${cover(id)}" alt="" width="360" height="360" loading="lazy" decoding="async" />
              <span class="pl-card__play" aria-hidden="true">${PLAY_ICON}</span>
            </a>
            <div class="pl-card__body">
              <span class="pl-card__num">No. ${num(id)}</span>
              <h3 class="pl-card__name">${esc(p.farm)}</h3>
              <p class="pl-card__process">${esc(p.process)}</p>
              <a class="btn btn--primary btn--sm pl-card__btn" ${spotifyAttrs(id, p, 'playlist_hub_open')}>${PLAY_ICON}Play</a>
            </div>
          </li>`).join('');

  return head({
    title: 'Volume 4 · Side A playlists — Roots &amp; Acre',
    description: 'Nine coffees, nine drink-along playlists. Roots & Acre Volume 4 · Side A.',
    image: '/assets/images/playlist/side-a.jpg',
    url: '/playlist/',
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
          <p class="pl-lede">Nine coffees, nine playlists. Every bag on Side A comes with its own soundtrack. Pick the one in your cup and press play.</p>
          <a class="btn btn--gold btn--lg pl-btn" href="#side-a">${PLAY_ICON}Choose a playlist</a>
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

for (const [id, p] of Object.entries(PLAYLISTS)) {
  const dir = path.join(__dirname, '..', 'playlist', id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(id, p));
  console.log('wrote playlist/' + id + '/index.html  →  ' + SP + p.spotify);
}
fs.writeFileSync(path.join(__dirname, '..', 'playlist', 'index.html'), hub());
console.log('wrote playlist/index.html  (hub: all nine)');
