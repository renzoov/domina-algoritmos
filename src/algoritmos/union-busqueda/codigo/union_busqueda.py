# @mostrar
class Conjuntos:
    def __init__(self, n):
        self.padre = list(range(n))
        self.tam = [1] * n              # tamaño del grupo de cada raíz
        self.cuantos = n                # grupos que quedan

    def raiz(self, x):
        while self.padre[x] != x:
            self.padre[x] = self.padre[self.padre[x]]   # colgar del abuelo
            x = self.padre[x]
        return x

    def une(self, a, b):                # ¿ha unido algo?
        a, b = self.raiz(a), self.raiz(b)
        if a == b:
            return False
        if self.tam[a] < self.tam[b]:
            a, b = b, a
        self.padre[b] = a               # el pequeño cuelga del grande
        self.tam[a] += self.tam[b]
        self.cuantos -= 1
        return True

    def tamano(self, x):
        return self.tam[self.raiz(x)]
# @fin

c = Conjuntos(6)
print("si" if c.une(0, 1) else "no")
print("si" if c.une(1, 2) else "no")
print("si" if c.une(0, 2) else "no")
print(c.tamano(2))
print(c.cuantos)
