# @mostrar
from heapq import heappop, heappush


class Flujo:
    def __init__(self):
        self.bajos = []         # la mitad baja, con el signo cambiado
        self.altos = []         # la mitad alta

    def meter(self, x):
        heappush(self.bajos, -x)
        heappush(self.altos, -heappop(self.bajos))      # pasa el mayor
        if len(self.altos) > len(self.bajos):
            heappush(self.bajos, -heappop(self.altos))  # vuelve el menor

    def mediana(self):
        if len(self.bajos) > len(self.altos):
            return -self.bajos[0]
        return (self.altos[0] - self.bajos[0]) / 2
# @fin

f = Flujo()
f.meter(5)
f.meter(2)
f.meter(8)
print(f.mediana())
f.meter(9)
f.meter(1)
print(f.mediana())
