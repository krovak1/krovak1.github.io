(function () {
  'use strict';
  var f = window.fetch;
  if (!f) return;
  function isLatest(url) { return /\/repos\/[^/]+\/[^/]+\/releases\/latest(?:\?|$)/.test(url); }
  function fam(t) { return String(t || '').replace(/v?\d.*$/, '').toLowerCase(); }
  function isDev(t) { return /(^|[-_.])(dev|devel|rc|rtm|beta|alpha|pre|snapshot)/i.test(String(t || '')); }
  function isApk(n) { return /\.apk$/i.test(n); }
  function merge(list) {
    var rel = (list || []).filter(function (r) { return r && !r.draft && !isDev(r.tag_name); })
      .sort(function (a, b) { return Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0); });
    if (!rel.length) return null;
    var newest = rel[0], groups = {}, order = [];
    rel.forEach(function (r) { var k = fam(r.tag_name); if (!groups[k]) { groups[k] = r; order.push(k); } });
    var out = JSON.parse(JSON.stringify(newest));
    var assets = (newest.assets || []).slice();
    var hasApk = assets.some(function (a) { return isApk(a.name); });
    var names = {}; assets.forEach(function (a) { names[a.name] = 1; });
    order.forEach(function (k) {
      var g = groups[k]; if (g === newest) return;
      (g.assets || []).forEach(function (a) {
        if (names[a.name]) return;
        if (isApk(a.name) && hasApk) return;
        if (/sha256sums/i.test(a.name)) return;
        if (isApk(a.name)) hasApk = true;
        names[a.name] = 1; assets.push(a);
      });
    });
    out.assets = assets;
    return out;
  }
  function reply(data) {
    return new Response(JSON.stringify(data), { status: 200, statusText: 'OK', headers: { 'Content-Type': 'application/json' } });
  }
  window.fetch = function (input) {
    var url = typeof input === 'string' ? input : ((input && input.url) || '');
    var args = arguments, ctx = this;
    if (!isLatest(url)) return f.apply(ctx, args);
    var listUrl = url.replace(/\/releases\/latest(?:\?.*)?$/, '/releases?per_page=50');
    return f(listUrl, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (list) { var m = merge(list); if (!m) throw new Error('none'); return reply(m); })
      .catch(function () { return f.apply(ctx, args); });
  };
})();
