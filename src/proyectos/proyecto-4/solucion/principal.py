# Rutas en el mapa de tu ciudad: solución.
import heapq
import math
import re
import sys
import time


# @parte metros
def metros(a, b):
    """Metros en línea recta sobre la esfera entre dos puntos (latitud, longitud)."""
    la1, lo1, la2, lo2 = map(math.radians, (*a, *b))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))
# @fin


# @parte carga
PARA_COCHES = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "service"}


def lee_osm(texto):
    """Devuelve los puntos {id: (lat, lon)} y las calles [(nombre, ids, un_sentido)]."""
    puntos, calles, ids, marcas = {}, [], [], {}
    dato = lambda linea, nombre: re.search(rf'\b{nombre}="([^"]*)"', linea).group(1)
    for linea in texto.splitlines():
        linea = linea.strip()
        if linea.startswith("<node "):
            puntos[int(dato(linea, "id"))] = (float(dato(linea, "lat")), float(dato(linea, "lon")))
        elif linea.startswith("<way "):
            ids, marcas = [], {}                            # empieza otra: se olvida la anterior
        elif linea.startswith("<nd "):
            ids.append(int(dato(linea, "ref")))
        elif linea.startswith("<tag "):
            marcas[dato(linea, "k")] = dato(linea, "v")
        elif linea.startswith("</way>") and marcas.get("highway", "").removesuffix("_link") in PARA_COCHES:
            calles.append((marcas.get("name", "sin nombre"), ids, marcas.get("oneway") == "yes"))
    return puntos, calles
# @fin


# @parte grafo
class Mapa:
    def __init__(self, puntos, calles):
        self.tramos = {}                                    # cruce -> [(vecino, metros, calle)]
        self.calles = calles
        for nombre, ids, un_sentido in calles:
            for a, b in zip(ids, ids[1:]):
                m = math.ceil(metros(puntos[a], puntos[b]))
                self.une(a, b, m, nombre)
                self.une(b, a, m, None if un_sentido else nombre)
        self.puntos = {i: puntos[i] for i in self.tramos}   # los que no son de una calle, fuera

    def une(self, a, b, m, nombre):
        lista = self.tramos.setdefault(a, [])               # aunque no salga nadie, el cruce existe
        if nombre is not None:
            lista.append((b, m, nombre))

    def cerca(self, punto):
        return min((metros(p, punto), i) for i, p in self.puntos.items())
# @fin


# @parte dijkstra
def busca(mapa, a, b, falta=lambda i: 0):
    """El camino más corto de a hasta b. Con falta = 0 es Dijkstra; con los metros en línea recta, A*."""
    llevo, viene, listos = {a: 0}, {}, set()
    cola = [(falta(a), a)]
    while cola:
        _, i = heapq.heappop(cola)
        if i in listos:
            continue                                        # una copia vieja, con más metros
        listos.add(i)
        if i == b:
            break
        for j, m, calle in mapa.tramos[i]:
            if llevo[i] + m < llevo.get(j, math.inf):
                llevo[j], viene[j] = llevo[i] + m, (i, calle)
                heapq.heappush(cola, (llevo[j] + falta(j), j))
    if b not in listos:
        return None
    camino, calles, i = [b], [], b
    while i != a:                                           # de vuelta, siguiendo de dónde se vino
        i, calle = viene[i]
        camino.append(i)
        if not calles or calles[-1] != calle:
            calles.append(calle)
    return llevo[b], len(listos), camino[::-1], calles[::-1]
# @fin


# @parte a
def rapida(mapa, a, b):
    meta = mapa.puntos[b]
    return busca(mapa, a, b, lambda i: math.floor(metros(mapa.puntos[i], meta)))
# @fin


