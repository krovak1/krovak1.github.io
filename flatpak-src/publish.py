#!/usr/bin/env python3
"""Sloučí nově sestavené aplikace (artefakty repo-*.tar) do flatpak/repo,
podepíše je, aktualizuje summary + appstream a vygeneruje .flatpakrepo,
.flatpakref a přehledovou stránku."""
import base64, datetime, glob, html, json, os, shutil, subprocess, sys, tarfile, tempfile

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(SITE, "flatpak")
REPO = os.path.join(OUT, "repo")
URL = "https://krovak1.github.io/flatpak/repo/"
KEYID = os.environ["KEYID"]
GPGH = os.environ["GNUPGHOME"]
TITLE = "Marek Chromý – aplikace"
FLATHUB = "https://dl.flathub.org/repo/flathub.flatpakrepo"


def run(*a, **kw):
    print("+", " ".join(a), flush=True)
    return subprocess.run(a, check=True, text=True, capture_output=kw.get("capture", False)).stdout


def main(art):
    resolved = json.load(open(os.path.join(art, "manifests", "resolved.json"), encoding="utf-8"))
    os.makedirs(OUT, exist_ok=True)
    if not os.path.isdir(os.path.join(REPO, "objects")):
        run("ostree", "init", "--mode=archive-z2", "--repo=" + REPO)
    # git neukládá prázdné složky – ostree je potřebuje
    for d in ("refs/heads", "refs/remotes", "refs/mirrors", "tmp/cache", "state", "extensions", "objects"):
        os.makedirs(os.path.join(REPO, d), exist_ok=True)
    state_f = os.path.join(OUT, "state.json")
    state = json.load(open(state_f, encoding="utf-8")) if os.path.exists(state_f) else {"apps": {}}
    built = []
    for tf in sorted(glob.glob(os.path.join(art, "repo-*", "repo-*.tar"))):
        app = os.path.basename(tf)[5:-4]
        tmp = tempfile.mkdtemp()
        with tarfile.open(tf) as t:
            t.extractall(tmp)
        part = os.path.join(tmp, "repo")
        refs = [r for r in run("ostree", "--repo=" + part, "refs", capture=True).split() if not r.startswith("appstream")]
        for ref in refs:
            run("ostree", "--repo=" + REPO, "pull-local", part, ref)
            rev = run("ostree", "--repo=" + REPO, "rev-parse", ref, capture=True).strip()
            run("ostree", "--repo=" + REPO, "gpg-sign", "--gpg-homedir=" + GPGH, rev, KEYID)
        shutil.rmtree(tmp)
        r = resolved[app]
        state["apps"][app] = {"hash": r["hash"], "version": r["version"], "name": r["name"],
                              "site_id": r["site_id"], "built": datetime.date.today().isoformat()}
        built.append(app)
    if not built:
        print("Nic nového nesestaveno.")
    run("flatpak", "build-update-repo", "--gpg-sign=" + KEYID, "--gpg-homedir=" + GPGH,
        "--title=" + TITLE, "--default-branch=stable", "--prune", "--prune-depth=1", REPO)
    key = base64.b64encode(subprocess.run(["gpg", "--homedir", GPGH, "--export", KEYID], check=True, capture_output=True).stdout).decode()
    common = f"Url={URL}\nGPGKey={key}\nHomepage=https://krovak1.github.io/\nIcon=https://krovak1.github.io/assets/favicon.svg\n"
    with open(os.path.join(OUT, "krovak1.flatpakrepo"), "w") as f:
        f.write(f"[Flatpak Repo]\nTitle={TITLE}\nComment=Aplikace pro Linux od Marka Chromého\nDefaultBranch=stable\n{common}")
    rows = ""
    for app, s in sorted(state["apps"].items(), key=lambda x: x[1]["name"]):
        with open(os.path.join(OUT, app + ".flatpakref"), "w") as f:
            f.write(f"[Flatpak Ref]\nName={app}\nBranch=stable\nTitle={s['name']}\nIsRuntime=false\n"
                    f"SuggestRemoteName=krovak1\nRuntimeRepo={FLATHUB}\n{common}")
        e = html.escape
        rows += (f"<tr><td><b>{e(s['name'])}</b><br><code>{app}</code></td><td>{e(s['version'])}</td>"
                 f"<td><a class=b href='{app}.flatpakref'>Instalovat</a></td>"
                 f"<td><code>flatpak install krovak1 {app}</code></td></tr>")
    state["updated"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    json.dump(state, open(state_f, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
        f.write(f"""<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flatpak repozitář – {TITLE}</title><style>body{{font-family:system-ui,sans-serif;max-width:980px;margin:40px auto;padding:0 16px;color:#1e2030}}
code{{background:#f1f2f6;padding:2px 6px;border-radius:5px;font-size:.9em}}table{{border-collapse:collapse;width:100%}}td{{padding:10px;border-bottom:1px solid #e5e7ee;vertical-align:top}}
a.b{{background:#6d5cff;color:#fff;padding:8px 14px;border-radius:9px;text-decoration:none;white-space:nowrap}}pre{{background:#151726;color:#e8e9f3;padding:14px;border-radius:10px;overflow:auto}}</style></head><body>
<h1>Flatpak repozitář</h1><p>Aplikace Marka Chromého pro jakýkoli Linux. <a href="../">← zpět na web</a></p>
<h2>1. Přidat repozitář (jednou)</h2><p><a class=b href="krovak1.flatpakrepo">Přidat repozitář</a> nebo v terminálu:</p>
<pre>flatpak remote-add --if-not-exists krovak1 https://krovak1.github.io/flatpak/krovak1.flatpakrepo</pre>
<h2>2. Instalovat aplikace</h2><table>{rows}</table>
<p>Aktualizace: <code>flatpak update</code> nebo automaticky v Discoveru / Softwaru. Poslední změna: {state['updated']}.</p></body></html>""")


if __name__ == "__main__":
    main(sys.argv[1])
