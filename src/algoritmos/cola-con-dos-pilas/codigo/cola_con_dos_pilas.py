# @mostrar
class Cola:
    def __init__(self):
        self.entrada = []
        self.salida = []

    def meter(self, valor):
        self.entrada.append(valor)

    def sacar(self):
        if not self.salida:            # solo si está vacía
            while self.entrada:
                self.salida.append(self.entrada.pop())
        return self.salida.pop()
# @fin

cola = Cola()
for n in [1, 2, 3]:
    cola.meter(n)
print(cola.sacar())
cola.meter(4)
for _ in range(3):
    print(cola.sacar())
