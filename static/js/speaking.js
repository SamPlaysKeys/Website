(function () {
  // Progressive-enhancement area filter for talk cards on /speaking/
  var filterBar = document.querySelector('[data-talk-filter]');
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-talk-card]'));
  var statusEl = document.getElementById('talks-filter-status');

  if (filterBar && cards.length) {
    var chips = Array.prototype.slice.call(filterBar.querySelectorAll('[data-area]'));

    function applyFilter(area) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = area === 'all' || card.getAttribute('data-area') === area;
        card.hidden = !match;
        if (match) shown += 1;
      });

      chips.forEach(function (chip) {
        var active = chip.getAttribute('data-area') === area;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });

      if (statusEl) {
        if (area === 'all') {
          statusEl.textContent = 'Showing all ' + shown + ' talks.';
        } else {
          var activeChip = chips.filter(function (c) { return c.getAttribute('data-area') === area; })[0];
          var label = activeChip ? activeChip.textContent.trim() : area;
          statusEl.textContent = 'Showing ' + shown + ' ' + label + (shown === 1 ? ' talk.' : ' talks.');
        }
      }
    }

    chips.forEach(function (chip, idx) {
      chip.addEventListener('click', function () {
        applyFilter(chip.getAttribute('data-area'));
      });
      chip.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var dir = e.key === 'ArrowRight' ? 1 : -1;
          var nextIdx = (idx + dir + chips.length) % chips.length;
          chips[nextIdx].focus();
        }
      });
    });
  }

  // Native <dialog> lightbox for "On stage" speaking photos
  var dialog = document.getElementById('speaking-lightbox');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-item]'));

  if (dialog && typeof dialog.showModal === 'function' && triggers.length) {
    var imgEl = dialog.querySelector('[data-lightbox-img]');
    var captionEl = dialog.querySelector('[data-lightbox-caption]');
    var metaEl = dialog.querySelector('[data-lightbox-meta]');
    var closeBtn = dialog.querySelector('[data-lightbox-close]');
    var prevBtn = dialog.querySelector('[data-lightbox-prev]');
    var nextBtn = dialog.querySelector('[data-lightbox-next]');
    var currentIndex = 0;
    var opener = null;

    function showAt(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      var item = triggers[currentIndex];
      if (imgEl) {
        imgEl.src = item.getAttribute('data-full-src') || item.getAttribute('href') || '';
        imgEl.alt = item.getAttribute('data-alt') || '';
      }
      if (captionEl) {
        captionEl.textContent = item.getAttribute('data-caption') || '';
      }
      if (metaEl) {
        var ev = item.getAttribute('data-event') || '';
        var dt = item.getAttribute('data-date') || '';
        metaEl.textContent = [ev, dt].filter(Boolean).join(' · ');
      }
      if (prevBtn) prevBtn.hidden = triggers.length < 2;
      if (nextBtn) nextBtn.hidden = triggers.length < 2;
    }

    function closeDialog() {
      if (dialog.open) dialog.close();
    }

    triggers.forEach(function (trigger, idx) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        opener = trigger;
        showAt(idx);
        dialog.showModal();
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDialog);
    if (prevBtn) prevBtn.addEventListener('click', function () { showAt(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showAt(currentIndex + 1); });

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeDialog();
    });

    dialog.addEventListener('close', function () {
      if (opener && typeof opener.focus === 'function') {
        opener.focus();
      }
      opener = null;
    });

    dialog.addEventListener('keydown', function (e) {
      if (triggers.length < 2) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showAt(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showAt(currentIndex + 1);
      }
    });
  }
})();
