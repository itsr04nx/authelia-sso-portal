/*!
 * RunUI Loader v1 — shared navigation loader and fetch progress bar.
 * No dependencies. Adds a top bar, an Authelia-style ring on page changes,
 * and a progress bar while the page fetches data. It never changes the
 * content of the app.
 */
(function (w, d) {
  'use strict';

  var overlay = null;
  var bar = null;
  var showTimer = null;
  var safetyTimer = null;
  var overlayOn = false;
  var barCount = 0;
  var pageLoadedAt = Date.now();

  function make(tag, cls) {
    var n = d.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  function ensure() {
    if (bar) return;
    bar = make('div', 'rui-ld-bar');
    overlay = make('div', 'rui-ld-overlay');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-live', 'polite');
    overlay.innerHTML =
      '<div class="rui-ld-ring" role="status" aria-label="Loading"></div>' +
      '<div class="rui-ld-label">Loading</div>';
    d.body.appendChild(bar);
    d.body.appendChild(overlay);
  }

  function barOn() {
    ensure();
    barCount += 1;
    bar.classList.add('is-on');
  }

  function barOff() {
    barCount = Math.max(0, barCount - 1);
    if (bar && barCount === 0 && !overlayOn) bar.classList.remove('is-on');
  }

  function showOverlay(immediate) {
    ensure();
    if (overlayOn) return;
    var run = function () {
      overlayOn = true;
      barCount += 1;
      bar.classList.add('is-on');
      overlay.classList.add('is-on');
      overlay.setAttribute('aria-hidden', 'false');
      clearTimeout(safetyTimer);
      safetyTimer = setTimeout(hideOverlay, 20000);
    };
    clearTimeout(showTimer);
    if (immediate) run();
    else showTimer = setTimeout(run, 140);
  }

  function hideOverlay() {
    clearTimeout(showTimer);
    clearTimeout(safetyTimer);
    if (!overlayOn) return;
    overlayOn = false;
    overlay.classList.remove('is-on');
    overlay.setAttribute('aria-hidden', 'true');
    barCount = Math.max(0, barCount - 1);
    if (barCount === 0) bar.classList.remove('is-on');
  }

  function isNavigable(a) {
    if (!a || !a.getAttribute) return false;
    if (a.hasAttribute('data-rui-no-loader')) return false;
    if (a.hasAttribute('download')) return false;
    var target = a.getAttribute('target');
    if (target && target !== '_self') return false;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#') return false;
    if (/^(mailto:|tel:|javascript:|blob:|data:)/i.test(href)) return false;
    var u;
    try { u = new URL(a.href, w.location.href); } catch (e) { return false; }
    if (u.origin !== w.location.origin) return false;
    if (u.pathname === w.location.pathname && u.search === w.location.search) return false;
    return true;
  }

  // Bubble phase: the app's own handlers run first, so a prevented click
  // (for example an inline action) never leaves the overlay on.
  d.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (isNavigable(a)) showOverlay(false);
  });

  // Opt-in for forms that do a full page submit.
  d.addEventListener('submit', function (e) {
    if (e.defaultPrevented) return;
    var f = e.target;
    if (f && f.hasAttribute && f.hasAttribute('data-rui-loader')) showOverlay(false);
  });

  w.addEventListener('pageshow', function (e) {
    if (e.persisted) hideOverlay();
  });
  w.addEventListener('load', function () {
    pageLoadedAt = Date.now();
    hideOverlay();
  });
  w.addEventListener('beforeunload', function () { clearTimeout(showTimer); });

  // Progress bar while the page fetches data (first 8 seconds after load only,
  // so background polling does not flash the bar).
  var nativeFetch = w.fetch;
  if (typeof nativeFetch === 'function') {
    w.fetch = function () {
      var track = Date.now() - pageLoadedAt < 8000;
      var settled = false;
      function done() {
        if (!track || settled) return;
        settled = true;
        barOff();
      }
      if (track) {
        barOn();
        // Streaming responses (chat) must not hold the bar on.
        setTimeout(done, 6000);
      }
      var p;
      try {
        p = nativeFetch.apply(this, arguments);
      } catch (err) {
        done();
        throw err;
      }
      if (p && typeof p.then === 'function') {
        p.then(done, done);
      } else {
        done();
      }
      return p;
    };
  }

  w.RuiLoader = {
    show: function () { showOverlay(false); },
    showNow: function () { showOverlay(true); },
    hide: hideOverlay
  };
})(window, document);
