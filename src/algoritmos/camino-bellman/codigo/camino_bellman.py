# @mostrar
from math import inf


def distancias(n, aristas, inicio):
    dist = [inf] * n
    dist[inicio] = 0
    for ronda in range(n):
        cambia = False
        for a, b, peso in aristas:
            if dist[a] + peso < dist[b]:
                dist[b] = dist[a] + peso
                cambia = True
        if not cambia:
            return dist             # una ronda sin mejoras: terminado
    return []                       # mejora en la ronda n: hay un ciclo negativo
# @fin

a = [(1, 3, 2), (2, 1, -3), (0, 1, 4), (0, 2, 5)]
print(*distancias(4, a, 0))
