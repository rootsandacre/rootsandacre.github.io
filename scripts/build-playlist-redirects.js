#!/usr/bin/env node
/**
 * Volume 4 Side A — playlist redirect pages.
 *
 * The coffee cards carry a QR to https://rootsandacre.com/playlist/v4aN
 * (v4a = Volume 4 Side A, N = card number 1–9). Each URL is a tiny page with one
 * big "Open in Spotify" button for that coffee's playlist. Because the QR holds
 * OUR address, the destination can change later (landing page, other platform)
 * without reprinting a card — edit PLAYLISTS below and re-run.
 *
 * Why a button and not an automatic redirect: iOS (and Android Chrome) only hand
 * a link to the installed Spotify app when a person TAPS it. A script/timer
 * redirect counts as "untrusted" and just loads the web page in the browser.
 *
 *   node scripts/build-playlist-redirects.js
 *
 * Writes playlist/v4a1/index.html … playlist/v4a9/index.html, plus the hub page
 * playlist/index.html (all nine playlists in one list — the Instagram bio link).
 * GitHub Pages serves /playlist/v4a1 (no slash) by redirecting to /playlist/v4a1/.
 * These pages are noindex and are NOT in sitemap.xml. GA4 events: playlist_scan
 * (page opened = a scan) and playlist_open (button tapped), per coffee.
 *
 * Playlist links verified 4 Dec 2026: Content/volume-4-record-drop/side-a/spotify-codes/README.md
 */
const fs = require('fs');
const path = require('path');
const SITE = require('./site-facts.js');
const GA4 = (SITE.SITE || SITE).ga4Id || SITE.ga4Id;

const SP = 'https://open.spotify.com/playlist/';
const PLAYLISTS = {
  v4a1: { coffee: 'Finca Suprapto – VST Natural',          url: SP + '1RZgt4lYzKrkPljsA0o4sI' },
  v4a2: { coffee: 'Gedong Alas – 45 Natural',              url: SP + '7yA3pQAfj1u45rxyTR0cIU' },
  v4a3: { coffee: 'Pandansari – HSN',                      url: SP + '6Nx2c1RXTwhzIkgMDGmGPG' },
  v4a4: { coffee: 'Gedong Alas – Hybrid Mossto Honey',     url: SP + '3OUWYDgeVOjdiFjrY6eRq5' },
  v4a5: { coffee: 'Nikami – O.X. Natural',                 url: SP + '0EJabDcO7stFxm0QI0E2RB' },
  v4a6: { coffee: 'Bunge Lungi – HSN',                     url: SP + '7IxtPsfLflxv4jqWZFrG3r' },
  v4a7: { coffee: 'Gedong Alas – Hybrid Wash',             url: SP + '1zEnZ8d75PSwn2TqCvt03D' },
  v4a8: { coffee: 'Pandansari – Submerged Natural',        url: SP + '1KT0kxCRSgIRTQcuTtiCTB' },
  v4a9: { coffee: 'Gedong Alas – HSN',                     url: SP + '2nmZJwyGeWhOgbaJReqEkU' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function page(id, { coffee, url }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Opening the playlist — Roots &amp; Acre</title>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#28544b" />
  <link rel="icon" href="/assets/symbol.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/assets/fonts/fonts.css" />
  <link rel="stylesheet" href="/css/styles.css" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4}');
    gtag('event', 'playlist_scan', { playlist_id: '${id}', coffee: ${JSON.stringify(coffee)} });
    function opened(){ gtag('event', 'playlist_open', { playlist_id: '${id}', coffee: ${JSON.stringify(coffee)}, transport_type: 'beacon' }); }
  </script>
</head>
<body>
  <main style="text-align:center; padding: clamp(56px, 12vw, 120px) 24px;">
    <img src="/assets/symbol.svg" alt="Roots and Acre" width="56" height="56" />
    <p style="margin:24px 0 4px; font-family:'Josefin Sans',sans-serif; letter-spacing:.14em; text-transform:uppercase; font-size:13px; font-weight:600">Volume 4 · Side A</p>
    <h1 style="margin:0 0 8px">${esc(coffee)}</h1>
    <p style="margin:0 0 32px">Your drink-along playlist is ready.</p>
    <p><a class="btn btn--lg btn--primary" href="${esc(url)}" onclick="opened()">Open in Spotify</a></p>
    <p style="margin-top:20px; font-size:14px">No Spotify app? It plays in your browser too.</p>
  </main>
</body>
</html>
`;
}

for (const [id, p] of Object.entries(PLAYLISTS)) {
  const dir = path.join(__dirname, '..', 'playlist', id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(id, p));
  console.log('wrote playlist/' + id + '/index.html  →  ' + p.url);
}

// ---- Hub page: every Side A playlist in one list (link in bio) -----------------
function hub() {
  const items = Object.entries(PLAYLISTS).map(([id, p], i) => `
      <li style="margin:0 0 12px">
        <a class="btn btn--lg btn--primary" style="display:block; max-width:420px; margin:0 auto" href="${esc(p.url)}"
           onclick="gtag('event','playlist_hub_open',{playlist_id:'${id}',coffee:${esc(JSON.stringify(p.coffee))},transport_type:'beacon'})">${i + 1}. ${esc(p.coffee)}</a>
      </li>`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Volume 4 Side A playlists — Roots &amp; Acre</title>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#28544b" />
  <link rel="icon" href="/assets/symbol.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/assets/fonts/fonts.css" />
  <link rel="stylesheet" href="/css/styles.css" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4}');
  </script>
</head>
<body>
  <main style="text-align:center; padding: clamp(48px, 10vw, 96px) 24px;">
    <img src="/assets/symbol.svg" alt="Roots and Acre" width="56" height="56" />
    <p style="margin:24px 0 4px; font-family:'Josefin Sans',sans-serif; letter-spacing:.14em; text-transform:uppercase; font-size:13px; font-weight:600">Volume 4 · Side A</p>
    <h1 style="margin:0 0 8px">Drink along</h1>
    <p style="margin:0 0 32px">Nine coffees, nine playlists. Pick one and press play.</p>
    <ol style="list-style:none; margin:0; padding:0">${items}
    </ol>
  </main>
</body>
</html>
`;
}
fs.writeFileSync(path.join(__dirname, '..', 'playlist', 'index.html'), hub());
console.log('wrote playlist/index.html  (hub: all nine)');
