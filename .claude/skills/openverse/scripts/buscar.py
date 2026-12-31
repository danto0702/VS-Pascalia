#!/usr/bin/env python3
"""buscar.py audio|images "palabras en ingles" [--n 5] [--con-credito]: solo licencias aptas para uso comercial."""
import argparse, json, subprocess, sys, urllib.parse
p = argparse.ArgumentParser(description=__doc__)
p.add_argument("tipo", choices=["audio", "images"]); p.add_argument("q"); p.add_argument("--n", type=int, default=5); p.add_argument("--con-credito", action="store_true")
a = p.parse_args(); ok = {"cc0", "pdm"} | ({"by"} if a.con_credito else set())
u = f"https://api.openverse.org/v1/{a.tipo}/?" + urllib.parse.urlencode({"q": a.q, "license": ",".join(sorted(ok)), "page_size": min(a.n, 20)})
r = subprocess.run(["curl", "-sS", "--fail-with-body", "-m", "30", u], capture_output=True, text=True)
if r.returncode: sys.exit(f"Openverse no respondió: {r.stderr.strip()} {r.stdout[:200]}")
for x in json.loads(r.stdout)["results"]:
    if x["license"] not in ok: continue
    print(json.dumps({"titulo": x["title"], "autor": x.get("creator"), "licencia": f"{x['license']} {x.get('license_version') or ''}".strip(), "segundos": (x.get("duration") or 0) / 1000 or None, "pagina": x["foreign_landing_url"], "archivo": x["url"], "credito": x.get("attribution")}, ensure_ascii=False))
