# @mostrar
class Red:
    def __init__(self, n):
        self.v = [[] for _ in range(n)]     # una lista por nodo

    def une(self, a, b):
        self.v[a].append(b)                 # en los dos sentidos
        self.v[b].append(a)

    def vecinos(self, a):
        return self.v[a]                    # ya están juntos
# @fin

g = Red(5)
g.une(0, 1)
g.une(0, 2)
g.une(1, 2)
g.une(1, 3)
g.une(3, 4)
print(*g.vecinos(1))
print(*g.vecinos(4))
