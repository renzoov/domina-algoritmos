# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def preorden(raiz):
    sale = []

    def visita(n):
        if n is None:
            return
        sale.append(n.valor)    # primero el nodo
        visita(n.izq)
        visita(n.der)

    visita(raiz)
    return sale


def con_pila(raiz):
    sale, pila = [], [raiz]
    while pila:
        n = pila.pop()
        if n is None:
            continue
        sale.append(n.valor)
        pila.append(n.der)      # la derecha entra antes...
        pila.append(n.izq)      # ...para que la izquierda salga antes
    return sale
# @fin

raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))
print(*preorden(raiz))
print(*con_pila(raiz))
