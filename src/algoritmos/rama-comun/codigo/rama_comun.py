# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der


def comun(n, a, b):
    if n is None or n.valor in (a, b):
        return n                                # nada, o uno de los dos
    izq, der = comun(n.izq, a, b), comun(n.der, a, b)
    if izq and der:
        return n                                # uno por cada lado: es este
    return izq or der                           # lo que haya encontrado un lado
# @fin

raiz = Nodo(3, Nodo(5, Nodo(6), Nodo(2, Nodo(7), Nodo(4))), Nodo(1, Nodo(0), Nodo(8)))
print(*[comun(raiz, a, b).valor for a, b in ((7, 6), (5, 4), (7, 8))])
