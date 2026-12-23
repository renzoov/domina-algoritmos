# @mostrar
from math import inf


def vuelta(km):
    n = len(km)
    todas = (1 << n) - 1                            # todos los bits encendidos
    d = [[inf] * n for _ in range(todas + 1)]       # d[grupo][a]: grupo visitado, acabando en a
    antes = [[0] * n for _ in range(todas + 1)]     # de qué ciudad se vino
    d[1][0] = 0                                     # solo la 0
    for g in range(1, todas + 1):
        for a in range(n):
            for b in range(1, n):
                if d[g][a] < inf and not g >> b & 1:            # b no está en el grupo
                    nuevo, total = g | 1 << b, d[g][a] + km[a][b]
                    if total < d[nuevo][b]:
                        d[nuevo][b], antes[nuevo][b] = total, a
    a = min(range(1, n), key=lambda c: d[todas][c] + km[c][0])  # la última antes de volver
    g, ruta = todas, [0]
    while g > 1:                                    # se deshace el camino
        ruta.insert(0, a)
        g, a = g ^ 1 << a, antes[g][a]
    return [0] + ruta
# @fin

km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]]
print(*vuelta(km))
