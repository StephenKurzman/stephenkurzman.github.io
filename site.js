(function () {
  var header = document.querySelector('header');
  if (!header) return;
  var lastY = window.scrollY, ticking = false;
  function update() {
    var y = window.scrollY;
    header.classList.toggle('is-compact', y > 40);
    if (window.matchMedia('(max-width: 800px)').matches) {
      var goingDown = y > lastY;
      header.classList.toggle('is-hidden', !header.classList.contains('menu-open') && goingDown && y > header.offsetHeight + 40);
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


// Phone menu: the mark beside the name opens a menu with every page and link
(function () {
  var header = document.querySelector('header');
  var nameLink = header && header.querySelector('.name a');
  var logo = nameLink && nameLink.querySelector('.logo');
  if (!logo) return;
  var file = (location.pathname.split('/').pop() || 'index.html');
  var onHome = file === 'index.html';
  var home = onHome ? '' : 'index.html';
  var projects = [
    ['01', 'soft-goods.html', 'Soft Goods & Physical Product Development', '#CA7F7A'],
    ['02', 'design-to-manufacturing.html', 'Design to Production', '#DAB059'],
    ['03', 'supplier-manufacturing.html', 'Supplier & Manufacturing Development', '#B98351'],
    ['04', 'product-design-leadership.html', 'Product & Design Leadership', '#6097B9']
  ];
  var sections = [['Expertise', '#expertise'], ['Experience', '#experience'], ['Recognition', '#recognition'], ['About', '#about'], ['Contact', '#contact']];
  function esc(t) { return t.replace(/&/g, '&amp;'); }
  var html = '<div class="site-menu-inner"><div class="site-menu-label">WORK</div><ul class="site-menu-work">';
  projects.forEach(function (p) {
    var current = p[1] === file ? ' aria-current="page"' : '';
    html += '<li><a href="' + p[1] + '"' + current + '><span class="site-menu-num">' + p[0] + '</span>' +
      '<svg class="chip" viewBox="0 0 20 11" aria-hidden="true"><polygon points="3,0 20,0 17,11 0,11" fill="' + p[3] + '"/></svg>' +
      '<span class="site-menu-title">' + esc(p[2]) + '</span></a></li>';
  });
  html += '</ul><div class="site-menu-label">MORE</div><ul class="site-menu-sections">';
  html += '<li><a href="' + (onHome ? '#top' : 'index.html') + '">Home</a></li>';
  sections.forEach(function (sct) { html += '<li><a href="' + home + sct[1] + '">' + sct[0] + '</a></li>'; });
  html += '</ul><div class="site-menu-links">' +
    '<a href="Stephen-Kurzman-Resume.pdf" target="_blank" rel="noopener">RESUME</a>' +
    '<a href="https://www.linkedin.com/in/stephenkurzman" target="_blank" rel="noopener">LINKEDIN</a>' +
    '<a href="mailto:SteveKurzman@hotmail.com">EMAIL</a></div></div>';
  var menu = document.createElement('div');
  menu.className = 'site-menu'; menu.id = 'site-menu'; menu.hidden = true; menu.innerHTML = html;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'menu-toggle';
  btn.setAttribute('aria-controls', 'site-menu'); btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'Menu');
  var mark = logo.cloneNode(true); mark.removeAttribute('width'); mark.removeAttribute('height');
  btn.appendChild(mark);
  header.querySelector('.name').insertBefore(btn, nameLink);
  header.appendChild(menu);
  document.documentElement.classList.add('has-site-menu');
  var mq = window.matchMedia('(max-width: 800px)');
  function setOpen(open, returnFocus) {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    header.classList.toggle('menu-open', open);
    document.documentElement.classList.toggle('menu-locked', open);
    if (open) { header.classList.remove('is-hidden'); var first = menu.querySelector('a'); if (first) first.focus(); }
    else if (returnFocus) { btn.focus(); }
  }
  btn.addEventListener('click', function () { setOpen(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setOpen(false, true); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !header.contains(e.target)) setOpen(false); });
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function () { if (!mq.matches) setOpen(false); });
})();
