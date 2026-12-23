# @mostrar
from collections import defaultdict


class CacheLFU:
    def __init__(self, cabe):
        self.cabe = cabe
        self.valor, self.usos = {}, {}
        self.grupo = defaultdict(dict)      # usos -> llaves, por antigüedad
        self.menos = 0                      # el menor número de usos

    def usa(self, llave):                   # pasa al grupo siguiente
        u = self.usos[llave]
        del self.grupo[u][llave]
        if not self.grupo[u] and self.menos == u:
            self.menos += 1
        self.usos[llave] = u + 1
        self.grupo[u + 1][llave] = True

    def lee(self, llave):
        if llave not in self.valor:
            return -1
        self.usa(llave)
        return self.valor[llave]

    def guarda(self, llave, valor):
        if llave in self.valor:
            self.usa(llave)
        else:
            if len(self.valor) == self.cabe:
                viejo = next(iter(self.grupo[self.menos]))  # el más antiguo
                del self.grupo[self.menos][viejo], self.valor[viejo], self.usos[viejo]
            self.usos[llave] = self.menos = 1
            self.grupo[1][llave] = True
        self.valor[llave] = valor
# @fin

c = CacheLFU(2)
c.guarda(1, 10)
c.guarda(2, 20)
print(c.lee(1))
c.guarda(3, 30)
print(c.lee(2))
print(c.lee(3))
c.guarda(4, 40)
print(c.lee(1))
