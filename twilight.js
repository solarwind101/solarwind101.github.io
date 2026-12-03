/* Theme (day / night), font (default / OpenDyslexic) and the ⋮ side panel.
   Loaded in <head> so the saved choice applies before the page paints.
   Without JavaScript the ⋮ button stays hidden and the page links stay in the header. */
(function () {
  var root = document.documentElement;

  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode etc. */ }
  }

  root.classList.add('js');
  if (load('theme') === 'light') root.classList.add('light');
  if (load('font') === 'dyslexic') root.classList.add('dyslexic');

  function wire() {
    var themeKnob = document.getElementById('theme-toggle');
    var fontKnob = document.getElementById('font-toggle');

    function reflect() {
      var light = root.classList.contains('light');
      var dyslexic = root.classList.contains('dyslexic');
      if (themeKnob) themeKnob.textContent = light ? 'Switch to night mode' : 'Switch to day mode';
      if (fontKnob) fontKnob.textContent = dyslexic ? 'Use default font' : 'Use OpenDyslexic font';
    }

    if (themeKnob) themeKnob.addEventListener('click', function () {
      root.classList.toggle('light');
      save('theme', root.classList.contains('light') ? 'light' : 'dark');
      reflect();
    });

    if (fontKnob) fontKnob.addEventListener('click', function () {
      root.classList.toggle('dyslexic');
      save('font', root.classList.contains('dyslexic') ? 'dyslexic' : 'default');
      reflect();
    });

    reflect();

    // ⋮ side panel
    var header = document.querySelector('.site-header');
    var nav = header && header.querySelector('nav');
    var button = document.querySelector('.menu-button');
    var drawer = document.getElementById('drawer');
    var backdrop = document.querySelector('.drawer-backdrop');
    var closer = drawer && drawer.querySelector('.drawer-close');
    var pages = drawer && drawer.querySelector('.drawer-pages');
    if (!button || !drawer) return;

    button.hidden = false;
    drawer.hidden = false;

    function openDrawer() {
      drawer.classList.add('open');
      if (backdrop) backdrop.hidden = false;
      root.classList.add('drawer-open');
      button.setAttribute('aria-expanded', 'true');
      if (closer) closer.focus();
    }
    function closeDrawer() {
      if (!drawer.classList.contains('open')) return;
      drawer.classList.remove('open');
      if (backdrop) backdrop.hidden = true;
      root.classList.remove('drawer-open');
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    }

    button.addEventListener('click', openDrawer);
    if (closer) closer.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });

    // Phones: page links live in the side panel. Wide screens: in the header.
    if (nav && pages && window.matchMedia) {
      var narrow = window.matchMedia('(max-width: 600px)');
      var place = function () {
        if (narrow.matches) pages.appendChild(nav);
        else header.insertBefore(nav, button);
      };
      place();
      if (narrow.addEventListener) narrow.addEventListener('change', place);
      else if (narrow.addListener) narrow.addListener(place);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
