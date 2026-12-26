# @mostrar
from random import choice


class Bolsa:
    def __init__(self):
        self.xs = []                    # los elementos, sin huecos
        self.donde = {}                 # elemento -> su posición en xs

    def meter(self, x):
        if x in self.donde:
            return False
        self.donde[x] = len(self.xs)
        self.xs.append(x)
        return True

    def sacar(self, x):
        i = self.donde.pop(x, None)
        if i is None:
            return False
        ultimo = self.xs.pop()          # quitar el último es barato
        if ultimo != x:
            self.xs[i] = ultimo         # y tapa el hueco
            self.donde[ultimo] = i
        return True

    def al_azar(self):
        return choice(self.xs)
# @fin

b = Bolsa()
print(*["si" if b.meter(x) else "no" for x in (5, 7, 5)])
print("si" if b.sacar(5) else "no", b.al_azar())
