// QR toggle — shared script. Works for every .qr-wrap on the page.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.qr-wrap').forEach(function (wrap) {
    const toggle = wrap.querySelector('.qr-switch input');
    const img = wrap.querySelector('.qr-img');
    if (!toggle || !img) return;
    toggle.addEventListener('change', function () {
      img.classList.toggle('show', toggle.checked);
    });
  });
});