# @parte compara
def ciudad(s, n):
    """n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido."""
    def azar(tope):
        nonlocal s
        s = s * 48271 % 2147483647
        return s % tope

    puntos = {f * n + c: (f * 0.001 + azar(400) / 1e6, c * 0.001 + azar(400) / 1e6) for f in range(n) for c in range(n)}
    calles = []
    for i in range(n * n):
        if i % n < n - 1 and azar(10):
            calles.append(("fila", [i, i + 1], False))
        if i < n * n - n and azar(10):
            calles.append(("columna", [i, i + n], False))
    pares = [(azar(n * n), azar(n * n)) for _ in range(50)]
    return Mapa(puntos, calles), pares


def compara(s, n):
    mapa, pares = ciudad(s, n)
    pares = [(a, b) for a, b in pares if a in mapa.tramos and b in mapa.tramos]
    sale, tiempos = [], []
    for metodo in (busca, rapida):
        t = time.perf_counter()
        sale.append([metodo(mapa, a, b) for a, b in pares])
        tiempos.append((time.perf_counter() - t) * 1000 / len(pares))
    iguales = all((x and x[0]) == (y and y[0]) for x, y in zip(*sale))
    media = lambda xs: sum(x[1] for x in xs if x) // sum(1 for x in xs if x)
    return f"dijkstra mira {media(sale[0])}, a* mira {media(sale[1])}, {'mismos metros' if iguales else 'DISTINTO'}", tiempos
# @fin


# @parte svg
def svg(mapa, a, b):
    ruta = busca(mapa, a, b)
    lats, lons = zip(*mapa.puntos.values())
    encoge = math.cos(math.radians(sum(lats) / len(lats)))  # un grado de longitud mide menos lejos del ecuador
    escala = 560 / max((max(lons) - min(lons)) * encoge, max(lats) - min(lats))

    def linea(ids, color, ancho):
        xy = [f"{20 + (mapa.puntos[i][1] - min(lons)) * encoge * escala:.0f},{20 + (max(lats) - mapa.puntos[i][0]) * escala:.0f}" for i in ids]
        return f'<polyline points="{" ".join(xy)}" fill="none" stroke="{color}" stroke-width="{ancho}"/>'

    return "\n".join(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" style="background:#0b090f">',
                      *(linea(ids, "#8a83a0", 3) for _, ids, _ in mapa.calles),
                      *([linea(ruta[2], "#b6ff00", 7)] if ruta else []), "</svg>"])
# @fin


mapa = None


def orden_carga(archivo):
    global mapa
    with open(archivo, encoding="utf-8") as f:
        mapa = Mapa(*lee_osm(f.read()))
    return f"{len(mapa.calles)} calles"


def cuenta_ruta(r):
    return f"{r[0]} m, mira {r[1]}\n{' '.join(map(str, r[2]))}\n{', '.join(r[3])}" if r else "no hay ruta"


def orden_cerca(lat, lon):
    m, i = mapa.cerca((float(lat), float(lon)))
    return f"{i} a {math.ceil(m)} m"


def orden_mide(s, n):
    sale, (d, a) = compara(int(s), int(n))
    return f"{sale}\ndijkstra {d:.2f} ms, a* {a:.2f} ms por ruta"


ORDENES = {
    "carga": orden_carga,
    "metros": lambda a, b: str(math.ceil(metros(mapa.puntos[int(a)], mapa.puntos[int(b)]))),
    "vecinos": lambda a: "\n".join(f"{j} {m} m {calle}" for j, m, calle in sorted(mapa.tramos[int(a)])) or "ninguno",
    "estado": lambda: f"{len(mapa.tramos)} cruces, {sum(map(len, mapa.tramos.values()))} tramos",
    "cerca": orden_cerca,
    "ruta": lambda a, b: cuenta_ruta(busca(mapa, int(a), int(b))),
    "rapida": lambda a, b: cuenta_ruta(rapida(mapa, int(a), int(b))),
    "compara": lambda s, n: compara(int(s), int(n))[0],
    "mide": orden_mide,
    "svg": lambda a, b: svg(mapa, int(a), int(b)),
}
sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
