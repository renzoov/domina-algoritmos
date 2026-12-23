# @mostrar
from math import inf


def cercanos(puntos):                               # vienen ordenados por x
    n = len(puntos)
    if n < 2:
        return inf
    medio = n // 2
    linea = puntos[medio][0]
    mejor = min(cercanos(puntos[:medio]), cercanos(puntos[medio:]))
    franja = [p for p in puntos if (p[0] - linea) ** 2 < mejor]
    franja.sort(key=lambda p: p[1])                 # de arriba abajo
    for i, a in enumerate(franja):
        for b in franja[i + 1:]:
            if (b[1] - a[1]) ** 2 >= mejor:
                break                               # los siguientes están aún más lejos
            mejor = min(mejor, (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)
    return mejor
# @fin

p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]]
print(cercanos(p))
