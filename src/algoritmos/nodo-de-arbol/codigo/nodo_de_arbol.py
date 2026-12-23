# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def cuenta(n):
    return 0 if n is None else 1 + cuenta(n.izq) + cuenta(n.der)


def altura(n):
    # El árbol vacío vale -1 para que una hoja valga 0
    return -1 if n is None else 1 + max(altura(n.izq), altura(n.der))
# @fin

raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), None)), Nodo(10, None, Nodo(14)))
print(cuenta(raiz))
print(altura(raiz))
