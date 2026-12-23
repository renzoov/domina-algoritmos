# @mostrar
def pasos(red, a, b):
    if a == b:
        return 0
    dist, otra = {a: 0}, {b: 0}         # lo visto desde cada lado
    capa, capa_otra = [a], [b]
    while capa and capa_otra:
        if len(capa) > len(capa_otra):  # avanza siempre la más pequeña
            dist, otra = otra, dist
            capa, capa_otra = capa_otra, capa
        nueva = []
        for nodo in capa:
            for v in red[nodo]:
                if v in otra:           # las dos ondas se tocan
                    return dist[nodo] + 1 + otra[v]
                if v not in dist:
                    dist[v] = dist[nodo] + 1
                    nueva.append(v)
        capa = nueva
    return -1
# @fin

g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]
print(pasos(g, 5, 6))
print(pasos(g, 0, 5))
