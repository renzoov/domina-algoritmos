# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.anterior = None
        self.siguiente = None


class ListaDoble:
    def __init__(self):
        self.inicio = None
        self.fin = None

    def agregar(self, valor):
        nodo = Nodo(valor)
        nodo.anterior = self.fin
        if self.fin is None:
            self.inicio = nodo
        else:
            self.fin.siguiente = nodo
        self.fin = nodo
        return nodo

    def quitar(self, nodo):
        if nodo.anterior is None:
            self.inicio = nodo.siguiente
        else:
            nodo.anterior.siguiente = nodo.siguiente
        if nodo.siguiente is None:
            self.fin = nodo.anterior
        else:
            nodo.siguiente.anterior = nodo.anterior
# @fin

lista = ListaDoble()
lista.agregar(7)
medio = lista.agregar(3)
lista.agregar(9)
lista.quitar(medio)
nodo = lista.fin
while nodo is not None:
    print(nodo.valor)
    nodo = nodo.anterior
