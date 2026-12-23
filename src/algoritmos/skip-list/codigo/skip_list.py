# @mostrar
import random

NIVELES = 16


class Nodo:
    def __init__(self, valor, alto):
        self.valor = valor
        self.sig = [None] * alto        # el siguiente en cada nivel


class SkipList:
    def __init__(self):
        self.cabeza = Nodo(None, NIVELES)

    def anteriores(self, x):            # el último menor que x, por nivel
        n, ant = self.cabeza, [None] * NIVELES
        for k in reversed(range(NIVELES)):
            while n.sig[k] and n.sig[k].valor < x:
                n = n.sig[k]
            ant[k] = n                  # y se baja un nivel
        return ant

    def insertar(self, x):
        ant, alto = self.anteriores(x), 1
        while alto < NIVELES and random.random() < 0.5:     # una moneda
            alto += 1
        nuevo = Nodo(x, alto)
        for k in range(alto):
            nuevo.sig[k] = ant[k].sig[k]
            ant[k].sig[k] = nuevo

    def esta(self, x):
        n = self.anteriores(x)[0].sig[0]
        return n is not None and n.valor == x

    def valores(self):                  # el nivel 0 los tiene todos
        r, n = [], self.cabeza.sig[0]
        while n:
            r.append(n.valor)
            n = n.sig[0]
        return r
# @fin

s = SkipList()
s.insertar(19)
s.insertar(3)
s.insertar(26)
s.insertar(7)
s.insertar(12)
print("si" if s.esta(19) else "no")
print("si" if s.esta(20) else "no")
print(*s.valores())
