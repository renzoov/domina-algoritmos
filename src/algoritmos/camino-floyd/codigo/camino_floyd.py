# @mostrar
from math import inf


class Distancias:
    def __init__(self, n, aristas):
        self.d = [[0 if i == j else inf for j in range(n)] for i in range(n)]
        for a, b, peso in aristas:
            self.d[a][b] = min(self.d[a][b], peso)
        for k in range(n):              # ahora también se puede pasar por k
            for i in range(n):
                for j in range(n):
                    por_k = self.d[i][k] + self.d[k][j]
                    if por_k < self.d[i][j]:
                        self.d[i][j] = por_k

    def entre(self, a, b):
        return self.d[a][b]
# @fin

a = [(0, 1, 3), (1, 2, 2), (2, 3, 1), (0, 2, 8), (3, 0, 4)]
t = Distancias(4, a)
print(t.entre(0, 3))
print(t.entre(2, 1))
