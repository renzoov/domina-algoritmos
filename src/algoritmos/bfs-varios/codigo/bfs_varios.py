# @mostrar
from collections import deque


def distancias(red, origenes):
    dist = [-1] * len(red)
    for o in origenes:
        dist[o] = 0                     # todos empiezan a distancia 0
    cola = deque(origenes)              # y todos entran en la cola
    while cola:
        nodo = cola.popleft()
        for v in red[nodo]:
            if dist[v] == -1:
                dist[v] = dist[nodo] + 1
                cola.append(v)
    return dist
# @fin

g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]
o = [5, 6]
print(*distancias(g, o))
