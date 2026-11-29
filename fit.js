/* Arzino · Sarrafino · admin · sales page — screen fit and text size (one file shared by every page; load it in <head> before the CSS).
   1) A phone in "desktop site" mode (or an installed app that inherited it) lays the page out ~980px wide on a ~400px screen,
      so everything looks tiny. Then the whole page is zoomed so it is laid out and read like on a phone.
   2) The text size the user picks (🔠, 90%–200%) zooms the whole page: text, buttons and boxes grow together.
   3) The layout width after zoom is published as classes on <html>: w1000 · w860 · w760 … w350 (= "at most that many px wide"),
      because CSS @media rules cannot see the zoom. --vh / --vw hold 1% of the visible height/width in zoomed CSS px. */
(function () {
  var H = document.documentElement, KEY = 'kia.fs';
  var STEPS = [1000, 880, 860, 760, 720, 640, 600, 560, 520, 480, 420, 400, 380, 360, 350, 320, 300];
  function pref() { var u = 1; try { u = parseFloat(localStorage.getItem(KEY)) || 1; } catch (e) {} return Math.min(Math.max(u, 0.8), 2); }
  function fit() {
    var cw = H.clientWidth || innerWidth, z = 1;
    var sw = Math.min(screen.width || cw, screen.height || cw);
    var touch = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || 'ontouchstart' in window;
    var phone = touch && sw && sw < 600;
    if (phone && cw > sw * 1.3) z = cw / sw;               // desktop-site mode on a phone
    var base = z, cap = phone ? Math.max(cw / 280, cw / sw) : 9;
    window.__fsMax = Math.max(1, cap / base);                // largest text size this screen can take
    z = z * pref();                                          // text size chosen by the user
    // phones: keep at least ~280px of layout width, or rows start to overflow
    z = Math.min(z, cap);
    z = Math.round(z * 1000) / 1000;
    H.style.zoom = z === 1 ? '' : String(z);
    H.style.setProperty('--iz', String(1 / z));         // canvas widgets (the chart) cancel the zoom so touch/mouse positions stay exact
    H.style.setProperty('--vh', (innerHeight / z / 100) + 'px');
    H.style.setProperty('--vw', (cw / z / 100) + 'px');
    var w = cw / z;
    for (var i = 0; i < STEPS.length; i++) H.classList.toggle('w' + STEPS[i], w <= STEPS[i]);
    H.classList.toggle('zoomed', z !== 1);
    H.classList.toggle('touch', !!touch);
    window.__zoom = z;
  }
  fit();
  addEventListener('resize', fit);
  addEventListener('orientationchange', function () { setTimeout(fit, 250); });
  addEventListener('pageshow', fit);

  /* ---------------------------------------------------------------- text size: FS.btn() → 🔠 button, FS.open() → picker */
  var SIZES = [0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.75, 2];
  var TX = {
    fa: ['اندازه متن', 'کل برنامه (متن، دکمه‌ها و کادرها) با هم بزرگ یا کوچک می‌شود. فقط روی همین دستگاه ذخیره می‌شود و در ارزینو، صرافینو و پنل‌ها یکی است.', 'عادی', 'بستن', 'کوچک‌تر', 'بزرگ‌تر', 'این صفحه‌نمایش تا {p} جا دارد؛ بزرگ‌تر از آن، کادرها از صفحه بیرون می‌زنند.'],
    tr: ['Yazı boyutu', 'Tüm uygulama (yazı, düğmeler, kutular) birlikte büyür veya küçülür. Sadece bu cihazda saklanır; Arzino, Sarrafino ve panellerde aynıdır.', 'Normal', 'Kapat', 'Küçült', 'Büyüt', 'Bu ekran en fazla {p} alır; daha büyüğünde kutular ekrandan taşar.'],
    en: ['Text size', 'The whole app (text, buttons and boxes) grows or shrinks together. Saved on this device only, and shared by Arzino, Sarrafino and the panels.', 'Normal', 'Close', 'Smaller', 'Larger', 'This screen fits up to {p}; larger would push boxes off the screen.'],
    ar: ['حجم النص', 'يكبر أو يصغر التطبيق كله (النص والأزرار والمربعات) معاً. يُحفظ على هذا الجهاز فقط، وهو نفسه في أرزينو وصرافينو واللوحات.', 'عادي', 'إغلاق', 'أصغر', 'أكبر', 'تتسع هذه الشاشة حتى {p}؛ الأكبر من ذلك يُخرج المربعات عن الشاشة.'],
  };
  function tx(i) { var l = (window.I18N && I18N.lang) || H.lang || 'fa'; return (TX[l] || TX.en)[i]; }
  var css = '.fsbtn{direction:ltr;white-space:nowrap;font-weight:900!important;font-size:15px!important;letter-spacing:-.5px;padding:0!important;width:38px;justify-content:center}' +
    '.fs-bg{position:fixed;inset:0;background:rgba(3,8,18,.5);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:9992}' +
    '.fs-box{position:fixed;left:0;right:0;margin:0 auto;top:50%;transform:translateY(-50%);width:min(430px,calc(var(--vw,1vw)*100 - 20px));box-sizing:border-box;z-index:9993;' +
    'background:var(--bg2,var(--card,#fff));color:var(--text,#0b1324);border:1px solid var(--line,#dce4ee);border-radius:22px;padding:16px;box-shadow:0 30px 70px rgba(0,0,0,.35);font-family:Vazirmatn,Tahoma,sans-serif;text-align:start}' +
    '.fs-box h3{margin:0 0 10px;font-size:18px;display:flex;align-items:center;gap:8px}' +
    '.fs-step{display:flex;align-items:center;gap:8px;margin-bottom:10px}.fs-step b{flex:1;text-align:center;font-size:24px;font-weight:900;direction:ltr}' +
    '.fs-step button{direction:ltr;width:52px;height:48px;border-radius:14px;border:1px solid var(--line,#dce4ee);background:var(--soft,var(--chip,#f2f6fb));color:inherit;font:900 18px Vazirmatn,Tahoma,sans-serif;cursor:pointer}' +
    '.fs-step button:disabled{opacity:.35}' +
    '.fs-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}' +
    '.fs-chips button{min-height:44px;border-radius:12px;border:1px solid var(--line,#dce4ee);background:transparent;color:inherit;font:800 15px Vazirmatn,Tahoma,sans-serif;cursor:pointer;direction:ltr}' +
    '.fs-chips button:disabled{opacity:.3;cursor:default}.fs-chips button.on{background:linear-gradient(145deg,#0a7f60,#19c79b);color:#fff;border-color:transparent}' +
    '.fs-hint{font-size:13px;line-height:1.8;color:var(--muted,#5b6b82);margin:10px 0 0}' +
    '.fs-x{display:block;width:100%;margin-top:12px;border:0;border-radius:14px;padding:12px;font:800 15px Vazirmatn,Tahoma,sans-serif;background:linear-gradient(145deg,#0fa47a,#19c79b);color:#fff;cursor:pointer}';
  function addCss() { if (document.getElementById('fsCss')) return; var s = document.createElement('style'); s.id = 'fsCss'; s.textContent = css; (document.head || H).appendChild(s); }
  var FS = {
    sizes: SIZES,
    get: function () { return pref(); },
    set: function (v) {
      v = Math.min(Math.max(Number(v) || 1, 0.8), 2);
      try { if (v === 1) localStorage.removeItem(KEY); else localStorage.setItem(KEY, String(v)); } catch (e) {}
      fit(); dispatchEvent(new Event('resize')); dispatchEvent(new CustomEvent('fschange', {detail: v}));
      if (document.getElementById('fsBox')) FS.draw();
    },
    step: function (d) { var v = Math.min(FS.get(), FS.max()), i = 0; for (var k = 0; k < SIZES.length; k++) if (Math.abs(SIZES[k] - v) < Math.abs(SIZES[i] - v)) i = k; i = Math.min(Math.max(i + d, 0), SIZES.length - 1); while (i > 0 && SIZES[i] > FS.max() + 0.01) i--; FS.set(SIZES[i]); },
    btn: function (extra) {
      var tt = tx(0);
      return '<button type="button" class="ibtn fsbtn ' + (extra || '') + '" data-fsbtn title="' + tt + '" aria-label="' + tt + '"><span>A<small style="font-size:.7em">A</small></span></button>';
    },
    max: function () { return window.__fsMax || 2; },
    pct: function (x) { return Math.round(x * 100) + '%'; },
    draw: function () {
      var b = document.getElementById('fsBox'); if (!b) return;
      var v = Math.min(FS.get(), FS.max());
      b.innerHTML = '<h3>🔠 ' + tx(0) + '</h3>' +
        '<div class="fs-step"><button type="button" data-fsd="-1" aria-label="' + tx(4) + '" ' + (v <= SIZES[0] ? 'disabled' : '') + '>A−</button><b>' + FS.pct(v) + '</b>' +
        '<button type="button" data-fsd="1" aria-label="' + tx(5) + '" ' + (v >= Math.min(SIZES[SIZES.length - 1], FS.max()) - 0.01 ? 'disabled' : '') + '>A+</button></div>' +
        '<div class="fs-chips">' + SIZES.map(function (x) { return '<button type="button" data-fsv="' + x + '" class="' + (Math.abs(x - v) < 0.01 ? 'on' : '') + '"' + (x > FS.max() + 0.01 ? ' disabled' : '') + '>' + FS.pct(x) + (x === 1 ? ' · ' + tx(2) : '') + '</button>'; }).join('') + '</div>' +
        (FS.max() < 2 ? '<p class="fs-hint">📱 ' + tx(6).replace('{p}', FS.pct(FS.max())) + '</p>' : '') +
        '<p class="fs-hint">' + tx(1) + '</p><button type="button" class="fs-x" data-fsx>' + tx(3) + '</button>';
    },
    open: function () {
      addCss(); if (document.getElementById('fsBox')) return;
      var bg = document.createElement('div'); bg.className = 'fs-bg'; bg.id = 'fsBg';
      var b = document.createElement('div'); b.className = 'fs-box'; b.id = 'fsBox'; b.setAttribute('role', 'dialog');
      document.body.appendChild(bg); document.body.appendChild(b); FS.draw();
      if (window.NAV && NAV.opened) NAV.opened('fs', function () { FS.close(true); });
    },
    close: function (fromBack) {
      var a = document.getElementById('fsBox'), g = document.getElementById('fsBg'); if (a) a.remove(); if (g) g.remove();
      if (!fromBack && window.NAV && NAV.closed) NAV.closed('fs');
    },
    fit: fit,
  };
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement; if (!t) return;
    if (t.closest('[data-fsbtn]')) { e.preventDefault(); FS.open(); return; }
    var d = t.closest('[data-fsd]'); if (d) { FS.step(Number(d.dataset.fsd)); return; }
    var v = t.closest('[data-fsv]'); if (v) { FS.set(v.dataset.fsv); return; }
    if (t.closest('[data-fsx]') || t.id === 'fsBg') FS.close();
  });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById('fsBox')) FS.close(); });
  if (document.head) addCss(); else document.addEventListener('DOMContentLoaded', addCss);
  window.__fit = fit;
  window.FS = FS;
})();
