# @mostrar
from collections import defaultdict
from heapq import merge
from itertools import islice


class Red:
    def __init__(self):
        self.reloj = 0
        self.mensajes = defaultdict(list)       # quién -> [(momento, texto)], en orden
        self.sigue = defaultdict(set)

    def publica(self, quien, texto):
        self.reloj += 1
        self.mensajes[quien].append((self.reloj, texto))

    def linea(self, quien, k):
        listas = [reversed(self.mensajes[x]) for x in self.sigue[quien] | {quien}]
        nuevos = merge(*listas, reverse=True)   # mezcla k listas, sin recorrerlas enteras
        return [texto for _, texto in islice(nuevos, k)]
# @fin

r = Red()
r.sigue["ana"] |= {"luis", "eva"}
for quien, texto in [("luis", "m1"), ("eva", "m2"), ("sara", "m3"), ("luis", "m4"), ("ana", "m5")]:
    r.publica(quien, texto)
print(*r.linea("ana", 3))
