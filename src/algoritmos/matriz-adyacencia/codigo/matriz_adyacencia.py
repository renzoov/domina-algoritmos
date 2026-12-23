# @mostrar
class Matriz:
    def __init__(self, n):
        self.m = [[False] * n for _ in range(n)]    # una fila por nodo

    def une(self, a, b):
        self.m[a][b] = self.m[b][a] = True          # en los dos sentidos

    def hay(self, a, b):
        return self.m[a][b]

    def grado(self, a):
        return sum(self.m[a])                       # hay que mirar la fila entera
# @fin

g = Matriz(5)
g.une(0, 1)
g.une(0, 2)
g.une(1, 2)
g.une(1, 3)
g.une(3, 4)
print("si" if g.hay(1, 3) else "no")
print("si" if g.hay(1, 4) else "no")
print(g.grado(1))
