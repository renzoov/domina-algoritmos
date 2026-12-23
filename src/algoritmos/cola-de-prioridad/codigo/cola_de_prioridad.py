# @mostrar
import heapq


class ColaDePrioridad:
    def __init__(self):
        self.datos = []
        self.turno = 0          # para desempatar por llegada

    def meter(self, tarea, urgencia):
        heapq.heappush(self.datos, (urgencia, self.turno, tarea))
        self.turno += 1

    def sacar(self):
        return heapq.heappop(self.datos)[2]
# @fin

c = ColaDePrioridad()
c.meter("correo", 3)
c.meter("fuego", 1)
c.meter("foto", 3)
print(c.sacar())
print(c.sacar())
print(c.sacar())
