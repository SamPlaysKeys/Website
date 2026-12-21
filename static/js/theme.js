(function () {
  var button = document.querySelector('.theme-toggle');
  if (button) {
    button.addEventListener('click', function () {
      var dark = document.documentElement.classList.toggle('pf-v6-theme-dark');
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
  }

  var shell = document.querySelector('.site-shell');
  var navToggle = document.querySelector('.nav-toggle');
  var scrim = document.querySelector('.sidebar-scrim');
  function setNav(open) {
    if (!shell) return;
    shell.classList.toggle('nav-open', open);
    if (navToggle) navToggle.setAttribute('aria-expanded', String(open));
  }
  if (navToggle) navToggle.addEventListener('click', function () { setNav(!shell.classList.contains('nav-open')); });
  if (scrim) scrim.addEventListener('click', function () { setNav(false); });
  document.querySelectorAll('.shell-nav a').forEach(function (a) {
    a.addEventListener('click', function () { setNav(false); });
  });

  // Keep the active category/project visible in the left panel.
  var nav = document.querySelector('.shell-nav');
  var activeSub = nav && nav.querySelector('.nav-sub .is-active');
  if (nav && activeSub) {
    nav.scrollTop = Math.max(0, activeSub.offsetTop - nav.clientHeight / 2);
  }
})();
