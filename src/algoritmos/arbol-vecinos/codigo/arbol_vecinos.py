# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def minimo(n):
    while n.izq is not None:
        n = n.izq
    return n.valor


def sucesor(n, x):
    mejor = -1                  # -1: no hay ninguno mayor
    while n is not None:
        if n.valor > x:
            mejor = n.valor     # sirve; ¿habrá uno más cercano?
            n = n.izq
        else:
            n = n.der
    return mejor


def predecesor(n, x):
    mejor = -1
    while n is not None:
        if n.valor < x:
            mejor = n.valor
            n = n.der
        else:
            n = n.izq
    return mejor
# @fin

raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), Nodo(7))), Nodo(10, None, Nodo(14, Nodo(13), None)))
print(minimo(raiz))
print(sucesor(raiz, 8))
print(predecesor(raiz, 8))
