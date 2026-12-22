(function () {
  var btn = document.querySelector('.uma-wrench-hotspot');
  var line = document.getElementById('uma-extra-line');
  if (!btn || !line) return;

  btn.addEventListener('click', function () {
    var showing = !line.hidden;
    line.hidden = showing;
    btn.setAttribute('aria-expanded', String(!showing));

    btn.classList.remove('is-sparkling');
    void btn.offsetWidth;
    btn.classList.add('is-sparkling');
  });

  btn.addEventListener('animationend', function () {
    btn.classList.remove('is-sparkling');
  });
})();
