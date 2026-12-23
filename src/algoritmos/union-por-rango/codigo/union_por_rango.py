# @mostrar
class Conjuntos:
    def __init__(self, n):
        self.padre = list(range(n))
        self.rango = [0] * n            # altura del árbol de cada raíz

    def raiz(self, x):
        while self.padre[x] != x:
            x = self.padre[x]
        return x

    def une(self, a, b):
        a, b = self.raiz(a), self.raiz(b)
        if a == b:
            return
        if self.rango[a] < self.rango[b]:
            a, b = b, a                 # que «a» sea la más alta
        self.padre[b] = a               # la baja cuelga de la alta
        if self.rango[a] == self.rango[b]:
            self.rango[a] += 1          # solo crece si empatan

    def ramas(self, x):
        c = 0
        while self.padre[x] != x:
            x, c = self.padre[x], c + 1
        return c
# @fin

c = Conjuntos(5)
c.une(0, 1)
c.une(0, 2)
c.une(0, 3)
c.une(0, 4)
print(c.ramas(4))
print(c.ramas(0))
