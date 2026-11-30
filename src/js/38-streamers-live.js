(function () {
  var sec = document.getElementById('eventos');
  if (!sec || typeof STREAMERS === 'undefined') return;
  var nEl = sec.querySelector('[data-ev="live-n"]'), tEl = sec.querySelector('[data-ev="live-t"]');
  var bar = sec.querySelector('[data-ev="live-bar"]'), tag = sec.querySelector('[data-ev="live-tag"]');
  if (!nEl || !tEl) return;

  // Mesma regra da página de Streamers: aoVivo true = sempre no ar; 'auto' + Twitch = consulta.
  var lista = STREAMERS.filter(function (s) { return s && s.nome; });
  var fixos = lista.filter(function (s) { return s.aoVivo === true; }).length;
  var canais = lista.map(function (s) {
    var m = s.aoVivo === 'auto' && (s.plataforma || 'twitch') === 'twitch' && /twitch\.tv\/([A-Za-z0-9_]{3,25})/.exec(s.url || '');
    return m ? m[1] : '';
  }).filter(Boolean);
  var noAr = {};

  function paint() {
    var total = lista.length;
    var n = fixos + Object.keys(noAr).filter(function (k) { return noAr[k]; }).length;
    nEl.textContent = n;
    tEl.textContent = total;
    if (bar) {
      bar.style.setProperty('--p', total ? (n / total).toFixed(3) : 0);
      bar.setAttribute('aria-label', n ? n + ' de ' + total + ' streamers ao vivo' : 'Nenhum streamer ao vivo');
    }
    if (tag) tag.hidden = n === 0;
  }

  function checar() {
    if (!canais.length || !window.fetch) return;
    Promise.all(canais.map(function (c) {
      return fetch('https://decapi.me/twitch/uptime/' + c, { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          t = (t || '').toLowerCase();
          noAr[c] = !!t && !/error|not found|no user|invalid/.test(t) && !/offline/.test(t);
        })
        .catch(function () {});
    })).then(paint);
  }

  paint();
  checar();
  setInterval(function () { if (!document.hidden) checar(); }, 120000);
})();
