# @mostrar
from collections import deque


def orden(red):
    faltan = [0] * len(red)             # flechas que le llegan a cada uno
    for vecinos in red:
        for v in vecinos:
            faltan[v] += 1
    cola = deque(n for n in range(len(red)) if faltan[n] == 0)
    hechos = []
    while cola:
        nodo = cola.popleft()
        hechos.append(nodo)
        for v in red[nodo]:
            faltan[v] -= 1              # una espera menos
            if faltan[v] == 0:
                cola.append(v)
    return hechos if len(hechos) == len(red) else []    # vacío: hay un ciclo
# @fin

g = [[2], [2, 3], [4], [4], [5], []]
print(*orden(g))
