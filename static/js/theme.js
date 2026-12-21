(function () {
  var button = document.querySelector('.theme-toggle');
  if (!button) return;
  button.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('pf-v6-theme-dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });
})();
