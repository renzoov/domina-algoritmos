# @mostrar
from heapq import heappop, heappush
from math import inf


def camino(red, a, b):
    dist = [inf] * len(red)
    padre = [None] * len(red)
    dist[a] = 0
    monticulo = [(0, a)]                    # (distancia, nodo)
    while monticulo:
        d, nodo = heappop(monticulo)
        if d > dist[nodo]:
            continue                        # pareja vieja: ya había algo mejor
        if nodo == b:
            break                           # al salir, su distancia es definitiva
        for v, peso in red[nodo]:
            if d + peso < dist[v]:
                dist[v] = d + peso
                padre[v] = nodo
                heappush(monticulo, (dist[v], v))
    if dist[b] == inf:
        return []
    pasos = [b]
    while pasos[-1] != a:
        pasos.append(padre[pasos[-1]])
    return pasos[::-1]
# @fin

g = [[(1, 7), (2, 3)], [(0, 7), (2, 2), (3, 4)], [(0, 3), (1, 2), (3, 8), (4, 9)], [(1, 4), (2, 8), (4, 2), (5, 5)], [(2, 9), (3, 2), (5, 1)], [(3, 5), (4, 1)]]
print(*camino(g, 0, 5))
