/* NY Strip — Cover Flow–style carousel.
   Without JavaScript the panels stay a plain horizontal scrolling row with their own captions. */
(function () {
  document.querySelectorAll('[data-coverflow]').forEach(function (root) {
    var stage = root.querySelector('.flow-stage');
    var cards = Array.prototype.slice.call(root.querySelectorAll('.flow-card'));
    if (!cards.length) return;
    root.classList.add('flow--live');

    var el = function (sel) { return root.querySelector(sel); };
    var prev = el('.flow-prev'), next = el('.flow-next');
    var info = { date: el('.flow-date'), label: el('.flow-label'), caption: el('.flow-caption'), open: el('.flow-open'), count: el('.flow-count') };
    var current = 0;

    function text(card, sel) { var n = card.querySelector(sel); return n ? n.textContent.trim() : ''; }

    function layout() {
      var w = cards[0].offsetWidth;
      cards.forEach(function (card, k) {
        var o = k - current, a = Math.abs(o), s = o < 0 ? -1 : 1;
        var x = o === 0 ? 0 : s * (w * 0.58 + (a - 1) * w * 0.2);
        var z = o === 0 ? 0 : -w * 0.4;
        var r = o === 0 ? 0 : -s * 60;
        card.style.transform = 'translateX(-50%) translateX(' + x + 'px) translateZ(' + z + 'px) rotateY(' + r + 'deg)';
        card.style.zIndex = String(100 - a);
        card.style.opacity = a > 4 ? '0' : '1';
        card.style.pointerEvents = a > 4 ? 'none' : '';
        card.classList.toggle('is-current', o === 0);
        card.setAttribute('aria-hidden', o === 0 ? 'false' : 'true');
        var link = card.querySelector('a');
        if (link) link.tabIndex = o === 0 ? 0 : -1;
      });
      var c = cards[current];
      info.date.textContent = text(c, '.fc-date');
      info.label.textContent = text(c, '.fc-label');
      info.caption.textContent = text(c, '.fc-caption');
      info.caption.hidden = !info.caption.textContent;
      info.open.href = c.querySelector('a').getAttribute('href');
      info.count.textContent = (current + 1) + ' / ' + cards.length;
      prev.disabled = current === 0;
      next.disabled = current === cards.length - 1;
    }

    function go(n) {
      var target = Math.max(0, Math.min(cards.length - 1, n));
      if (target === current) return;
      current = target;
      layout();
    }

    cards.forEach(function (card, k) {
      card.addEventListener('click', function (e) {
        if (k !== current) { e.preventDefault(); go(k); }   // side panel: bring it to the front
      });                                                    // front panel: follow the link to full size
    });
    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    });

    var startX = null;
    stage.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener('pointercancel', function () { startX = null; });

    window.addEventListener('resize', layout);
    layout();
  });
})();
