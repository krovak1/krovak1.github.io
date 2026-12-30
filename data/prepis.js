(function () {
  'use strict';
  var U = 'https://github.com/krovak1/';
  function A(repo, tag, name, size, n) { return { name: name, url: U + repo + '/releases/download/' + tag + '/' + name, size: size, n: n || 0 }; }
  var P = {
    'audioforge-android': { tag: 'v1.6.2', name: 'Android 1.6.2', date: '2026-12-28T12:26:42Z', url: U + 'audioforge-android/releases/tag/v1.6.2', assets: [A('audioforge-android', 'v1.6.2', 'AudioForge-1.6.2.apk', 14643703, 3)] },
    'tvwatch-android': { tag: 'v6.1.1', name: 'Android 6.1.1', date: '2026-12-28T12:26:05Z', url: U + 'tvwatch-android/releases/tag/v6.1.1', assets: [A('tvwatch-android', 'v6.1.1', 'TVWatch-android.apk', 14303506, 2)] },
    'kinosal-android': { tag: 'v2.6.4', name: 'Android 2.6.4', date: '2026-12-28T12:26:12Z', url: U + 'kinosal-android/releases/tag/v2.6.4', assets: [A('kinosal-android', 'v2.6.4', 'Kinosal-2.6.4.apk', 83429595, 2)] },
    'casovaosa-android': { tag: 'v1.2.3', name: 'Android 1.2.3', date: '2026-12-28T12:23:34Z', url: U + 'casovaosa-android/releases/tag/v1.2.3', assets: [A('casovaosa-android', 'v1.2.3', 'CasovaOsa-1.2.3.apk', 222787, 2)] },
    'matematikanek': { tag: 'v4.0.1', name: 'Android 4.0.1', date: '2026-12-28T12:23:12Z', url: U + 'matematikanek/releases/tag/v4.0.1', assets: [A('matematikanek', 'v4.0.1', 'Matematikanek-4.0.1.apk', 22899924, 3)] },
    'lomnice': { tag: 'v1.7.0', name: "Lomnice 3D 1.7.0", date: '2026-12-29T19:07:36Z', url: U + 'lomnice/releases/tag/v1.7.0', assets: [
      A('lomnice', 'v1.7.0', 'lomnice-3d-1.7.0-amd64.deb', 310205660, 1),
      A('lomnice', 'v1.7.0', 'lomnice-3d-1.7.0-setup.exe', 320716782, 2),
      A('lomnice', 'v1.7.0', 'lomnice-3d-1.7.0-x86_64.rpm', 294900789, 2),
      A('lomnice', 'v1.7.0', 'lomnice-3d-1.7.0.apk', 259545527, 6),
      A('lomnice', 'v1.7.0', 'SHA256SUMS.txt', 367, 1)] },
    'tiskanek': { tag: 'v4.0.1', name: 'Android 4.0.1', date: '2026-12-28T12:22:47Z', url: U + 'tiskanek/releases/tag/v4.0.1', assets: [
      A('tiskanek', 'v4.0.1', 'Tiskanek-4.0.1.apk', 66397115, 3),
      A('tiskanek', 'v4.0.1', 'SHA256SUMS.txt', 85, 1)] },
    'newsforge': { tag: 'v1.4.0', name: 'NewsForge 1.4.0', date: '2026-12-27T20:12:57Z', url: U + 'newsforge/releases/tag/v1.4.0', assets: [
      A('newsforge', 'v1.4.0', 'newsforge-1.4.0-1-any.pkg.tar.zst', 234271, 1),
      A('newsforge', 'v1.4.0', 'newsforge-1.4.0-1.fc44.noarch.rpm', 201214, 1),
      A('newsforge', 'v1.4.0', 'NewsForge-1.4.0-android.apk', 13972758, 4),
      A('newsforge', 'v1.4.0', 'NewsForge-1.4.0-portable.exe', 30987726, 1),
      A('newsforge', 'v1.4.0', 'NewsForge-1.4.0-portable.zip', 30986711, 1),
      A('newsforge', 'v1.4.0', 'NewsForge-1.4.0-setup.exe', 21976039, 1),
      A('newsforge', 'v1.4.0', 'newsforge-1.4.0.tar.gz', 269986, 1),
      A('newsforge', 'v1.4.0', 'newsforge_1.4.0_all.deb', 189576, 1)] },
    'mloci': { tag: 'v1.4.0', name: "Mloci 1.4.0", date: '2026-12-30T14:05:50Z', url: U + 'mloci/releases/tag/v1.4.0', assets: [
      A('mloci', 'v1.4.0', 'mloci-1.4.0-amd64.deb', 201130000, 0),
      A('mloci', 'v1.4.0', 'mloci-1.4.0-portable.exe', 203473542, 0),
      A('mloci', 'v1.4.0', 'mloci-1.4.0-setup.exe', 213664416, 0),
      A('mloci', 'v1.4.0', 'mloci-1.4.0-x86_64.rpm', 189350676, 0),
      A('mloci', 'v1.4.0', 'Mloci-1.4.0.apk', 104416007, 0)] },
    'mujdoom': { tag: 'android-v3.1.1', name: 'Android 3.1.1', date: '2026-12-28T12:30:59Z', url: U + 'mujdoom/releases/tag/android-v3.1.1', assets: [
      A('mujdoom', 'v3.1.0', 'mujdoom-3.1.0-amd64.deb', 80588196, 1),
      A('mujdoom', 'android-v3.1.1', 'mujdoom-3.1.1-android.apk', 10996569, 3),
      A('mujdoom', 'v3.1.0', 'mujdoom-3.1.0-portable.exe', 87204342, 1),
      A('mujdoom', 'v3.1.0', 'mujdoom-3.1.0-setup.exe', 87458443, 2),
      A('mujdoom', 'v3.1.0', 'mujdoom-3.1.0-x86_64.AppImage', 115612052, 1),
      A('mujdoom', 'v3.1.0', 'mujdoom-3.1.0-x86_64.rpm', 81115649, 2),
      A('mujdoom', 'v3.1.0', 'mujdoom-web-v3.1.0.zip', 7522570, 1)] }
  };
  var repo = 'android-obchod', tag = 'v1.1.1', date = '2026-12-28T12:23:50Z';
  P[repo] = { tag: tag, name: 'Android 1.1.1', date: date, url: U + repo + '/releases/tag/' + tag, assets: [
    A(repo, tag, 'AppForge-1.1.1.apk', 91181, 4),
    A(repo, tag, 'SHA256SUMS.txt', 85, 1)] };
  if (Array.isArray(window.APPS) && !window.APPS.some(function (a) {
    return a.id === 'appforge' || a.name === 'AppForge' || (a.repos || []).some(function (r) { return r.repo === repo; });
  })) {
    window.APPS.push({
      id: 'appforge', name: 'AppForge', tagline: 'Obchod pro Android, který instaluje aplikace z GitHubu a hlídá jejich aktualizace.',
      category: 'system', platforms: ['android'], color: '#14b8a6',
      repos: [{ repo: repo, label: 'Android', tag: tag, updated: date }],
      features: ['Vyhledá nové aplikace i aktualizace v GitHub Releases', 'Podporuje vlastní repozitáře a volitelné zdroje F-Droid a IzzyOnDroid', 'AppForge se umí aktualizovat sám', 'Pro Android 8 a novější'],
      tech: ['Java', 'Android'], shots: [], updated: date
    });
  }
  window.RELEASES = window.RELEASES || {};
  Object.keys(P).forEach(function (k) { window.RELEASES[k] = P[k]; });
  (window.APPS || []).forEach(function (a) {
    var best = 0;
    (a.repos || []).forEach(function (r) {
      var p = P[r.repo];
      if (p) { r.tag = p.tag.replace(/^android-/, ''); r.updated = p.date; }
      var t = Date.parse(r.updated || 0) || 0; if (t > best) best = t;
    });
    if (best) a.updated = new Date(best).toISOString();
  });
})();
