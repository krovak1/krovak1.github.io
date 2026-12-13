#!/usr/bin/env python3
"""Připraví manifesty Flatpaku z šablon v apps/:
 - doplní nejnovější tagy (x-gh-tag) a soubory z GitHub Releases (x-gh-asset) i se sha256,
 - vloží společnou hlavičku (x-common) a sdílené moduly (shared/*.yml),
 - vygeneruje metainfo z dat webu (data/apps.js),
 - porovná se stavem posledního vydání (flatpak/state.json) a vypíše, co je potřeba sestavit.
"""
import argparse, copy, datetime, hashlib, html, json, os, re, shutil, sys, urllib.request
import yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(ROOT)
TOKEN = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
_cache = {}


def gh(path):
    if path in _cache:
        return _cache[path]
    req = urllib.request.Request("https://api.github.com/" + path, headers={"Accept": "application/vnd.github+json"})
    if TOKEN:
        req.add_header("Authorization", "Bearer " + TOKEN)
    with urllib.request.urlopen(req, timeout=60) as r:
        _cache[path] = json.load(r)
    return _cache[path]


def latest_tag(repo):
    """Nejnovější vydání (release), jinak nejnovější tag."""
    try:
        rel = gh(f"repos/{repo}/releases/latest")
        tag, date = rel["tag_name"], rel.get("published_at", "")[:10]
    except Exception:
        tags = gh(f"repos/{repo}/tags?per_page=100")
        if not tags:
            raise SystemExit(f"{repo}: žádný tag")
        tags.sort(key=lambda t: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", t["name"])], reverse=True)
        tag, date = tags[0]["name"], ""
    ref = gh(f"repos/{repo}/git/ref/tags/{tag}")["object"]
    if ref["type"] == "tag":
        ref = gh(f"repos/{repo}/git/tags/{ref['sha']}")["object"]
    if not date:
        date = gh(f"repos/{repo}/commits/{ref['sha']}")["commit"]["committer"]["date"][:10]
    return tag, ref["sha"], date


def sha256_url(url):
    h = hashlib.sha256()
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req, timeout=600) as r:
        while True:
            b = r.read(1 << 20)
            if not b:
                break
            h.update(b)
    return h.hexdigest()


def resolve_sources(mod, info):
    for src in mod.get("sources", []) or []:
        if not isinstance(src, dict):
            continue
        if "x-gh-tag" in src:
            repo = src.pop("x-gh-tag")
            tag, sha, date = latest_tag(repo)
            src["tag"], src["commit"] = tag, sha
            info.setdefault("refs", {})[repo] = tag
        if "x-gh-asset" in src:
            spec = src.pop("x-gh-asset")
            rel = gh(f"repos/{spec['repo']}/releases/latest")
            assets = [a for a in rel["assets"] if re.search(spec["pattern"], a["name"])]
            if not assets:
                raise SystemExit(f"{spec['repo']}: žádný soubor nevyhovuje {spec['pattern']} ({[a['name'] for a in rel['assets']]})")
            a = assets[0]
            src["url"] = a["browser_download_url"]
            src["sha256"] = sha256_url(src["url"])
            info.setdefault("refs", {})[spec["repo"]] = rel["tag_name"] + ":" + a["name"]
            if spec["repo"].startswith("krovak1/"):
                info.setdefault("dates", {})[spec["repo"]] = rel.get("published_at", "")[:10]
    for i, sub in enumerate(mod.get("modules", []) or []):
        if isinstance(sub, str):
            sub = yaml.safe_load(open(os.path.join(ROOT, sub), encoding="utf-8"))
            mod["modules"][i] = sub
        resolve_sources(sub, info)


def site_apps():
    s = open(os.path.join(SITE, "data", "apps.js"), encoding="utf-8").read()
    i = s.index("window.APPS = ") + len("window.APPS = ")
    return {a["id"]: a for a in json.JSONDecoder().raw_decode(s[i:])[0]}


def license_of(repo):
    try:
        lic = gh(f"repos/{repo}/license")["license"]["spdx_id"]
        return lic if lic and lic != "NOASSERTION" else "LicenseRef-proprietary"
    except Exception:
        return "LicenseRef-proprietary"


