/* Mode relecture de la page russe : ouvrir /ru/?relecture.
   - Sous chaque texte russe, sa traduction française (attribut data-fr), en bleu.
   - Cliquer sur un texte : un panneau propose d'autres traductions (fichier variantes.js),
     chacune avec sa traduction française ; on peut aussi corriger le texte directement.
   - « Télécharger la page corrigée » produit le nouveau ru/index.html (seuls les textes
     modifiés et leur traduction française changent) ; « Copier les corrections » donne la liste.
   Les visiteurs ne chargent jamais ce fichier. */
(function(){
  var s = document.createElement('script');
  s.src = 'variantes.js?' + Date.now();
  s.onload = s.onerror = start;
  document.head.appendChild(s);

  function start(){
    var VAR = window.VARIANTES || {};
    document.documentElement.classList.add('relecture');

    var css = document.createElement('style');
    css.textContent = [
      '.relecture .site-header{position:static}',
      '.relecture .site-header .wrap{height:auto; flex-wrap:wrap; padding-block:8px}',
      '.relecture .menu-btn{display:none}',
      '.relecture .nav{position:static; display:flex !important; flex-wrap:wrap; justify-content:flex-end}',
      '.relecture [data-fr]{outline:1px dashed rgba(29,95,191,.45); outline-offset:3px; border-radius:2px; cursor:text}',
      '.relecture [data-fr].has-var{outline-color:rgba(29,95,191,.9)}',
      '.relecture [data-fr].actif{outline:2px solid #1d5fbf; background:#fffbe6}',
      '.relecture [data-fr].modifie{background:#fff3c4}',
      '.relecture [data-fr]::after{content:"FR · " attr(data-fr); display:block; margin-top:6px; padding:4px 8px;',
      '  background:#eef4ff; border-left:3px solid #1d5fbf; color:#1d3f7a; text-align:left;',
      '  font:italic 400 13px/1.45 Inter, Arial, sans-serif; letter-spacing:0; text-transform:none; white-space:normal}',
      '.relecture [data-fr].has-var::after{content:"FR · " attr(data-fr) "   ▸ " attr(data-nvar)}',
      '.relecture .hero-top.has-sub{height:auto}',
      '#rl-bar{position:fixed; left:0; right:0; bottom:0; z-index:100; display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px;',
      '  padding:12px 16px; background:#1d3f7a; color:#fff; font:14px/1.4 Inter, Arial, sans-serif; box-shadow:0 -4px 16px rgba(0,0,0,.15)}',
      '#rl-bar strong{font-weight:600} #rl-bar .grow{flex:1} #rl-bar .n{opacity:.85}',
      '#rl-bar button{font:inherit; cursor:pointer; border:0; border-radius:8px; padding:8px 14px; background:#fff; color:#1d3f7a}',
      '#rl-bar button:disabled{opacity:.5; cursor:default}',
      '#rl-panel{position:fixed; z-index:101; right:16px; bottom:76px; width:min(420px, calc(100vw - 32px)); max-height:calc(100vh - 110px); overflow:auto;',
      '  background:#fff; border:2px solid #1d3f7a; border-radius:14px; box-shadow:0 10px 30px rgba(0,0,0,.2); font:14px/1.45 Inter, Arial, sans-serif; color:#111}',
      '#rl-panel[hidden]{display:none}',
      '#rl-panel header{display:flex; align-items:center; justify-content:space-between; gap:8px; padding:12px 14px; border-bottom:1px solid #d9dfeb; position:sticky; top:0; background:#fff}',
      '#rl-panel header strong{font-weight:600}',
      '#rl-panel header button{border:0; background:none; font-size:22px; line-height:1; cursor:pointer; color:#1d3f7a}',
      '#rl-panel ol{list-style:none; margin:0; padding:8px}',
      '#rl-panel li button{display:block; width:100%; text-align:left; font:inherit; cursor:pointer; background:#fff; border:1.5px solid #d9dfeb; border-radius:10px; padding:10px 12px; margin:0 0 8px}',
      '#rl-panel li button:hover{border-color:#1d3f7a}',
      '#rl-panel li button.choisi{border-color:#1d3f7a; background:#eef4ff}',
      '#rl-panel .tag{display:block; font:12px/1 "DM Mono", monospace; color:#57554F; margin-bottom:6px}',
      '#rl-panel .choisi .tag::after{content:"  ✓ affiché"; color:#1d3f7a; font-weight:600}',
      '#rl-panel .ru{display:block; font-size:15px}',
      '#rl-panel .fr{display:block; margin-top:4px; font-style:italic; color:#1d3f7a; font-size:13px}',
      '#rl-panel .aide{margin:0; padding:4px 14px 14px; color:#57554F; font-size:13px}',
      '#rl-head{margin:16px auto 0; max-width:var(--maxw); padding:0 16px}',
      '#rl-head .box{background:#fff; border:1.5px dashed #1d5fbf; border-radius:14px; padding:16px 20px; font-size:15px}',
      '#rl-head .lbl{font:12px/1 "DM Mono", monospace; color:#57554F; text-transform:uppercase; letter-spacing:.06em; margin:12px 0 6px}',
      '#rl-head .lbl:first-child{margin-top:0}',
      'body.rl-pad{padding-bottom:120px}'
    ].join('\n');
    document.head.appendChild(css);
    document.body.classList.add('rl-pad');

    // Titre de l'onglet et description : encadré en haut de page
    var titleEl = document.querySelector('title[data-fr]');
    var descEl = document.querySelector('meta[name="description"][data-fr]');
    var head = document.createElement('div');
    head.id = 'rl-head';
    head.innerHTML = '<div class="box"><p class="lbl">Titre de l\'onglet</p><p id="rl-title"></p>' +
      '<p class="lbl">Description (moteurs de recherche)</p><p id="rl-desc"></p></div>';
    var main = document.querySelector('main');
    main.parentNode.insertBefore(head, main);
    var rlTitle = head.querySelector('#rl-title'), rlDesc = head.querySelector('#rl-desc');
    rlTitle.textContent = titleEl.textContent; rlDesc.textContent = descEl.getAttribute('content');
    [[rlTitle, titleEl], [rlDesc, descEl]].forEach(function(p){
      p[0].setAttribute('data-fr', p[1].getAttribute('data-fr'));
      if (p[1].getAttribute('data-k')) p[0].setAttribute('data-k', p[1].getAttribute('data-k'));
    });

    var items = [].slice.call(document.body.querySelectorAll('[data-fr]'))
      .filter(function(el){ return el !== rlTitle && el !== rlDesc; });
    var all = [rlTitle, rlDesc].concat(items);

    // État de chaque texte : contenu et traduction d'origine, puis « base » = dernière proposition choisie
    var st = new Map();
    all.forEach(function(el){
      var dot = el.querySelector(':scope > .dot:last-child');
      st.set(el, {
        html0: el.innerHTML, fr0: el.getAttribute('data-fr'),
        base: el.innerHTML, frBase: el.getAttribute('data-fr'),
        suffix: dot ? dot.outerHTML : ''
      });
      var v = VAR[el.getAttribute('data-k')];
      if (v && v.length){ el.classList.add('has-var'); el.setAttribute('data-nvar', v.length + (v.length > 1 ? ' autres traductions proposées' : ' autre traduction proposée')); }
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'true');
      el.setAttribute('lang', 'ru');
      el.addEventListener('input', function(){ onInput(el); });
      el.addEventListener('focus', function(){ show(el); });
    });

    // Pas de navigation pendant la relecture
    document.addEventListener('click', function(e){
      var a = e.target.closest('a');
      if (a && a.closest('[data-fr]')){ e.preventDefault(); e.stopPropagation(); }
    }, true);

    function cleanFr(fr){ return fr.replace(/\s*\(proche d[^)]*\)\s*$/, ''); }
    function finalFr(el){ return cleanFr(st.get(el).frBase); }
    function onInput(el){
      var x = st.get(el);
      el.setAttribute('data-fr', el.innerHTML === x.base ? x.frBase : x.frBase + '  ✎ texte modifié à la main : vérifiez la traduction');
      refresh(); render();
    }
    function changed(){
      return all.filter(function(el){ var x = st.get(el); return el.innerHTML !== x.html0 || finalFr(el) !== x.fr0; });
    }

    // Panneau des traductions proposées
    var panel = document.createElement('div');
    panel.id = 'rl-panel'; panel.hidden = true;
    document.body.appendChild(panel);
    var current = null;
    panel.addEventListener('mousedown', function(e){ e.preventDefault(); }); // ne pas faire perdre le curseur au texte

    function opts(el){
      var x = st.get(el);
      var list = [{ ru: x.html0.slice(0, x.html0.length - x.suffix.length), fr: x.fr0, tag: 'Texte actuel de la page' }];
      (VAR[el.getAttribute('data-k')] || []).forEach(function(v, i){ list.push({ ru: v.ru, fr: v.fr, tag: 'Proposition ' + (i + 1) }); });
      return list;
    }
    function show(el){
      if (current && current !== el) current.classList.remove('actif');
      current = el; el.classList.add('actif'); render(); panel.hidden = false;
    }
    function render(){
      if (!current) return;
      var el = current, x = st.get(el), list = opts(el);
      var h = '<header><strong>Choisir une traduction</strong><button type="button" aria-label="Fermer" data-close>×</button></header><ol>';
      list.forEach(function(o, i){
        var on = el.innerHTML === o.ru + x.suffix;
        h += '<li><button type="button" data-i="' + i + '"' + (on ? ' class="choisi"' : '') + '><span class="tag">' + o.tag + '</span>' +
             '<span class="ru" lang="ru">' + o.ru + '</span><span class="fr">FR · ' + esc(o.fr) + '</span></button></li>';
      });
      h += '</ol><p class="aide">' + (list.length > 1 ? 'Cliquez sur une proposition pour l\'afficher dans la page. ' : 'Pas d\'autre proposition pour ce texte. ') +
           'Vous pouvez aussi modifier le texte directement dans la page, ou partir d\'une proposition et la retoucher.</p>';
      panel.innerHTML = h;
      panel.querySelector('[data-close]').onclick = function(){ panel.hidden = true; el.classList.remove('actif'); current = null; };
      [].forEach.call(panel.querySelectorAll('[data-i]'), function(b){
        b.onclick = function(){
          var o = list[+b.getAttribute('data-i')];
          el.innerHTML = o.ru + x.suffix;
          x.base = el.innerHTML; x.frBase = o.fr;
          el.setAttribute('data-fr', o.fr);
          refresh(); render();
        };
      });
    }

    var bar = document.createElement('div');
    bar.id = 'rl-bar';
    bar.innerHTML = '<strong>Mode relecture</strong><span class="grow">Cliquez sur un texte russe pour choisir une autre traduction ou le corriger. Le français est en bleu dessous.</span>' +
      '<span class="n" id="rl-n">0 correction</span>' +
      '<button type="button" id="rl-copy" disabled>Copier les corrections</button>' +
      '<button type="button" id="rl-dl" disabled>Télécharger la page corrigée</button>';
    document.body.appendChild(bar);
    var nEl = bar.querySelector('#rl-n'), copyBtn = bar.querySelector('#rl-copy'), dlBtn = bar.querySelector('#rl-dl');

    function refresh(){
      var c = changed();
      all.forEach(function(el){ el.classList.toggle('modifie', c.indexOf(el) !== -1); });
      nEl.textContent = c.length + (c.length > 1 ? ' corrections' : ' correction');
      copyBtn.disabled = dlBtn.disabled = c.length === 0;
    }
    window.addEventListener('beforeunload', function(e){ if (changed().length){ e.preventDefault(); e.returnValue = ''; } });

    function text(h){ var d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); }
    function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function escAttr(t){ return esc(t).replace(/'/g, '&#x27;'); }
    function clean(h){ return h.replace(/&nbsp;/g, ' ').replace(/<br>$/, ''); }

    copyBtn.addEventListener('click', function(){
      var out = changed().map(function(el){
        return 'Avant : ' + text(st.get(el).html0) + '\nAprès : ' + text(el.innerHTML) + '\nFR : ' + el.getAttribute('data-fr');
      }).join('\n\n');
      navigator.clipboard.writeText(out).then(function(){ copyBtn.textContent = 'Copié ✓'; setTimeout(function(){ copyBtn.textContent = 'Copier les corrections'; }, 1500); },
        function(){ window.prompt('Copiez le texte :', out); });
    });

    // Dans le fichier source : balise ouvrante et contenu du n-ième élément portant data-fr après « from »
    function locate(src, from, n){
      var re = /<([a-zA-Z0-9]+)\b[^>]*\sdata-fr="[^"]*"[^>]*>/g, m, k = -1;
      re.lastIndex = from;
      while ((m = re.exec(src))){ if (++k === n) break; }
      if (!m) throw new Error('élément introuvable');
      var tag = m[1].toLowerCase(), start = re.lastIndex, depth = 1, x;
      var t = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'gi'); t.lastIndex = start;
      while ((x = t.exec(src))){ depth += x[1] ? -1 : 1; if (!depth) return { tagAt: m.index, tag: m[0], start: start, end: x.index }; }
      throw new Error('balise non fermée');
    }
    function frPatch(tagAt, tag, fr){
      var a = / data-fr="([^"]*)"/.exec(tag);
      var at = tagAt + a.index + ' data-fr="'.length;
      return [at, at + a[1].length, escAttr(fr)];
    }

    dlBtn.addEventListener('click', function(){
      fetch(location.pathname, {cache: 'no-store'}).then(function(r){ return r.text(); }).then(function(src){
        var bodyAt = src.search(/<body[\s>]/), patches = [];
        items.forEach(function(el, i){
          var x = st.get(el);
          if (el.innerHTML === x.html0 && finalFr(el) === x.fr0) return;
          var p = locate(src, bodyAt, i);
          if (el.innerHTML !== x.html0) patches.push([p.start, p.end, clean(el.innerHTML)]);
          if (finalFr(el) !== x.fr0) patches.push(frPatch(p.tagAt, p.tag, finalFr(el)));
        });
        var mt = /<title\b[^>]*>/.exec(src), mte = src.indexOf('</title>');
        if (rlTitle.innerHTML !== st.get(rlTitle).html0) patches.push([mt.index + mt[0].length, mte, esc(text(rlTitle.innerHTML))]);
        if (finalFr(rlTitle) !== st.get(rlTitle).fr0) patches.push(frPatch(mt.index, mt[0], finalFr(rlTitle)));
        var md = /<meta name="description"[^>]*>/.exec(src);
        if (rlDesc.innerHTML !== st.get(rlDesc).html0){
          var c = / content="([^"]*)"/.exec(md[0]), at = md.index + c.index + ' content="'.length;
          patches.push([at, at + c[1].length, esc(text(rlDesc.innerHTML))]);
        }
        if (finalFr(rlDesc) !== st.get(rlDesc).fr0) patches.push(frPatch(md.index, md[0], finalFr(rlDesc)));
        patches.sort(function(a, b){ return b[0] - a[0]; });
        patches.forEach(function(p){ src = src.slice(0, p[0]) + p[2] + src.slice(p[1]); });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([src], {type: 'text/html'}));
        a.download = 'index.html';
        document.body.appendChild(a); a.click(); a.remove();
      }).catch(function(err){
        alert('Le téléchargement a échoué (' + err.message + '). Utilisez « Copier les corrections » à la place.');
      });
    });
  }
})();
