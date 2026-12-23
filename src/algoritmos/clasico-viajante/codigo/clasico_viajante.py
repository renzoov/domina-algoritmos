# @mostrar
from math import inf


def viajante(km):
    n = len(km)
    # mejor[grupo][a]: lo mínimo para visitar el grupo y acabar en a
    mejor = [[inf] * n for _ in range(1 << n)]
    mejor[1][0] = 0                             # el grupo {0}
    for grupo in range(1 << n):
        for a in range(n):
            if mejor[grupo][a] == inf:
                continue
            for b in range(n):
                if grupo >> b & 1:
                    continue                    # b ya está en el grupo
                nuevo = grupo | 1 << b
                mejor[nuevo][b] = min(mejor[nuevo][b], mejor[grupo][a] + km[a][b])
    return min(mejor[-1][a] + km[a][0] for a in range(n))
# @fin

g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]]
print(viajante(g))
