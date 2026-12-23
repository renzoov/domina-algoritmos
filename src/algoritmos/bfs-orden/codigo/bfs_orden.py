# @mostrar
from collections import deque


def bfs(red, inicio):
    vistos = {inicio}
    cola = deque([inicio])
    orden = []
    while cola:
        nodo = cola.popleft()           # el que más lleva esperando
        orden.append(nodo)
        for v in red[nodo]:
            if v not in vistos:
                vistos.add(v)           # se marca al entrar, no al salir
                cola.append(v)
    return orden
# @fin

g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]
print(*bfs(g, 0))
