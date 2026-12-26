# @mostrar
from math import sqrt


def mas_cercanos(puntos):                       # conviene barajarlos antes
    mejor, rejilla = float("inf"), {}

    def casilla(p):
        if mejor == float("inf"):
            return 0, 0
        lado = sqrt(mejor)                      # el lado es la mejor distancia hasta ahora
        return int(p[0] // lado), int(p[1] // lado)
    for i, p in enumerate(puntos):
        cx, cy = casilla(p)
        cerca = [q for x in (cx - 1, cx, cx + 1) for y in (cy - 1, cy, cy + 1) for q in rejilla.get((x, y), [])]
        d = min([(p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 for q in cerca], default=mejor)
        if d == 0:
            return 0                            # dos en el mismo sitio
        if d < mejor:                           # mejora: rejilla nueva, más fina
            mejor, rejilla = d, {}
            for q in puntos[:i]:
                rejilla.setdefault(casilla(q), []).append(q)
        rejilla.setdefault(casilla(p), []).append(p)
    return mejor
# @fin

print(mas_cercanos([(1, 1), (8, 6), (3, 7), (7, 1), (4, 4), (5, 3), (9, 9)]))
