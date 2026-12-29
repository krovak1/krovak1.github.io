(function () {
  'use strict';
  var f = window.fetch;
  if (!f) return;
  function isLatest(url) { return /\/repos\/[^/]+\/[^/]+\/releases\/latest(?:\?|$)/.test(url); }
  function withoutApk(d) {
    var c = JSON.parse(JSON.stringify(d));
    c.assets = (c.assets || []).filter(function (a) { return !/\.apk$/i.test(a.name); });
    return c;
  }
  function reply(data, source) {
    return new Response(JSON.stringify(data), {
      status: source.status,
      statusText: source.statusText,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  window.fetch = function (input) {
    var url = typeof input === 'string' ? input : ((input && input.url) || '');
    var args = arguments;
    if (!isLatest(url)) return f.apply(this, args);
    return f.apply(this, args).then(function (res) {
      if (!res.ok) return res;
      return res.clone().json().then(function (data) {
        if (!data || data.target_commitish === 'main') return res;
        var listUrl = url.replace(/\/releases\/latest(?:\?.*)?$/, '/releases?per_page=30');
        return f(listUrl, { headers: { Accept: 'application/vnd.github+json' } })
          .then(function (r) { return r.ok ? r.json() : []; })
          .then(function (list) {
            var main = (list || []).filter(function (x) { return x.target_commitish === 'main' && !x.draft; })[0];
            return reply(main || withoutApk(data), res);
          })
          .catch(function () { return reply(withoutApk(data), res); });
      }).catch(function () { return res; });
    });
  };
})();
