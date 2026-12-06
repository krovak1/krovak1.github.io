/* Tlačítko „Podpořit“ v rohu + okno s QR platbou. Údaje bere z window.SITE.donate (tools/apps.json). */
(function () {
  'use strict';
  var D = (window.SITE || {}).donate;
  if (!D || !D.account) return;
  var base = (document.currentScript && document.currentScript.src) || '';
  var qrSrc = base ? new URL('qr-platba.svg', base).href : 'assets/qr-platba.svg';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'Zkopírováno ✓'; btn.classList.add('ok'); setTimeout(function () { btn.textContent = t; btn.classList.remove('ok'); }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fb); else fb();
    function fb() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { } ta.remove(); }
  }

  var heart = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  var fab = document.createElement('button');
  fab.className = 'donate-fab';
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Podpořit vývoj');
  fab.innerHTML = heart + '<span>Podpořit</span>';
  document.body.appendChild(fab);

  var dlg = null;
  function row(label, value, copyVal) {
    return '<div class="dn-row"><span class="dn-l">' + esc(label) + '</span><b class="dn-v">' + esc(value) + '</b>' +
      (copyVal ? '<button type="button" class="dn-copy" data-c="' + esc(copyVal) + '">Kopírovat</button>' : '') + '</div>';
  }
  function open() {
    if (dlg) { dlg.hidden = false; dlg.querySelector('.dn-close').focus(); return; }
    dlg = document.createElement('div');
    dlg.className = 'donate-bg';
    dlg.innerHTML =
      '<div class="donate-box" role="dialog" aria-modal="true" aria-labelledby="dn-title">' +
      '<button type="button" class="dn-close" aria-label="Zavřít">×</button>' +
      '<div class="dn-head">' + heart + '<h2 id="dn-title">Podpořte vývoj</h2></div>' +
      '<p class="dn-text">Všechny aplikace jsou zdarma, bez reklam a bez sledování. Pokud vám pomáhají, můžete vývoj podpořit libovolnou částkou. Děkuji! <span class="dn-sign">– ' + esc((window.SITE || {}).author || '') + '</span></p>' +
      '<div class="dn-grid">' +
      '<figure class="dn-qr"><img src="' + esc(qrSrc) + '" alt="QR platba" width="200" height="200"><figcaption>Naskenujte v aplikaci své banky<br>(QR platba – částku zadáte sami)</figcaption></figure>' +
      '<div class="dn-info">' +
      row('Číslo účtu', D.account, D.account) +
      (D.bank ? row('Banka', D.bank) : '') +
      (D.iban ? row('IBAN', D.iban.replace(/(.{4})/g, '$1 ').trim(), D.iban) : '') +
      (D.bic ? row('BIC / SWIFT', D.bic, D.bic) : '') +
      (D.message ? row('Zpráva pro příjemce', D.message, D.message) : '') +
      '</div></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('.dn-close')) close();
      var c = e.target.closest('.dn-copy'); if (c) copy(c.dataset.c, c);
    });
    dlg.querySelector('.dn-close').focus();
  }
  function close() { if (dlg) { dlg.hidden = true; fab.focus(); } }
  fab.addEventListener('click', open);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dlg && !dlg.hidden) close(); });
  if (location.hash === '#podporit') open();
})();
