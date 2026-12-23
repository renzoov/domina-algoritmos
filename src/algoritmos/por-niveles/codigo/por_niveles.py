# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


from collections import deque


def por_niveles(raiz):
    sale, cola = [], deque([raiz])
    while cola:
        n = cola.popleft()      # el que lleva más tiempo
        if n is None:
            continue
        sale.append(n.valor)
        cola.append(n.izq)
        cola.append(n.der)
    return sale
# @fin

raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))
print(*por_niveles(raiz))
