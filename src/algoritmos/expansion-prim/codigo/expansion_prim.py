# @mostrar
from math import inf


def prim(red):
    cable = [inf] * len(red)            # el más barato que lo une con la zona
    cable[0] = 0
    fuera = set(range(len(red)))
    elegidas = []
    while fuera:
        nodo = min(fuera, key=lambda x: cable[x])
        fuera.remove(nodo)              # entra en la zona
        if nodo != 0:
            elegidas.append(cable[nodo])
        for v, precio in red[nodo]:
            if v in fuera:
                cable[v] = min(cable[v], precio)    # solo el precio, sin sumar
    return elegidas
# @fin

g = [[(1, 6), (2, 5)], [(0, 6), (2, 2), (3, 7)], [(0, 5), (1, 2), (3, 8), (4, 9)], [(1, 7), (2, 8), (4, 3), (5, 4)], [(2, 9), (3, 3), (5, 1)], [(3, 4), (4, 1)]]
print(*prim(g))
