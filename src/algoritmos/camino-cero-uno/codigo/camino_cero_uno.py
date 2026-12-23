# @mostrar
from collections import deque


def romper(mapa):
    filas, columnas = len(mapa), len(mapa[0])
    rotos = {(0, 0): 0}
    cola = deque([(0, 0)])                      # se puede meter por los dos lados
    while cola:
        f, c = cola.popleft()
        for x, y in (f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1):
            if not (0 <= x < filas and 0 <= y < columnas):
                continue
            muro = mapa[x][y] == "#"
            nuevo = rotos[f, c] + muro          # True suma 1
            if nuevo < rotos.get((x, y), float("inf")):
                rotos[x, y] = nuevo
                if muro:
                    cola.append((x, y))         # cuesta 1: al final
                else:
                    cola.appendleft((x, y))     # gratis: delante de todos
    return rotos[filas - 1, columnas - 1]
# @fin

m = ["..#..#", "#.#.#.", "####..", "..#.##", "#...#."]
print(romper(m))
