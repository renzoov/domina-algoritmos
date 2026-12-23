# @mostrar
from collections import deque


def camino(red, a, b):
    padre = {a: None}                   # quién descubrió a cada uno
    cola = deque([a])
    while cola and b not in padre:
        nodo = cola.popleft()
        for v in red[nodo]:
            if v not in padre:
                padre[v] = nodo
                cola.append(v)
    if b not in padre:
        return []                       # no se puede llegar
    pasos = []
    while b is not None:                # del final al principio
        pasos.append(b)
        b = padre[b]
    return pasos[::-1]
# @fin

g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]
print(*camino(g, 0, 5))
print(*camino(g, 5, 6))
