/* ============================================================
   ROOTS & ACRE — home page Side A shelf
   The nine sleeves sit in one row that scrolls sideways. This adds:
   - a soft fade on whichever edge has more covers behind it, and
   - previous/next arrow buttons (shown only when the row overflows),
   both kept in step with the scroll position. Without JS the row
   still scrolls; the buttons simply stay hidden.
   ============================================================ */
(function () {
  'use strict';
  var track = document.querySelector('.shelf__track');
  if (!track) return;
  var row = track.querySelector('.shelf__row');
  var prev = track.querySelector('.shelf__arrow--prev');
  var next = track.querySelector('.shelf__arrow--next');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function update() {
    var max = row.scrollWidth - row.clientWidth;
    var x = row.scrollLeft;
    var overflow = max > 4;
    track.classList.toggle('has-more-left', overflow && x > 4);
    track.classList.toggle('has-more-right', overflow && x < max - 4);
    prev.hidden = next.hidden = !overflow;
    prev.disabled = x <= 4;
    next.disabled = x >= max - 4;
  }
  function step(dir) {
    var card = row.querySelector('li');
    var w = card ? card.getBoundingClientRect().width + 20 : 188;
    var n = Math.max(1, Math.floor((row.clientWidth - 80) / w));
    row.scrollBy({ left: dir * n * w, behavior: reduce ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  row.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
})();
