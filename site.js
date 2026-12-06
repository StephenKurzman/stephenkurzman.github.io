(function () {
  var header = document.querySelector('header');
  if (!header) return;
  var lastY = window.scrollY, ticking = false;
  function update() {
    var y = window.scrollY;
    header.classList.toggle('is-compact', y > 40);
    if (window.matchMedia('(max-width: 800px)').matches) {
      var goingDown = y > lastY;
      header.classList.toggle('is-hidden', goingDown && y > header.offsetHeight + 40);
    } else {
      header.classList.remove('is-hidden');
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
  header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  update();
})();

// Open linked photos in place (data-lightbox), so they work in any viewer
(function () {
  var links = document.querySelectorAll('a[data-lightbox]');
  if (!links.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.hidden = true;
  box.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var img = box.querySelector('img'), closeBtn = box.querySelector('.lightbox-close'), last = null;
  function close() { box.hidden = true; document.documentElement.classList.remove('lightbox-open'); if (last) last.focus(); }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); last = a;
      img.src = a.getAttribute('href'); img.alt = a.getAttribute('data-lightbox') || '';
      box.hidden = false; document.documentElement.classList.add('lightbox-open'); closeBtn.focus();
    });
  });
  box.addEventListener('click', function (e) { if (e.target !== img) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
