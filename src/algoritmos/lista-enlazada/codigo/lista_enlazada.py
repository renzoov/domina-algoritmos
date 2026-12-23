# @mostrar
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class Lista:
    def __init__(self):
        self.inicio = None

    def agregar_al_principio(self, valor):
        self.inicio = Nodo(valor, self.inicio)

    def posicion(self, valor):
        nodo = self.inicio
        i = 0
        while nodo is not None:
            if nodo.valor == valor:
                return i
            nodo = nodo.siguiente
            i += 1
        return -1

    def valores(self):
        vistos = []
        nodo = self.inicio
        while nodo is not None:
            vistos.append(nodo.valor)
            nodo = nodo.siguiente
        return vistos
# @fin

lista = Lista()
for n in [9, 3, 7]:
    lista.agregar_al_principio(n)
print(*lista.valores())
print(lista.posicion(9), lista.posicion(4))
