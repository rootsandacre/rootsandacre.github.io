/* Volume 4 playlist pages — hand off to the Spotify app where the platform allows.
 *
 * Every Spotify button on /playlist/ is a plain https://open.spotify.com/…?go=1
 * href carrying data-spotify="<playlist id>". That href is what iOS gets
 * everywhere, Instagram's in-app browser included:
 *
 *  - iOS Safari: a TAP on an open.spotify.com link opens the installed app.
 *  - iOS in-app browsers (Instagram, Facebook, TikTok…): they keep links inside
 *    their own web view, so the best we can do is Spotify's web page (play there,
 *    or tap through to the app). Do NOT use the spotify: URI scheme here —
 *    Instagram on iOS rejects it with a "page failed to load" error (Dec 2026).
 *    `?go=1` is an undocumented Spotify parameter said to push toward the app;
 *    harmless if ignored.
 *
 * Android only (any browser, incl. Instagram's in-app one): swap to an intent://
 * URL. Opens the app if installed, otherwise falls back to the web player.
 *
 * Also sends the GA4 click event named in data-event (playlist_open /
 * playlist_hub_open) — same names as before the redesign so reports carry on.
 */
(function () {
  var android = /Android/i.test(navigator.userAgent || '');

  var links = document.querySelectorAll('a[data-spotify]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (android) {
      var id = a.getAttribute('data-spotify');
      a.href = 'intent://playlist/' + id + '#Intent;scheme=spotify;package=com.spotify.music;' +
               'S.browser_fallback_url=' + encodeURIComponent('https://open.spotify.com/playlist/' + id) + ';end';
    }
    a.addEventListener('click', function () {
      var ev = this.getAttribute('data-event');
      if (ev && typeof window.gtag === 'function') {
        window.gtag('event', ev, {
          playlist_id: this.getAttribute('data-playlist'),
          coffee: this.getAttribute('data-coffee'),
          transport_type: 'beacon'
        });
      }
    });
  }

  // Buy buttons on the coffee pages: coffee_buy_click, param channel =
  // tokopedia / shopee / whatsapp.
  var buys = document.querySelectorAll('a[data-buy]');
  for (var j = 0; j < buys.length; j++) {
    buys[j].addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'coffee_buy_click', {
          channel: this.getAttribute('data-buy'),
          playlist_id: this.getAttribute('data-playlist'),
          coffee: this.getAttribute('data-coffee'),
          transport_type: 'beacon'
        });
      }
    });
  }
})();
