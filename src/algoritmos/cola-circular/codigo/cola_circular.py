# @mostrar
class Cola:
    def __init__(self, capacidad):
        self.datos = [None] * capacidad
        self.frente = 0
        self.cantidad = 0

    def meter(self, valor):
        if self.cantidad == len(self.datos):
            return False    # está llena
        libre = (self.frente + self.cantidad) % len(self.datos)
        self.datos[libre] = valor
        self.cantidad += 1
        return True

    def sacar(self):
        if self.cantidad == 0:
            raise IndexError("la cola está vacía")
        valor = self.datos[self.frente]
        self.datos[self.frente] = None
        self.frente = (self.frente + 1) % len(self.datos)
        self.cantidad -= 1
        return valor
# @fin

cola = Cola(3)
for n in [7, 3, 9]:
    cola.meter(n)
print(cola.sacar())
cola.meter(5)
while cola.cantidad > 0:
    print(cola.sacar())
