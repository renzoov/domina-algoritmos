# Red social: solución.
import sys
import time
from collections import Counter, deque


# @parte red
class Red:
    """Un grafo sin dirección para las amistades y otro dirigido para los seguimientos."""

    def __init__(self):
        self.de, self.sigue_a = {}, {}                      # persona -> conjunto de personas

    def persona(self, a):
        self.de.setdefault(a, set())
        self.sigue_a.setdefault(a, set())

    def amigos(self, a, b):
        self.persona(a)
        self.persona(b)
        if a != b:                                          # nadie es amigo de sí mismo
            self.de[a].add(b)
            self.de[b].add(a)

    def fuera(self, a, b):
        if b not in self.de.get(a, ()):
            return False
        self.de[a].remove(b)
        self.de[b].remove(a)
        return True

    def sigue(self, a, b):
        self.persona(a)
        self.persona(b)
        if a != b:
            self.sigue_a[a].add(b)
# @fin


# @parte comunes
def comunes(red, a, b):
    """Recorre la lista corta y pregunta en la larga."""
    corta, larga = sorted((red.de[a], red.de[b]), key=len)
    return sorted(x for x in corta if x in larga)
# @fin


# @parte grados
def camino(red, a, b):
    """Las personas de a hasta b por el camino más corto, o nada."""
    viene, cola = {a: None}, deque([a])
    while cola and b not in viene:
        x = cola.popleft()
        for y in sorted(red.de[x]):
            if y not in viene:
                viene[y] = x
                cola.append(y)
    if b not in viene:
        return []
    sale = [b]
    while viene[sale[-1]] is not None:
        sale.append(viene[sale[-1]])
    return sale[::-1]


def alcance(red, a):
    """Cuántas personas hay a 0, 1, 2… pasos."""
    lejos, cola = {a: 0}, deque([a])
    while cola:
        x = cola.popleft()
        for y in red.de[x]:
            if y not in lejos:
                lejos[y] = lejos[x] + 1
                cola.append(y)
    cuantas = Counter(lejos.values())
    return [cuantas[d] for d in range(len(cuantas))]
# @fin


# @parte sugiere
def sugiere(red, a, n):
    """Amigos de mis amigos, por cuántas amistades tenemos en común."""
    puntos = Counter(z for y in red.de[a] for z in red.de[y] if z != a and z not in red.de[a])
    return sorted(puntos.items(), key=lambda p: (-p[1], p[0]))[:n]
# @fin


# @parte grupos
def grupos(red):
    jefe = {a: a for a in red.de}

    def busca(a):
        while jefe[a] != a:
            jefe[a] = jefe[jefe[a]]
            a = jefe[a]
        return a

    for a in red.de:
        for b in red.de[a]:
            jefe[busca(a)] = busca(b)
    juntos = {}
    for a in sorted(red.de):
        juntos.setdefault(busca(a), []).append(a)
    return sorted(juntos.values(), key=lambda g: (-len(g), g[0]))
# @fin


# @parte puentes
def puentes(red):
    """Un DFS con pila. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino."""
    entra, bajo, sale = {}, {}, []
    for raiz in red.de:
        if raiz in entra:
            continue
        entra[raiz] = bajo[raiz] = len(entra)
        pila = [(raiz, None, iter(red.de[raiz]))]
        while pila:
            x, padre, quedan = pila[-1]
            y = next(quedan, None)
            if y is None:
                pila.pop()
                if padre is not None:
                    bajo[padre] = min(bajo[padre], bajo[x])
                    if bajo[x] > entra[padre]:              # de x no se sube más allá: es la única unión
                        sale.append(tuple(sorted((padre, x))))
            elif y not in entra:
                entra[y] = bajo[y] = len(entra)
                pila.append((y, x, iter(red.de[y])))
            elif y != padre:
                bajo[x] = min(bajo[x], entra[y])
    return sorted(sale)
# @fin


# @parte influyentes
def pagerank(red, vueltas=50, salta=0.15):
    """Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas."""
    n = len(red.sigue_a)
    puntos = {a: 1 / n for a in sorted(red.sigue_a)}
    for _ in range(vueltas):
        sueltos = sum(puntos[a] for a in puntos if not red.sigue_a[a])  # quien no sigue a nadie, reparte a todas
        nuevos = {a: salta / n + (1 - salta) * sueltos / n for a in puntos}
        for a in puntos:
            for b in red.sigue_a[a]:
                nuevos[b] += (1 - salta) * puntos[a] / len(red.sigue_a[a])
        puntos = nuevos
    return puntos


def influyentes(red, n):
    puntos = {a: int(1000 * p + 0.5) for a, p in pagerank(red).items()}
    return sorted(puntos.items(), key=lambda p: (-p[1], p[0]))[:n]
# @fin


semilla = 0


def dado(tope):
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla % tope


# @parte azar
def distancias(red):
    """Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal."""
    d = {(a, b): 0 if a == b else 1 if b in red.de[a] else 99 for a in red.de for b in red.de}
    for k in red.de:
        for a in red.de:
            for b in red.de:
                d[a, b] = min(d[a, b], d[a, k] + d[k, b])
    return d


