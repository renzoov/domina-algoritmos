# @mostrar
class Pila:
    def __init__(self):
        self.datos = []

    def vacia(self):
        return len(self.datos) == 0

    def poner(self, valor):
        self.datos.append(valor)

    def quitar(self):
        if self.vacia():
            raise IndexError("la pila está vacía")
        return self.datos.pop()

    def cima(self):
        if self.vacia():
            raise IndexError("la pila está vacía")
        return self.datos[-1]
# @fin

pila = Pila()
for n in [7, 3, 9]:
    pila.poner(n)
print(pila.quitar())
print(pila.cima())
