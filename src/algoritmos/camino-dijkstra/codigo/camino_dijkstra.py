# @mostrar
from math import inf


def distancias(red, inicio):
    dist = [inf] * len(red)
    dist[inicio] = 0
    abiertos = set(range(len(red)))
    while abiertos:
        nodo = min(abiertos, key=lambda x: dist[x])     # el más cercano sin cerrar
        if dist[nodo] == inf:
            break                                       # a los demás no se llega
        abiertos.remove(nodo)                           # su distancia ya es definitiva
        for v, peso in red[nodo]:
            dist[v] = min(dist[v], dist[nodo] + peso)   # ¿mejora pasando por aquí?
    return dist
# @fin

g = [[(1, 7), (2, 3)], [(0, 7), (2, 2), (3, 4)], [(0, 3), (1, 2), (3, 8), (4, 9)], [(1, 4), (2, 8), (4, 2), (5, 5)], [(2, 9), (3, 2), (5, 1)], [(3, 5), (4, 1)]]
print(*distancias(g, 0))
