(function () {
  var btn = document.querySelector('.uma-wrench-hotspot');
  var line = document.getElementById('uma-extra-line');
  if (!btn || !line) return;

  btn.addEventListener('click', function () {
    var showing = !line.hidden;
    line.hidden = showing;
    btn.setAttribute('aria-expanded', String(!showing));
  });
})();