def prueba_azar(n):
    for vez in range(n):
        red, cuantas = Red(), 2 + dado(8)
        for i in range(cuantas):
            red.persona(f"p{i}")
        for _ in range(dado(2 * cuantas)):
            red.amigos(f"p{dado(cuantas)}", f"p{dado(cuantas)}")
        d = distancias(red)
        gente = sorted(red.de)
        bien = {
            "grados": all(len(camino(red, a, b)) == (d[a, b] + 1 if d[a, b] < 99 else 0) for a in gente for b in gente),
            "alcance": all(alcance(red, a) == [k for k in (sum(d[a, b] == x for b in gente) for x in range(10)) if k] for a in gente),
            "sugiere": all(sorted(sugiere(red, a, 99)) == [(b, len(comunes(red, a, b))) for b in gente if d[a, b] == 2] for a in gente),
            "grupos": sorted(map(tuple, grupos(red))) == sorted({tuple(b for b in gente if d[a, b] < 99) for a in gente}),
            "puentes": puentes(red) == [(a, b) for a in gente for b in sorted(red.de[a]) if a < b and parte(red, a, b)],
        }
        for que, vale in bien.items():
            if not vale:
                return f"falla {que}: " + ", ".join(f"{a} {b}" for a in gente for b in sorted(red.de[a]) if a < b)
    return "bien"


def parte(red, a, b):
    """¿Hay más grupos si se rompe esta amistad?"""
    antes = len(grupos(red))
    red.fuera(a, b)
    despues = len(grupos(red))
    red.amigos(a, b)
    return despues > antes
# @fin


# @parte mide
def mide(n):
    red = Red()
    for i in range(n):
        red.persona(f"p{i}")
    for _ in range(5 * n):
        a, b = dado(n), dado(n)
        red.amigos(f"p{a}", f"p{b}")
        red.sigue(f"p{a}", f"p{b * b // n}")                # los números bajos salen más: son las famosas
    sale = []
    for nombre, hace in {
        "grados": lambda: f"{len(camino(red, 'p0', 'p1')) - 1} pasos",
        "alcance": lambda: " ".join(map(str, alcance(red, "p0"))),
        "sugiere": lambda: sugiere(red, "p0", 1)[0][1],
        "grupos": lambda: len(grupos(red)),
        "puentes": lambda: len(puentes(red)),
        "influyentes": lambda: influyentes(red, 1)[0][0],
    }.items():
        t = time.perf_counter()
        r = hace()
        sale.append(f"{nombre}: {r}, {(time.perf_counter() - t) * 1000:.1f} ms")
    return "\n".join(sale)
# @fin


red = Red()
total = lambda grafo: sum(map(len, grafo.values()))


def haz(partes):
    global semilla, red
    orden, *a = partes
    falta = [x for x in a[:NOMBRES.get(orden, 0)] if x not in red.de]
    if falta:
        return f"no conozco a {falta[0]}"
    if orden in ("azar", "mide"):
        semilla = int(a[0])
        return prueba_azar(int(a[1])) if orden == "azar" else mide(int(a[1]))
    return ORDENES[orden](*a)


def orden_carga(archivo):
    global red
    red = Red()
    with open(archivo, encoding="utf-8") as f:
        for linea in f.read().splitlines():
            if linea.strip():
                haz(linea.split())
    return ORDENES["datos"]()


def orden_grados(a, b):
    c = camino(red, a, b)
    return f"{len(c) - 1}: {' '.join(c)}" if c else "no estan unidos"


NOMBRES = {"comunes": 2, "grados": 2, "fuera": 2, "de": 1, "alcance": 1, "sugiere": 1}  # cuántas personas tienen que existir
ORDENES = {
    "carga": orden_carga,
    "amigos": lambda a, b: red.amigos(a, b),
    "fuera": lambda a, b: "si" if red.fuera(a, b) else "no",
    "sigue": lambda a, b: red.sigue(a, b),
    "de": lambda a: " ".join(sorted(red.de[a])) or "nadie",
    "datos": lambda: f"{len(red.de)} personas, {total(red.de) // 2} amistades, {total(red.sigue_a)} seguimientos",
    "comunes": lambda a, b: " ".join(comunes(red, a, b)) or "ninguna",
    "grados": orden_grados,
    "alcance": lambda a: " ".join(map(str, alcance(red, a))),
    "sugiere": lambda a, n: "\n".join(f"{b} {k}" for b, k in sugiere(red, a, int(n))) or "nadie",
    "grupos": lambda: "\n".join(f"{len(g)}: {' '.join(g)}" for g in grupos(red)),
    "puentes": lambda: "\n".join(" ".join(p) for p in puentes(red)) or "ninguno",
    "influyentes": lambda n: "\n".join(f"{a} {p}" for a, p in influyentes(red, int(n))),
}
sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    if linea.strip():
        sale = haz(linea.split())
        if sale:
            print(sale)
