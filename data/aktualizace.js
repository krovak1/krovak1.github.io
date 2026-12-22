/* Doplňuje data o novější verze, než jsou v apps.js. Nikdy nevrací starší verzi, takže po novém vygenerování apps.js nic nepokazí. */
(function () {
  var NEWER = [
    {
      repo: "tiskanek",
      tag: "v4.0",
      updated: "2026-12-22T12:42:39+01:00",
      features: [
        "Písmena – obtahování se šipkami, bez šipek a samostatně",
        "Slova – psaní 129 slov od krátkých po dlouhá",
        "Slabikář – 30 lekcí, čtení po slabikách s obloučky",
        "Čtu si – slova, první věty, příběhy a 50 pohádek s celostránkovou ilustrací",
        "Kouzelná knihovna – předčítání hlasem Vlasty se zvýrazněním slov, pauza, tempo, přeskakování vět a otázky na porozumění",
        "Počítám – čísla do 10, sčítání, odčítání, tvary",
        "Hry, až 6 dětí, přehled postupu, zálohy pokroku a tisk",
        "Kompletní český dabing hlasem Vlasta"
      ]
    }
  ];
  function ver(t) {
    return String(t || "").replace(/^v/i, "").split(/[.-]/).map(function (x) { return parseInt(x, 10) || 0; });
  }
  function newer(a, b) {
    var x = ver(a), y = ver(b), n = Math.max(x.length, y.length);
    for (var i = 0; i < n; i++) {
      var d = (x[i] || 0) - (y[i] || 0);
      if (d) return d > 0;
    }
    return false;
  }
  (window.APPS || []).forEach(function (app) {
    NEWER.forEach(function (n) {
      (app.repos || []).forEach(function (r) {
        if (r.repo === n.repo && newer(n.tag, r.tag)) {
          r.tag = n.tag;
          r.updated = n.updated;
          app.updated = n.updated;
          if (n.features) app.features = n.features;
        }
      });
    });
  });
})();
