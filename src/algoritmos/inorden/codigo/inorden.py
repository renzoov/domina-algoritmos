# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def inorden(raiz):
    sale = []

    def visita(n):
        if n is None:
            return
        visita(n.izq)
        sale.append(n.valor)    # el nodo, en medio
        visita(n.der)

    visita(raiz)
    return sale


def con_pila(raiz):
    sale, pila, n = [], [], raiz
    while n or pila:
        while n:                # baja por la izquierda
            pila.append(n)
            n = n.izq
        n = pila.pop()
        sale.append(n.valor)
        n = n.der               # y ahora, su derecha
    return sale
# @fin

raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))
print(*inorden(raiz))
print(*con_pila(raiz))
