# @mostrar
class Conjuntos:
    def __init__(self, n):
        self.padre = list(range(n))     # cada uno, solo en su grupo

    def raiz(self, x):
        while self.padre[x] != x:       # la raíz es su propio padre
            x = self.padre[x]
        return x

    def une(self, a, b):
        self.padre[self.raiz(a)] = self.raiz(b)

    def juntos(self, a, b):
        return self.raiz(a) == self.raiz(b)
# @fin

c = Conjuntos(6)
c.une(0, 1)
c.une(2, 3)
c.une(1, 3)
print("si" if c.juntos(0, 2) else "no")
print("si" if c.juntos(0, 5) else "no")
