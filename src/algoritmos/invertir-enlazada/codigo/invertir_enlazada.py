# @mostrar
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


def invertir(inicio):
    previo = None
    nodo = inicio
    while nodo is not None:
        proximo = nodo.siguiente
        nodo.siguiente = previo
        previo = nodo
        nodo = proximo
    return previo
# @fin

nodo = invertir(Nodo(7, Nodo(3, Nodo(9, Nodo(5)))))
while nodo is not None:
    print(nodo.valor)
    nodo = nodo.siguiente
