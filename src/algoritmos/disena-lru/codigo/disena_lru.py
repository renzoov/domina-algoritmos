# @mostrar
from collections import OrderedDict


class CacheLRU:
    def __init__(self, cabe):
        self.cabe = cabe
        self.datos = OrderedDict()              # del más antiguo al más reciente

    def lee(self, llave):
        if llave not in self.datos:
            return None
        self.datos.move_to_end(llave)           # leer también es usar
        return self.datos[llave]

    def guarda(self, llave, valor):
        self.datos[llave] = valor
        self.datos.move_to_end(llave)
        if len(self.datos) > self.cabe:
            self.datos.popitem(last=False)      # fuera el más antiguo
# @fin

c = CacheLRU(2)
c.guarda("a", 1)
c.guarda("b", 2)
c.lee("a")
c.guarda("c", 3)
print(*[v if (v := c.lee(k)) is not None else "no" for k in "abc"])
