/* Volume 4 playlist pages — open the Spotify APP, not the web player.
 *
 * Every Spotify link on /playlist/ is a plain https://open.spotify.com/… href
 * carrying data-spotify="<playlist id>". That href is the safe default: on iOS
 * Safari and Android Chrome a TAP on it already hands off to the installed app.
 * Two places where it doesn't, and which this script patches:
 *
 *  - Android (any browser, incl. Instagram's in-app one): swap to an intent://
 *    URL. Opens the app if installed, otherwise falls back to the web player.
 *  - iOS in-app browsers (Instagram, Facebook, TikTok, Threads, LINE…): these
 *    ignore universal links, so swap to the spotify: URI scheme. If the app
 *    isn't installed nothing can open, which is why every page also shows a
 *    plain "listen in your browser" link (data-spotify-web — never rewritten).
 *
 * Also sends the GA4 click event named in data-event (playlist_open /
 * playlist_hub_open) — same names as before the redesign so reports carry on.
 */
(function () {
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);
  var inApp = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Line\/|TikTok|musical_ly|BytedanceWebview|Threads|Twitter|Snapchat|Pinterest/i.test(ua);

  function appHref(id) {
    var web = 'https://open.spotify.com/playlist/' + id;
    if (android) {
      return 'intent://playlist/' + id + '#Intent;scheme=spotify;package=com.spotify.music;' +
             'S.browser_fallback_url=' + encodeURIComponent(web) + ';end';
    }
    if (ios && inApp) return 'spotify:playlist:' + id;
    return web;
  }

  var links = document.querySelectorAll('a[data-spotify]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    a.href = appHref(a.getAttribute('data-spotify'));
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
})();
