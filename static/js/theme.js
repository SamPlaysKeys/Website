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

  // Speaking page: keep the sidebar anchor lit for the section in view.
  var anchorLinks = Array.prototype.slice.call(document.querySelectorAll('.shell-nav .nav-sub a[href*="#"]'));
  var targets = anchorLinks.map(function (a) {
    var id = a.getAttribute('href').split('#')[1];
    return { link: a, section: id && document.getElementById(id) };
  }).filter(function (t) { return t.section; });

  if (targets.length) {
    var suppressUntil = 0;
    function setActive(target) {
      targets.forEach(function (t) {
        var active = t === target;
        t.link.classList.toggle('is-active', active);
        if (active) {
          t.link.setAttribute('aria-current', 'location');
          if (nav) nav.scrollTop = Math.max(0, t.link.offsetTop - nav.clientHeight / 2);
        } else {
          t.link.removeAttribute('aria-current');
        }
      });
    }
    function syncFromScroll() {
      if (Date.now() < suppressUntil) return;
      var vh = window.innerHeight;
      var y = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
      var docH = Math.max(document.documentElement.scrollHeight || 0, document.body.scrollHeight || 0);
      if (y + vh >= docH - 4) {
        setActive(targets[targets.length - 1]);
        return;
      }
      var best = null;
      var bestArea = -1;
      targets.forEach(function (t) {
        var rect = t.section.getBoundingClientRect();
        var visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        if (visible > bestArea || (visible === bestArea && best && rect.top < best.top)) {
          bestArea = visible;
          best = { target: t, top: rect.top };
        }
      });
      if (best) setActive(best.target);
    }
    document.addEventListener('scroll', syncFromScroll, { passive: true, capture: true });
    targets.forEach(function (t) {
      t.link.addEventListener('click', function () {
        suppressUntil = Date.now() + 800;
        setActive(t);
      });
    });
    var hashed = targets.filter(function (t) { return '#' + t.section.id === location.hash; })[0];
    setActive(hashed || targets[0]);
    if (hashed) {
      suppressUntil = Date.now() + 800;
      setActive(hashed);
      hashed.section.scrollIntoView();
    }
  }
})();
