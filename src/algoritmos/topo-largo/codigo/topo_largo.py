# @mostrar
from collections import deque


def termina(red, dura):
    faltan = [0] * len(red)
    for vecinos in red:
        for v in vecinos:
            faltan[v] += 1
    fin = dura[:]                       # si no espera a nadie, acaba en lo que dura
    cola = deque(n for n in range(len(red)) if faltan[n] == 0)
    while cola:
        nodo = cola.popleft()           # su fin ya es definitivo
        for v in red[nodo]:
            fin[v] = max(fin[v], fin[nodo] + dura[v])   # espera al más tardío
            faltan[v] -= 1
            if faltan[v] == 0:
                cola.append(v)
    return fin
# @fin

g = [[2], [2, 3], [4], [4], [5], []]
d = [3, 2, 4, 1, 2, 5]
print(*termina(g, d))
