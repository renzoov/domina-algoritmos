# @mostrar
class PilaDeMinimos:
    def __init__(self):
        self.datos = []
        self.minimos = []

    def poner(self, valor):
        self.datos.append(valor)
        if self.minimos:
            valor = min(valor, self.minimos[-1])
        self.minimos.append(valor)

    def quitar(self):
        self.minimos.pop()
        return self.datos.pop()

    def minimo(self):
        return self.minimos[-1]
# @fin

pila = PilaDeMinimos()
for n in [5, 7, 3]:
    pila.poner(n)
print(pila.minimo())
pila.quitar()
print(pila.minimo())
