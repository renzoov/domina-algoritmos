# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def postorden(raiz):
    sale = []

    def visita(n):
        if n is None:
            return
        visita(n.izq)
        visita(n.der)
        sale.append(n.valor)    # el nodo, al final

    visita(raiz)
    return sale


def suma(n):
    if n is None:
        return 0
    return suma(n.izq) + suma(n.der) + n.valor
# @fin

raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))
print(*postorden(raiz))
print(suma(raiz))
