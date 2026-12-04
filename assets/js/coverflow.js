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
    cards.forEach(function (card) { var img = card.querySelector('img'); if (img) img.draggable = false; });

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
    // Arrow keys anywhere on the page (not while typing in a field).
    document.addEventListener('keydown', function (e) {
      var t = e.target, tag = t && t.tagName;
      if (e.altKey || e.ctrlKey || e.metaKey || tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    });

    // Trackpad: a two-finger sideways swipe moves one panel; vertical scrolling is left alone.
    var wheelX = 0, wheelLock = false;
    stage.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelX += e.deltaX;
      if (Math.abs(wheelX) > 40) {
        go(current + (wheelX > 0 ? 1 : -1));
        wheelX = 0; wheelLock = true;
        setTimeout(function () { wheelLock = false; }, 450);
      }
    }, { passive: false });

    var startX = null, dragged = false;
    stage.addEventListener('pointerdown', function (e) { startX = e.clientX; dragged = false; });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) > 40) { dragged = true; go(current + (dx < 0 ? 1 : -1)); }
    });
    stage.addEventListener('click', function (e) { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    stage.addEventListener('pointercancel', function () { startX = null; });

    window.addEventListener('resize', layout);
    layout();
  });
})();
