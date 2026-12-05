/* Turns the two card grids into horizontal rails: drag, swipe, wheel, arrows, RTL-aware. */
(function () {
  function isRTL(el) { return getComputedStyle(el).direction === 'rtl'; }
  function svg(d) {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }

  function init(id) {
    var el = document.getElementById(id);
    if (!el || el.dataset.rail) return;
    el.dataset.rail = '1';
    el.classList.add('cards-rail');
    el.setAttribute('tabindex', '0');

    var wrap = document.createElement('div');
    wrap.className = 'rail-wrap';
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);

    var prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'rail-btn prev'; prev.setAttribute('aria-label', 'Previous');
    prev.innerHTML = svg('M15 5l-7 7 7 7');
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'rail-btn next'; next.setAttribute('aria-label', 'Next');
    next.innerHTML = svg('M9 5l7 7-7 7');
    wrap.appendChild(prev); wrap.appendChild(next);

    function step() {
      var c = el.querySelector('.card');
      var gap = parseFloat(getComputedStyle(el).columnGap) || 16;
      return (c ? c.getBoundingClientRect().width : 320) + gap;
    }
    function maxScroll() { return Math.max(0, el.scrollWidth - el.clientWidth); }
    function pos() { return isRTL(el) ? -el.scrollLeft : el.scrollLeft; }

    function go(dir) {
      var s = step() * dir;
      el.scrollBy({ left: isRTL(el) ? -s : s, behavior: 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });

    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    });

    var down = false, startX = 0, startScroll = 0, moved = 0;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = 0; startX = e.clientX; startScroll = el.scrollLeft;
      el.classList.add('dragging');
    });
    el.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = isRTL(el) ? startScroll + dx : startScroll - dx;
    });
    function end() { down = false; el.classList.remove('dragging'); }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', end);
    el.addEventListener('click', function (e) {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var d = e.deltaY, p = pos(), max = maxScroll();
      if ((d > 0 && p >= max - 1) || (d < 0 && p <= 1)) return;
      e.preventDefault();
      el.scrollLeft += isRTL(el) ? -d : d;
    }, { passive: false });

    function update() {
      var p = pos(), max = maxScroll();
      prev.disabled = p <= 2;
      next.disabled = p >= max - 2;
      wrap.classList.toggle('at-start', p <= 2);
      wrap.classList.toggle('at-end', p >= max - 2);
    }
    el.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    setTimeout(update, 150);
    setTimeout(update, 1200);
  }

  function start() { init('webGrid'); init('appGrid'); }
  start();
  setTimeout(start, 400);
})();
