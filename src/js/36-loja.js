(function () {
  var vip = document.getElementById('vip');
  if (!vip) return;
  setTimeout(main, 0);
  function main() {
  var API = 'https://headless.tebex.io/api/';
  var STORE = 'https://ryzrp.tebex.store/';
  var K_CACHE = 'ryz_loja_cache', K_BUY = 'ryz_loja_compra';
  var TTL = 5 * 60 * 1000, BUY_TTL = 60 * 60 * 1000;
  var SLOTS = [
    ['10 Diamantes', 'bronze', '10'], ['25 Diamantes', 'prata', '25'], ['50 Diamantes', 'ouro', '50'],
    ['100 Diamantes', 'esmeralda', '100'], ['200 Diamantes', 'rubi', '200'], ['500 Diamantes', 'diamante', '500']
  ];
  var MSG = {
    ok: ['Compra concluída! Entre no servidor para receber seus diamantes.', 'Purchase complete! Join the server to receive your diamonds.'],
    cancel: ['Compra cancelada. Quando quiser, é só escolher um pacote de novo.', 'Purchase cancelled. Pick a package whenever you are ready.'],
    toLogin: ['Indo para o login Cfx.re…', 'Redirecting to Cfx.re login…'],
    toPay: ['Abrindo o pagamento na Tebex…', 'Opening Tebex checkout…'],
    down: ['Não foi possível falar com a loja agora. Tente de novo em instantes ou compre direto na loja Tebex.', 'The store is unreachable right now. Try again shortly or buy directly on Tebex.'],
    off: ['Este pacote não está disponível no momento.', 'This package is unavailable right now.'],
    login: ['Login não concluído. Para comprar, entre com sua conta Cfx.re.', 'Login not completed. Sign in with your Cfx.re account to buy.'],
    expired: ['A compra expirou. Escolha o pacote e clique em Adquirir de novo.', 'Your purchase session expired. Choose the package and click Buy again.'],
    domain: ['Recebemos um endereço de pagamento inesperado e paramos por segurança.', 'We received an unexpected payment address and stopped for safety.']
  };

  var cfg = window.RYZ_LOJA || {};
  var token = String(cfg.token || '').trim();
  var ids = cfg.pacotes || {};

  function okToken(t) { return /^[A-Za-z0-9]{4,6}-[A-Za-z0-9]{8,80}$/.test(t); }
  function okId(t) { return /^(\d{1,12}|(pkg|dyn|ext)_[A-Za-z0-9_%.-]{1,120})$/.test(t); }
  function okBasket(t) { return typeof t === 'string' && /^[A-Za-z0-9-]{8,120}$/.test(t); }
  function safeUrl(raw) {
    var u;
    try { u = new URL(String(raw || '')); } catch (e) { return ''; }
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return '';
    var h = u.hostname;
    var ok = ['tebex.io', 'tebex.store', 'cfx.re'].some(function (d) {
      return h === d || h.slice(-(d.length + 1)) === '.' + d;
    });
    return ok ? u.href : '';
  }
  function ssGet(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ssDel(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  function fail(kind) { var e = new Error(kind); e.kind = kind; return e; }

  function api(path, body) {
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl && setTimeout(function () { ctl.abort(); }, 15000);
    var opt = { method: body ? 'POST' : 'GET', credentials: 'omit', headers: { Accept: 'application/json' } };
    if (body) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
    if (ctl) opt.signal = ctl.signal;
    return fetch(API + path, opt).then(function (r) {
      clearTimeout(timer);
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw fail(r.status === 404 || r.status === 400 || r.status === 422 ? 'off' : 'down');
        return j;
      });
    }, function () { clearTimeout(timer); throw fail('down'); });
  }
  function money(v, c) {
    var n = Number(v);
    if (!isFinite(n)) return '';
    try { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c || 'BRL' }).format(n).replace(/\s/g, ' '); }
    catch (e) { return 'R$ ' + n.toFixed(2).replace('.', ','); }
  }

  var data = {}, any = false;
  SLOTS.forEach(function (s) {
    var id = String(ids[s[0]] || '').trim();
    data[s[1]] = { id: okId(id) ? id : '', qty: s[2], state: 'none' };
    if (data[s[1]].id) { data[s[1]].state = 'loading'; any = true; }
  });

  var q = new URLSearchParams(location.search).get('compra');
  if (!okToken(token) || !any) {
    if (q) cleanUrl();
    return;
  }

  var cta = vip.querySelector('.vip__cta');
  var wrap = vip.querySelector('.vip__btn-wrap');
  var lock = wrap && wrap.querySelector('button.vip__btn');
  if (!cta || !lock) return;

  var buy = document.createElement('button');
  buy.type = 'button';
  buy.className = 'vip__btn vip__btn--buy';
  buy.hidden = true;
  var bPt = document.createElement('span'), bEn = document.createElement('span'), bSr = document.createElement('span');
  bEn.className = 'vip__btn-en'; bEn.lang = 'en'; bSr.className = 'sr-only';
  buy.append(bPt, bEn, bSr);
  wrap.appendChild(buy);

  var box = document.createElement('div');
  box.className = 'vip__msg';
  box.setAttribute('role', 'status');
  box.hidden = true;
  cta.appendChild(box);

  var busy = false, flowMsg = null;

  function selected() {
    var c = vip.querySelector('.vip__radio:checked');
    return c ? c.id.replace('vip-p-', '') : 'diamante';
  }
  function say(kind, tone) {
    var m = MSG[kind];
    box.textContent = '';
    if (!m) { box.hidden = true; return; }
    box.className = 'vip__msg vip__msg--' + (tone || 'error');
    var pt = document.createElement('span'), en = document.createElement('span');
    pt.className = 'vip__msg-pt'; pt.textContent = m[0];
    en.className = 'vip__msg-en'; en.lang = 'en'; en.textContent = m[1];
    box.append(pt, en);
    if ((tone || 'error') === 'error') {
      var a = document.createElement('a');
      a.className = 'vip__msg-link'; a.href = STORE; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = 'Abrir ryzrp.tebex.store';
      box.appendChild(a);
    }
    box.hidden = false;
  }
  function label(pt, en, sr) { bPt.textContent = pt; bEn.textContent = en; bSr.textContent = sr || ''; }

  function paint() {
    var d = data[selected()];
    var st = d ? d.state : 'none';
    if (busy) {
      buy.hidden = false; lock.hidden = true; buy.disabled = true; buy.setAttribute('aria-busy', 'true');
      label('Aguarde', 'Please wait');
      return;
    }
    buy.removeAttribute('aria-busy');
    if (st === 'ok' || st === 'loading') {
      buy.hidden = false; lock.hidden = true;
      buy.disabled = st === 'loading';
      if (st === 'loading') label('Carregando', 'Loading');
      else label('Adquirir', 'Buy', ' ' + d.qty + ' diamantes por ' + d.price + ', pagamento na Tebex');
    } else {
      buy.hidden = true; lock.hidden = false;
    }
    if (flowMsg) return;
    if (st === 'off') say(d.err === 'down' ? 'down' : 'off'); else say(null);
  }

  function showPrices() {
    var ok = false;
    SLOTS.forEach(function (s) {
      var d = data[s[1]];
      if (d.state !== 'ok') return;
      ok = true;
      var row = vip.querySelector('.vip__row--' + s[1]);
      var small = row && row.querySelector('.vip__cell-name small');
      if (small) small.textContent = 'Diamantes · ' + d.price;
      var sr = row && row.querySelector('.vip__cell--badge > .sr-only');
      if (sr) sr.textContent = ': pacote com ' + s[2] + ' diamantes, ' + d.price + '.';
      var cp = vip.querySelector('.vip__cta-req--' + s[1] + ' .vip__cta-price');
      if (cp) cp.textContent = '· ' + d.price;
    });
    var season = vip.querySelector('.vip__season');
    if (season) season.hidden = ok;
  }

  function loadPrices() {
    var key = token + '|' + SLOTS.map(function (s) { return data[s[1]].id; }).join(',');
    var c = ssGet(K_CACHE);
    if (c && c.k === key && Date.now() - c.t < TTL && c.p) {
      SLOTS.forEach(function (s) {
        var d = data[s[1]], v = c.p[s[1]];
        if (!d.id) return;
        if (v && v.price) { d.state = 'ok'; d.price = v.price; } else { d.state = 'off'; d.err = 'off'; }
      });
      showPrices(); paint();
      return;
    }
    var jobs = SLOTS.filter(function (s) { return data[s[1]].id; }).map(function (s) {
      var d = data[s[1]];
      return api('accounts/' + encodeURIComponent(token) + '/packages/' + encodeURIComponent(d.id)).then(function (j) {
        var p = j && j.data;
        var price = p ? money(p.total_price, p.currency) : '';
        if (!price) throw fail('off');
        d.state = 'ok'; d.price = price;
      }, function (e) {
        d.state = 'off'; d.err = e.kind || 'down';
      });
    });
    Promise.all(jobs).then(function () {
      var down = SLOTS.some(function (s) { return data[s[1]].err === 'down'; });
      if (!down) {
        var p = {};
        SLOTS.forEach(function (s) { var d = data[s[1]]; if (d.id) p[s[1]] = d.state === 'ok' ? { price: d.price } : null; });
        ssSet(K_CACHE, { k: key, t: Date.now(), p: p });
      }
      showPrices(); paint();
    });
  }

  function setBusy(on, kind) {
    busy = on;
    flowMsg = on ? kind : null;
    if (on && kind) say(kind, 'info');
    paint();
  }
  function stop(e) {
    ssDel(K_BUY);
    busy = false;
    flowMsg = 'err';
    say(e && MSG[e.kind] ? e.kind : 'down');
    paint();
  }
  function go(url) {
    var safe = safeUrl(url);
    if (!safe) throw fail('domain');
    location.assign(safe);
  }
  function addAndPay(basket, pkg) {
    setBusy(true, 'toPay');
    return api('baskets/' + encodeURIComponent(basket) + '/packages', { package_id: String(pkg), quantity: 1 }).then(function (j) {
      var links = j && j.data && j.data.links;
      go(links && links.checkout);
    });
  }

  function start() {
    var key = selected(), d = data[key];
    if (busy || !d || d.state !== 'ok') return;
    var base = location.origin + '/vip';
    ssDel(K_BUY);
    setBusy(true, 'toLogin');
    api('accounts/' + encodeURIComponent(token) + '/baskets', {
      complete_url: base + '?compra=ok',
      cancel_url: base + '?compra=cancelada',
      complete_auto_redirect: true
    }).then(function (j) {
      var b = j && j.data && j.data.ident;
      if (!okBasket(b)) throw fail('down');
      ssSet(K_BUY, { b: b, p: d.id, s: key, t: Date.now() });
      return api('accounts/' + encodeURIComponent(token) + '/baskets/' + encodeURIComponent(b) + '/auth?returnUrl=' + encodeURIComponent(base + '?compra=login')).then(function (list) {
        var arr = Array.isArray(list) ? list : (list && Array.isArray(list.data) ? list.data : []);
        if (!arr.length) return addAndPay(b, d.id);
        var pick = arr.filter(function (a) { return a && /fivem|cfx/i.test(a.name || ''); })[0] || arr[0];
        go(pick && pick.url);
      });
    }).catch(stop);
  }

  function resume() {
    var st = ssGet(K_BUY);
    if (!st || !okBasket(st.b) || !okId(String(st.p)) || Date.now() - st.t > BUY_TTL) { stop(fail('expired')); return; }
    var r = vip.querySelector('#vip-p-' + st.s);
    if (r && data[st.s]) r.checked = true;
    setBusy(true, 'toPay');
    api('accounts/' + encodeURIComponent(token) + '/baskets/' + encodeURIComponent(st.b)).then(function (j) {
      var b = j && j.data;
      if (!b || !(b.username_id || b.username)) throw fail('login');
      return addAndPay(st.b, st.p);
    }).catch(stop);
  }

  function cleanUrl() {
    if (history.replaceState) history.replaceState(history.state, '', location.pathname + location.hash);
  }

  buy.addEventListener('click', start);
  vip.addEventListener('change', function (e) { if (e.target.classList.contains('vip__radio')) paint(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted && busy) { busy = false; flowMsg = null; say(null); paint(); } });

  var old = ssGet(K_BUY);
  if (old && (!old.t || Date.now() - old.t > BUY_TTL)) ssDel(K_BUY);

  paint();
  loadPrices();

  if (q === 'ok' || q === 'cancelada') {
    var done = ssGet(K_BUY);
    var dr = done && data[done.s] && vip.querySelector('#vip-p-' + done.s);
    if (dr) { dr.checked = true; paint(); }
    ssDel(K_BUY);
    setTimeout(function () { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 600);
    flowMsg = q;
    say(q === 'ok' ? 'ok' : 'cancel', q === 'ok' ? 'ok' : 'info');
    cleanUrl();
  } else if (q === 'login') {
    cleanUrl();
    resume();
  } else if (q) {
    cleanUrl();
  }
  }
})();
