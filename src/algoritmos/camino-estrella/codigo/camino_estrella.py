# @mostrar
from heapq import heappop, heappush


def pasos(mapa):
    filas, columnas = len(mapa), len(mapa[0])

    def pista(f, c):                    # lo que faltaría si no hubiera muros
        return (filas - 1 - f) + (columnas - 1 - c)

    dados = {(0, 0): 0}                 # pasos dados hasta cada casilla
    monticulo = [(pista(0, 0), 0, 0)]   # (dados + pista, fila, columna)
    while monticulo:
        total, f, c = heappop(monticulo)
        d = dados[f, c]
        if (f, c) == (filas - 1, columnas - 1):
            return d
        if total > d + pista(f, c):
            continue                    # pareja vieja
        for x, y in (f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1):
            if not (0 <= x < filas and 0 <= y < columnas) or mapa[x][y] == "#":
                continue
            if d + 1 < dados.get((x, y), float("inf")):
                dados[x, y] = d + 1
                heappush(monticulo, (d + 1 + pista(x, y), x, y))
    return -1
# @fin

m = ["..#...", ".#..#.", "...#..", ".#.#..", "...#.."]
print(pasos(m))
