# @mostrar
from collections import deque


def pasos(mapa):
    filas, columnas = len(mapa), len(mapa[0])
    dist = [[-1] * columnas for _ in range(filas)]      # -1: sin visitar
    dist[0][0] = 0
    cola = deque([(0, 0)])
    while cola:
        f, c = cola.popleft()
        for x, y in (f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1):
            dentro = 0 <= x < filas and 0 <= y < columnas
            if dentro and mapa[x][y] != "#" and dist[x][y] == -1:
                dist[x][y] = dist[f][c] + 1
                cola.append((x, y))
    return dist[-1][-1]
# @fin

m = ["..#...", ".#..#.", "...#..", ".#.#..", "...#.."]
print(pasos(m))