def metainfo(app_id, site, version, date, repo, desktop_cats):
    e = html.escape
    feats = "".join(f"<li>{e(f)}</li>" for f in site.get("features", []))
    shots = ""
    for k, sh in enumerate(site.get("shots", [])):
        cap = f"<caption>{e(sh.get('caption',''))}</caption>" if sh.get("caption") else ""
        shots += f'<screenshot{" type=\"default\"" if k == 0 else ""}><image>https://krovak1.github.io/{e(sh["src"])}</image>{cap}</screenshot>'
    if shots:
        shots = f"<screenshots>{shots}</screenshots>"
    summary = site.get("tagline", "").split(" – ")[0].split(". ")[0].rstrip(".")[:120]
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<component type="desktop-application">
  <id>{app_id}</id>
  <name>{e(site['name'])}</name>
  <summary>{e(summary)}</summary>
  <metadata_license>CC0-1.0</metadata_license>
  <project_license>{license_of(repo)}</project_license>
  <developer id="io.github.krovak1"><name>Marek Chromý</name></developer>
  <description><p>{e(site.get('tagline',''))}</p><ul>{feats}</ul></description>
  <launchable type="desktop-id">{app_id}.desktop</launchable>
  <url type="homepage">https://krovak1.github.io/#/app/{site['id']}</url>
  <url type="help">https://krovak1.github.io/manual/{site['id']}.html</url>
  <url type="bugtracker">https://github.com/{repo}/issues</url>
  <url type="vcs-browser">https://github.com/{repo}</url>
  <url type="donation">https://krovak1.github.io/</url>
  {shots}
  <content_rating type="oars-1.1"/>
  <releases><release version="{e(version.lstrip('v'))}" date="{date}"/></releases>
</component>
"""


def build_one(path, out_dir, site):
    tpl = yaml.safe_load(open(path, encoding="utf-8"))
    app_id = tpl["app-id"]
    man = {}
    if tpl.get("x-common") == "pyqt":
        man.update(yaml.safe_load(open(os.path.join(ROOT, "shared", "pyqt-common.yml"), encoding="utf-8")))
    for k, v in tpl.items():
        if not k.startswith("x-"):
            man[k] = v
    info = {}
    resolve_sources({"modules": man["modules"]}, info)
    vrepo = tpl["x-version-repo"]
    vref = info["refs"].get(vrepo, "")
    version = vref.split(":")[0] or "0"
    date = info.get("dates", {}).get(vrepo) or latest_tag(vrepo)[2]
    d = os.path.join(out_dir, app_id)
    os.makedirs(d, exist_ok=True)
    shutil.copy(os.path.join(ROOT, "shared", "pyboot.py"), d)
    with open(os.path.join(d, app_id + ".metainfo.xml"), "w", encoding="utf-8") as f:
        f.write(metainfo(app_id, site[tpl["x-site-id"]], version, date, vrepo, None))
    with open(os.path.join(d, app_id + ".json"), "w", encoding="utf-8") as f:
        json.dump(man, f, ensure_ascii=False, indent=2)
    with open(os.path.join(d, "test.sh"), "w", encoding="utf-8") as f:
        f.write("set -e\n" + "\n".join(tpl.get("x-test", [])) + "\n")
    tpl_hash = hashlib.sha256(json.dumps(man, sort_keys=True).encode() + open(os.path.join(ROOT, "shared", "pyboot.py"), "rb").read()).hexdigest()[:16]
    return {"id": app_id, "name": site[tpl["x-site-id"]]["name"], "site_id": tpl["x-site-id"], "version": version, "hash": tpl_hash, "refs": info["refs"]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="build-manifests")
    ap.add_argument("--state", default=os.path.join(SITE, "flatpak", "state.json"))
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", default="")
    a = ap.parse_args()
    site = site_apps()
    state = {}
    if os.path.exists(a.state):
        state = json.load(open(a.state, encoding="utf-8")).get("apps", {})
    only = {x.strip() for x in a.only.split(",") if x.strip()}
    result, todo = {}, []
    for fn in sorted(os.listdir(os.path.join(ROOT, "apps"))):
        if not fn.endswith(".yml"):
            continue
        r = build_one(os.path.join(ROOT, "apps", fn), a.out, site)
        result[r["id"]] = r
        changed = state.get(r["id"], {}).get("hash") != r["hash"]
        sel = (not only) or r["id"] in only or r["site_id"] in only
        if sel and (changed or a.force):
            todo.append(r["id"])
        print(f"{r['id']:40} {r['version']:10} {'SESTAVIT' if r['id'] in todo else 'beze změny'}", file=sys.stderr)
    json.dump(result, open(os.path.join(a.out, "resolved.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    gh_out = os.environ.get("GITHUB_OUTPUT")
    if gh_out:
        with open(gh_out, "a") as f:
            f.write(f"matrix={json.dumps(todo)}\n")
            f.write(f"any={'true' if todo else 'false'}\n")
    print(json.dumps(todo))


if __name__ == "__main__":
    main()
