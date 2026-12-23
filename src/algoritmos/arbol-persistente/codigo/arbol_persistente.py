# @mostrar
from dataclasses import dataclass


@dataclass(frozen=True)                 # un nodo no se puede cambiar
class Nodo:
    valor: int
    izq: "Nodo | None" = None
    der: "Nodo | None" = None


class Versiones:
    def __init__(self):
        self.raices = [None]            # la versión 0, vacía
        self.creados = 0

    def con(self, n, x):                # un árbol nuevo que tiene x
        self.creados += 1
        if n is None:
            return Nodo(x)
        if x < n.valor:
            return Nodo(n.valor, self.con(n.izq, x), n.der)
        return Nodo(n.valor, n.izq, self.con(n.der, x))

    def inserta(self, x):
        self.raices.append(self.con(self.raices[-1], x))

    def esta(self, version, x):
        n = self.raices[version]
        while n and n.valor != x:
            n = n.izq if x < n.valor else n.der
        return n is not None
# @fin

v = Versiones()
v.inserta(4)
v.inserta(2)
v.inserta(6)
v.inserta(8)
print("si" if v.esta(3, 8) else "no")
print("si" if v.esta(4, 8) else "no")
print(v.creados)
