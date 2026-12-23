# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.siguiente = None


class Cola:
    def __init__(self):
        self.frente = None
        self.final = None

    def meter(self, valor):
        nuevo = Nodo(valor)
        if self.final is None:
            self.frente = nuevo    # estaba vacía
        else:
            self.final.siguiente = nuevo
        self.final = nuevo

    def sacar(self):
        if self.frente is None:
            raise IndexError("la cola está vacía")
        valor = self.frente.valor
        self.frente = self.frente.siguiente
        if self.frente is None:
            self.final = None      # se quedó vacía
        return valor
# @fin

cola = Cola()
cola.meter(7)
cola.meter(3)
print(cola.sacar())
print(cola.sacar())
cola.meter(9)
print(cola.sacar())
