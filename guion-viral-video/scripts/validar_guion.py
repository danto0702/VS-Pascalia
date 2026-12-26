#!/usr/bin/env python3
"""Revisa un guion.json antes de animarlo. Uso: python3 validar_guion.py guion.json
Sale con código 1 si hay errores. Los avisos son de criterio y no bloquean."""
import json, re, sys

CAMARAS = {"fija", "acercar", "alejar", "paneo-izquierda", "paneo-derecha", "golpe"}
TRANSICIONES = {"corte", "fundido", "barrido", "destello"}
POSICIONES = {"arriba", "abajo", "centro", "izquierda", "derecha"}
MOTORES = {"remotion", "manim", "motion-canvas"}
RAIZ = ["titulo", "tema", "nicho", "publico", "objetivo", "plataformas", "duracion_s", "fps", "estilo", "escenas", "miniatura", "llamada_accion"]
ESCENA = ["id", "nombre", "inicio", "fin", "narracion", "texto_pantalla", "visual", "ambiente_lateral", "camara", "iluminacion", "transicion", "sonido", "motor"]
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")


def revisar(g):
    err, av = [], []
    falta = [c for c in RAIZ if g.get(c) in (None, "", [])]
    if falta:
        return [f"Faltan campos: {', '.join(falta)}"], av
    for c in ("fondo", "fondo2", "acento", "texto"):
        if not HEX.match(str(g["estilo"].get(c, ""))):
            err.append(f"estilo.{c} debe ser un color #RRGGBB")
    fin_previo, ids = 0, set()
    for i, e in enumerate(g["escenas"]):
        n = e.get("id", f"escena {i + 1}")
        falta = [c for c in ESCENA if c not in e]
        if falta:
            err.append(f"{n}: faltan {', '.join(falta)}")
            continue
        if n in ids:
            err.append(f"{n}: id repetido")
        ids.add(n)
        if abs(e["inicio"] - fin_previo) > 0.001:
            err.append(f"{n}: empieza en {e['inicio']} s y la anterior termina en {fin_previo} s")
        dur = e["fin"] - e["inicio"]
        fin_previo = e["fin"]
        if dur <= 0:
            err.append(f"{n}: duración no válida")
            continue
        for valor, validos, campo in (
            (e["camara"].get("movimiento"), CAMARAS, "camara.movimiento"),
            (e["transicion"], TRANSICIONES, "transicion"),
            (e["iluminacion"].get("posicion"), POSICIONES, "iluminacion.posicion"),
            (e["motor"], MOTORES, "motor"),
        ):
            if valor not in validos:
                err.append(f"{n}: {campo} = {valor!r}; usa uno de {sorted(validos)}")
        if not HEX.match(str(e["iluminacion"].get("color", ""))):
            err.append(f"{n}: iluminacion.color debe ser #RRGGBB")
        if e["motor"] != "remotion" and not e.get("clip"):
            av.append(f"{n}: usa {e['motor']}; falta poner en 'clip' el archivo renderizado")
        ritmo = len(e["narracion"].split()) / dur
        if ritmo > 3.2:
            err.append(f"{n}: {ritmo:.1f} palabras/s; no alcanza a decirse (máximo 3,2)")
        elif ritmo > 2.8:
            av.append(f"{n}: {ritmo:.1f} palabras/s; ritmo muy rápido")
        t = e["texto_pantalla"].split()
        if len(t) > 7:
            av.append(f"{n}: {len(t)} palabras en pantalla; mejor 7 o menos")
        if any(len(p) > 14 for p in t):
            av.append(f"{n}: hay una palabra de más de 14 letras; saldrá pequeña en vertical")
    if abs(fin_previo - g["duracion_s"]) > 0.001:
        err.append(f"Las escenas terminan en {fin_previo} s y duracion_s es {g['duracion_s']}")
    p = g["escenas"][0]
    if isinstance(p.get("fin"), (int, float)) and p["fin"] > 3:
        av.append("El gancho dura más de 3 s")
    if not p.get("texto_pantalla"):
        av.append("El gancho no tiene texto; quien ve sin sonido no lo entiende")
    if len(str(g["miniatura"].get("texto", "")).split()) > 4:
        av.append("La miniatura tiene más de 4 palabras")
    if len(g["titulo"]) > 60:
        av.append(f"El título tiene {len(g['titulo'])} caracteres; se corta después de unos 60")
    return err, av


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    with open(sys.argv[1], encoding="utf-8") as f:
        errores, avisos = revisar(json.load(f))
    for x in errores: print("ERROR ", x)
    for x in avisos: print("AVISO ", x)
    print("Guion válido." if not errores else f"{len(errores)} errores por corregir.")
    sys.exit(bool(errores))
