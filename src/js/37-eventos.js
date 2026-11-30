(function () {
  var sec = document.getElementById('eventos');
  var modal = document.getElementById('ev-modal');
  if (!sec || !modal) return;
  setTimeout(main, 0);

  function main() {
    var cfg = window.RYZ_EVENTOS || {};
    var P = cfg.print || {}, M = cfg.missao || {}, V = cfg.votacao || {};
    var body = modal.querySelector('[data-ev-body]');
    var DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    var DISCORD = 'https://discord.gg/jogueryz';
    var api = safeApi(cfg.votosApi);
    var opener = null, current = null, timer = null;

    function $(k) { return sec.querySelector('[data-ev="' + k + '"]'); }
    function str(v) { return typeof v === 'string' ? v.trim() : ''; }
    function list(v) { return Array.isArray(v) ? v : []; }
    function el(tag, cls, txt) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (txt != null) e.textContent = txt;
      return e;
    }
    function ico(id, cls) {
      var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('class', 'ico' + (cls ? ' ' + cls : '')); s.setAttribute('aria-hidden', 'true');
      var u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#i-' + id);
      s.appendChild(u); return s;
    }
    function safeApi(raw) {
      try { var u = new URL(String(raw || '')); return u.protocol === 'https:' && !u.username && !u.password ? u.href.replace(/\/+$/, '') : ''; }
      catch (e) { return ''; }
    }
    function okId(t) { return /^[A-Za-z0-9_-]{1,40}$/.test(t); }
    function okImg(t) { return /^[A-Za-z0-9_.-]{1,80}\.(jpe?g|png|webp)$/i.test(t); }

    // Prazos: 'AAAA-MM-DD HH:MM' no horário de Brasília (-03:00).
    function when(s) {
      var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/.exec(str(s));
      if (!m) return null;
      var d = new Date(m[1] + '-' + m[2] + '-' + m[3] + 'T' + m[4] + ':' + m[5] + ':00-03:00');
      return isNaN(d) ? null : d;
    }
    function left(d) {
      var ms = d - Date.now();
      if (ms <= 0) return 'Encerrado';
      var min = Math.floor(ms / 60000), dd = Math.floor(min / 1440), hh = Math.floor(min % 1440 / 60), mm = min % 60;
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return dd > 0 ? dd + 'd ' + p(hh) + 'h' : p(hh) + 'h ' + p(mm) + 'm';
    }
    function dayLabel(d) {
      var br = new Date(d.getTime() - 3 * 3600000);
      return DIAS[br.getUTCDay()] + ' ' + br.getUTCHours() + 'h';
    }

    var prints = list(P.prints).filter(function (p) { return p && okId(str(p.id)) && okImg(str(p.imagem)); });
    var passos = list(M.passos).map(str).filter(Boolean);
    var opcoes = list(V.opcoes).map(str).filter(Boolean).slice(0, 8);
    var pDue = when(P.prazo), mDue = when(M.prazo), vDue = when(V.prazo);
    var pollPrint = 'print-' + (str(P.semana) || '00').replace(/[^A-Za-z0-9_-]/g, '');
    var pollVoz = okId(str(V.id)) ? str(V.id) : '';

    // ---------- cards ----------
    function paintCards() {
      $('print-n').textContent = prints.length;
      $('print-tab').hidden = !pDue;
      if (pDue) { $('print-day').textContent = dayLabel(pDue); $('print-left').textContent = left(pDue); }

      var sem = str(M.semana) || '01';
      $('missao-sem').textContent = sem;
      $('missao-cap').textContent = 'SEMANA ' + sem;
      if (str(M.titulo)) $('missao-desc').textContent = str(M.titulo) + '. Clique para ver a missão.';
      $('missao-chip').hidden = !mDue;
      if (mDue) $('missao-left').textContent = left(mDue);

      $('voz-n').textContent = opcoes.length;
      if (str(V.pergunta)) $('voz-desc').textContent = str(V.pergunta);
      $('voz-tab').hidden = !vDue;
      if (vDue) $('voz-left').textContent = left(vDue);
    }
    paintCards();
    setInterval(paintCards, 30000);

    // ---------- votos ----------
    var K = 'ryz_voto_';
    function myVote(id) { try { return localStorage.getItem(K + id) || ''; } catch (e) { return ''; } }
    function saveVote(id, v) { try { localStorage.setItem(K + id, v); } catch (e) {} }
    function eleitor() {
      var k = 'ryz_eleitor', v = '';
      try { v = localStorage.getItem(k) || ''; } catch (e) {}
      if (!/^[A-Za-z0-9-]{16,64}$/.test(v)) {
        v = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
          : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
        try { localStorage.setItem(k, v); } catch (e) {}
      }
      return v;
    }
    function req(path, data) {
      var opt = { method: data ? 'POST' : 'GET', credentials: 'omit', cache: 'no-store', headers: { Accept: 'application/json' } };
      if (data) { opt.headers['Content-Type'] = 'application/json'; opt.headers['X-Eleitor'] = eleitor(); opt.body = JSON.stringify(data); }
      return fetch(api + path, opt).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 409 || r.status === 429) { var e = new Error('dup'); e.kind = r.status === 409 ? 'dup' : 'limit'; e.data = j; throw e; }
          if (!r.ok) throw new Error('down');
          return j;
        });
      });
    }
    function results(id) { return api ? req('/enquete/' + encodeURIComponent(id)) : Promise.reject(new Error('off')); }
    function vote(id, opcao) { return req('/enquete/' + encodeURIComponent(id) + '/voto', { opcao: opcao }); }
    // Porcentagem só entre as opções que existem nesta votação.
    function pct(r, key, keys) {
      var v = (r && r.votos) || {}, t = 0;
      keys.forEach(function (k) { t += +v[k] || 0; });
      return t ? Math.round((+v[key] || 0) * 100 / t) : 0;
    }

    // ---------- modal ----------
    function open(kind, btn) {
      opener = btn || null; current = kind;
      body.textContent = '';
      var oldZoom = modal.querySelector('.ev-zoom'); if (oldZoom) oldZoom.remove();
      modal.className = 'ev-modal ev-modal--' + kind;
      ({ print: renderPrint, missao: renderMissao, voz: renderVoz })[kind]();
      if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
      document.documentElement.classList.add('ev-lock');
      clearInterval(timer); timer = setInterval(tickModal, 30000);
    }
    function close() {
      if (modal.open && typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
    }
    modal.addEventListener('close', function () {
      document.documentElement.classList.remove('ev-lock');
      clearInterval(timer); current = null;
      if (opener) opener.focus();
    });
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('[data-ev-close]')) close();
    });
    sec.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ev-open]');
      if (b) open(b.getAttribute('data-ev-open'), b);
    });
    function tickModal() {
      var c = body.querySelector('[data-ev-due]');
      if (!c) return;
      var d = { print: pDue, missao: mDue, voz: vDue }[current];
      if (d) c.textContent = left(d);
    }

    function head(en, title, due, sub) {
      var h = el('header', 'ev-m__head');
      h.appendChild(el('p', 'ev-m__en', en)).lang = 'en';
      var t = el('h2', 'ev-m__title', title); t.id = 'ev-modal-t'; h.appendChild(t);
      if (sub) h.appendChild(el('p', 'ev-m__sub', sub));
      if (due) {
        var chip = el('span', 'g-chip-time ev-m__chip');
        chip.appendChild(ico('clock'));
        chip.appendChild(el('span', '', left(due))).setAttribute('data-ev-due', '');
        chip.appendChild(el('span', 'ev-m__chip-d', ' · até ' + dayLabel(due)));
        h.appendChild(chip);
      }
      body.appendChild(h);
    }
    function empty(t, d) {
      var b = el('div', 'ev-m__empty');
      b.appendChild(el('p', 'ev-m__empty-t', t));
      if (d) b.appendChild(el('p', 'ev-m__empty-d', d));
      var a = el('a', 'g-btn g-btn--primary ev-m__cta');
      a.href = DISCORD; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(ico('discord')); a.appendChild(el('span', 'g-btn__label', 'Entrar no Discord'));
      b.appendChild(a);
      body.appendChild(b);
    }
    function note(kind) {
      var txt = {
        off: 'Votação abre em breve.',
        voted: 'Seu voto foi registrado.',
        dup: 'Você já votou nesta votação.',
        limit: 'Muitos votos saindo da sua rede nesta votação. O seu não foi contado.',
        down: 'Não deu para registrar agora. Tente de novo em instantes.',
        closed: 'Votação encerrada.'
      }[kind];
      var n = el('p', 'ev-m__note ev-m__note--' + kind, txt);
      n.setAttribute('role', 'status');
      return n;
    }
    function isClosed(d) { return d && d - Date.now() <= 0; }

    // ---------- Print da Semana ----------
    function renderPrint() {
      head('Shot of the week', 'Print da Semana', pDue, 'Semana ' + (str(P.semana) || '01') + ' · vote no print mais insano. Um voto por pessoa.');
      if (!prints.length) { empty('Os prints desta semana chegam em breve.', 'Manda o seu print no Discord para entrar na disputa.'); return; }
      var grid = el('ul', 'ev-prints'); grid.setAttribute('role', 'list');
      var status = el('div', 'ev-m__status');
      var mine = myVote(pollPrint), res = null, fail = '';
      var closed = isClosed(pDue);

      prints.forEach(function (p, i) {
        var li = el('li', 'ev-print'); li.setAttribute('data-id', p.id);
        var z = el('button', 'ev-print__zoom'); z.type = 'button';
        z.setAttribute('aria-label', 'Ampliar print de ' + (str(p.autor) || 'jogador'));
        var img = el('img'); img.src = 'assets/img/prints/' + p.imagem; img.alt = str(p.legenda) || ('Print de ' + (str(p.autor) || 'jogador'));
        img.loading = 'lazy'; img.decoding = 'async';
        z.appendChild(img); z.addEventListener('click', function () { zoom(i); });
        li.appendChild(z);
        var info = el('div', 'ev-print__info');
        info.appendChild(el('span', 'ev-print__autor', str(p.autor) || 'Jogador'));
        if (str(p.legenda)) info.appendChild(el('span', 'ev-print__leg', str(p.legenda)));
        li.appendChild(info);
        var bar = el('div', 'ev-print__bar'); bar.appendChild(el('i')); bar.appendChild(el('b', 'ev-print__pct'));
        li.appendChild(bar);
        var vb = el('button', 'ev-print__vote'); vb.type = 'button';
        vb.appendChild(el('span', '', 'Votar'));
        vb.addEventListener('click', function () { cast(p.id); });
        li.appendChild(vb);
        grid.appendChild(li);
      });
      body.appendChild(grid);
      body.appendChild(status);

      function paint() {
        grid.querySelectorAll('.ev-print').forEach(function (li) {
          var id = li.getAttribute('data-id');
          var vb = li.querySelector('.ev-print__vote');
          li.classList.toggle('is-mine', mine === id);
          vb.disabled = !api || !!mine || closed;
          vb.firstChild.textContent = mine === id ? 'Seu voto' : 'Votar';
          var show = res && (mine || closed);
          li.classList.toggle('has-res', !!show);
          if (show) { var v = pct(res, id, prints.map(function (x) { return x.id; })); li.querySelector('.ev-print__bar i').style.width = v + '%'; li.querySelector('.ev-print__pct').textContent = v + '%'; }
        });
        status.textContent = '';
        var k = !api ? 'off' : closed ? 'closed' : fail ? fail : mine ? 'voted' : '';
        if (k) status.appendChild(note(k));
      }
      function cast(id) {
        if (!api || mine || closed) return;
        fail = '';
        grid.classList.add('is-busy');
        vote(pollPrint, id).then(function (r) { mine = id; saveVote(pollPrint, id); res = r; })
          .catch(function (e) {
            res = (e && e.data) || res;
            fail = e && e.kind === 'limit' ? 'limit' : e && e.kind === 'dup' ? 'dup' : 'down';
            if (fail === 'dup') { mine = mine || id; saveVote(pollPrint, mine); }
          })
          .then(function () { grid.classList.remove('is-busy'); paint(); });
      }
      paint();
      if (api && (mine || closed)) results(pollPrint).then(function (r) { res = r; paint(); }, function () {});

      // ampliar
      var zv = el('div', 'ev-zoom'); zv.hidden = true;
      var zimg = el('img', 'ev-zoom__img'); zimg.alt = '';
      var zcap = el('p', 'ev-zoom__cap');
      var zx = el('button', 'ev-zoom__x'); zx.type = 'button'; zx.setAttribute('aria-label', 'Voltar para a lista'); zx.appendChild(ico('close'));
      var zp = el('button', 'ev-zoom__nav ev-zoom__nav--p'); zp.type = 'button'; zp.setAttribute('aria-label', 'Print anterior'); zp.appendChild(ico('chevron-right'));
      var zn = el('button', 'ev-zoom__nav ev-zoom__nav--n'); zn.type = 'button'; zn.setAttribute('aria-label', 'Próximo print'); zn.appendChild(ico('chevron-right'));
      zv.append(zimg, zcap, zp, zn, zx);
      modal.appendChild(zv);
      var zi = 0;
      function zoom(i) {
        zi = (i + prints.length) % prints.length;
        var p = prints[zi];
        zimg.src = 'assets/img/prints/' + p.imagem; zimg.alt = str(p.legenda) || ('Print de ' + (str(p.autor) || 'jogador'));
        zcap.textContent = (str(p.autor) || 'Jogador') + (str(p.legenda) ? ' · ' + str(p.legenda) : '');
        zv.hidden = false; zx.focus();
      }
      zx.addEventListener('click', function () { zv.hidden = true; });
      zp.addEventListener('click', function () { zoom(zi - 1); });
      zn.addEventListener('click', function () { zoom(zi + 1); });
      zp.hidden = zn.hidden = prints.length < 2;
      modal.onkeydown = function (e) {
        if (zv.hidden) return;
        if (e.key === 'ArrowLeft') zoom(zi - 1);
        else if (e.key === 'ArrowRight') zoom(zi + 1);
        else if (e.key === 'Escape') { e.preventDefault(); zv.hidden = true; }
      };
    }

    // ---------- Missão Semanal ----------
    function renderMissao() {
      modal.onkeydown = null;
      head('Weekly mission', 'Missão Semanal', mDue, 'Semana ' + (str(M.semana) || '01'));
      if (!str(M.titulo)) { empty('A missão desta semana sai em breve.', 'Fica de olho no Discord: o aviso sai lá primeiro.'); return; }
      var card = el('article', 'ev-mission');
      card.appendChild(el('h3', 'ev-mission__t', str(M.titulo)));
      if (str(M.descricao)) card.appendChild(el('p', 'ev-mission__d', str(M.descricao)));
      if (passos.length) {
        card.appendChild(el('p', 'ev-mission__lbl', 'O que fazer'));
        var ol = el('ol', 'ev-mission__steps');
        passos.forEach(function (s) { ol.appendChild(el('li', '', s)); });
        card.appendChild(ol);
      }
      if (str(M.recompensa)) {
        var rw = el('div', 'ev-mission__reward');
        rw.appendChild(ico('diamond'));
        var t = el('span'); t.appendChild(el('small', '', 'Recompensa')); t.appendChild(el('b', '', str(M.recompensa)));
        rw.appendChild(t); card.appendChild(rw);
      }
      body.appendChild(card);
      var a = el('a', 'g-btn g-btn--primary ev-m__cta');
      a.href = DISCORD; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(ico('discord')); a.appendChild(el('span', 'g-btn__label', 'Dúvidas? Chama no Discord'));
      body.appendChild(a);
    }

    // ---------- Voz da Rua ----------
    function renderVoz() {
      modal.onkeydown = null;
      head('Street vote', 'Voz da Rua', vDue, 'A cidade vota, a cidade decide. Um voto por pessoa.');
      if (!str(V.pergunta) || opcoes.length < 2 || !pollVoz) { empty('A próxima votação abre em breve.', 'Quer sugerir uma pergunta? Manda no Discord.'); return; }
      body.appendChild(el('h3', 'ev-poll__q', str(V.pergunta)));
      var ul = el('ul', 'ev-poll'); ul.setAttribute('role', 'radiogroup'); ul.setAttribute('aria-label', str(V.pergunta));
      var status = el('div', 'ev-m__status');
      var go = el('button', 'g-btn g-btn--primary ev-poll__go'); go.type = 'button';
      go.appendChild(el('span', 'g-btn__label', 'Confirmar voto'));
      var mineIdx = myVote(pollVoz), pick = '', res = null, closed = isClosed(vDue), fail = '';

      opcoes.forEach(function (o, i) {
        var key = String(i);
        var li = el('li');
        var b = el('button', 'ev-poll__opt'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('data-k', key);
        b.appendChild(el('span', 'ev-poll__mark'));
        b.appendChild(el('span', 'ev-poll__txt', o));
        b.appendChild(el('b', 'ev-poll__pct'));
        b.appendChild(el('i', 'ev-poll__fill'));
        b.addEventListener('click', function () { if (!mineIdx && !closed) { pick = key; paint(); } });
        li.appendChild(b); ul.appendChild(li);
      });
      body.appendChild(ul);
      body.appendChild(go);
      body.appendChild(status);

      function paint() {
        var show = res && (mineIdx || closed);
        ul.classList.toggle('has-res', !!show);
        ul.querySelectorAll('.ev-poll__opt').forEach(function (b) {
          var k = b.getAttribute('data-k');
          var on = (mineIdx || pick) === k;
          b.setAttribute('aria-checked', on ? 'true' : 'false');
          b.classList.toggle('is-on', on);
          b.disabled = !!mineIdx || closed;
          if (show) { var v = pct(res, k, opcoes.map(function (o, i) { return String(i); })); b.querySelector('.ev-poll__pct').textContent = v + '%'; b.querySelector('.ev-poll__fill').style.width = v + '%'; }
        });
        go.hidden = !!mineIdx || closed;
        go.disabled = !api || !pick;
        status.textContent = '';
        var k = !api ? 'off' : closed ? 'closed' : fail ? fail : mineIdx ? 'voted' : '';
        if (k) status.appendChild(note(k));
      }
      go.addEventListener('click', function () {
        if (!api || !pick || mineIdx) return;
        go.disabled = true; fail = '';
        vote(pollVoz, pick).then(function (r) { mineIdx = pick; saveVote(pollVoz, pick); res = r; })
          .catch(function (e) {
            res = (e && e.data) || res;
            fail = e && e.kind === 'limit' ? 'limit' : e && e.kind === 'dup' ? 'dup' : 'down';
            if (fail === 'dup') { mineIdx = pick; saveVote(pollVoz, pick); }
          })
          .then(paint);
      });
      paint();
      if (api && (mineIdx || closed)) results(pollVoz).then(function (r) { res = r; paint(); }, function () {});
    }
  }
})();
