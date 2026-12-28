// Progressive enhancement only: every page is complete without this file.
(function () {
  var nav = document.querySelector('.nav');
  var onScroll = function () { nav && nav.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // The hero puzzle settles once it is on screen: what the game is, before
  // there are screenshots to show it.
  var board = document.querySelector('.board');
  if (board) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var solve = function () { board.classList.add('solved'); };
    if (still) solve(); else window.setTimeout(solve, 900);
  }

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
