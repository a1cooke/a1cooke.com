// Light/dark button, phone menu, and the two small pickers. No tracking, no libraries.
(function () {
  var body = document.body, sys = matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('alan-mode'); } catch (e) { return null; } }
  function paint() {
    var m = saved(), dark = m ? m === 'dark' : sys.matches;
    body.classList.toggle('dk', dark);
    document.querySelectorAll('[data-flip]').forEach(function (b) {
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.title = b.getAttribute('aria-label');
    });
  }
  sys.addEventListener('change', paint);
  paint();
  document.querySelectorAll('[data-flip]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dark = !body.classList.contains('dk');
      // Choosing what the system already uses goes back to following it.
      try {
        if (dark === sys.matches) localStorage.removeItem('alan-mode');
        else localStorage.setItem('alan-mode', dark ? 'dark' : 'light');
      } catch (e) {}
      paint();
    });
  });

  var menu = document.getElementById('menu'), mb = document.querySelector('[data-menu]');
  function open(on) {
    menu.classList.toggle('on', on);
    mb.setAttribute('aria-expanded', on);
    mb.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  }
  if (menu && mb) {
    mb.addEventListener('click', function () { open(!menu.classList.contains('on')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('on')) { open(false); mb.focus(); }
    });
  }

  function picker(selector, pick) {
    var all = document.querySelectorAll(selector);
    all.forEach(function (b) {
      b.addEventListener('click', function () {
        all.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
        pick(b);
      });
    });
  }
  picker('.ap', function (b) {
    var img = document.getElementById('ap-img');
    img.src = b.dataset.img;
    img.alt = 'The ' + b.firstElementChild.textContent + ' airport level, built from small blocks and seen from above';
    document.getElementById('ap-text').textContent = b.dataset.text;
  });
  picker('.day', function (b) { document.getElementById('run-text').textContent = b.dataset.text; });
})();
