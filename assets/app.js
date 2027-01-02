/* Web s prezentací aplikací – bez závislostí, funguje i z file:// a ze statického hostingu. */
(function () {
  'use strict';
  var SITE = window.SITE || {}, APPS = window.APPS || [];
  var OWNER = SITE.owner || 'krovak1';
  var view = document.getElementById('view');
  var state = { cat: 'all', plat: 'all', q: '' };

  /* ---------- pomocné ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function fmtSize(b) { if (!b) return ''; var u = ['B', 'kB', 'MB', 'GB'], i = 0; while (b >= 1024 && i < 3) { b /= 1024; i++; } return (i ? b.toFixed(b < 10 ? 1 : 0) : b) + ' ' + u[i]; }
  function fmtDate(s) { if (!s) return ''; var d = new Date(s); if (isNaN(d)) return ''; return d.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function plural(n, a, b, c) { return n === 1 ? a : (n >= 2 && n <= 4 ? b : c); }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 1800); }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('Zkopírováno'); }, fallback); else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Zkopírováno'); } catch (e) { } ta.remove(); }
  }

  var ICONS = {
    linux: '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 2c-2.2 0-3.6 1.9-3.6 4.4 0 1.3.3 2.2-.4 3.4C6.9 11.6 5 14 5 16.6c0 .8.2 1.4.5 1.9-.6.3-1.5.6-1.5 1.4 0 1.1 1.7 1.2 3.3 1.6 1.2.3 2 .7 2.8.7.9 0 1.3-.5 1.9-.5s1 .5 1.9.5c.8 0 1.6-.4 2.8-.7 1.6-.4 3.3-.5 3.3-1.6 0-.8-.9-1.1-1.5-1.4.3-.5.5-1.1.5-1.9 0-2.6-1.9-5-3-6.8-.7-1.2-.4-2.1-.4-3.4C15.6 3.9 14.2 2 12 2zm-1.5 4a.9 1.1 0 1 1 0 2.2.9 1.1 0 0 1 0-2.2zm3 0a.9 1.1 0 1 1 0 2.2.9 1.1 0 0 1 0-2.2zM12 8.8c.8 0 1.8.5 1.8.9s-1 1-1.8 1-1.8-.6-1.8-1 1-.9 1.8-.9z"/></svg>',
    windows: '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M3 5.5l7.4-1v7H3v-6zm0 13l7.4 1v-7H3v6zm8.4 1.1L21 21v-8.5h-9.6v7.1zm0-15.2v7.1H21V3l-9.6 1.4z"/></svg>',
    android: '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M17.6 9.5l1.8-3.1a.4.4 0 0 0-.7-.4l-1.8 3.2a11 11 0 0 0-9.8 0L5.3 6a.4.4 0 0 0-.7.4l1.8 3.1A10.4 10.4 0 0 0 1 18h22a10.4 10.4 0 0 0-5.4-8.5zM7 15.3a1.2 1.2 0 1 1 0-2.5 1.2 1.2 0 0 1 0 2.5zm10 0a1.2 1.2 0 1 1 0-2.5 1.2 1.2 0 0 1 0 2.5z"/></svg>',
    box: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 2l9 5v10l-9 5-9-5V7l9-5zM3 7l9 5 9-5M12 12v10"/></svg>',
    down: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v16H5.5A1.5 1.5 0 0 0 4 20.5v-16zM4 20.5A1.5 1.5 0 0 0 5.5 22H20M8 7h8"/></svg>',
    gh: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    bug: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M8 9a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0V9zM12 9v9M3 13h5M16 13h5M4 7l4 2M20 7l-4 2M4 19l4-2M20 19l-4-2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var PLAT_NAME = { linux: 'Linux', windows: 'Windows', android: 'Android' };

  function visitorOS() {
    var ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
    if (/Linux|X11|CrOS/i.test(ua)) return 'linux';
    return '';
  }
  var MY_OS = visitorOS();

  var stopPromos;
  // 6 náhodných aplikací do banneru; při další návštěvě jiné, dokud se neprostřídají všechny
  var bannerPick;
  function pickSlides() {
    if (bannerPick) return bannerPick;
    var custom = {}, seen = [], last = [];
    (SITE.promos || []).forEach(function(p){ custom[p.app] = p; });
    var pool = APPS.filter(function(a){ return a.shots && a.shots.length && a.id !== 'widgetforge' && a.id !== 'linamp'; });
    try {
      var saved = JSON.parse(localStorage.getItem('banner') || '{}');
      seen = saved.seen || []; last = saved.last || [];
    } catch(e) {}
    function shuffle(list){
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t;
      }
      return list;
    }
    var chosen = shuffle(pool.filter(function(a){ return seen.indexOf(a.id) < 0; })).slice(0, 6);
    if (chosen.length < 6) {
      seen = [];
      var rest = shuffle(pool.filter(function(a){ return chosen.indexOf(a) < 0 && last.indexOf(a.id) < 0; }));
      chosen = chosen.concat(rest.slice(0, 6 - chosen.length));
    }
    var ids = chosen.map(function(a){ return a.id; });
    try { localStorage.setItem('banner', JSON.stringify({ seen: seen.concat(ids), last: ids })); } catch(e) {}
    bannerPick = chosen.map(function(a){
      return custom[a.id] || { app: a.id, title: a.name, genre: a.education ? 'Výuka' : SITE.categories[a.category], text: a.tagline,
        image: a.shots[0].src, accent: 'color-mix(in srgb, ' + a.color + ' 55%, white)', format: 'auto' };
    });
    return bannerPick;
  }

  function premiereHTML() {
    var slides = pickSlides();
    if (!slides.length) return '';
    return '<section class="promos" aria-label="Vybrané aplikace">' +
      '<div class="promo-track">' + slides.map(function(p,i){
        var app = APPS.find(function(a){return a.id === p.app;});
        var detail = '#/app/'+esc(app.id);
        var links = app.play
          ? '<a href="'+esc(app.play)+'">'+esc(app.playLabel || 'Hrát online')+'</a><a href="'+esc(app.website || detail)+'">'+(app.website ? 'Web hry' : 'O aplikaci')+' →</a>'
          : '<a href="'+detail+'/stahnout">Stáhnout' + (app.education ? ' pro Android' : '') + '</a><a href="'+detail+'">O aplikaci →</a>';
        var variant = p.format ? ' lesson '+esc(p.format) : '';
        return '<article class="promo'+variant+'" style="--accent-game:'+esc(p.accent)+'" '+(i?'inert':'')+'>' +
          '<img alt="" src="'+esc(p.image)+'"><div><small>'+esc(p.genre)+'</small>' +
          '<h2>'+esc(p.title)+'</h2><p>'+esc(p.text)+'</p>'+links+'</div></article>';
      }).join('') + '</div>' +
      '<div class="promo-controls"><button class="prev" aria-label="Předchozí karta">‹</button>' +
      slides.map(function(p,i){return '<button class="pick" aria-label="'+esc(p.title)+'" aria-current="'+(i===0)+'"></button>';}).join('') +
      '<button class="next" aria-label="Další karta">›</button><button class="pause"></button></div></section>';
  }

  function startPromos() {
    var root = $('.promos');
    if (!root) return;
    var track = $('.promo-track', root), cards = Array.from(track.children);
    var dots = $$('.pick', root), pause = $('.pause', root);
    var index = 0, timer, start, hover = false;
    // snímky z telefonu (na výšku) se ukazují jako telefon
    $$('.promo.auto img', root).forEach(function(img){
      function fit(){ if (img.naturalHeight > img.naturalWidth) img.parentNode.classList.add('phone'); }
      if (img.complete) fit(); else img.addEventListener('load', fit);
    });
    var paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function schedule(){
      clearTimeout(timer);
      if (!paused && !hover && !document.hidden && !start)
        timer = setTimeout(function(){show(index+1);}, 7500);
    }
    function playback(value){
      paused = value;
      pause.classList.toggle('paused',paused);
      pause.title = paused ? 'Spustit střídání karet' : 'Pozastavit střídání karet';
      pause.setAttribute('aria-label', pause.title);
      track.setAttribute('aria-live',paused?'polite':'off');
      schedule();
    }
    function show(i){
      var previous = index;
      index = (i+cards.length)%cards.length;
      // Při skoku přes více karet neprojíždět všechny mezilehlé snímky.
      track.style.transitionDuration = Math.abs(index-previous)>1 ? '0s' : '';
      track.style.transform = 'translateX('+(-100*index)+'%)';
      cards.forEach(function(card,j){
        card.inert = j!==index;
        dots[j].setAttribute('aria-current',String(j===index));
      });
      schedule();
    }
    function select(i){ playback(true); show(i); }
    $('.prev',root).onclick = function(){select(index-1);};
    $('.next',root).onclick = function(){select(index+1);};
    dots.forEach(function(dot,i){dot.onclick=function(){select(i);};});
    pause.onclick = function(){playback(!paused);};
    root.onpointerenter = function(e){if(e.pointerType==='mouse'){hover=true;schedule();}};
    root.onpointerleave = function(){hover=false;schedule();};
    root.onfocusin = function(e){if(e.target!==pause) playback(true);};
    root.onkeydown = function(e){
      if(e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
      e.preventDefault();
      var moveFocus = track.contains(e.target) || e.target.matches('.pick');
      select(index+(e.key==='ArrowRight'?1:-1));
      if(moveFocus) dots[index].focus({preventScroll:true});
    };
    track.ontouchstart = function(e){start=e.touches.length===1?e.touches[0]:null;schedule();};
    track.ontouchcancel = function(){start=null;schedule();};
    track.ontouchend = function(e){
      if(!start) return;
      var dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.4) select(index+(dx<0?1:-1));
      else schedule();
    };
    document.addEventListener('visibilitychange',schedule);
    stopPromos = function(){clearTimeout(timer);document.removeEventListener('visibilitychange',schedule);};
    playback(paused);
  }
  function iconHTML(app, cls) {
    if (app.iconPath) return '<img class="app-icon ' + (cls || '') + '" src="' + esc(app.iconPath) + '" alt="" loading="lazy">';
    return '<span class="app-icon ph ' + (cls || '') + '">' + esc(app.name.charAt(0)) + '</span>';
  }
  function platsHTML(app) {
    return '<span class="plats">' + app.platforms.map(function (p) { return '<span class="plat" title="' + PLAT_NAME[p] + '">' + ICONS[p] + PLAT_NAME[p] + '</span>'; }).join('') + '</span>';
  }

  /* ---------- GitHub Releases (živě, s mezipamětí 10 minut) ---------- */
  var relCache = {}, snapshot = window.RELEASES || {};
  function getRelease(repo) {
    if (relCache[repo]) return relCache[repo];
    // mezipaměť platí 10 min a jen pro aktuální sestavení webu (po každém nahrání webu se zahodí)
    var key = 'rel3:' + (SITE.generated || '') + ':' + OWNER + '/' + repo, c = store(key);
    if (c && Date.now() - c.t < 600e3) return (relCache[repo] = Promise.resolve(c.d));
    relCache[repo] = fetch('https://api.github.com/repos/' + OWNER + '/' + repo + '/releases?per_page=40', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (list) {
        var j = mergeReleases(list);
        var d = j ? { tag: j.tag_name, name: j.name, date: j.published_at, url: j.html_url, assets: (j.assets || []).map(function (a) { return { name: a.name, url: a.browser_download_url, size: a.size, n: a.download_count }; }) } : null;
        store(key, { t: Date.now(), d: d }); return d;
      })
      .catch(function () { return (c && c.d) || snapshot[repo]; });
    return relCache[repo];
  }

  // zkušební sestavení se nenabízí; vydání pro počítač (v…) a Android (android-v…) se sloučí
  function mergeReleases(list) {
    var dev = /(^|[-_.])(dev|devel|rc|rtm|beta|alpha|pre|snapshot)/i;
    function fam(t) { return t.replace(/v?\d.*$/, '').replace(/^[-_]+|[-_]+$/g, '').toLowerCase(); }
    function apk(a) { return /\.apk$/i.test(a.name); }
    var rel = list.filter(function (r) { return !r.draft && !r.prerelease && !dev.test(r.tag_name); })
      .sort(function (a, b) { return Date.parse(b.published_at) - Date.parse(a.published_at); });
    if (!rel.length) return null;
    var out = Object.assign({}, rel[0]), assets = (rel[0].assets || []).slice(), seen = {};
    seen[fam(rel[0].tag_name)] = 1;
    rel.slice(1).forEach(function (r) {
      var f = fam(r.tag_name);
      if (seen[f] || (f !== '' && f !== 'android')) return;
      seen[f] = 1;
      var hasApk = assets.some(apk);
      (r.assets || []).forEach(function (a) {
        if (/^sha256sums/i.test(a.name) || (hasApk && apk(a)) || assets.some(function (x) { return x.name === a.name; })) return;
        assets.push(a);
      });
    });
    out.assets = assets;
    out.tag_name = out.tag_name.replace(/^android-/, '');
    return out;
  }

  function vnum(t) { return String(t || '').replace(/^[^\d]*/, '').split(/[^\d]+/).map(Number); }
  function newer(a, b) { var x = vnum(a), y = vnum(b); for (var i = 0; i < Math.max(x.length, y.length); i++) { var d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; } return false; }

  function classify(name) {
    var n = name.toLowerCase();
    if (/\.(sha256|sha512|md5|sig|asc|blockmap|yml|yaml|json)$/.test(n) || /checksums?/.test(n)) return null;
    if (/^vedanek-.*[.]html$/.test(n)) return { plat: 'web', label: 'Offline verze (HTML)', rank: 1 };
    if (/^mujdoom-web-.*\.zip$/.test(n)) return { plat: 'web', label: 'Hra pro prohlížeč (ZIP)', rank: 1 };
    if (/^sha256sums/i.test(n)) return { plat: 'source', label: 'Kontrolní součty SHA-256', rank: 10 };
    if (/\.apk$/.test(n)) return { plat: 'android', label: 'APK pro Android', rank: 1 };
    if (/\.(exe|msi)$/.test(n)) return /setup|install|instal/.test(n) ? { plat: 'windows', label: 'Instalátor pro Windows', rank: 1 } : { plat: 'windows', label: 'Portable EXE (bez instalace)', rank: 2 };
    if (/\.zip$/.test(n) && /win|portable|x64/.test(n)) return { plat: 'windows', label: 'Portable ZIP (bez instalace)', rank: 3 };
    if (/\.src\.rpm$/.test(n)) return { plat: 'source', label: 'Zdrojový RPM', rank: 9 };
    if (/\.rpm$/.test(n)) return { plat: 'linux', label: 'RPM – Fedora, openSUSE', rank: MY_DISTRO === 'deb' ? 3 : 1, cmd: (/suse/i.test(navigator.userAgent) ? 'sudo zypper install ./' : 'sudo dnf install ./') + name };
    if (/\.pkg\.tar\.zst$/.test(n)) return { plat: 'linux', label: 'Arch, Manjaro', rank: 3, cmd: 'sudo pacman -U ' + name };
    if (/\.deb$/.test(n)) return { plat: 'linux', label: 'DEB – Debian, Ubuntu, Mint', rank: MY_DISTRO === 'deb' ? 1 : 2, cmd: 'sudo apt install ./' + name };
    if (/\.pkg\.tar\.(zst|xz)$/.test(n)) return { plat: 'linux', label: 'Arch / Manjaro', rank: 4, cmd: 'sudo pacman -U ./' + name };
    if (/pkgbuild/.test(n)) return { plat: 'linux', label: 'PKGBUILD – Arch / Manjaro', rank: 5 };
    if (/\.appimage$/.test(n)) return { plat: 'linux', label: 'AppImage – všechny distribuce', rank: 3, cmd: 'chmod +x ' + name + ' && ./' + name };
    if (/\.flatpak(ref)?$/.test(n)) return { plat: 'linux', label: 'Flatpak', rank: 4, cmd: 'flatpak install ./' + name };
    if (/\.(tar\.gz|tgz|tar\.xz|zip)$/.test(n)) return { plat: 'source', label: 'Archiv / zdrojové kódy', rank: 8 };
    return { plat: 'source', label: 'Další soubor', rank: 9 };
  }
  var MY_DISTRO = /Ubuntu|Debian|Mint/i.test(navigator.userAgent) ? 'deb' : '';
  var GROUPS = [['windows', 'Windows'], ['linux', 'Linux'], ['android', 'Android'], ['web', 'Prohlížeč'], ['source', 'Ostatní']];

  function renderAssets(rel, repo, color) {
    var releasesUrl = 'https://github.com/' + OWNER + '/' + repo.repo + '/releases';
    if (rel === undefined) {
      return '<p class="note">Nepodařilo se načíst seznam souborů (limit GitHub API nebo offline). ' +
        '<a class="btn sm" style="margin-top:8px" href="' + releasesUrl + '/latest" target="_blank" rel="noopener">' + ICONS.down + 'Otevřít stažení na GitHubu</a></p>';
    }
    if (!rel || !rel.assets.length) {
      return '<p class="note">Hotové balíčky zatím nejsou vydané – aplikaci lze sestavit ze zdrojů podle manuálu.</p>' +
        '<a class="btn sm" href="https://github.com/' + OWNER + '/' + repo.repo + '/archive/HEAD.zip">' + ICONS.down + 'Stáhnout zdrojové kódy (ZIP)</a>';
    }
    if (repo.match) { var mre = new RegExp(repo.match, 'i'); rel = Object.assign({}, rel, { assets: rel.assets.filter(function (x) { return mre.test(x.name); }) }); }
    var items = rel.assets.map(function (a) { var c = classify(a.name); return c ? Object.assign({}, a, c) : null; }).filter(Boolean);
    var recDone = false, html = '';
    GROUPS.forEach(function (g) {
      var list = items.filter(function (i) { return i.plat === g[0]; }).sort(function (a, b) { return a.rank - b.rank || a.name.localeCompare(b.name); });
      if (!list.length) return;
      html += '<div class="dl-group"><h4>' + (ICONS[g[0]] || '') + g[1] + '</h4>';
      list.forEach(function (a) {
        var rec = !recDone && g[0] === MY_OS && (recDone = true);
        html += '<a class="asset' + (rec ? ' rec' : '') + '" href="' + esc(a.url) + '" style="--c:' + color + '">' +
          '<span class="a-ic">' + ICONS.down + '</span><span class="a-txt"><span class="a-name">' + esc(a.label) + (rec ? '<span class="rec-badge">pro váš systém</span>' : '') + '</span>' +
          '<span class="a-file">' + esc(a.name) + '</span></span><span class="a-size">' + fmtSize(a.size) + '</span></a>';
        if (a.cmd) html += '<div class="cmd"><code>' + esc(a.cmd) + '</code><button data-copy="' + esc(a.cmd) + '">Kopírovat</button></div>';
      });
      html += '</div>';
    });
    var total = rel.assets.reduce(function (s, a) { return s + (a.n || 0); }, 0);
    html += '<p class="note">Vydáno ' + esc(fmtDate(rel.date)) + (total ? ' · ' + total + ' ' + plural(total, 'stažení', 'stažení', 'stažení') : '') +
      ' · <a href="' + releasesUrl + '" target="_blank" rel="noopener" style="text-decoration:underline">starší verze</a></p>';
    return html;
  }

  /* ---------- seznam aplikací ---------- */
  function normalizeQuery(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function matches(a) {
    if (state.cat !== 'all' && a.category !== state.cat && !(state.cat === 'education' && a.education)) return false;
    if (state.plat !== 'all' && a.platforms.indexOf(state.plat) < 0) return false;
    if (state.q) {
      var hay = normalizeQuery(a.name + ' ' + a.tagline + ' ' + a.features.join(' ') + ' ' + a.tech.join(' ') + ' ' + (SITE.categories[a.category] || ''));
      return normalizeQuery(state.q).split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    }
    return true;
  }

  function cardHTML(a, i) {
    var edition = state.plat === 'android' && a.repos.find(function(r){return /^Android/i.test(r.label);}) || a.repos[0];
    var ver = edition.tag || '';
    return '<article class="card fade-in" style="--c:' + a.color + ';animation-delay:' + (i * 40) + 'ms" data-id="' + a.id + '">' +
      '<a class="stretch" href="#/app/' + a.id + '" aria-label="' + esc(a.name) + '"></a>' +
      '<div class="card-top">' + iconHTML(a) + '<div><div class="cat">' + esc(SITE.categories[a.category]) + '</div><h3>' + esc(a.name) + '</h3></div></div>' +
      '<p>' + esc(a.tagline) + '</p>' +
      '<div class="card-meta">' + platsHTML(a) + (ver ? '<span class="ver" data-ver="' + edition.repo + '">' + esc(ver) + '</span>' : '') + '</div>' +
      '<div class="card-actions"><a class="btn sm primary" href="#/app/' + a.id + '/stahnout">' + ICONS.down + 'Stáhnout</a>' +
      (a.manual ? '<a class="btn sm" href="' + a.manual + '">' + ICONS.book + 'Návod</a>' : '') + '</div></article>';
  }

  function renderList() {
    var list = APPS.filter(matches);
    $('#cards').innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty">Nic nenalezeno. Zkus jiný filtr.</div>';
    $('#count').textContent = list.length + ' ' + plural(list.length, 'aplikace', 'aplikace', 'aplikací');
    $$('.chip[data-cat]').forEach(function (c) { c.classList.toggle('on', c.dataset.cat === state.cat); });
    $$('.chip[data-plat]').forEach(function (c) { c.classList.toggle('on', c.dataset.plat === state.plat); });
    // živé verze
    $$('[data-ver]').forEach(function (el) {
      getRelease(el.dataset.ver).then(function (r) { if (r && r.tag && !newer(el.textContent, r.tag)) { el.textContent = r.tag; el.classList.add('live'); el.title = 'Poslední vydání: ' + fmtDate(r.date); } });
    });
    $$('.card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
  }

  function pageHome() {
    var cats = Object.keys(SITE.categories);
    var platCount = {}; APPS.forEach(function (a) { a.platforms.forEach(function (p) { platCount[p] = 1; }); });
    var latest = APPS.slice().sort(function(a,b){return Date.parse(b.updated)-Date.parse(a.updated);});
    var last = latest[0] && latest[0].updated;
    var repoCount = new Set(APPS.flatMap(function(a){return a.repos.map(function(r){return r.repo;});})).size;
    view.innerHTML =
      '<section class="hero fade-in">' +
      '<span class="pill"><span class="dot"></span>Open source · zdarma · česky</span>' +
      '<h1>Aplikace pro <span class="grad">Linux, Windows a Android</span></h1>' +
      '<p class="lead">Hudební přehrávače, IPTV, domácí kino z NASu, převodník médií, synchronizace cloudů, antivirus, nástroje pro síť a disky, aplikace do práce, zdravotní widgety, výuka čtení, matematiky, angličtiny a přírodních věd i vlastní hry. Všechno od jednoho autora, zdarma, bez reklam a sledování.</p>' +
      '<div class="hero-cta"><a class="btn primary" href="#aplikace">' + ICONS.box + 'Prohlédnout aplikace</a><a class="btn" href="https://github.com/' + OWNER + '" target="_blank" rel="noopener">' + ICONS.gh + 'GitHub</a></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + APPS.length + '</b><span>aplikací</span></div>' +
      '<div class="stat"><b>' + Object.keys(platCount).length + '</b><span>platformy</span></div>' +
      '<div class="stat"><b>' + repoCount + '</b><span>repozitářů</span></div>' +
      '<div class="stat"><b>' + (last ? new Date(last).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric' }) : '–') + '</b><span>poslední změna</span></div>' +
      '</div></section>' +
      '<section class="recent"><h2>Nejnovější vydání</h2><div>' + latest.slice(0,4).map(function(a){
        var r=a.repos.find(function(r){return r.updated===a.updated;}) || a.repos[0];
        return '<a href="#/app/'+a.id+'" style="--c:'+a.color+'">'+iconHTML(a)+'<span><b>'+esc(a.name)+'</b><small>'+esc(r.tag)+(r.repo.endsWith('-android')?' pro Android':'')+' · '+esc(fmtDate(r.updated))+'</small></span></a>';
      }).join('')+'</div></section>' +
      premiereHTML() +
      '<div class="toolbar" id="aplikace">' +
      '<label class="search">' + ICONS.search + '<input id="q" type="search" placeholder="Hledat aplikaci, funkci, technologii…" value="' + esc(state.q) + '" autocomplete="off"><kbd>/</kbd></label>' +
      '<div class="chips"><button class="chip" data-cat="all">Vše</button>' + cats.map(function (c) { return '<button class="chip" data-cat="' + c + '">' + esc(SITE.categories[c]) + '</button>'; }).join('') +
      '<span class="chip-sep"></span>' + ['linux', 'windows', 'android'].map(function (p) { return '<button class="chip" data-plat="' + p + '">' + ICONS[p] + ' ' + PLAT_NAME[p] + '</button>'; }).join('') + '</div></div>' +
      '<div class="section-title"><h2>Aplikace</h2><span class="muted" id="count"></span></div>' +
      '<div class="cards" id="cards"></div>' +
      '<section class="why">' +
      '<div><i>🐧</i><b>Linux na prvním místě</b><span>Balíčky RPM, DEB i pro Arch. Testováno na Fedoře a KDE Plasma.</span></div>' +
      '<div><i>🪟</i><b>Windows taky</b><span>Instalátory bez práv správce i portable verze.</span></div>' +
      '<div><i>🇨🇿</i><b>Česky</b><span>Rozhraní i manuály v češtině.</span></div>' +
      '<div><i>🔓</i><b>Open source</b><span>Zdrojové kódy na GitHubu, bez reklam a telemetrie.</span></div>' +
      '</section>';
    startPromos();
    renderList();
    var q = $('#q');
    q.addEventListener('input', function () { state.q = q.value.trim(); renderList(); });
    $$('.chip[data-cat]').forEach(function (c) { c.onclick = function () { state.cat = c.dataset.cat; renderList(); }; });
    $$('.chip[data-plat]').forEach(function (c) { c.onclick = function () { state.plat = state.plat === c.dataset.plat ? 'all' : c.dataset.plat; renderList(); }; });
    $$('a[href="#aplikace"]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); $('#aplikace').scrollIntoView({ behavior: 'smooth' }); }; });
  }

  /* ---------- detail aplikace ---------- */
  function pageApp(id, section) {
    var a = APPS.filter(function (x) { return x.id === id; })[0];
    if (!a) { location.hash = '#/'; return; }
    document.title = a.name + ' – ' + (SITE.site_title || '');
    var main = a.repos[0];
    var icons = a.icon2Path ? '<div class="icons-pair">' + iconHTML(a, 'lg') + '<img class="app-icon lg" src="' + esc(a.icon2Path) + '" alt="">' + '</div>' : iconHTML(a, 'lg');
    view.innerHTML =
      '<a class="back" href="#/">' + ICONS.arrow + 'Všechny aplikace</a>' +
      '<section class="detail-hero fade-in" style="--c:' + a.color + '">' + icons +
      '<div><div class="cat">' + esc(SITE.categories[a.category]) + '</div><h1>' + esc(a.name) + '</h1><p>' + esc(a.tagline) + '</p>' +
      '<div class="row"><a class="btn primary" href="#stahnout" id="go-dl">' + ICONS.down + 'Stáhnout' + (MY_OS && a.platforms.indexOf(MY_OS) >= 0 ? ' pro ' + PLAT_NAME[MY_OS] : '') + '</a>' +
      (a.related ? '<a class="btn" href="#/app/' + esc(a.related) + '">Přejít na HealthForge →</a>' : '') +
      (a.play ? '<a class="btn" href="' + esc(a.play) + '">' + esc(a.playLabel || 'Hrát online') + '</a>' : '') +
      (a.website ? '<a class="btn" href="' + esc(a.website) + '">' + esc(a.websiteLabel || 'Web hry') + '</a>' : '') +
      (a.news ? '<a class="btn" href="' + esc(a.news) + '">' + esc(a.newsLabel || 'Novinky') + '</a>' : '') +
      (a.manual ? '<a class="btn" href="' + a.manual + '">' + ICONS.book + 'Návod</a>' : '') + (a.pdfPath ? '<a class="btn" href="' + a.pdfPath + '" target="_blank" rel="noopener">' + ICONS.book + 'Příručka PDF</a>' : '') + platsHTML(a) + '</div></div></section>' +
      '<div class="layout"><div>' +
      '<section class="panel fade-in" style="--c:' + a.color + '"><h2>Co umí</h2><ul class="feat">' + a.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></section>' +
      (a.shots && a.shots.length ? '<section class="panel fade-in"><h2>Snímky obrazovky</h2><div class="shots">' + a.shots.map(function (s) { return '<figure data-full="' + esc(s.src) + '"><img src="' + esc(s.src) + '" alt="' + esc(s.caption) + '" loading="lazy"><figcaption>' + esc(s.caption) + '</figcaption></figure>'; }).join('') + '</div></section>' : '') +
      '<section class="panel fade-in" id="stahnout" style="--c:' + a.color + '"><h2>' + ICONS.down + 'Stažení</h2>' +
      (a.platforms.indexOf('windows') >= 0 ? '<div class="av-note"><b>⚠ Windows: antivirus může hlásit falešný poplach</b>' +
        '<span>Aplikace nemá placený podpisový certifikát a je nová, proto ji Windows Defender nebo jiný antivirus může zablokovat či označit jako hrozbu. ' +
        'Je bezpečná: celý kód je veřejný na GitHubu a instalátor sestavuje automaticky GitHub přímo z tohoto kódu. ' +
        'Stačí kliknout na <b>Další informace → Přesto spustit</b>, případně soubor obnovit z karantény.</span>' +
        (a.manual ? '<a href="' + a.manual + '#g-antivirus">Proč se to děje a jak to vyřešit →</a>' : '') + '</div>' : '') +
      a.repos.map(function (r) { return '<div class="dl-repo" data-repo="' + r.repo + '"><div class="dl-head"><b>' + esc(r.label) + '</b><span class="ver" data-v>' + esc(r.tag || '') + '</span></div><div class="dl-body"><div class="loading"><span class="spin"></span>Načítám soubory z GitHubu…</div></div></div>'; }).join('') +
      '</section></div>' +
      '<aside>' +
      '<section class="panel fade-in"><h2>Odkazy</h2><div class="side-links">' +
      (a.manual ? '<a href="' + a.manual + '">' + ICONS.book + 'Návod krok za krokem<small>HTML</small></a>' : '') +
      (a.pdfPath ? '<a href="' + a.pdfPath + '" target="_blank" rel="noopener">' + ICONS.book + 'Uživatelská příručka<small>PDF</small></a>' : '') +
      a.repos.map(function (r) { return '<a href="https://github.com/' + OWNER + '/' + r.repo + '" target="_blank" rel="noopener">' + ICONS.gh + 'Zdrojový kód<small>' + esc(r.repo) + '</small></a>'; }).join('') +
      '<a href="https://github.com/' + OWNER + '/' + main.repo + '/issues" target="_blank" rel="noopener">' + ICONS.bug + 'Nahlásit chybu<small>Issues</small></a>' +
      '</div></section>' +
      '<section class="panel fade-in"><h2>Informace</h2><dl class="kv">' +
      '<dt>Verze</dt><dd id="kv-ver">' + esc(main.tag || '–') + '</dd>' +
      '<dt>Platformy</dt><dd>' + a.platforms.map(function (p) { return PLAT_NAME[p]; }).join(', ') + '</dd>' +
      (a.updated ? '<dt>Aktualizováno</dt><dd>' + esc(fmtDate(a.updated)) + '</dd>' : '') +
      '<dt>Autor</dt><dd>' + esc(SITE.author) + '</dd></dl>' +
      '<h2 style="margin-top:22px">Technologie</h2><div class="tags">' + a.tech.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></section>' +
      '</aside></div>';

    $('#go-dl').onclick = function (e) { e.preventDefault(); $('#stahnout').scrollIntoView({ behavior: 'smooth' }); };
    a.repos.forEach(function (r, i) {
      getRelease(r.repo).then(function (rel) {
        var box = $('.dl-repo[data-repo="' + r.repo + '"]');
        if (!box) return;
        $('.dl-body', box).innerHTML = renderAssets(rel, r, a.color);
        if (rel && rel.tag && !newer(r.tag, rel.tag)) { var v = $('[data-v]', box); v.textContent = rel.tag; v.classList.add('live'); if (i === 0) $('#kv-ver').textContent = rel.tag; }
      });
    });
    $$('.shots figure').forEach(function (f) {
      f.onclick = function () { var lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<img src="' + f.dataset.full + '" alt="">'; lb.onclick = function () { lb.remove(); }; document.body.appendChild(lb); };
    });
    if (section === 'stahnout') setTimeout(function () { $('#stahnout').scrollIntoView({ behavior: 'smooth' }); }, 60);
    else window.scrollTo(0, 0);
  }

  function pageAbout() {
    document.title = 'O projektu – ' + (SITE.site_title || '');
    view.innerHTML = '<article class="about fade-in"><h1>O projektu</h1>' +
      '<p>Jmenuji se ' + esc(SITE.author) + ' a vyvíjím aplikace, které sám potřebuji – na Linuxu (Fedora, KDE Plasma), na Windows i na Androidu. ' +
      'Některé vznikly pro práci, jiné pro domácí kino, cloud nebo jen pro zábavu.</p>' +
      '<h2>Jak instalovat</h2><p><b>Linux:</b> stáhni balíček pro svou distribuci (RPM pro Fedoru/openSUSE, DEB pro Debian/Ubuntu/Mint) a nainstaluj příkazem, který je u souboru – kliknutím ho zkopíruješ. ' +
      '<b>Windows:</b> instalátor nepotřebuje práva správce, portable verzi stačí spustit. ' +
      '<b>Android:</b> stáhni APK, otevři ho a povol instalaci z neznámých zdrojů.</p>' +
      '<h2>Licence a zdrojové kódy</h2><p>Všechny aplikace jsou na <a style="text-decoration:underline" href="https://github.com/' + OWNER + '" target="_blank" rel="noopener">GitHubu</a>. Chyby a nápady pište do Issues u konkrétního repozitáře' +
      (SITE.contact_email ? ', nebo e-mailem na <a style="text-decoration:underline" href="mailto:' + esc(SITE.contact_email) + '">' + esc(SITE.contact_email) + '</a>' : '') + '.</p>' +
      '<p class="muted">Soubory ke stažení pocházejí ze stabilních vydání na GitHubu. Pokud se GitHub API neozve, zobrazí se poslední uložený seznam.</p></article>';
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  function route() {
    if(stopPromos){stopPromos();stopPromos=null;}
    var h = location.hash.replace(/^#\/?/, '');
    if(h==='aplikace'){pageHome();$('#aplikace').scrollIntoView();return;}
    if(h==='stahnout' && $('#stahnout')) return;
    var parts = h.split('/');
    $$('.nav a[data-nav]').forEach(function (a) { a.classList.toggle('active', (parts[0] === 'o-projektu') === (a.dataset.nav === 'about')); });
    var ALIAS = { virtualdrive: 'diskforge', chalupa: 'farma-zvirat', 'cloud-klient': 'onedrive-klient' };
    if (parts[0] === 'app' && ALIAS[parts[1]]) { location.replace('#/app/' + ALIAS[parts[1]] + (parts[2] ? '/' + parts[2] : '')); return; }
    if (parts[0] === 'app' && parts[1]) pageApp(parts[1], parts[2]);
    else if (parts[0] === 'o-projektu') pageAbout();
    else { document.title = (SITE.site_title || 'Aplikace') + ' – Linux, Windows, Android'; pageHome(); }
  }

  /* ---------- start ---------- */
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (b) { e.preventDefault(); copy(b.dataset.copy); } });
  document.addEventListener('keydown', function (e) { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { var q = $('#q'); if (q) { e.preventDefault(); q.focus(); } } });
  $('#theme-btn').onclick = function () {
    var cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    var next = cur === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = next; store('theme', next);
  };
  if (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: light)').matches) document.documentElement.dataset.theme = 'light';
  var gh = 'https://github.com/' + OWNER;
  $('#gh-link').href = gh; $('#ft-gh').href = gh;
  $('#ft-author').textContent = SITE.author || '';
  $('#ft-year').textContent = new Date().getFullYear();
  if (SITE.contact_email) $('#ft-mail').href = 'mailto:' + SITE.contact_email; else $('#ft-mail').remove();
  if (SITE.generated) $('#ft-gen').textContent = 'Sestaveno ' + fmtDate(SITE.generated);
  window.addEventListener('hashchange', route);
  route();
})();
