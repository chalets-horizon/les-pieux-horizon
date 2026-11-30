/* Les Pieux Horizon — contact WhatsApp (hotline 04 23 33 03 23, réponses de Fernand)
   À inclure en bas de chaque page : <script src="/whatsapp.js" defer></script>
   Ajoute un bouton flottant en bas à gauche et un bouton « Écrire sur WhatsApp » à côté des boutons d'appel. */
(function () {
  if (window.__lphWhatsApp) return; window.__lphWhatsApp = true;
  var NUM = '33423330323';
  var MSG = 'Bonjour, j\'ai un projet de fondations vissées : ';
  var URL = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(MSG);
  var ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C7 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.9L5 21l4.4-2.2c.8.2 1.7.3 2.6.3 5 0 9-3.6 9-8s-4-8-9-8zm-3.2 9.3a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm3.2 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm3.2 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"/></svg>';
  function css() {
    var s = document.createElement('style');
    s.textContent =
      '.lph-wa-fab{position:fixed;left:24px;bottom:24px;z-index:9600;display:flex;align-items:center;gap:8px;height:52px;padding:0 18px 0 15px;border-radius:26px;background:#1FA855;color:#fff;font:600 15px/1 Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.18);transition:transform .15s ease,box-shadow .15s ease}' +
      '.lph-wa-fab:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.22)}' +
      '.lph-wa-fab:focus-visible{outline:3px solid #0D1A12;outline-offset:3px}' +
      '@media (max-width:640px){.lph-wa-fab{left:16px;bottom:16px;width:52px;padding:0;justify-content:center}.lph-wa-fab span{display:none}}' +
      '.lph-wa-inline{margin-left:0 !important}' +
      '@media print{.lph-wa-fab{display:none}}';
    document.head.appendChild(s);
  }
  function fab() {
    var a = document.createElement('a');
    a.className = 'lph-wa-fab'; a.href = URL; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Nous écrire sur WhatsApp au 04 23 33 03 23');
    a.innerHTML = ICON + '<span>WhatsApp</span>';
    document.body.appendChild(a);
  }
  function inline() {
    var links = document.querySelectorAll('a[href^="tel:0423330323"].btn-ghost, a[href^="tel:0423330323"].cta-phone, a[href^="tel:0423330323"].q-btn');
    for (var i = 0; i < links.length; i++) {
      var t = links[i];
      if (t.nextElementSibling && t.nextElementSibling.classList.contains('lph-wa-inline')) continue;
      var w = t.cloneNode(false);
      w.href = URL; w.target = '_blank'; w.rel = 'noopener';
      w.classList.add('lph-wa-inline');
      w.textContent = t.classList.contains('cta-phone') ? 'WhatsApp' : 'Écrire sur WhatsApp';
      if (!parseFloat(getComputedStyle(t).marginRight)) t.style.marginRight = '12px';
      t.parentNode.insertBefore(w, t.nextSibling);
    }
    ajuster();
  }
  // Si le bouton WhatsApp passe à la ligne, il s'aligne à gauche avec un espace au-dessus
  function ajuster() {
    var ws = document.querySelectorAll('.lph-wa-inline');
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], t = w.previousElementSibling; if (!t) continue;
      w.style.marginTop = '';
      if (w.offsetTop > t.offsetTop + 4) w.style.marginTop = '12px';
    }
  }
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(ajuster, 150); });
  // Le bandeau des cookies (en bas de l'écran) masquait le bouton : tant qu'il est affiché, le bouton se place juste au-dessus
  function bandeau() {
    var f = document.querySelector('.lph-wa-fab'); if (!f) return;
    var b = null, cs = document.querySelectorAll('[onclick*="lphCookieChoice"]');
    for (var i = 0; i < cs.length && !b; i++) { var e = cs[i]; while (e && e !== document.body) { if (getComputedStyle(e).position === 'fixed') { b = e; break; } e = e.parentElement; } }
    var visible = b && getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden' && b.offsetHeight > 0;
    f.style.bottom = visible ? (b.offsetHeight + 16) + 'px' : '';
  }
  function go() { try { css(); fab(); inline(); bandeau(); var n = 0, it = setInterval(function () { bandeau(); if (++n > 240) clearInterval(it); }, 500); document.addEventListener('click', function () { setTimeout(bandeau, 50); }, true); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
