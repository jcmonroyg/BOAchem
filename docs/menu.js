/*
 * MENÚ DEL SITIO — BOAchem
 * Carga menu.html dentro de <div id="nav-menu"></div> y le da vida.
 * Uso en cada página:
 *   <head>  <link rel="stylesheet" href="menu.css">
 *   <body>  <div id="nav-menu"></div>
 *           ...
 *           <script src="menu.js"></script>   (antes de </body>)
 * Portada con menú transparente: <body class="menu-transparente">
 */
(function () {
  var nav = document.getElementById('nav-menu');
  if (!nav) return;

  // Alto real del menú -> variable CSS --alto-menu (para el espacio de arriba)
  function medir() {
    document.documentElement.style.setProperty('--alto-menu', nav.offsetHeight + 'px');
  }

  // Al bajar, el menú transparente se vuelve vidrio
  function alBajar() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }

  // Marca la página actual en el menú
  function marcarActual() {
    var actual = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('#menu > li > a').forEach(function (a) {
      var destino = (a.getAttribute('href') || '').split('#')[0];
      if (destino === actual) a.classList.add('activo');
    });
  }

  fetch('/menu.html', { cache: 'no-cache' })   // siempre pide la versión más nueva
    .then(function (r) { return r.text(); })
    .then(function (html) {
      nav.innerHTML = html;
      marcarActual();

      // cerrar el menú del celular al elegir un enlace
      var toggle = nav.querySelector('#show-menu');
      nav.querySelectorAll('#menu a').forEach(function (a) {
        a.addEventListener('click', function () { if (toggle) toggle.checked = false; });
      });

      medir();
      nav.querySelectorAll('img').forEach(function (img) {
        if (!img.complete) img.addEventListener('load', medir);
      });
    })
    .catch(function (e) { console.error('Error loading the menu:', e); });

  window.addEventListener('scroll', alBajar, { passive: true });
  window.addEventListener('resize', medir);
  nav.addEventListener('transitionend', function (e) { if (e.target === nav) medir(); });
  alBajar();
})();
