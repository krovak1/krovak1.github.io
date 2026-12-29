(function () {
  'use strict';
  var f = window.fetch;
  if (!f) return;
  function isLatest(url) { return /\/repos\/[^/]+\/[^/]+\/releases\/latest(?:\?|$)/.test(url); }
  function reply(data) {
    return new Response(JSON.stringify(data), {
      status: 200,
      statusText: 'OK',
      headers: { 'Content-Type': 'application/json' }
    });
  }
  function newestMain(list) {
    return (list || []).filter(function (x) {
      return x && !x.draft && x.target_commitish === 'main';
    }).sort(function (a, b) {
      return Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0);
    })[0];
  }
  window.fetch = function (input) {
    var url = typeof input === 'string' ? input : ((input && input.url) || '');
    var args = arguments;
    var ctx = this;
    if (!isLatest(url)) return f.apply(ctx, args);
    var listUrl = url.replace(/\/releases\/latest(?:\?.*)?$/, '/releases?per_page=50');
    return f(listUrl, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (list) {
        var main = newestMain(list);
        if (!main) throw new Error('no-main-release');
        return reply(main);
      })
      .catch(function () { return f.apply(ctx, args); });
  };
})();
