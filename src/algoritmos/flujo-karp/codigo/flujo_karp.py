# @mostrar
from collections import deque
from math import inf


def caminos(cabe, inicio, fin):
    resto = [fila[:] for fila in cabe]
    pasan = []
    while True:
        viene = {inicio: inicio}                # BFS: de dónde se llegó a cada nodo
        cola = deque([inicio])
        while cola:
            nodo = cola.popleft()
            for v, hueco in enumerate(resto[nodo]):
                if hueco > 0 and v not in viene:
                    viene[v] = nodo
                    cola.append(v)
        if fin not in viene:
            return pasan                        # ya no hay camino con hueco
        pasa, v = inf, fin
        while v != inicio:                      # el tramo más estrecho
            pasa = min(pasa, resto[viene[v]][v])
            v = viene[v]
        v = fin
        while v != inicio:                      # se llena, y se apunta la vuelta
            resto[viene[v]][v] -= pasa
            resto[v][viene[v]] += pasa
            v = viene[v]
        pasan.append(pasa)
# @fin

g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]]
print(*caminos(g, 0, 5))
