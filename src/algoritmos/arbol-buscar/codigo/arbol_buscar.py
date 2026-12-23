# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def esta(n, x):
    while n is not None:
        if x == n.valor:
            return True
        n = n.izq if x < n.valor else n.der
    return False                # se acabó el camino


def esta_recursivo(n, x):
    if n is None:
        return False
    if x == n.valor:
        return True
    return esta_recursivo(n.izq if x < n.valor else n.der, x)
# @fin

raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), Nodo(7))), Nodo(10, None, Nodo(14, Nodo(13), None)))
print("si" if esta(raiz, 7) else "no")
print("si" if esta(raiz, 5) else "no")
print("si" if esta_recursivo(raiz, 7) else "no")
print("si" if esta_recursivo(raiz, 5) else "no")
